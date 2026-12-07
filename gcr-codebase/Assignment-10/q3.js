$(function () {
  const API = "http://localhost:3003/tasks";

  function loadTasks(filter) {
    let params = {};
    if (["low", "medium", "high"].includes(filter)) params.priority = filter;
    if (filter === "completed") params.completed = true;

    // Reload from the API with query parameters whenever the dropdown changes.
    $.ajax({ url: API, method: "GET", data: params })
      .done(function (tasks) {
        $("#tasks").empty();
        if (!tasks.length) {
          $("#tasks").text("No tasks found.");
          return;
        }
        tasks.forEach(function (task) {
          const $label = $("<label>");
          $("<input>", { type: "checkbox", checked: task.completed })
            .on("change", function () { updateCompleted(task, this.checked); })
            .appendTo($label);
          $("<span>").text(task.title).appendTo($label);
          $("<span>", { class: "priority" }).text(task.priority).appendTo($label);
          $("<article>", { class: "task" }).append($label).appendTo("#tasks");
        });
        $("#message").text("");
      })
      .fail(function () { $("#message").text("Could not load tasks. Check JSON Server."); });
  }

  function updateCompleted(task, completed) {
    // PATCH changes only the completed field of the selected task.
    $.ajax({
      url: API + "/" + task.id,
      method: "PATCH",
      contentType: "application/json",
      data: JSON.stringify({ completed: completed })
    }).done(function () {
      task.completed = completed;
      loadTasks($("#filter").val());
    }).fail(function () {
      $("#message").text("Could not update task. Please try again.");
      loadTasks($("#filter").val());
    });
  }

  $("#filter").on("change", function () { loadTasks(this.value); });
  loadTasks("all");
});
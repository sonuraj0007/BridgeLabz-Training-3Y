$(document).ready(function () {
  let notificationsEnabled = false;

  function showMessage(message) {
    // Replace the status message dynamically in the DOM.
    $("#message").text(message).hide().fadeIn(200);
  }

  function handleTopicClick() {
    showMessage("Selected topic: " + $(this).parent().clone().children().remove().end().text().trim());
  }

  // .on() is delegated from the list, so it also works for topics added later.
  $("#topics").on("click", "li", handleTopicClick);

  $("#subscribe").on("click", function () {
    notificationsEnabled = true;
    showMessage("Successfully subscribed. Notifications are enabled.");
  });

  $("#unsubscribe").on("click", function () {
    notificationsEnabled = false;
    showMessage("You are unsubscribed. Notifications are disabled.");
  });

  $("#addTopic").on("click", function () {
    const topic = $("#newTopic").val().trim();
    if (!topic) {
      showMessage("Please enter a topic first.");
      return;
    }

    const $item = $("<li>").text(topic + " ");
    const $remove = $("<button>", { class: "remove", text: "Remove" });
    $item.append($remove);
    $("#topics").append($item);
    $("#newTopic").val("");
    showMessage("Added topic: " + topic);
  });

  // Detach the delegated remove handler from the list, then use a direct
  // .off() on each remove button before attaching its removal handler.
  $("#topics").on("click.removeTopic", ".remove", function (event) {
    event.stopPropagation();
    const topicName = $(this).parent().clone().children().remove().end().text().trim();
    $(this).off("click");
    $(this).parent().remove();
    showMessage("Removed topic: " + topicName);
  });

  // Example of .off(): remove a namespaced topic-click handler when requested
  // by the unsubscribe action; reattach it on subscribe.
  $("#unsubscribe").on("click", function () {
    $("#topics").off("click", "li", handleTopicClick);
  });
  $("#subscribe").on("click", function () {
    $("#topics").on("click", "li", handleTopicClick);
  });
});
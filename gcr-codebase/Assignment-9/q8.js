$(document).ready(function () {
  let postNumber = 5;

  $("#addPost").on("click", function () {
    postNumber++;
    // .append() inserts a new post at the end of the list.
    $("#posts").append(
      $("<article>", { class: "post" }).append(
        $("<h2>").text("New Post " + postNumber),
        $("<p>").text("This post was added dynamically.")
      )
    );
  });

  $("#prependPost").on("click", function () {
    // .prepend() places the featured post before the other posts.
    $("#posts").prepend(
      $("<article>", { class: "post featured" }).append(
        $("<h2>").text("Featured: Welcome to Our Blog"),
        $("<p>").text("Read our latest featured update.")
      )
    );
  });

  $("#removePost").on("click", function () {
    $("#posts .post").last().remove();
  });

  $("#addTag").on("click", function () {
    const $tag = $("<span>", { class: "tag", text: "jQuery" });
    // .before() and .after() position tags around the first post's paragraph.
    const $paragraph = $("#posts .post").first().find("p");
    $paragraph.before($tag.clone());
    $paragraph.after($("<span>", { class: "tag", text: "Tutorial" }));
  });

  $("#highlightKeywords").on("click", function () {
    // Highlight posts whose text contains one of the selected keywords.
    $("#posts .post").each(function () {
      const text = $(this).text().toLowerCase();
      $(this).toggleClass("featured", /javascript|cloud|technology/.test(text));
    });
  });
});
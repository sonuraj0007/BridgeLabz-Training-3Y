$(document).ready(function () {
  $(".question").on("click", function () {
    // Toggle only the answer belonging to the clicked question.
    $(this).next(".answer").slideToggle();
  });

  $(".question").hover(
    function () { $(this).css("color", "#1769aa"); },
    function () { $(this).css("color", ""); }
  );

  // Double-click any question to close every answer.
  $(".question").on("dblclick", function () {
    $(".answer").slideUp();
  });

  $(".answer input").on("focus", function () {
    $(this).closest(".faq-item").find(".question").css("background-color", "#fff0b3");
  });

  $(".answer input").on("blur", function () {
    $(this).closest(".faq-item").find(".question").css("background-color", "");
  });
});
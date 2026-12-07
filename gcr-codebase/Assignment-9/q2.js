$(document).ready(function () {
  $(".product").on("click", function (event) {
    // Ignore the favorite button click so it only toggles favorite state.
    if ($(event.target).closest(".favorite").length) return;

    $(".product").removeClass("highlight");
    $(this).addClass("highlight");

    if ($(this).attr("data-stock") === "no") {
      alert("Sorry, this product is currently out of stock.");
    }
  });

  // Show extra details while the pointer is over a product.
  $(".product").hover(
    function () { $(this).find(".details").stop(true, true).slideDown(150); },
    function () { $(this).find(".details").stop(true, true).slideUp(150); }
  );

  $(".favorite").on("click", function (event) {
    event.stopPropagation();
    $(this).toggleClass("selected");
    $(this).text($(this).hasClass("selected") ? "♥" : "♡");
  });
});
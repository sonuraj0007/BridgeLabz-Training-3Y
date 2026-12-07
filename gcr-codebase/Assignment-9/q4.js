$(document).ready(function () {
  const $banners = $(".banner");
  let currentBanner = 0;

  $("#hide").on("click", function () { $banners.first().hide(); });
  $("#show").on("click", function () { $banners.show(); });
  $("#slideUp").on("click", function () { $banners.slideUp(); });
  $("#slideDown").on("click", function () { $banners.slideDown(); });
  $("#fadeOut").on("click", function () { $banners.fadeOut(500); });
  $("#fadeIn").on("click", function () { $banners.fadeIn(500); });

  // Rotate the visible offer every five seconds using fade effects.
  $banners.hide().eq(0).show();
  setInterval(function () {
    $banners.eq(currentBanner).fadeOut(400, function () {
      currentBanner = (currentBanner + 1) % $banners.length;
      $banners.eq(currentBanner).fadeIn(400);
    });
  }, 5000);
});
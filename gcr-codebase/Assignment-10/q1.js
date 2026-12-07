$(function () {
  const API = "http://localhost:3001/products";
  let timer;

  function loadProducts(query) {
    $("#loading").prop("hidden", false);
    $("#results").empty();

    // jQuery AJAX sends the search text as the JSON Server q query parameter.
    $.ajax({ url: API, method: "GET", data: { q: query } })
      .done(function (products) {
        $("#results").empty();
        if (products.length === 0) {
          $("#results").text("No products found");
          return;
        }

        products.forEach(function (product) {
          const $card = $("<article>", { class: "product" });
          $("<img>", { src: product.image, alt: product.name }).appendTo($card);
          const $details = $("<div>");
          $("<h2>").text(product.name).appendTo($details);
          $("<p>", { class: "price" }).text("₹" + product.price).appendTo($details);
          $card.append($details).appendTo("#results");
        });
      })
      .fail(function () {
        $("#results").text("Could not load products. Check that JSON Server is running.");
      })
      .always(function () { $("#loading").prop("hidden", true); });
  }

  $("#search").on("input", function () {
    clearTimeout(timer);
    const query = $(this).val().trim();
    timer = setTimeout(function () { loadProducts(query); }, 180);
  });

  loadProducts("");
});
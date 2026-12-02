// Q6 – E-Commerce Dashboard: Product Card Fetcher
// Run with Node.js 18+ (which provides global fetch) or in a browser console.

async function fetchProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const products = await response.json();

    products.forEach((product) => {
      console.log(`Product: ${product.title}`);
      console.log(`Price: $${product.price}`);
      console.log(`Image: ${product.image}`);
      console.log("------------------------------");
    });

    // Optional browser bonus: create simple product cards on the page.
    if (typeof document !== "undefined") {
      const productContainer = document.createElement("div");
      productContainer.style.display = "grid";
      productContainer.style.gridTemplateColumns = "repeat(auto-fit, minmax(200px, 1fr))";
      productContainer.style.gap = "16px";

      products.forEach((product) => {
        const card = document.createElement("article");
        const title = document.createElement("h3");
        const price = document.createElement("p");
        const image = document.createElement("img");

        title.textContent = product.title;
        price.textContent = `$${product.price}`;
        image.src = product.image;
        image.alt = product.title;
        image.style.width = "120px";
        image.style.height = "120px";
        image.style.objectFit = "contain";

        card.append(image, title, price);
        productContainer.appendChild(card);
      });

      document.body.appendChild(productContainer);
    }
  } catch (error) {
    console.error("Failed to load products. Please try again.", error);
  }
}

fetchProducts();

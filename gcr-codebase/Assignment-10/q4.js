const BASE = "http://localhost:3004";
const targets = ["users", "orders", "products"];

async function loadDashboard() {
  // Promise.all starts all three requests together.
  const requests = targets.map(function (endpoint) {
    return fetch(`${BASE}/${endpoint}`).then(function (response) {
      if (!response.ok) throw new Error(endpoint + " request failed");
      return response.json();
    });
  });

  try {
    const [users, orders, products] = await Promise.all(requests);
    document.getElementById("users").textContent = users.length;
    document.getElementById("orders").textContent = orders.length;
    document.getElementById("products").textContent = products.length;
  } catch (error) {
    // Keep the dashboard visible and show a warning if any endpoint fails.
    document.getElementById("warning").textContent = "Some data could not be loaded.";
    targets.forEach(function (id) {
      const element = document.getElementById(id);
      if (element.textContent === "Loading...") element.textContent = "Unavailable";
    });
  }
}
loadDashboard();
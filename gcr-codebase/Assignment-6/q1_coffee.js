// Q1 – Async Coffee Maker
// Each step returns a Promise and may randomly fail.

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function randomDelay() {
  return 1000 + Math.floor(Math.random() * 1001); // 1–2 seconds
}

function boilWater() {
  return wait(randomDelay()).then(() => {
    if (Math.random() < 0.2) throw new Error("Water boiling failed.");
    console.log("Water boiled.");
  });
}

function brewCoffee() {
  return wait(randomDelay()).then(() => {
    if (Math.random() < 0.2) throw new Error("Coffee brewing failed.");
    console.log("Coffee brewed.");
  });
}

function pourCoffee() {
  return wait(randomDelay()).then(() => {
    if (Math.random() < 0.2) throw new Error("Pouring coffee failed.");
    console.log("Coffee poured into the cup.");
  });
}

// Promise chaining ensures each step starts after the previous step succeeds.
boilWater()
  .then(brewCoffee)
  .then(pourCoffee)
  .then(() => console.log("Coffee ready for the team!"))
  .catch((error) => console.error("Coffee process error:", error.message));

// Q8 – Order Processing Flow: Async Retry Mechanism

function submitOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.5) {
        reject(new Error("Order submission failed"));
      } else {
        resolve("Order submitted");
      }
    }, 500);
  });
}

async function processOrder() {
  const maximumAttempts = 3;

  for (let attempt = 1; attempt <= maximumAttempts; attempt++) {
    try {
      await submitOrder();
      console.log(`Attempt ${attempt}: Success`);
      return;
    } catch (error) {
      console.log(`Attempt ${attempt}: Failed`);

      if (attempt === maximumAttempts) {
        throw new Error("Order could not be processed");
      }
    }
  }
}

processOrder().catch((error) => {
  console.error("Final order status:", error.message);
});

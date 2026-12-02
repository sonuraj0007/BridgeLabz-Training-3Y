// Q10 – The Final Delivery: Async Pipeline Debugger

function runDeliveryStep(stepName, successMessage) {
  return new Promise((resolve, reject) => {
    const delay = 1000 + Math.floor(Math.random() * 1001); // 1–2 seconds

    setTimeout(() => {
      // Each stage has a 15% chance of failure.
      if (Math.random() < 0.15) {
        reject(new Error(`${stepName} failed`));
      } else {
        console.log(successMessage);
        resolve();
      }
    }, delay);
  });
}

async function runPipeline() {
  console.log("Start Pipeline");

  try {
    // await pauses this async function until the current Promise settles.
    // The event loop remains free to process other tasks while waiting.
    await runDeliveryStep("takeOrder", "Step 1: Order taken");
    await runDeliveryStep("prepare", "Step 2: Food prepared");
    await runDeliveryStep("pack", "Step 3: Package ready");
    await runDeliveryStep("dispatch", "Step 4: Out for delivery");
    await runDeliveryStep("deliver", "Delivery completed!");
  } catch (error) {
    // The first rejected step jumps directly to this catch block.
    console.error("Pipeline failed!", error.message);
  }
}

runPipeline();

// Async functions return Promises. Each await schedules continuation after
// the awaited Promise settles; it does not block Node.js or the browser.
// Promise reactions run as microtasks after the current synchronous work.

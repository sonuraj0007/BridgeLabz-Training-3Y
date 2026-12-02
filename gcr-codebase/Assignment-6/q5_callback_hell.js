// Q5 – Frontend Rush: Callback Hell vs async/await

function runStage(stageName, callback) {
  setTimeout(() => {
    console.log(`${stageName} complete`);
    callback();
  }, 1000);
}

function runWithNestedCallbacks() {
  console.log("Callback version started");
  runStage("Design", () => {
    runStage("Build", () => {
      runStage("Test", () => {
        runStage("Deploy", () => {
          runStage("Celebrate", () => {
            console.log("Callback pipeline finished.");
          });
        });
      });
    });
  });
}

function waitForStage(stageName) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`${stageName} complete`);
      resolve();
    }, 1000);
  });
}

async function runWithAsyncAwait() {
  console.log("async/await version started");
  await waitForStage("Design");
  await waitForStage("Build");
  await waitForStage("Test");
  await waitForStage("Deploy");
  await waitForStage("Celebrate");
  console.log("Async pipeline finished.");
}

// Run both versions one after another to make their output easy to compare.
runWithNestedCallbacks();
setTimeout(runWithAsyncAwait, 5500);

// async/await keeps sequential asynchronous steps readable from top to
// bottom, avoids deeply nested callbacks, and works naturally with try/catch.

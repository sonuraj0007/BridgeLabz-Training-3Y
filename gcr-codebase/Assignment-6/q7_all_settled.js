// Q7 – Promise.allSettled() for Multiple Async Calls

function loadProfile() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() < 0.3 ? reject(new Error("Profile failed")) : resolve("Profile Loaded");
    }, 2000);
  });
}

function loadPosts() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() < 0.3 ? reject(new Error("Posts failed")) : resolve("Posts Loaded");
    }, 1500);
  });
}

function loadMessages() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      Math.random() < 0.3 ? reject(new Error("Messages failed")) : resolve("Messages Loaded");
    }, 1000);
  });
}

async function loadDashboard() {
  const startTime = Date.now();

  // allSettled waits for every Promise, regardless of success or failure.
  const results = await Promise.allSettled([
    loadProfile(),
    loadPosts(),
    loadMessages()
  ]);

  results.forEach((result, index) => {
    const moduleName = ["Profile", "Posts", "Messages"][index];

    if (result.status === "fulfilled") {
      console.log(`${moduleName}: Success – ${result.value}`);
    } else {
      console.log(`${moduleName}: Failed – ${result.reason.message}`);
    }
  });

  console.log(`Total time: ${Date.now() - startTime} ms`);
}

loadDashboard().catch((error) => console.error("Dashboard error:", error));

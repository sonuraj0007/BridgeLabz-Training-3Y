// Q4 – Async Timeout Race

function contactServer(serverName, delay) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Each server has a 20% chance of failing.
      if (Math.random() < 0.2) {
        reject(new Error(`${serverName} deployment failed.`));
      } else {
        resolve(`${serverName} deployment completed`);
      }
    }, delay);
  });
}

const serverA = contactServer("Server A", 2000);
const serverB = contactServer("Server B", 3000);

// Promise.all waits until every server succeeds; it rejects if any one fails.
Promise.all([serverA, serverB])
  .then(() => console.log("Deployment completed for all servers"))
  .catch((error) => console.error("Deployment error:", error.message));

// Promise.race settles with the first Promise to fulfill OR reject.
Promise.race([contactServer("Server A", 2000), contactServer("Server B", 3000)])
  .then((response) => console.log("Fastest response:", response))
  .catch((error) => console.error("Fastest response failed:", error.message));

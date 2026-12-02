// Q9 – Debugging the Event Loop

// Predicted output:
// Script start
// Script end
// Promise callback
// Timeout callback

console.log("Script start");

setTimeout(() => console.log("Timeout callback"), 0);

Promise.resolve().then(() => console.log("Promise callback"));

console.log("Script end");

// Explanation: the two console.log calls in the main script are synchronous
// and run immediately. Promise.then queues a microtask. setTimeout queues a
// macrotask. After synchronous code finishes, microtasks are drained before
// the event loop takes the queued macrotask, so the Promise callback appears
// before the timeout callback even when the timeout is set to 0 ms.

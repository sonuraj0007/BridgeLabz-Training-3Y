// Q1. Demonstrate callback flow using greetUser().

function showEndMessage() {
    console.log("Welcome to the course!");
}

function greetUser(name, callback) {
    console.log(`Hello ${name}`);
    callback(); // Execute the callback after greeting the user.
}

// Pass showEndMessage as a callback (without calling it here).
greetUser("Sonu", showEndMessage);

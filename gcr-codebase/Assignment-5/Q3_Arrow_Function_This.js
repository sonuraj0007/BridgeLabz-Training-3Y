// Q3. Compare an arrow-function method with a normal-function method.

const user = {
    name: "Sonu",

    // Arrow functions do not get their own 'this'.
    // They use 'this' from the surrounding scope.
    showName: () => {
        console.log("Arrow function name:", this.name);
    }
};

user.showName(); // In a Node.js CommonJS file, this.name is undefined.

// Fix: use a normal function as the object method.
// A normal method gets 'this' from the object before the dot.
user.showName = function () {
    console.log("Normal function name:", this.name);
};

user.showName(); // Sonu

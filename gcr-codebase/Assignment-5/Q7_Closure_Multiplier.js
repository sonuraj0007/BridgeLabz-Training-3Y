// Q7. Return a function that remembers the multiplier from its outer function.

function makeMultiplier(multiplier) {
    // The returned function can still access 'multiplier'
    // even after makeMultiplier() has finished running.
    return function (number) {
        return number * multiplier;
    };
}

const triple = makeMultiplier(3);
console.log(triple(5)); // 15

const double = makeMultiplier(2);
console.log(double(5)); // 10

// Closure: the inner function retains access to variables
// from the outer function's lexical scope.

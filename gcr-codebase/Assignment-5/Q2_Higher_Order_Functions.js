// Q2. Apply a callback operation to every number in an array.

function applyOperation(numbers, operation) {
    return numbers.map(operation);
}

const numbers = [1, 2, 3, 4];

// Double each number.
const doubledNumbers = applyOperation(numbers, function (number) {
    return number * 2;
});
console.log("Doubled:", doubledNumbers);

// Square each number.
const squaredNumbers = applyOperation(numbers, number => number * number);
console.log("Squared:", squaredNumbers);

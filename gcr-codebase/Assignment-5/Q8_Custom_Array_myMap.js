// Q8. Add a custom myMap() method to Array.prototype.
// This implementation supports callback(value, index, array), thisArg,
// and skips empty slots in sparse arrays, like Array.prototype.map().

Object.defineProperty(Array.prototype, "myMap", {
    value: function (callback, thisArg) {
        if (this === null || this === undefined) {
            throw new TypeError("myMap called on null or undefined");
        }

        if (typeof callback !== "function") {
            throw new TypeError("Callback must be a function");
        }

        const source = Object(this);
        const length = source.length >>> 0;
        const result = new Array(length);

        for (let index = 0; index < length; index++) {
            // Do not invoke the callback for empty slots.
            if (index in source) {
                result[index] = callback.call(
                    thisArg,
                    source[index],
                    index,
                    source
                );
            }
        }

        return result;
    },
    writable: true,
    configurable: true,
    enumerable: false
});

const numbers = [1, 2, 3];
const doubled = numbers.myMap(number => number * 2);

console.log(doubled); // [2, 4, 6]

# JavaScript Assignment: Questions 1–9

Each question has its own `.js` file. The solutions use core JavaScript (ES6+), descriptive names, comments, and console output.

## Run a question

Open a terminal in this folder and run, for example:

```bash
node Q1_Callback_Functions.js
```

Replace the filename with the question you want to test.

## Notes
- Q3's arrow-function `this.name` result is `undefined` in a Node.js CommonJS file because the arrow function inherits `this` from the surrounding module scope. A normal object method receives the object as `this`.
- Q8 defines `myMap` as a non-enumerable property and handles callback arguments, `thisArg`, and sparse array slots.
- Q5 and Q9 demonstrate the same Person → Student inheritance using prototypes and ES6 classes.

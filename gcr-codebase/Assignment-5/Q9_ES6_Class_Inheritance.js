// Q9. Rewrite Person -> Student inheritance using ES6 classes.

class Person {
    constructor(name) {
        this.name = name;
    }

    showName() {
        console.log(`Name: ${this.name}`);
    }
}

class Student extends Person {
    constructor(name, branch) {
        super(name); // Call the parent constructor before using 'this'.
        this.branch = branch;
    }

    showBranch() {
        console.log(`Branch: ${this.branch}`);
    }
}

const student = new Student("Sonu", "Cloud Computing");

student.showName();   // Inherited from Person.
student.showBranch(); // Defined on Student.

console.log(
    "Person prototype is in Student object's prototype chain:",
    Person.prototype.isPrototypeOf(student)
); // true

// This class version has the same inheritance behavior as Q5's
// constructor-function/prototype version.

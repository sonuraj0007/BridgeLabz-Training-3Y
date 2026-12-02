// Q5. Inherit Student from Person using constructor functions and prototypes.

function Person(name) {
    this.name = name;
}

Person.prototype.showName = function () {
    console.log(`Name: ${this.name}`);
};

function Student(name, branch) {
    Person.call(this, name); // Initialize the inherited name property.
    this.branch = branch;
}

// Set up the prototype chain: Student -> Person.
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.showBranch = function () {
    console.log(`Branch: ${this.branch}`);
};

const student = new Student("Sonu", "Cloud Computing");

student.showName();   // Inherited from Person.
student.showBranch(); // Defined on Student.

console.log(
    "Student prototype is linked to Person prototype:",
    Person.prototype.isPrototypeOf(student)
); // true

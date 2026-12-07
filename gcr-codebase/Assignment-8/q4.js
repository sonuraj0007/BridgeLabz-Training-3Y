// Q4. Employee Inheritance and Runtime Polymorphism

class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        return `${this.name} works in the ${this.department} department.`;
    }
}

class Manager extends Employee {
    work() {
        return `${this.name} manages the ${this.department} department and guides the team.`;
    }
}

const employee = new Employee("Aman", "Development");
const manager = new Manager("Riya", "Sales");

// The same method call produces different results depending on the object.
const staff = [employee, manager];

staff.forEach((person) => {
    console.log(person.work());
});
console.log("This is runtime polymorphism: work() behaves differently for each object.");

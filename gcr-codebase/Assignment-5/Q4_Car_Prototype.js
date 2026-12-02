// Q4. Share getDetails() through the Car prototype.

function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}

// One method is stored on the prototype and shared by all Car objects.
Car.prototype.getDetails = function () {
    console.log(`Brand: ${this.brand}, Model: ${this.model}`);
};

const carOne = new Car("Toyota", "Fortuner");
const carTwo = new Car("Tata", "Nexon");

carOne.getDetails();
carTwo.getDetails();

console.log(
    "Both cars share the same prototype method:",
    carOne.getDetails === carTwo.getDetails
); // true

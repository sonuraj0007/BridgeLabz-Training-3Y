// Q5. Ride-Sharing Application

class User {
    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

class Driver extends User {
    constructor(name, rating, vehicle, vehicleNumber) {
        super(name, rating);
        this.vehicle = vehicle;
        this.vehicleNumber = vehicleNumber;
    }
}

class Trip {
    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {
        if (this.distance === undefined || this.distance === null || this.distance === "") {
            throw new Error("Trip distance was not provided.");
        }
        if (typeof this.distance !== "number" || this.distance < 0) {
            throw new Error("Trip distance must be a valid non-negative number.");
        }

        const baseFare = 50;
        const ratePerKm = 12;
        return baseFare + (this.distance * ratePerKm);
    }
}

const rider = new User("Aman", 4.8);
const driver = new Driver("Ravi", 4.9, "Car", "UP-85-AB-1234");

console.log(`Rider: ${rider.name} (Rating: ${rider.rating})`);
console.log(`Driver: ${driver.name}, ${driver.vehicle}, ${driver.vehicleNumber}`);

try {
    const trip = new Trip("Mathura", "Agra", 60);
    console.log(`Trip: ${trip.fromLocation} to ${trip.toLocation}`);
    console.log(`Total fare: Rs. ${trip.calculateFare()}`);
} catch (error) {
    console.log(`Unable to calculate fare: ${error.message}`);
}

try {
    const invalidTrip = new Trip("Mathura", "Agra", -10);
    console.log(`Total fare: Rs. ${invalidTrip.calculateFare()}`);
} catch (error) {
    console.log(`Unable to calculate fare: ${error.message}`);
}

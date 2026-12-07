// Q8. Movie Ticket Booking System (Inheritance + Prototype Chain)

class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = price;
    }
}

MovieTicket.prototype.printTicket = function () {
    console.log(`Movie: ${this.movieName}`);
    console.log(`Seat: ${this.seatNo}`);
    console.log(`Ticket price: Rs. ${this.price}`);
};

class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee) {
        super(movieName, seatNo, price);
        this.convenienceFee = convenienceFee;
    }

    getTotalAmount() {
        return this.price + this.convenienceFee;
    }
}

const ticket1 = new OnlineTicket("Avengers", "A10", 250, 30);
const ticket2 = new OnlineTicket("Avatar", "B05", 300, 40);

ticket1.printTicket();
console.log(`Convenience fee: Rs. ${ticket1.convenienceFee}`);
console.log(`Total amount: Rs. ${ticket1.getTotalAmount()}`);

console.log("\\nSecond ticket:");
ticket2.printTicket();
console.log(`Total amount: Rs. ${ticket2.getTotalAmount()}`);

console.log(
    "Prototype chain works:",
    MovieTicket.prototype.isPrototypeOf(OnlineTicket.prototype)
);

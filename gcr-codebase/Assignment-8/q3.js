// Q3. Product Discount System (Constructor + Prototype)

function Product(name, price) {
    this.name = name;
    this.price = price;
}

// Shared prototype method: all Product objects can use it.
Product.prototype.applyDiscount = function (percent) {
    if (percent < 0 || percent > 100) {
        throw new Error("Discount must be between 0 and 100.");
    }

    return this.price - (this.price * percent / 100);
};

const products = [
    new Product("Laptop", 50000),
    new Product("Headphones", 3000),
    new Product("Keyboard", 1500)
];

const discounts = [10, 20, 5];

products.forEach((product, index) => {
    const newPrice = product.applyDiscount(discounts[index]);
    console.log(
        `${product.name}: Original price Rs. ${product.price}, ` +
        `${discounts[index]}% discount, New price Rs. ${newPrice.toFixed(2)}`
    );
});

// Abstraction: the user only calls applyDiscount(percent).
// The discount calculation is handled inside the method.
console.log("Abstraction makes discount calculation simple for the user.");

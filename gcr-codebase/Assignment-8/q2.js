// Q2. Online Food Ordering (map + Error Handling)

const menu = [
    { name: "Pizza", price: 200 },
    { name: "Burger", price: 100 },
    { name: "Pasta", price: 150 },
    { name: "Sandwich", price: 80 }
];

function calculateBill(orderItems) {
    // Find each ordered item's price. An unknown item is invalid.
    const priceList = orderItems.map((itemName) => {
        const menuItem = menu.find((item) => item.name.toLowerCase() === itemName.toLowerCase());

        if (!menuItem) {
            throw new Error(`Sorry, "${itemName}" is not available on the menu.`);
        }

        return menuItem.price;
    });

    return priceList.reduce((total, price) => total + price, 0);
}

try {
    const total = calculateBill(["Pizza", "Burger", "Pasta"]);
    console.log(`Your total bill is Rs. ${total}.`);
} catch (error) {
    console.log(`Order failed: ${error.message}`);
}

try {
    const total = calculateBill(["Pizza", "Sushi"]);
    console.log(`Your total bill is Rs. ${total}.`);
} catch (error) {
    console.log(`Order failed: ${error.message}`);
}

// Q7. Banking Application (Private Class Field)

class BankAccount {
    #balance;

    constructor(initialBalance = 0) {
        if (initialBalance < 0) {
            throw new Error("Initial balance cannot be negative.");
        }
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (typeof amount !== "number" || amount <= 0) {
            throw new Error("Deposit amount must be greater than zero.");
        }
        this.#balance += amount;
        console.log(`Deposited Rs. ${amount}.`);
    }

    withdraw(amount) {
        if (typeof amount !== "number" || amount <= 0) {
            throw new Error("Withdrawal amount must be greater than zero.");
        }
        if (amount > this.#balance) {
            throw new Error("Insufficient balance. Withdrawal cannot be completed.");
        }
        this.#balance -= amount;
        console.log(`Withdrawn Rs. ${amount}.`);
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount(1000);

account.deposit(500); // Valid deposit.
console.log("Balance:", account.getBalance());

try {
    account.withdraw(300); // Valid withdrawal.
    console.log("Balance:", account.getBalance());

    account.withdraw(2000); // Invalid: more than available balance.
} catch (error) {
    console.log(`Transaction failed: ${error.message}`);
}

console.log("Final balance:", account.getBalance());
// account.#balance cannot be accessed directly because it is private.

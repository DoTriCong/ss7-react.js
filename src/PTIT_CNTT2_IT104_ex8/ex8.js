"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    accountNumber;
    balance;
    history;
    status;
    constructor(accountNumber, initialBalance = 0) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        this.history = [];
        this.status = "active";
    }
    deposit(amount) {
        if (amount <= 0) {
            console.log("Số tiền nạp phải lớn hơn 0.");
            return;
        }
        this.balance += amount;
        this.history.push(`Nạp: +${amount} | Số dư: ${this.balance}`);
    }
    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Không đủ tiền trong tài khoản.");
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
    }
    showHistory() {
        console.log(" Lịch sử giao dịch:");
        this.history.forEach((entry) => console.log(entry));
    }
}
class CheckingAccount extends Account {
    overdraftLimit;
    constructor(accountNumber, initialBalance, overdraftLimit) {
        super(accountNumber, initialBalance);
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(amount) {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0.");
            return;
        }
        if (amount > this.balance + this.overdraftLimit) {
            console.log("Vượt quá hạn mức cho phép.");
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút: -${amount} | Số dư: ${this.balance}`);
    }
}
const myAccount = new CheckingAccount("123456789", 500, 200);
myAccount.deposit(300);
myAccount.withdraw(600);
myAccount.withdraw(200);
myAccount.withdraw(100);
myAccount.showHistory();
//# sourceMappingURL=ex8.js.map
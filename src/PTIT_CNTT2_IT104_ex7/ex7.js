"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    accountNumber;
    balance;
    history;
    status;
    constructor(accountNumber, initialBalance, status) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        this.status = status;
        this.history = [];
    }
    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            this.history.push(`Nạp: +${amount}  Số dư: ${this.balance}`);
        }
    }
    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            this.history.push(`Rút: -${amount}  Số dư: ${this.balance}`);
        }
    }
    showHistory() {
        console.log(` Lịch sử giao dịch của tài khoản ${this.accountNumber}:`);
        this.history.forEach((entry) => console.log(entry));
    }
}
class SavingAccount extends Account {
    interestRate;
    constructor(accountNumber, initialBalance, status, interestRate) {
        super(accountNumber, initialBalance, status);
        this.interestRate = interestRate;
    }
    withdraw(amount) {
        if (amount > 0 && this.balance > 0) {
            const actualWithdraw = Math.min(amount, this.balance);
            this.balance -= actualWithdraw;
            this.history.push(`Rút: -${actualWithdraw}  Số dư: ${this.balance}`);
        }
    }
}
const mySavingAcc = new SavingAccount("ACC123", 1000, "active", 0.05);
mySavingAcc.deposit(500);
mySavingAcc.withdraw(300);
mySavingAcc.withdraw(1500);
mySavingAcc.showHistory();
//# sourceMappingURL=ex7.js.map
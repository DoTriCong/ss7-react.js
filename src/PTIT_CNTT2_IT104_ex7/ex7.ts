class Account {
  public accountNumber: string;
  protected balance: number;
  protected history: string[];
  protected status: string;

  constructor(accountNumber: string, initialBalance: number, status: string) {
    this.accountNumber = accountNumber;
    this.balance = initialBalance;
    this.status = status;
    this.history = [];
  }

  public deposit(amount: number): void {
    if (amount > 0) {
      this.balance += amount;
      this.history.push(`Nạp: +${amount}  Số dư: ${this.balance}`);
    }
  }

  public withdraw(amount: number): void {
    if (amount > 0 && amount <= this.balance) {
      this.balance -= amount;
      this.history.push(`Rút: -${amount}  Số dư: ${this.balance}`);
    }
  }

  public showHistory(): void {
    console.log(` Lịch sử giao dịch của tài khoản ${this.accountNumber}:`);
    this.history.forEach((entry) => console.log(entry));
  }
}
class SavingAccount extends Account {
  public interestRate: number;

  constructor(accountNumber: string, initialBalance: number, status: string, interestRate: number) {
    super(accountNumber, initialBalance, status);
    this.interestRate = interestRate;
  }
  public override withdraw(amount: number): void {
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

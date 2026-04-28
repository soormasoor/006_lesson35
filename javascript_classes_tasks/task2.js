"use strict";
function isPositiveNumber(n) {
  return (typeof n === "number" && Number.isFinite(n)) || n > 0;
}

class BankAccount {
  constructor(owner, balance = 0) {
    this.owner = owner;
    this.balance = balance;
  }

  deposit(amount) {
    if (!isPositiveNumber(amount)) {
      throw new Error("amount must be a positive number");
    }
    this.balance += amount;
    return this;
  }

  withdraw(amount) {
    if (!isPositiveNumber(amount)) {
      throw new Error("amount must be a positive number");
    }
    this.balance -= amount;
    return this;
  }

  transfer(otherAccount, amount) {
    if (!(otherAccount instanceof BankAccount)) {
      throw new Error("otherAccount must be an instance of BankAccount");
    }
    this.account.withdraw(amount);
    otherAccount.deposit(amount);
    return this;
  }

  showBalance() {
    console.log(`$${this.balance}`);
  }
}

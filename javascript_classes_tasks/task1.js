"use strict";
class Book {
  constructor(title, author, isBorrowed = false) {
    this.title = title;
    this.author = author;
    this.isBorrowed = isBorrowed;
  }

  borrowBook() {
    this.isBorrowed = true;
    return this;
  }

  returnBook() {
    this.isBorrowed = false;
    return this;
  }

  getInfo() {
    return `${this.title} by ${this.author} - ${this.isBorrowed ? "" : "Not "}Borrowed`;
  }
}
const book = new Book("Harry Potter", "J.K. Rowling");
book.borrowBook();
console.log(book.getInfo());
book.returnBook();
console.log(book.getInfo());

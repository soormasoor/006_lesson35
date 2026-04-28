"use strict";
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  static isSameProduct(p1, p2) {
    return p1.name === p2.name && p1.price === p2.price;
  }
}

class ShoppingCart {
  constructor() {
    this.products = [];
  }

  addProduct(product) {
    if (!(product instanceof Product)) {
      throw new Error("product must be an instance of Product");
    }
    this.products.push(product);
    return this;
  }

  removeProduct(product) {
    if (!(product instanceof Product)) {
      throw new Error("product must be an instance of Product");
    }

    const idx = this.products.findIndex((p) =>
      Product.isSameProduct(p, product),
    );
    if (idx === -1) {
      throw new Error("No such product found in cart");
    }
    this.products.splice(idx, 1);
    return this;
  }

  calculateTotal() {
    return this.products.map((p) => p.price).reduce((sum, curr) => sum + curr);
  }

  showAllProducts() {
    return this.products.map((p) => p.name).join(", ");
  }
}

const milk = new Product("Milk", 2.99);
const bread = new Product("Bread", 0.99);
const coke = new Product("Coca Cola", 1.59);

const cart1 = new ShoppingCart();
cart1.addProduct(milk).addProduct(bread).addProduct(coke);

console.log(cart1.showAllProducts());
console.log(cart1.calculateTotal());

cart1.removeProduct(bread).addProduct(coke);

console.log(cart1.showAllProducts());
console.log(cart1.calculateTotal());

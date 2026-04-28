"use strict";

function isPositiveNumber(n) {
  return (typeof n === "number" && Number.isFinite(n)) || n > 0;
}

const deadError = new Error("Character is already dead");
const notCharacterError = new Error("enemy must be an instance of Character");

class Character {
  constructor(name) {
    this.name = name;
    this.damage = 10;
    this.health = 100;
    this.type = "human";
  }

  isAlive() {
    return this.health > 0;
  }

  takeDamage(amount) {
    if (!this.isAlive()) {
      throw deadError;
    }
    if (!isPositiveNumber(amount)) {
      throw new Error("Damage amount must be a positive number");
    }

    this.health = amount > this.health ? 0 : this.health - amount;
    return this;
  }

  attack(enemy) {
    if (!(enemy instanceof Character)) {
      throw notCharacterError;
    }
    if (!this.isAlive()) {
      throw deadError;
    }

    enemy.takeDamage(this.damage);
    return this;
  }
}

class Warrior extends Character {
  constructor(name) {
    super(name);
    this.damage = 20;
    this.health = 200;
    this.type = "warrior";
    this.isBerserk = false;
  }

  goBerserk() {
    this.isBerserk = true;
    this.health = 200;
    return this;
  }

  attack(enemy) {
    if (!(enemy instanceof Character)) {
      throw new Error("enemy must be an instance of Character");
    }
    if (!this.isAlive()) {
      throw deadError;
    }
    if (this.isBerserk) {
      enemy.takeDamage(this.damage * 5);
      this.isBerserk = false;
    } else {
      enemy.takeDamage(this.damage);
    }
    return this;
  }
}

class Mage extends Character {
  constructor(name) {
    super(name);
    this.damage = 10;
    this.health = 100;
    this.type = "mage";
    this.mana = 100;
  }

  static maxHP = {
    human: 100,
    warrior: 200,
    mage: 100,
    archer: 70,
  };

  heal(character) {
    if (!(character instanceof Character)) {
      throw notCharacterError;
    }
    if (!character.isAlive()) {
      throw deadError;
    }
    if (this.mana < 20) {
      throw new Error("Not enough mana to heal");
    }
    this.mana -= 20;
    character.health = Mage.maxHP[character.type];
    return this;
  }
}

class Archer extends Character {
  constructor(name) {
    super(name);
    this.health = 70;
    this.damage = 15;
    this.type = "archer";
  }

  takeDamage(amount) {
    if (!this.isAlive()) {
      throw deadError;
    }
    if (!isPositiveNumber(amount)) {
      throw new Error("Damage amount must be a positive number");
    }
    if (Math.random() < 0.5) {
      console.log(`${this.name} dodged the attack`);
      return this;
    }
    this.health = amount > this.health ? 0 : this.health - amount;
    return this;
  }
}

const defaultHuman = new Character("Human");
const warrior = new Warrior("Warrior");
const mage = new Mage("Mage");
const archer = new Archer("Archer");

console.log(defaultHuman.health);
console.log(defaultHuman.takeDamage(100).isAlive());
try {
  console.log(mage.heal(defaultHuman).mana);
} catch (e) {
  console.log(e.message);
}

console.log(defaultHuman.health);
defaultHuman.health = 1;
console.log(mage.heal(defaultHuman).mana);
console.log(defaultHuman.health);

console.log(archer.health);
warrior.attack(archer).goBerserk().attack(archer);
console.log(archer.health);

archer.health = 1;
mage.heal(archer);
console.log(archer.health);

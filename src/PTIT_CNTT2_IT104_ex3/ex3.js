"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Ten dong vat: ${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log("meo meo");
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("gau gau");
    }
}
const cat = new Cat("Meo Mun");
const dog = new Dog("Cho Vang");
cat.printName();
cat.makeNoise();
dog.printName();
dog.makeNoise();
//# sourceMappingURL=ex3.js.map
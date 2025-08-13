"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    speed;
    id;
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    speedUp() {
        this.speed += 5;
        console.log(`${this.name} tăng tốc lên ${this.speed} km/h`);
    }
    slowDown() {
        this.speed = Math.max(0, this.speed - 5);
        console.log(`${this.name} giảm tốc còn ${this.speed} km/h`);
    }
    showSpeed() {
        console.log(`Tốc độ hiện tại của ${this.name}: ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
    gear;
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
        console.log(`Name: ${this.name}`);
        console.log(`Speed: ${this.speed}`);
        console.log(`ID: ${this.id}`);
        console.log(`Gear: ${this.gear}`);
    }
}
const bike = new Bicycle("Xe đạp thể thao", 10, "BIKE001", 18);
bike.speedUp();
bike.slowDown();
bike.showSpeed();
bike.showInfo();
//# sourceMappingURL=ex2.js.map
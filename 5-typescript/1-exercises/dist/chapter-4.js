"use strict";
console.log("-------------------------------- Chapter 4 Tasks --------------------------------");
/* ------------------------------- Task 1 - Inheritance ------------------------------- */
// Create a Vehicle base class with brand and speed. Extend it with ElectricVehicle adding batteryRange and override a describe() method using super().
class Vehicle {
    brand;
    speed;
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
        this.brand = brand;
        this.speed = speed;
    }
    describe() {
        console.log(this.brand);
        console.log(this.speed);
    }
}
class ElectricVehicle extends Vehicle {
    batteryRange;
    constructor(brand, speed, batteryRange) {
        super(brand, speed);
        this.batteryRange = batteryRange;
        this.batteryRange = batteryRange;
    }
    describe() {
        super.describe();
        console.log(this.batteryRange);
    }
}
class Drone {
    fly() {
        return "Drone is flying";
    }
}
/* ----------------------------- Task 3 - Generic Function ----------------------------- */
// Write a generic function wrapInArray<T>(value: T): T[] that returns an array containing the single value. Test with a string and a number.
function wrapInArray(value) {
    return [value];
}
console.log(wrapInArray("h"));
console.log(wrapInArray(1));
const partialBook = {
    id: 1,
    title: "Title",
    author: "Author",
};
const pickBook = {
    id: 1,
};

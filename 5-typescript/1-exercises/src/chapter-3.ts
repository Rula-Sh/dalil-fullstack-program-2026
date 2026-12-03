console.log("-------------------------------- Chapter 3 Tasks --------------------------------");
/* ----------------------------- Task 1 - Array Pipeline ----------------------------- */
// Given [3, 7, 2, 9, 4, 6, 1, 8], use filterto keep numbers above 4, then map to double them, then log the result.

let numbers = [3, 7, 2, 9, 4, 6, 1, 8];
let result = numbers.filter((n) => n > 4).map((n) => n * 2);
console.log(result);

/* ------------------------------ Task 2 - Typed Object ------------------------------ */
// Define a type Employee with id, name, and department. Create two employees and log each one.

type Employee = {
  id: number;
  name: string;
  department: string;
};

let employee1: Employee = {
  id: 1,
  name: "Jakob",
  department: "Health",
};
let employee2: Employee = {
  id: 2,
  name: "Jack",
  department: "IT",
};

console.log(employee1);
console.log(employee2);

/* ------------------------- Task 3 - Function with Defaults ------------------------- */
// Write applyDiscount(price: number, discount: number = 10): number that returns the discounted price and log a few calls.

function applyDiscount(price: number, discount: number = 10): number {
  return price - (price * discount) / 100;
}
console.log(applyDiscount(100, 10));
console.log(applyDiscount(20, 2));
console.log(applyDiscount(37, 6));

/* ------------------------------- Task 4 - Mini Class ------------------------------- */
// Create a Rectangle class with width and height properties and an area() method. Instantiate it and log the area.

class Rectangle {
  public width: number;
  public height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  area() {
    return this.width * this.height;
  }
}

let rec1 = new Rectangle(10, 12);
let rec2 = new Rectangle(4, 3);

console.log(rec1.area());
console.log(rec2.area());

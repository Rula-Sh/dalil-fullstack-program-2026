console.log("-------------------------------- Chapter 4 Tasks --------------------------------");
/* ------------------------------- Task 1 - Inheritance ------------------------------- */
// Create a Vehicle base class with brand and speed. Extend it with ElectricVehicle adding batteryRange and override a describe() method using super().

class Vehicle {
  constructor(
    public brand: string,
    public speed: number,
  ) {
    this.brand = brand;
    this.speed = speed;
  }

  describe() {
    console.log(this.brand);
    console.log(this.speed);
  }
}

class ElectricVehicle extends Vehicle {
  constructor(
    brand: string,
    speed: number,
    public batteryRange: string,
  ) {
    super(brand, speed);
    this.batteryRange = batteryRange;
  }

  override describe() {
    super.describe();
    console.log(this.batteryRange);
  }
}

/* ----------------------------- Task 2 - Interface ----------------------------- */
// Define a Flyable interface with a fly(): string method. Create a Drone class that implements it.

interface Flyable {
  fly(): string;
}

class Drone implements Flyable {
  fly(): string {
    return "Drone is flying";
  }
}

/* ----------------------------- Task 3 - Generic Function ----------------------------- */
// Write a generic function wrapInArray<T>(value: T): T[] that returns an array containing the single value. Test with a string and a number.

function wrapInArray<T>(value: T): T[] {
  return [value];
}
console.log(wrapInArray("h"));
console.log(wrapInArray(1));

/* ----------------------------- Task 4 - Utility Types ----------------------------- */
// Define a Book interface, then create Partial<Book> and Pick<Book, "id"> objects.

interface Book {
  id: number;
  title: string;
  author: string;
  pages: number;
}

const partialBook: Partial<Book> = {
  id: 1,
  title: "Title",
  author: "Author",
};
const pickBook: Pick<Book, "id"> = {
  id: 1,
};

console.log("-------------------------------- Chapter 1 Tasks --------------------------------");
/* -------------------------------------- Task 1 -------------------------------------- */
// Declare variables for a product: name(string), price(number), inStock(boolean).
// Assign realistic values and log them.

function logProduct(name: string, price: number, inStock: boolean) {
  console.log(`Product: ${name}, ${price}, ${inStock}`);
}

logProduct("Phone", 110, false);

/* -------------------------------------- Task 2 -------------------------------------- */
// Create a tuple representing a coordinate pair [latitude, longitude] and log both values.

let coordinate: [string, string] = ["12312312", "45456213"];
console.log(coordinate[0], coordinate[1]);

/* -------------------------------------- Task 3 -------------------------------------- */
// Define a string enum OrderStatuswith values Placed, Shipped, and Delivered. Assign one to a variable and log it.

enum OrderStatuswith {
  Placed,
  Shipped,
  Delivered,
}

let deliveredStat = OrderStatuswith[2];
console.log(deliveredStat);

/* -------------------------------------- Task 4 -------------------------------------- */
// Write a function describe(id: number | string): void that logs whether the id is numeric or a string.

function describe(id: number | string): void {
  if (typeof id == "number") console.log("ID is a number");
  else console.log("ID is a string");
}

describe("1");
describe(1);
console.log("-------------------------------- Chapter 2 Tasks --------------------------------");
/* ----------------------------- Task 1 - Grade Evaluator ----------------------------- */
// Write a function getGrade(score: number): string that returns "A", "B", "C", "D", or "F" using an if else - if chain.

function getGrade(score: number): string {
  if (score >= 90) return "A";
  else if (score >= 80) return "B";
  else if (score >= 70) return "C";
  else if (score >= 60) return "D";
  else return "F";
}

/* -------------------------------- Task 2 - Day Type -------------------------------- */
// Use a switch statement to log "Weekday" for days 1–5 and "Weekend" for days 6–7, using intentional fall-through grouping.

function logDayType(day: number): void {
  switch (day) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
      console.log("Weekday");
      break;
    case 6:
    case 7:
      console.log("Weekend");
      break;
    default:
      console.log("Invalid day");
  }
}

/* ------------------------------- Task 3 - Sum of Odds ------------------------------- */
// Use a forloop and continue to sum all odd numbers from 1 to 20. Log the final sum.

let sum: number = 0;

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) continue;
  sum += i;
}

console.log(sum); // 100

/* -------------------------------- Task 4 - Shape Area ------------------------------- */
// Use a switch on a discriminated union of circle and square to return the area of any shape.

type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; width: number };

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2; // ** applies the power (^ is a binary bitwise XOR)
    case "square":
      return shape.width ** 2;
  }
}

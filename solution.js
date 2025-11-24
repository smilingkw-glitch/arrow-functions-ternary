// a) Arrow function that returns true if even, else false
const isEven = (n) => n % 2 === 0;

// b) Rewrite using ternary operator
const result = (marks) => marks >= 35 ? "Pass" : "Fail";

// c) Arrow function greet with default parameter
const greet = (name = "Guest") => console.log(`Hello, ${name}`);

// Test cases (optional, for verification)
console.log(isEven(4));      // true
console.log(isEven(7));      // false
console.log(result(40));     // "Pass"
console.log(result(20));     // "Fail"
greet("Alice");              // Hello, Alice
greet();                      // Hello, Guest

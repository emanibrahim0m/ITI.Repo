// # Day 1: Exercises

// Work in a file called `day1.js` and run it using an HTML page.

// Tasks 1–6 are for everyone. Tasks 7–8 are for when you finish early.

// ---

// ### Task 1: Predict, then run
console.log("task 1: \n"); 

// Write down what you _think_ each line prints. Then run it. For every one you got wrong, write a one-line comment explaining why.

// ```js
console.log(typeof "42");       // string
console.log(typeof 42);         //number
console.log(typeof null);       //object
console.log(typeof undefined);  //undefined
console.log(typeof []);         //object
console.log("7" + 3);           //73
console.log("7" - 3);           //4
console.log("7" * "3");         //21
console.log(true + 1);          //2
console.log(10 / "2");          //5
console.log("hello" * 2);       //NaN
console.log(5 == "5");          //true
console.log(5 === "5");         //false
// ```

// ---

// ### Task 2: About me
console.log("task 2: \n"); 

// Create variables for your first name, last name, age, city, and whether you're a student (boolean). Use `const` or `let`, whichever is appropriate. Print one sentence using a **template literal**:

// ```
// My name is Sara Ahmed, I'm 23 years old, I live in Alexandria, and student status: true.
// ```
const fName = "Sara", lName = "Ahmed", city = "Alexandria";
let age = 23, stat = true;
console.log(`My name is ${fName} ${lName}, I'm ${age} years old, I live in ${city}, and student status: ${stat}.`);


// ---

// ### Task 3: String surgery
console.log("task 3: \n"); 

// Given:

// ```js
const raw = "   javaSCRIPT is AWESOME   ";
// ```

// Produce and print each of these (each one starting from `raw`):

// 1. `"javascript is awesome"`: trimmed and lowercase
// 2. `"JAVASCRIPT IS AWESOME"`: trimmed and uppercase
// 3. The number of characters **after** trimming
// 4. `true`/`false`: does it contain the word `"is"`? (case-insensitive)
// 5. `"Javascript is awesome"`: only the first letter capitalized

let str = "Hello";
console.log(raw.trim().toLowerCase());
console.log(raw.trim().toUpperCase());
console.log(raw.trim().length);
console.log(raw.toLowerCase().includes(" is ")); 
console.log(raw.trim().toLowerCase().replace("j","J"));
// ---

// ### Task 4: Temperature converter
console.log("task 4: \n"); 

// Convert a Celsius temperature to Fahrenheit and Kelvin.

// - `F = C × 9/5 + 32`
// - `K = C + 273.15`

// Print the result with **one decimal place**:

// ```
// 25°C = 77.0°F = 298.1K
// ```

const c = 25, f = 77.05, k = 298.112;
console.log(`${c}°C = ${f.toFixed(1)}°F = ${k.toFixed(1)}k`);

// ---

// ### Task 5: Fix the bug
console.log("task 5: \n"); 

// This code should print `Total: 30`, but it prints something else. Find **two** different ways to fix it.

// ```js
const price = "10";
const quantity = "20";
// const total = price + quantity;
const total = parseInt(price) + parseInt(quantity);  // Number()
console.log(`Total: ${total}`);
// ```




// ---

// ### Task 6: Truthy or falsy?
console.log("task 6: \n"); 

// Without running anything, write `truthy` or `falsy` next to each value. Then check with `Boolean(value)`.

// ```js
console.log("truthy / falsy");
console.log(Boolean(0));            //falsy
console.log(Boolean("0"));          //truthy
console.log(Boolean(""));           // falsy       -- > empty string falsy
console.log(Boolean(" "));          // truthy
console.log(Boolean([]));           // truthy
console.log(Boolean({}));           // truthy
console.log(Boolean(null));         // falsy
console.log(Boolean(undefined));    // falsy
console.log(Boolean(NaN));          // falsy
console.log(Boolean(-1));           // truthy
console.log(Boolean("false"));      // truthy
console.log(Boolean(0n));           // falsy
// ```

// ---

// ### Task 7 (bonus): Seconds formatter
console.log("task 7: \n"); 

// Given a number of seconds, print it as `HH:MM:SS`, always with 2 digits per part.

// ```
// 3725  ->  "01:02:05"
// 59    ->  "00:00:59"
// 86399 ->  "23:59:59"
// ```

// Hint: `Math.floor`, `%`, and `padStart`.

let n = 3725;
let hours = Math.floor(n / 3600);
let minuts = Math.floor((n % 3600) / 60);
let seconds = n % 60;

console.log(`${String(hours).padStart(2, "0")}:${String(minuts).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`);


// ---

// ### Task 8 (bonus): Swap two variables
console.log("task 8: \n"); 

// ```js
// let a = 5;
// let b = 10;
// ```

// Swap them so `a` is `10` and `b` is `5`.

// 1. Using a temporary variable
// 2. **Without** a temporary variable, using arithmetic
// 3. In one line (hint: destructuring, which you'll learn on Day 3, but try to look it up)

let a = 5, b = 10;
console.log(`1\\ a: ${a}, - b: ${b} \n`);

let tmp = a;  a = b;  b = tmp;
console.log(`2\\ a: ${a}, - b: ${b} \n`);

a = a+b; b = a-b;  a = a-b;
console.log(`3\\ a: ${a}, - b: ${b} \n`);

[a,b] = [b,a];
console.log(`4\\ a: ${a}, - b: ${b} \n`);

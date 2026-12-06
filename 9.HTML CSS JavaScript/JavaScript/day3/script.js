// # Day 2: Exercises

// Write each solution as a function that returns a value, rather than logging inside it. Then call the function and log the result outside.

// Tasks 1 to 6 are for everyone. 7 to 10 are bonus.

// ---

// ### Task 1: FizzBuzz
console.log("task 1: \n"); 

// The classic. Print the numbers from 1 to 100, except:

// - multiples of 3 print `"Fizz"`
// - multiples of 5 print `"Buzz"`
// - multiples of both print `"FizzBuzz"`

// Once that works, turn it into a function `fizzBuzz(n)` that returns the right string for one number.

function fizzBuzz(n)
{
    let str = "";
	for(let i = 1; i <= n; i++)
	{
        if (!(i % 15)) str += " FizzBuzz ";
        else if (!(i % 3)) str += " Fizz ";
        else if (!(i % 5)) str += " Buzz ";
		else str += ` ${i} `;
	}
    return str;
}
console.log(fizzBuzz(19));

function fizzBuzzTwo(n) {
    if (n % 15 === 0) return "FizzBuzz";
    if (n % 3 === 0) return "Fizz"; 
    if (n % 5 === 0) return "Buzz";
    return String(n);
}

// ---

// ### Task 2: Grade calculator
console.log("task 2: \n"); 

// Write `getGrade(score)`:

// | Score                                         | Grade             |
// | --------------------------------------------- | ----------------- |
// | 90-100                                        | A                 |
// | 80-89                                         | B                 |
// | 70-79                                         | C                 |
// | 60-69                                         | D                 |
// | 0-59                                          | F                 |
// | anything else (negative, over 100, not a number) | `"Invalid score"` |

// Handle the invalid cases with guard clauses at the top.

function getGrade(score) {
	if (score > 100 || score < 0 || typeof score !== "number" || Number.isNaN(score)) return "Invalid score";
	if (score >= 90) return "A";
	if (score >= 80) return "B";
	if (score >= 70) return "C";
	if (score >= 60) return "D";
	return "F";
}

console.log(getGrade(1000)); 
console.log(getGrade(10)); 

// ---

// ### Task 3: Day name
console.log("task 3: \n"); 

// 1. Write `getDayName(n)`. It takes 0 to 6 and returns `"Sunday"` through `"Saturday"`, using a `switch`. Anything else gives `"Invalid day"`.
// 2. Write `isWeekend(n)`. In Egypt the weekend is Friday (`5`) and Saturday (`6`). Use a `switch` where two cases share one `return`, so the fall-through is on purpose this time.
// 3. Now write `isWeekend` again as a one-line arrow function with `||`. Which version do you like better, and why?

// (Tomorrow, once you know arrays and objects, `getDayName` shrinks to one short line.)


function getDayName(n) {
	switch (n){
	case 0: return "sat";
	case 1: return "sun";
	case 2: return "mon";
	case 3: return "tue";
	case 4: return "wed";
	case 5: return "thu";
	case 6: return "fri";
	default: return "Invalid day";	
	}
}

function isWeekend(n) {
	switch (n){
	case 5:
	case 6: return "Weekend";	
	default: return "Not a Weekend";	
	}
}

const isWeekendTwo = n => n == 5 || n == 6;   // shorter lines

console.log(getDayName(4)); 
console.log(isWeekend(4)); 
console.log(isWeekendTwo(4)); 




// ---

// ### Task 4: Defaults done right
console.log("task 4: \n"); 

// Write `describeUser(name, age, isAdmin)`, which returns a string like:

// ```
// Ali, 25 years old, admin: false
// ```

// Defaults: `name` is `"Anonymous"`, `age` is `18`, `isAdmin` is `false`.

// Then think about this: if you'd used `||` for the defaults instead of default parameters (or `??`), what would `describeUser("Ali", 0)` give you? Why is that a bug?


function describeUser(name = "Anonymous", age = 18, isAdmin = false)
{
return `${name}, ${age} years old, admin: ${isAdmin}`
}

function describeUserTwo(name, age, isAdmin)
{
    return `${name ?? "Anonymous"}, ${age ?? 18} years old, admin: ${isAdmin ?? false}`
}

// || would give logical bug (0 age would turn to 18) in isAdmin (undifined and false)
// ?? only replace null and undefined keeping 0 and false

console.log(describeUser("Sara", 25, true)); 
console.log(describeUser()); 
console.log(describeUserTwo("Sara", 7, true)); 
console.log(describeUserTwo()); 




// ---

// ### Task 5: Sum and average of a range
console.log("task 5: \n"); 

// 1. Write `sumRange(from, to)`. It returns the sum of every whole number from `from` to `to`, both included. Use a loop.
// 2. Add a guard clause: if `from > to`, return `null`.
// 3. Write `averageRange(from, to)`, which calls `sumRange` instead of repeating the loop.

// ```js
// sumRange(1, 10);     // 55
// sumRange(5, 5);      // 5
// sumRange(10, 1);     // null
// averageRange(1, 10); // 5.5
// ```

// (On Day 3 you'll write `stats(...numbers)`, which works for any list of numbers.)

function sumRange(from, to) {
	if (from > to) return null;

	let sum = 0;
	for (let i = from; i <= to; i++) {
		sum += i;
	}
	return sum; 
}


function averageRange(from, to) {
    const sum = sumRange(from, to);
    if (sum === null) return null;
    const n = to - from + 1;
	return sum / n;
}

console.log(sumRange(1, 10)); 
console.log(sumRange(10, 1)); 
console.log(averageRange(10, 1)); 



// ---

// ### Task 6: Multiplication table
console.log("task 6: \n"); 

// Write `multiplicationTable(n)`. It returns a string with the table for `n`, from 1 to 10:

// ```
// 7 x 1 = 7
// 7 x 2 = 14
// ...
// 7 x 10 = 70
// ```

// If you have time, print the whole 1-10 table as a grid with nested loops.

function multiplicationTable(n) {
	let str = "";
	for (let i = 1; i <= 10; i++)
    {
        str += `// ${i} x ${n} = ${i * n} //`;
        str += " ";
    }
	return str;
}

console.log(multiplicationTable(1)); 

function multiplicationTableTwo(n) {
	let str = "";
	for (let i = 1; i <= n; i++)
	{
		for (let j = 1; j <= n; j++)
		{	
			str += (i * j);
            str += " ";
		}
		str += "\n";
	}
	return str;
}

console.log(multiplicationTableTwo(1)); 


// ---

// ### Task 7 (bonus): Prime checker
console.log("task 7: \n"); 

// `isPrime(n)` returns `true` if `n` is prime, meaning it's greater than 1 and only divisible by 1 and itself.

// Hint: you only need to try divisors up to `Math.sqrt(n)`. Can you work out why?

// Then write `primesUpTo(n)`, which returns a string of all the primes up to `n`, separated by commas:

// ```js
// primesUpTo(20); // "2, 3, 5, 7, 11, 13, 17, 19"
// ```

// Hint: only add `", "` in front of a number if the string already has something in it.



// ---

// ### Task 8 (bonus): Reverse a string, check palindromes
console.log("task 8: \n"); 

// 1. `reverse(str)` with a loop. No `split`/`reverse`/`join`; the point is the loop practice.
// 2. `isPalindrome(str)`, ignoring case and spaces:

// ```js
// isPalindrome("Racecar");                     // true
// isPalindrome("A man a plan a canal Panama"); // true
// isPalindrome("hello");                       // false
// ```

function reverse(str) {
    let nStr = "";

    for (let i = str.length - 1; i >= 0; i--)
    {
        nStr += str[i];
    }
    return nStr;
}

function isPalindrome(str) {
    str = str.toLowerCase().replaceAll(" ", "");
    for (let i = 0; i < Math.floor(str.length / 2); i++)
    {
        if (str[i] != str[str.length - i - 1])
            return false;
    }
    return true;
}

// ---

// ### Task 9 (bonus): Count vowels
console.log("task 9: \n"); 

// `countVowels(str)` returns how many vowels (a, e, i, o, u) are in a string, ignoring case.

const str = "Stringaeiou";
function countVowels(str) {
    let count = 0;
    for (const char of str) {
        if (char.toLowerCase() == "a" ||char.toLowerCase() == "e" ||char.toLowerCase() == "o" ||char.toLowerCase() == "u" ||char.toLowerCase() == "i")
            count++;
    }
    return count;
}

console.log(countVowels(str));


// ---

// ### Task 10 (bonus): Password strength
console.log("task 10: \n"); 

// `checkPassword(pw)` returns `"weak"`, `"medium"` or `"strong"`:

// - weak: shorter than 8 characters
// - medium: 8 or more characters, but missing either a digit or an uppercase letter
// - strong: 8 or more characters, with at least one digit and at least one uppercase letter

// Hint: loop over the characters. `char >= "0" && char <= "9"` tells you whether a character is a digit.

const passWd = "JBfus25430@%da";
function checkPassword(pw) {
    if (pw.length < 8) return "Weak.";
    let hasDigit = false, hasUpperCase = false;
    for (const char of pw)
    {
        if (char >= "0" && char <= "9")
            hasDigit = true;
        if (char >= "A" && char <= "Z")
            hasUpperCase = true;
    }
    if (hasUpperCase && hasDigit)
        return "Strong."
    return "Medium";
}

// ---

// ## Homework: Guess the Number

// Build it in the browser with `prompt` and `alert`:

// 1. The computer picks a random whole number from 1 to 100.
// 2. Keep asking the user to guess until they get it.
// 3. After each guess, tell them "Too high" or "Too low".
// 4. If they press Cancel, end the game politely.
// 5. If they type something that isn't a number, ignore it and don't count it as an attempt.
// 6. When they win: `"Correct! You got it in 7 attempts."`
// 7. Extra: limit them to 10 attempts, then reveal the number.


const random = Math.floor(Math.random() * 100) + 1;

// Number
let a = 23;
let b = 4545.5745;
// let c = b.toFixed(1);
// console.log(typeof c);

console.log(b.toPrecision(6));
console.log(b.toString());



console.log("hello" / 2);    // NaN
console.log(Math.sqrt(-1));  // NaN
console.log(typeof NaN);     // "number"


console.log(NaN === NaN); // false


isNaN("blue");       // true (coerces "blue" to NaN)
Number.isNaN("blue"); // false (it's a string, not NaN)

let result = 0 / 0; // result is NaN
isNaN(result);       // true
Number.isNaN(result); // true





let num = 255;
console.log(num.toString());    // "255" (base 10 - default)
console.log(num.toString(16));  // "ff"  (base 16 - hexadecimal)
console.log(num.toString(2));   // "11111111" (base 2 - binary)





// .toFixed(digits): Formats a number to a fixed number of decimal places and returns a string. Useful for formatting currency.
let price = 19.991234;
console.log(price.toFixed(2)); // "19.99"






//  The Math Object
console.log(Math.round(4.7)); // 5
console.log(Math.floor(4.7)); // 4
console.log(Math.ceil(4.2));  // 5

console.log(Math.max(10, -5, 100, 0)); // 100

// To get a random integer between 1 and 10 (inclusive):
let randomInt = Math.floor(Math.random() * 10) + 1;






//  Scale up the range.
Math.floor(Math.random() * 10);
Math.floor(Math.random() * 10) + 1;







// The General-Purpose Function


/**
 * Generates a random integer between a minimum and maximum value (inclusive).
 * @param {number} min The minimum possible value.
 * @param {number} max The maximum possible value.
 * @returns {number} A random integer within the range.
 */
function getRandomInt(min, max) {
  // 1. Calculate the number of possible outcomes (the size of our range).
  const range = max - min + 1;

  // 2. Scale up Math.random() to create a float in the range [0, range).
  const scaled = Math.random() * range;

  // 3. Round down to get an integer in the range [0, range-1].
  const floored = Math.floor(scaled);

  // 4. Shift the range up to [min, max] by adding the minimum value.
  const result = floored + min;

  return result;
}





// Example usage:
console.log("Random number between 1 and 10:", getRandomInt(1, 10));
console.log("Random number between 50 and 100:", getRandomInt(50, 100));
console.log("Random dice roll (1 to 6):", getRandomInt(1, 6));

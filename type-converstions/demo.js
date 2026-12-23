let value = true;

console.log(typeof value);

value = String(value);

console.log(typeof value);

//String conversion is mostly obvious. A false becomes "false", null becomes "null", etc.


/**
 * 
 * 
 * Numeric Conversion
Numeric conversion in mathematical functions and expressions happens automatically.

For example, when division / is applied to non-numbers:
 */

console.log("6" / "2"); // 3, strings are converted to numbers

//We can also use the Number(value) function to explicitly convert a value to a number:

let str = "123";
let num = Number(str);

console.log(typeof num); // number

/**
 * 
 * Undefuned becomes NaN when converted to a number, while null becomes 0:
 * Null becomes 0 when converted to a number, while undefined becomes NaN:
 * true and false become 1 and 0.
 * string becomes number if it looks like a number, otherwise it becomes NaN.
 */
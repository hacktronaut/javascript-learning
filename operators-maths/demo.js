//Unary, Binary and Operand
// 5 * 2 , 5 and 2 are left and riht operand and * is operator


let x = 1;

x = -x;

console.log(x); // -1, unary negation was applied

console.log(5 % 2)  // 1, remainder of 5 divided by 2


// exponentiation operator a ** b raises a to the power of b, e.g. 2 ** 4 = 16.

console.log( 2 ** 4) // 16, 2 to the power of 4
console.log ( 4 ** (1/2)) // 2, square root of 4

//string concatenation operator (+) concatenates two strings

let str1 = "Hello";
let str2 = "World";

console.log(str1 + " " + str2); // Hello World


console.log("1" + 2); // "12", string concatenation
console.log(2 + "1"); // "21", string concatenation 

console.log(2 + 2 + "1"); // "41", left-to-right evaluation
console.log("1" + 2 + 2); // "122", left-to-right evaluation    

//Numeric conversion, unary plus (+) converts its operand to a number

let myX = 1;
console.log(+myX);

//Unary opertors coverts the non number operand to number

console.log(+true);
console.log(+false);
console.log(+""); // 0, empty string becomes 0
console.log(+null);
console.log(+undefined);

//It actually does the same thing as Number(...), but is shorter.

let apples = "2";
let oranges = "3";

console.log(+apples + +oranges); // 5, converts both operands to numbers and sums them


value = 2;
let c = value++; // c = 2, value becomes 3
console.log(c);
console.log(value);
let d = ++value; // value becomes 4, d = 4
console.log(d);
console.log(value);

/**
 * Comma operator allows us to evaluate multiple expressions, but returns the value of the last one.
 */

let a = (1 + 2, 3 + 4);
console.log(a); // 7, the result of (1 + 2) is discarded


a  = "1";
b = "2";

console.log(+a + +b); // 3, unary plus converts the strings to numbers  
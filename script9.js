
// Q9. SCOPE COMPARISON
// Scope determines where a variable can be accessed in JavaScript.

// There are two important types of scope:
// 1. Function Scope
// 2. Block Scope


// --------------------------------------------------
// 1. FUNCTION SCOPE
// --------------------------------------------------

function scope() {

    let l = 10;
    var k = 9;
    const c = 2;

    console.log(l); // Output: 10
    console.log(k); // Output: 9
    console.log(c); // Output: 2

}

// Calling the function
scope();

// Accessing variables outside the function

// console.log(l); // ReferenceError: l is not defined
// console.log(k); // ReferenceError: k is not defined
// console.log(c); // ReferenceError: c is not defined

// Explanation:
// Variables declared inside a function cannot be accessed
// outside that function.
// var is function-scoped.
// let and const are block-scoped, but are also restricted
// to the function in which they are declared.


// --------------------------------------------------
// 2. BLOCK SCOPE
// --------------------------------------------------

{
    let a = 10;
    var b = 20;
    const d = 30;

    console.log(a); // Output: 10
    console.log(b); // Output: 20
    console.log(d); // Output: 30

}

// Accessing variables outside the block

// console.log(a); // ReferenceError: a is not defined

console.log(b);    // Output: 20

// console.log(d); // ReferenceError: d is not defined

// Explanation:
// A block is created using curly braces { }.
// let and const are block-scoped.
// Therefore, they cannot be accessed outside the block.
// var is not block-scoped, so it can be accessed outside
// the block, provided it is not inside a function.


// --------------------------------------------------
// 3. SCOPE IN CONDITIONAL STATEMENTS
// --------------------------------------------------

if (true) {

    var x = 100;
    let y = 200;
    const z = 300;

    console.log(x); // Output: 100
    console.log(y); // Output: 200
    console.log(z); // Output: 300

}

// Accessing variables outside the if block

console.log(x); // Output: 100

// console.log(y); // ReferenceError: y is not defined
// console.log(z); // ReferenceError: z is not defined

// Explanation:
// The if statement creates a block.
// var ignores block scope and remains accessible outside.
// let and const cannot be accessed outside the if block.


// --------------------------------------------------
// 4. SCOPE IN LOOPS USING VAR
// --------------------------------------------------

for (var i = 0; i < 3; i++) {

    console.log(i);

}

// Output:
// 0
// 1
// 2

console.log("Outside loop:", i); // Output: 3

// Explanation:
// var is not block-scoped.
// Therefore, the variable i can be accessed outside the loop.


// --------------------------------------------------
// 5. SCOPE IN LOOPS USING LET
// --------------------------------------------------

for (let j = 0; j < 3; j++) {

    console.log(j);

}

// Output:
// 0
// 1
// 2

// console.log(j); // ReferenceError: j is not defined

// Explanation:
// let is block-scoped.
// The variable j exists only inside the for loop.
// Therefore, it cannot be accessed outside the loop.


// --------------------------------------------------
// 6. SCOPE IN LOOPS USING CONST
// --------------------------------------------------

for (let m = 0; m < 3; m++) {

    const message = "Hello JavaScript";

    console.log(message);

}

// Output:
// Hello JavaScript
// Hello JavaScript
// Hello JavaScript

// console.log(message); // ReferenceError

// Explanation:
// const is block-scoped.
// The variable message exists only inside the loop block.
// Therefore, it cannot be accessed outside the loop.


// --------------------------------------------------
// FINAL CONCLUSION
// --------------------------------------------------

// var   -> Function Scoped (not block-scoped)
// let   -> Block Scoped
// const -> Block Scoped

// Function Scope:
// Variables declared inside a function cannot be accessed
// outside that function.

// Block Scope:
// Variables declared using let and const inside { }
// cannot be accessed outside that block.

// var ignores block scope but respects function scope.

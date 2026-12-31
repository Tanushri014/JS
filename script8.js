
// HOISTING
// Hoisting is JavaScript's behaviour of processing variable and
// function declarations before executing the code.
// It allows certain variables and functions to be accessed
// before their actual declaration, depending on their type.


// 1. HOISTING WITH VAR

console.log(k);  // Output: undefined

var k = 10;

console.log(k);  // Output: 10

// Explanation:
// var declarations are hoisted to the top of their scope.
// Only the declaration is hoisted, not the initialization.
// JavaScript internally treats the above code approximately as:
//
// var k;
// console.log(k);  // undefined
// k = 10;
// console.log(k);  // 10
//
// var is automatically initialized with undefined during hoisting.


// Another example of var hoisting

var j;

console.log(j);  // Output: undefined

j = 9;

console.log(j);  // Output: 9

// Explanation:
// The variable j is declared but not initialized.
// Therefore, its default value is undefined.
// After assigning 9, it returns 9.


// 2. HOISTING WITH LET

// console.log(l); 
// Output if uncommented: ReferenceError
// Cannot access 'l' before initialization.

let l = 10;

console.log(l);  // Output: 10

// Explanation:
// let declarations are also hoisted.
// However, they are not initialized with undefined.
// They remain in the Temporal Dead Zone (TDZ)
// until the declaration is executed.
// Accessing them before initialization causes a ReferenceError.


// 3. HOISTING WITH CONST

// console.log(c);
// Output if uncommented: ReferenceError
// Cannot access 'c' before initialization.

const c = 10;

console.log(c);  // Output: 10

// Explanation:
// const declarations are also hoisted.
// Like let, they remain in the Temporal Dead Zone (TDZ)
// until they are initialized.
// const must be initialized during declaration.
// Accessing it before initialization causes a ReferenceError.


// 4. HOISTING WITH FUNCTION DECLARATION

// console.log(add(2, 3));
// Output if uncommented: 5

function add(a, b) {
    console.log(a + b);
}

// Explanation:
// Function declarations are completely hoisted.
// Both the function name and its definition are available
// before the actual function declaration.
// Therefore, we can call a function before its declaration.


// 5. HOISTING WITH FUNCTION EXPRESSION

// console.log(ans);
// Output if uncommented: ReferenceError
// Cannot access 'ans' before initialization.

let ans = function add(a, b) {
    return a + b;
};

console.log(ans); 
// Output: [Function: add]

// To execute the function:
console.log(ans(2, 3));  // Output: 5

// Explanation:
// A function expression is assigned to a variable.
// Here, the variable ans is declared using let.
// Therefore, it follows the hoisting behaviour of let.
// The variable ans remains in the Temporal Dead Zone
// until its initialization.
// After initialization, the function can be executed.

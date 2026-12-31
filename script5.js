// Q5. Functions Practice

// 1. Function declaration
function add(a, b) {
  return a + b;
}
function largest(a, b) {
  return a > b ? a : b;
}
function square(n) {
  return n * n;
}

// 2. Function expression
const addExp = function (a, b) {
  return a + b;
};
const largestExp = function (a, b) {
  return a > b ? a : b;
};
const squareExp = function (n) {
  return n * n;
};

// 3. Arrow function
const addArrow = (a, b) => a + b;
const largestArrow = (a, b) => (a > b ? a : b);
const squareArrow = n => n * n;

console.log("Declaration:", add(5, 3), largest(5, 3), square(5));
console.log("Expression:", addExp(5, 3), largestExp(5, 3), squareExp(5));
console.log("Arrow:", addArrow(5, 3), largestArrow(5, 3), squareArrow(5));

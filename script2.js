// 1. Redeclaration
var a = 1;
var a = 2;                 // allowed
console.log("var redeclared:", a);

let b = 1;
// let b = 2;              // SyntaxError

const c = 1;
// const c = 2;            // SyntaxError

// 2. Reassignment
a = 10;                    // allowed
b = 20;                    // allowed
console.log("reassigned:", a, b);

try {
  c = 30;                  // not allowed
} catch (e) {
  console.log("const reassign:", e.name);
}

// 3. Access outside a block
{
  var x = "var";
  let y = "let";
  const z = "const";
}
console.log("outside block:", x);
console.log("y is", typeof y);   // undefined: not visible here
console.log("z is", typeof z);   // undefined: not visible here

// 4. Using before declaration (hoisting)
console.log("early var:", early);
var early = 5;

try {
  console.log(later);
  let later = 5;
} catch (e) {
  console.log("early let:", e.name);
}

try {
  console.log(pi);
  const pi = 3.14;
} catch (e) {
  console.log("early const:", e.name);
}

let str = "string";
let num = 9;
let bool = true;
let undef;
let empty = null;
let big = 12345678901234567890n;
let sym = Symbol("id");
let obj = { name: "radha", age: 20 };
let arr = [1, 2, 3];
function hello() {
  console.log("hello");
}

console.log("String:", str, "->", typeof str);
console.log("Number:", num, "->", typeof num);
console.log("Boolean:", bool, "->", typeof bool);
console.log("Undefined:", undef, "->", typeof undef);
console.log("Null:", empty, "->", typeof empty);
console.log("BigInt:", big, "->", typeof big);
console.log("Symbol:", sym, "->", typeof sym);
console.log("Object:", obj, "->", typeof obj);
console.log("Array:", arr, "->", typeof arr, "| isArray:", Array.isArray(arr));
console.log("Function:", hello, "->", typeof hello);

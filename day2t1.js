// Q1. Array Basics
// Create an array containing the names of 10 programming languages.
// Perform the following operations:
// ●	Display the first and last elements.
// ●	Add a new language using push().
// ●	Remove the last language using pop().
// ●	Add a language at the beginning using unshift().
// ●	Remove the first language using shift().

// Creating an array of 10 programming languages
let arr = ["Java", "Python", "JavaScript", "C", "C++", "C#", "PHP", "Ruby", "SQL", "Go"];

// Display the original array
console.log("Original Array:", arr);

// Display first and last elements
console.log("First Element:", arr[0]);
console.log("Last Element:", arr[arr.length - 1]);

// Add a language at the end
console.log("Push:", arr.push("Kotlin"));
console.log(arr);

// Remove the last language
console.log("Pop:", arr.pop());
console.log(arr);

// Add a language at the beginning
console.log("Unshift:", arr.unshift("Swift"));
console.log(arr);

// Remove the first language
console.log("Shift:", arr.shift());
console.log(arr);

// Q3. Array Iteration
// Given an array of student marks, use:
// ●	forEach() to display all marks.
// ●	map() to add 5 grace marks.
// ●	filter() to display marks greater than 50.
// ●	reduce() to calculate the total marks.
// ●	find() to locate the first mark above 90.
// ●	some() to check if any student failed.
// ●	every() to verify whether all students passed.


let arr = [100, 23, 32, 47, 55, 69, 77, 83, 94];

// 1. forEach() - Display all marks
arr.forEach((n) => console.log(n));

// 2. map() - Add 5 grace marks
let graceMarks = arr.map((n) => n + 5);
console.log("Grace Marks:", graceMarks);

// 3. filter() - Display marks greater than 50
let above50 = arr.filter((n) => n > 50);
console.log("Marks Above 50:", above50);

// 4. reduce() - Calculate total marks
let total = arr.reduce((sum, n) => sum + n, 0);
console.log("Total Marks:", total);

// 5. find() - Locate the first mark above 90
let firstAbove90 = arr.find((n) => n > 90);
console.log("First Mark Above 90:", firstAbove90);

// 6. some() - Check if any student failed
let failed = arr.some((n) => n < 35);
console.log("Any Student Failed:", failed);

// 7. every() - Verify whether all students passed
let allPassed = arr.every((n) => n >= 35);
console.log("All Students Passed:", allPassed);
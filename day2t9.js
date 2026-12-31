// Creating an array of five student objects

let students = [
    { Roll_Number: 1, Name: "Ravi", Department: "CSE", Percentage: 85 },
    { Roll_Number: 2, Name: "Priya", Department: "IT", Percentage: 92 },
    { Roll_Number: 3, Name: "Amit", Department: "ENTC", Percentage: 68 },
    { Roll_Number: 4, Name: "Sneha", Department: "CSE", Percentage: 78 },
    { Roll_Number: 5, Name: "Rahul", Department: "Mechanical", Percentage: 55 }
];


// 1. Display all student names

let names = students.map((s) => s.Name);

console.log("Student Names:", names);


// 2. Display students scoring more than 75%

let above75 = students.filter((s) => s.Percentage > 75);

console.log("Students Scoring Above 75%:", above75);


// 3. Sort students by percentage in descending order

let sortedStudents = [...students].sort((a, b) => b.Percentage - a.Percentage);

console.log("Students Sorted by Percentage:", sortedStudents);


// 4. Find the topper

let topper = students.reduce((top, s) =>
    s.Percentage > top.Percentage ? s : top
);

console.log("Class Topper:", topper);


// 5. Calculate average percentage

let total = students.reduce((sum, s) => sum + s.Percentage, 0);

let average = total / students.length;

console.log("Average Percentage:", average);
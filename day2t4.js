const Student = {
    Roll_Number: 1,
    name: "Ravi",
    age: 30,
    department: "CSE",
    cgpa: 9.8
};

// 1. Display all keys
console.log("Keys:", Object.keys(Student));

// 2. Display all values
console.log("Values:", Object.values(Student));

// 3. Display all key-value pairs
console.log("Entries:", Object.entries(Student));

// 4. Check whether department property exists
console.log("Department Exists:", "department" in Student);

// 5. Add a new property called city
Student.city = "Pune";

console.log("Updated Student Object:", Student);
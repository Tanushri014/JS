// Creating an array of five employee objects

let employees = [
    { empId: 1, Name: "Shyam", Department: "IT", salary: 75000 },
    { empId: 2, Name: "Ravi", Department: "HR", salary: 45000 },
    { empId: 3, Name: "Priya", Department: "Support", salary: 56000 },
    { empId: 4, Name: "Amit", Department: "Development", salary: 50000 },
    { empId: 5, Name: "Sneha", Department: "Testing", salary: 30000 }
];

// 1. map() - Increase each employee's salary by 10%

let updatedSalary = employees.map((emp) => ({
    ...emp,
    salary: emp.salary + emp.salary * 10 / 100
}));

console.log("Employees After 10% Increment:");
console.log(updatedSalary);


// 2. filter() - Display employees earning more than 50,000

let highSalary = employees.filter((emp) => emp.salary > 50000);

console.log("Employees Earning More Than 50000:");
console.log(highSalary);


// 3. reduce() - Calculate total salary expenditure

let totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);

console.log("Total Salary Expenditure:", totalSalary);
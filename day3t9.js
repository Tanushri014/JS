// Traditional Function
function add(a, b) {
    return a + b;
}

console.log("Traditional Function:", add(10, 20));


// Arrow Function
// Arrow functions provide shorter function syntax.

let sum = (a, b) => {
    return a + b;
};

console.log("Arrow Function:", sum(10, 20));


// Shorter Arrow Function
// If there is only one return statement,
// we can omit curly braces and return keyword.

let multiply = (a, b) => a * b;

console.log("Multiplication:", multiply(5, 4));

let name = "Tanushri";
let age = 21;
let course = "Full Stack Development";

// Template literals use backticks and ${} 
// to insert variables inside strings.

let message = `My name is ${name}.
I am ${age} years old.
I am learning ${course}.`;

console.log(message);

let colors = ["Red", "Green", "Blue"];

// Extracting array values into variables.

let [first, second, third] = colors;

console.log(first);
console.log(second);
console.log(third);


let studentdemo = {
    name: "Rahul",
    age: 22,
    department: "CSE"
};

// Extracting object properties into variables.

let {stname, stage, department} = studentdemo;

console.log(stname);
console.log(stage);
console.log(department);


let arr1 = [10, 20, 30];

let arr2 = [40, 50, 60];

// Spread operator expands array elements
// and combines two arrays.

let result = [...arr1, ...arr2];

console.log(result);


let student = {
    name: "Rahul",
    age: 22
};

// Copying object properties using spread operator.

let newStudent = {
    ...student,
    department: "CSE"
};

console.log(newStudent);


// Rest parameter collects all arguments into an array.

function calculateTotal(...numbers) {

    let total = 0;

    for (let num of numbers) {
        total += num;
    }

    return total;
}

console.log(calculateTotal(10, 20, 30));

console.log(calculateTotal(10, 20, 30, 40, 50));


// Default value is assigned to the parameter.
// If no argument is passed, the default value is used.

function greet(name = "Guest") {

    console.log(`Hello ${name}!`);
}

greet("Tanushri");

greet();


// Creating a class named Student.

class Student {

    // Constructor initializes object properties.

    constructor(name, age, department) {

        this.name = name;
        this.age = age;
        this.department = department;

    }

    // Method to display student details.

    displayDetails() {

        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
        console.log(`Department: ${this.department}`);

    }

}

// Creating an object of Student class.

let student1 = new Student("Tanushri", 21, "ENTC");

let student2 = new Student("Rahul", 22, "CSE");


// Calling class methods.

student1.displayDetails();

console.log("----------------");

student2.displayDetails();



// Exporting functions so they can be used
// in another JavaScript file.

export function add(a, b) {

    return a + b;

}

export function subtract(a, b) {

    return a - b;

}

export function multiply(a, b) {

    return a * b;

}
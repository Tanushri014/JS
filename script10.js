
// Taking input from the user

let name = prompt("Enter your Name:");

let Roll = prompt("Enter your Roll No:");

// Converting prompt values into numbers using Number()

let Math = Number(prompt("Enter your Marks For Math:"));
let Science = Number(prompt("Enter your Marks For Science:"));
let Chemistry = Number(prompt("Enter your Marks For Chemistry:"));
let Physics = Number(prompt("Enter your Marks For Physics:"));
let Biology = Number(prompt("Enter your Marks For Biology:"));


// 1. FUNCTION TO CALCULATE TOTAL MARKS

function total_marks(Math, Science, Chemistry, Physics, Biology) {

    const total = Math + Science + Chemistry + Physics + Biology;

    return total;
}

// Calling total_marks() function

const ans = total_marks(Math, Science, Chemistry, Physics, Biology);


// 2. FUNCTION TO CALCULATE AVERAGE MARKS

function average_marks(total, no_of_sub) {

    const avg = total / no_of_sub;

    return avg;
}

// Calling average_marks() function

const final_avg = average_marks(ans, 5);


// 3. FUNCTION TO DETERMINE GRADE

function grade(avg_marks) {

    if (avg_marks >= 90 && avg_marks <= 100) {
        return "A Grade";
    }

    else if (avg_marks >= 80) {
        return "B Grade";
    }

    else if (avg_marks >= 70) {
        return "C Grade";
    }

    else if (avg_marks >= 60) {
        return "D Grade";
    }

    else {
        return "F Grade";
    }
}

// Calling grade() function

const final_grade = grade(final_avg);


// 4. FUNCTION TO DISPLAY FINAL RESULT

function display_result(name, Roll, total, avg, grade) {

    console.log(`
    -------- STUDENT RESULT --------

    Student Name : ${name}
    Roll Number  : ${Roll}

    Total Marks  : ${total}/500
    Average      : ${avg}
    Grade        : ${grade}

    --------------------------------
    `);
}

// Calling display_result() function

display_result(name, Roll, ans, final_avg, final_grade);

let arr = [
    {rollNo:1, Name:"Ravi", Course:"CSE", Age:20, Math:80, Physics:50, Biology:40, English:97, Marathi:80},
    {rollNo:2, Name:"Savi", Course:"CSE", Age:25, Math:50, Physics:60, Biology:60, English:47, Marathi:60},
    {rollNo:3, Name:"Mahi", Course:"MECH", Age:24, Math:40, Physics:40, Biology:50, English:67, Marathi:50},
    {rollNo:4, Name:"Mani", Course:"ECE", Age:22, Math:30, Physics:10, Biology:20, English:37, Marathi:40}
];

// 1. Add Student
function addStudent(rollNo, Name, Course, Age, Math, Physics, Biology, English, Marathi) {

    arr.push({
        rollNo, Name, Course, Age,
        Math, Physics, Biology, English, Marathi
    });

    console.log("Student Added Successfully!");
}

// 2. Display All Students
function display() {

    arr.forEach(n => console.log(n));

}

// 3. Search Student By Roll Number
function searchById(id) {

    let student = arr.find(n => n.rollNo == id);

    if(student) {
        console.log("Student Found:", student);
    }
    else {
        console.log("Student Not Found");
    }
}

// 4. Calculate Total Marks
function calculateTotal() {

    arr.forEach(n => {

        let total = n.Math + n.Physics + n.Biology + n.English + n.Marathi;

        console.log(n.Name, "Total Marks:", total);

    });

}

// 5. Calculate Average Marks
function calculateAverage() {

    arr.forEach(n => {

        let total = n.Math + n.Physics + n.Biology + n.English + n.Marathi;

        let average = total / 5;

        console.log(n.Name, "Average:", average);

    });

}

// 6. Students With Average Above 80%
function above80() {

    let students = arr.filter(n => {

        let total = n.Math + n.Physics + n.Biology + n.English + n.Marathi;

        let average = total / 5;

        return average > 80;

    });

    console.log("Students scoring above 80%:", students);

}

// 7. Convert Database Into JSON
function convertToJSON() {

    let jsonData = JSON.stringify(arr);

    console.log("JSON Data:", jsonData);

    return jsonData;

}

// 8. Restore Database Using JSON.parse()
function restoreDatabase(jsonData) {

    arr = JSON.parse(jsonData);

    console.log("Database Restored Successfully!");

}

// Function Calls
console.log("--------Display------------")
display();
console.log("--------Searching studdent with id 2------------")
searchById(2);


console.log("--------Total of Each Student's Marks ------------")
calculateTotal();

console.log("--------Average of Each Student's Marks------------")
calculateAverage();

console.log("--------Above 80 students ------------")
above80();

console.log("--------Converting to json------------")
let data = convertToJSON();


console.log("--------Converting back to object form ------------")
restoreDatabase(data);

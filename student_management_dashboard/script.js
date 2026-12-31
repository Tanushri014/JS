// ========================================
// 1. SELECT HTML ELEMENTS
// ========================================

let addButton = document.getElementById("addButton");
let fetchButton = document.getElementById("fetchButton");

let form = document.getElementById("studentForm");
let table = document.getElementById("studentTable");

let nameInput = document.getElementById("name");
let rollnoInput = document.getElementById("rollNo");
let departmentInput = document.getElementById("department");
let percentageInput = document.getElementById("percentage");

let msg = document.getElementById("msg");
let loading = document.getElementById("loading");

let submitButton = document.getElementById("submitButton");
let cancelButton = document.getElementById("cancelButton");

let formTitle = document.getElementById("formTitle");
let emptyMessage = document.getElementById("emptyMessage");


// ========================================
// 2. GLOBAL VARIABLES
// ========================================

let students = [];

let isEditing = false;
let editingRollNo = null;


// ========================================
// 3. STUDENT CLASS
// ========================================

class Student {

    constructor(name, rollNo, department, percentage) {

        this.name = name;
        this.rollNo = rollNo;
        this.department = department;
        this.percentage = percentage;

    }

}


// ========================================
// 4. OPEN ADD STUDENT FORM
// ========================================

addButton.addEventListener("click", () => {

    resetForm();

    form.style.display = "block";

    formTitle.innerText = "Add New Student";

});


// ========================================
// 5. CANCEL FORM
// ========================================

cancelButton.addEventListener("click", () => {

    resetForm();

    form.style.display = "none";

});


// ========================================
// 6. RESET FORM
// ========================================

function resetForm() {

    form.reset();

    isEditing = false;

    editingRollNo = null;

    rollnoInput.readOnly = false;

    msg.innerText = "";

    formTitle.innerText = "Student Details";

}


// ========================================
// 7. FORM SUBMISSION AND VALIDATION
// ========================================

form.addEventListener("submit", (e) => {

    e.preventDefault();

    let name = nameInput.value.trim();
    let rollNo = Number(rollnoInput.value);
    let department = departmentInput.value.trim();
    let percentage = Number(percentageInput.value);

    // Required Field Validation

    if (
        name === "" ||
        rollnoInput.value.trim() === "" ||
        department === "" ||
        percentageInput.value.trim() === ""
    ) {

        msg.innerText = "All fields are required";

        return;

    }

    // Roll Number Validation

    if (!Number.isInteger(rollNo) || rollNo <= 0) {

        msg.innerText = "Enter a valid positive roll number";

        return;

    }

    // Percentage Validation

    if (percentage < 0 || percentage > 100) {

        msg.innerText = "Percentage must be between 0 and 100";

        return;

    }

    // Duplicate Roll Number Validation

    if (!isEditing && students.some(st => st.rollNo === rollNo)) {

        msg.innerText = "Roll Number Already Exists";

        return;

    }

    msg.innerText = "";


    // ========================================
    // ADD OR UPDATE STUDENT
    // ========================================

    if (isEditing) {

        let student = students.find(
            st => st.rollNo === editingRollNo
        );

        if (student) {

            student.name = name;
            student.department = department;
            student.percentage = percentage;

        }

    } else {

        let student = new Student(
            name,
            rollNo,
            department,
            percentage
        );

        students.push(student);

    }


    // Display Updated Data

    displayStudent();

    resetForm();

    form.style.display = "none";

});


// ========================================
// 8. DISPLAY STUDENTS DYNAMICALLY
// ========================================

function displayStudent() {

    table.innerHTML = "";

    students.forEach((st) => {

        // Destructuring

        let {
            rollNo,
            name,
            department,
            percentage
        } = st;


        // Create Table Row

        let tr = document.createElement("tr");

        let rollCell = document.createElement("td");
        let nameCell = document.createElement("td");
        let deptCell = document.createElement("td");
        let percentageCell = document.createElement("td");
        let actionCell = document.createElement("td");


        // Insert Data

        rollCell.innerText = rollNo;
        nameCell.innerText = name;
        deptCell.innerText = department;
        percentageCell.innerText = `${percentage}%`;


        // Edit Button

        let editButton = document.createElement("button");

        editButton.innerText = "Edit";

        editButton.classList.add("edit-btn");

        editButton.addEventListener("click", () => {

            updateStudent(rollNo);

        });


        // Delete Button

        let deleteButton = document.createElement("button");

        deleteButton.innerText = "Delete";

        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", () => {

            deleteStudent(rollNo);

        });


        // Append Buttons

        actionCell.appendChild(editButton);

        actionCell.appendChild(deleteButton);


        // Append Columns

        tr.appendChild(rollCell);
        tr.appendChild(nameCell);
        tr.appendChild(deptCell);
        tr.appendChild(percentageCell);
        tr.appendChild(actionCell);


        // Append Row

        table.appendChild(tr);

    });


    // Empty Table Message

    emptyMessage.style.display =
        students.length === 0 ? "block" : "none";

}


// ========================================
// 9. DELETE STUDENT
// ========================================

function deleteStudent(rollNo) {

    students = students.filter(
        st => st.rollNo !== rollNo
    );

    displayStudent();

}


// ========================================
// 10. UPDATE STUDENT
// ========================================

function updateStudent(rollNo) {

    let student = students.find(
        st => st.rollNo === rollNo
    );

    if (!student) {

        return;

    }

    // Open Form

    form.style.display = "block";

    formTitle.innerText = "Update Student Details";


    // Populate Existing Values

    nameInput.value = student.name;

    rollnoInput.value = student.rollNo;

    departmentInput.value = student.department;

    percentageInput.value = student.percentage;


    // Make Roll Number Readonly

    rollnoInput.readOnly = true;


    // Editing Mode

    isEditing = true;

    editingRollNo = rollNo;

    msg.innerText = "";

}


// ========================================
// 11. FETCH API DATA
// ========================================

async function fetchStudents() {

    loading.style.display = "block";

    fetchButton.disabled = true;

    try {

        let response = await fetch(
            "https://dummyjson.com/users?limit=10"
        );

        if (!response.ok) {

            throw new Error("Unable to fetch student data");

        }

        let data = await response.json();


        // Convert API Data into Student Objects

        let apiStudents = data.users.map((user, index) => {

            return new Student(
                `${user.firstName} ${user.lastName}`,
                1000 + index,
                user.company.department || "General",
                Math.floor(Math.random() * 31) + 70
            );

        });


        // Spread Operator

        students = [...students, ...apiStudents];


        // Display All Students

        displayStudent();

    }

    catch (error) {

        alert(`Error: ${error.message}`);

    }

    finally {

        loading.style.display = "none";

        fetchButton.disabled = false;

    }

}


// ========================================
// 12. FETCH BUTTON EVENT
// ========================================

fetchButton.addEventListener("click", () => {

    fetchStudents();

});
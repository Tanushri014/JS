// Selecting HTML elements

let taskInput = document.getElementById("taskInput");

let addBtn = document.getElementById("addBtn");

let taskList = document.getElementById("taskList");


// Function to add a new task

function addTask() {

    let taskValue = taskInput.value.trim();

    // Check empty input

    if (taskValue === "") {

        alert("Please enter a task!");

        return;

    }

    // Create list item

    let li = document.createElement("li");

    li.classList.add("task");


    // Create checkbox

    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";


    // Create task text

    let span = document.createElement("span");

    span.innerText = taskValue;

    span.classList.add("taskText");


    // Create Delete button

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.classList.add("deleteBtn");


    // Create Edit button

    let editBtn = document.createElement("button");

    editBtn.innerText = "Edit";

    editBtn.classList.add("editBtn");


    // Append elements to list item

    li.appendChild(checkbox);

    li.appendChild(span);

    li.appendChild(deleteBtn);

    li.appendChild(editBtn);


    // Append list item to task list

    taskList.appendChild(li);


    // Delete task

    deleteBtn.addEventListener("click", function() {

        li.remove();

        updateCounter();

    });


    // Mark task as completed

    checkbox.addEventListener("change", function() {

        span.classList.toggle("completedTask");

        updateCounter();

    });


    // Edit task

    editBtn.addEventListener("click", function() {

        let updatedTask = prompt("Enter updated task:", span.innerText);

        if (updatedTask !== null && updatedTask.trim() !== "") {

            span.innerText = updatedTask.trim();

        }

    });


    // Clear input

    taskInput.value = "";

    updateCounter();

}


// Function to update task counter

function updateCounter() {

    let totalTasks = taskList.children.length;

    let completedTasks = taskList.querySelectorAll(".completedTask").length;

    let uncompletedTasks = totalTasks - completedTasks;


    document.getElementById("completed").innerText =
        "Completed: " + completedTasks;

    document.getElementById("uncompleted").innerText =
        "Uncompleted: " + uncompletedTasks;

    document.getElementById("total").innerText =
        "Total: " + totalTasks;

}


// Add button event listener

addBtn.addEventListener("click", function() {

    addTask();

});


// Allow Enter key to add task

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});
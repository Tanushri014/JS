// Selecting HTML elements

let clickBtn = document.getElementById("clickBtn");

let dblClickBtn = document.getElementById("dblClickBtn");

let mouseBox = document.getElementById("mouseBox");

let textInput = document.getElementById("textInput");

let course = document.getElementById("course");

let myForm = document.getElementById("myForm");

let focusInput = document.getElementById("focusInput");

let messages = document.getElementById("messages");


// Function to display messages

function showMessage(message) {

    let p = document.createElement("p");

    p.innerText = message;

    messages.appendChild(p);

}


// 1. CLICK EVENT

clickBtn.addEventListener("click", function() {

    showMessage("Click Event: Button is clicked!");

});


// 2. DOUBLE CLICK EVENT

dblClickBtn.addEventListener("dblclick", function() {

    showMessage("Double Click Event: Button is double clicked!");

});


// 3. MOUSEOVER EVENT

mouseBox.addEventListener("mouseover", function() {

    mouseBox.style.backgroundColor = "lightgreen";

    showMessage("Mouseover Event: Mouse entered the box!");

});


// 4. MOUSEOUT EVENT

mouseBox.addEventListener("mouseout", function() {

    mouseBox.style.backgroundColor = "lightblue";

    showMessage("Mouseout Event: Mouse left the box!");

});


// 5. KEYDOWN EVENT

textInput.addEventListener("keydown", function() {

    showMessage("Keydown Event: Key is pressed!");

});


// 6. KEYUP EVENT

textInput.addEventListener("keyup", function() {

    showMessage("Keyup Event: Key is released!");

});


// 7. CHANGE EVENT

course.addEventListener("change", function() {

    showMessage("Change Event: Selected course is " + course.value);

});


// 8. SUBMIT EVENT

myForm.addEventListener("submit", function(event) {

    event.preventDefault();

    showMessage("Submit Event: Form submitted successfully!");

});


// 9. FOCUS EVENT

focusInput.addEventListener("focus", function() {

    focusInput.style.backgroundColor = "lightyellow";

    showMessage("Focus Event: Input field is focused!");

});


// 10. BLUR EVENT

focusInput.addEventListener("blur", function() {

    focusInput.style.backgroundColor = "white";

    showMessage("Blur Event: Input field lost focus!");

});
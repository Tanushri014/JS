// Selecting elements

let form = document.getElementById("myForm");

let name = document.getElementById("name");

let email = document.getElementById("email");

let password = document.getElementById("password");

let confirmpassword = document.getElementById("confirmpassword");

let msg = document.getElementById("msg");


// Function to check password

function checkPassword(pass, newpass) {

    if (pass === newpass) {

        return true;

    }

    return false;

}


// Form validation function

function validate(e) {

    // Prevent page reload

    e.preventDefault();

    msg.innerText = "";

    msg.classList.remove("success");


    // Check empty fields

    if (
        name.value.trim() === "" ||
        email.value.trim() === "" ||
        password.value === "" ||
        confirmpassword.value === ""
    ) {

        msg.innerText = "All fields are required!";

        return;

    }


    // Check valid email

    if (!email.checkValidity()) {

        msg.innerText = "Please enter a valid email address!";

        return;

    }


    // Check password length

    if (password.value.length < 8) {

        msg.innerText = "Password must contain at least 8 characters!";

        return;

    }


    // Check password matching

    if (!checkPassword(password.value, confirmpassword.value)) {

        msg.innerText = "Passwords do not match!";

        return;

    }


    // Success message

    msg.innerText = "Registration Successful!";

    msg.classList.add("success");

}


// Submit event listener

form.addEventListener("submit", validate);
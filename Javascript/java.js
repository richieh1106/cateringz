function validateFunction() {
    let nameInput = document.getElementById("name-data");
    let emailInput = document.getElementById("email-data");
    let addressInput = document.getElementById("address-data");
    let genderInput = document.getElementById("gender-data");
    let dobInput = document.getElementById("dob-data");
    let agreementCheck = document.getElementById("agreement").checked;

    let name_check = false;
    let email_check = false;
    let address_check = false;
    let gender_check = false;
    let dob_check = false;
    let check_check = false;

    if (nameInput.value.length < 6) {
        document.getElementById("error-name").innerHTML = "Name must be more than 6 characters";
        nameInput.style.border = "2px solid red";
    } else {
        document.getElementById("error-name").innerHTML = "";
        nameInput.style.border = "2px solid green";
        name_check = true;
    }

    if (!emailInput.value.endsWith("@gmail.com")) {
        document.getElementById("error-email").innerHTML = "Email must end with @gmail.com";
        emailInput.style.border = "2px solid red";
    } else {
        document.getElementById("error-email").innerHTML = "";
        emailInput.style.border = "2px solid green";
        email_check = true;
    }

    if (addressInput.value === "") {
        document.getElementById("error-address").innerHTML = "Address is required";
        addressInput.style.border = "2px solid red";
    } else {
        document.getElementById("error-address").innerHTML = "";
        addressInput.style.border = "2px solid green";
        address_check = true;
    }

    if (addressInput.value.length < 10) {
        document.getElementById("error-address").innerHTML = "Address must be more than 10 characters";
        addressInput.style.border = "2px solid red";
    } else {
        document.getElementById("error-address").innerHTML = "";
        addressInput.style.border = "2px solid green";
        address_check = true;
    }

    if (genderInput.value === "") {
        document.getElementById("error-gender").innerHTML = "Please select a gender";
        genderInput.style.border = "2px solid red";
    } else {
        document.getElementById("error-gender").innerHTML = "";
        genderInput.style.border = "2px solid green";
        gender_check = true;
    }
    let dob = new Date(dobInput.value);
    let today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    let monthDiff = today.getMonth() - dob.getMonth();
    if (dobInput.value === "") {
        document.getElementById("error-dob").innerHTML = "Please enter a date of birth";
        dobInput.style.border = "2px solid red";
    } else {
        let dob = new Date(dobInput.value);
        let today = new Date();
        let age = today.getFullYear() - dob.getFullYear();
        let monthDiff = today.getMonth() - dob.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
            age--;
        }
        if (age < 13) {
            document.getElementById("error-dob").innerHTML = "You must be at least 13 years old to register";
            dobInput.style.border = "2px solid red";
        } else if (new Date(dobInput.value) > new Date()) {
            document.getElementById("error-dob").innerHTML = "DoB must not exceed the current date";
            dobInput.style.border = "2px solid red";
        } else {
            document.getElementById("error-dob").innerHTML = "";
            dobInput.style.border = "2px solid green";
            dob_check = true;
        }
    }
    if (!agreementCheck) {
        document.getElementById("error-agreement").innerHTML = "You must agree to the terms and conditions";
        document.getElementById("agreement").style.border = "2px solid red";
    } else {
        document.getElementById("error-agreement").innerHTML = "";
        document.getElementById("agreement").style.border = "2px solid green";
        check_check = true;
    }

    if (name_check && email_check && address_check && gender_check && dob_check && check_check) {
        alert("You have successfully registered a new account");
        window.location.href = "home.html";
    } else {
        alert("Make sure you have filled out all the data correctly");
    }
}

function toggleHamburger() {
    var navLinks = document.querySelector('.navbar-nav');
    navLinks.classList.toggle('active');
}
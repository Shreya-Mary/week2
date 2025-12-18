let form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let username = document.getElementById("username");
    let password = document.getElementById("password");

    let userError = document.getElementById("userError");
    let passError = document.getElementById("passError");

    // Clear old errors
    userError.innerText = "";
    passError.innerText = "";

    let isValid = true;

    if (username.value === "") {
        userError.innerText = "Username is required";
        isValid = false;
    }

    if (password.value === "") {
        passError.innerText = "Password is required";
        isValid = false;
    }

    if (isValid) {
        alert("Login Successful!");
    }
});

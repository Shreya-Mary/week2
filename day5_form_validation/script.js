let form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let userError = document.getElementById("userError");
    let passError = document.getElementById("passError");

    // Clear previous errors
    userError.innerText = "";
    passError.innerText = "";

    if (username === "") {
        userError.innerText = "Username is required";
    }

    if (password === "") {
        passError.innerText = "Password is required";
    }

    if (username !== "" && password !== "") {
        alert("Login Successful!");
    }
});


// ==================================
// SMART PUBLIC PROBLEM REPORTER
// USER REGISTRATION AND LOGIN SYSTEM
// ==================================

// Get registered users from browser storage
function getUsers() {
    try {
        return JSON.parse(
            localStorage.getItem("reporterUsers") || "[]"
        );
    } catch (error) {
        return [];
    }
}

// Show message
function showMessage(elementId, message, color) {
    const element = document.getElementById(elementId);
    element.textContent = message;
    element.style.color = color;
}

// ==================================
// USER REGISTRATION
// ==================================

document.getElementById("registerForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;

    if (!name || !email || !password) {
        showMessage("registerMessage", "Please fill all fields.", "red");
        return;
    }

    if (password.length < 6) {
        showMessage("registerMessage", "Password must have at least 6 characters.", "red");
        return;
    }

    const users = getUsers();

    // Check whether email already exists
    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        showMessage("registerMessage", "Email already registered. Please login.", "red");
        return;
    }

    // Create new user
    const newUser = {
        name: name,
        email: email,
        password: password
    };

    users.push(newUser);

    localStorage.setItem("reporterUsers", JSON.stringify(users));

    showMessage("registerMessage", "Registration successful! Please login.", "green");

    document.getElementById("registerForm").reset();
});


// ==================================
// USER LOGIN
// ==================================

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const users = getUsers();

    // Find matching user
    const user = users.find(function(item) {
        return item.email === email && item.password === password;
    });

    if (!user) {
        showMessage("loginMessage", "Incorrect email or password.", "red");
        return;
    }

    // Save login session
    const loggedInUser = {
        name: user.name,
        email: user.email
    };

    localStorage.setItem(
        "loggedInUser",
        JSON.stringify(loggedInUser)
    );

    showMessage("loginMessage", "Login successful! Opening website...", "green");

    // Redirect to complaint reporting page
    window.location.href = "index.html";

});


// ==================================
// SHOW LOGGED-IN USER IF SESSION EXISTS
// ==================================

function showDashboard() {

    const savedUser = localStorage.getItem("loggedInUser");

    if (!savedUser) {
        return;
    }

    try {
        const user = JSON.parse(savedUser);

        if (!user || !user.email || !user.name) {
            localStorage.removeItem("loggedInUser");
            return;
        }

        document.getElementById("welcomeMessage").textContent =
            "Welcome, " + user.name + "! You are logged in.";

        document.getElementById("logoutButton").hidden = false;

        document.getElementById("loginForm").hidden = true;

        document.getElementById("registerForm").hidden = true;

    } catch (error) {
        localStorage.removeItem("loggedInUser");
    }
}


// ==================================
// LOGOUT
// ==================================

document.getElementById("logoutButton").addEventListener("click", function() {

    localStorage.removeItem("loggedInUser");

    document.getElementById("welcomeMessage").textContent = "";

    document.getElementById("logoutButton").hidden = true;

    document.getElementById("loginForm").hidden = false;

    document.getElementById("registerForm").hidden = false;

    showMessage("loginMessage", "You have logged out successfully.", "green");

});


// Check session when page opens
showDashboard();

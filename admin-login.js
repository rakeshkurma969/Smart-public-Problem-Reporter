
// DEMO ADMIN CREDENTIALS
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "Admin@123";

// Administrator login
document.getElementById("adminLoginForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const username =
        document.getElementById("adminUsername").value.trim();

    const password =
        document.getElementById("adminPassword").value;

    if (
        username === ADMIN_USERNAME &&
        password === ADMIN_PASSWORD
    ) {
        localStorage.setItem("adminLoggedIn", "true");

        window.location.href = "admin-dashboard.html";
    } else {
        document.getElementById("adminMessage").textContent =
            "Incorrect administrator username or password.";

        document.getElementById("adminMessage").style.color = "red";
    }
});

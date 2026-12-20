
// Check user login
const currentUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!currentUser) {
    window.location.href = "login.html";
}

// HTML elements
const reportForm = document.getElementById("reportForm");
const message = document.getElementById("message");
const myReports = document.getElementById("myReports");
const photoInput = document.getElementById("problemPhoto");
const photoPreview = document.getElementById("photoPreview");

// Welcome message
document.getElementById("userWelcome").textContent =
    "Welcome, " + currentUser.name + "!";

// Get reports
function getReports() {
    return JSON.parse(localStorage.getItem("publicReports")) || [];
}

// Photo preview
photoInput.addEventListener("change", function () {
    photoPreview.innerHTML = "";
    message.textContent = "";

    const file = photoInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        message.textContent = "Please select a valid image.";
        photoInput.value = "";
        return;
    }

    if (file.size > 1024 * 1024) {
        message.textContent = "Photo must be smaller than 1 MB.";
        photoInput.value = "";
        return;
    }

    const image = document.createElement("img");
    image.src = URL.createObjectURL(file);
    image.alt = "Selected problem photo";
    image.className = "report-photo";

    photoPreview.appendChild(image);
});

// Submit report
reportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const photoFile = photoInput.files[0];

    if (!photoFile) {
        message.textContent = "Please upload a problem photo.";
        return;
    }

    if (!photoFile.type.startsWith("image/")) {
        message.textContent = "Please select a valid image.";
        return;
    }

    if (photoFile.size > 1024 * 1024) {
        message.textContent = "Photo must be smaller than 1 MB.";
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {
        const report = {
            id: Date.now(),
            name: currentUser.name,
            email: currentUser.email,
            category: document.getElementById("category").value,
            location: document.getElementById("location").value.trim(),
            description: document.getElementById("description").value.trim(),
            photo: reader.result,
            status: "Pending",
            date: new Date().toLocaleString()
        };

        const reports = getReports();
        reports.push(report);

        try {
            localStorage.setItem("publicReports", JSON.stringify(reports));

            message.textContent =
                "Complaint and photo submitted successfully!";

            reportForm.reset();
            photoPreview.innerHTML = "";

            displayReports();

        } catch (error) {
            message.textContent =
                "Storage is full. Please use a smaller photo.";
        }
    };

    reader.onerror = function () {
        message.textContent = "Unable to read photo. Try again.";
    };

    reader.readAsDataURL(photoFile);
});

// Display user's reports with delete option
function displayReports() {
    const reports = getReports();

    const userReports = reports.filter(function (report) {
        return report.email === currentUser.email;
    });

    myReports.innerHTML = "";

    if (userReports.length === 0) {
        myReports.innerHTML =
            "<p>You have not submitted any reports yet.</p>";
        return;
    }

    userReports.slice().reverse().forEach(function (report) {
        const card = document.createElement("div");
        card.className = "report-card";

        const heading = document.createElement("h3");
        heading.textContent = report.category;

        const location = document.createElement("p");
        location.textContent = "Location: " + report.location;

        const description = document.createElement("p");
        description.textContent = "Description: " + report.description;

        const status = document.createElement("p");
        status.textContent = "Status: " + report.status;

        const date = document.createElement("p");
        date.textContent = "Date: " + report.date;

        card.append(heading, location, description, status, date);

        if (report.photo) {
            const image = document.createElement("img");
            image.src = report.photo;
            image.alt = "Problem photo";
            image.className = "report-photo";
            card.appendChild(image);
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Report";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function () {
            if (!confirm("Are you sure you want to delete this report?")) {
                return;
            }

            const updatedReports = getReports().filter(function (item) {
                return !(
                    item.id === report.id &&
                    item.email === currentUser.email
                );
            });

            localStorage.setItem(
                "publicReports",
                JSON.stringify(updatedReports)
            );

            displayReports();
        });

        card.appendChild(deleteButton);
        myReports.appendChild(card);
    });
}

// User logout
document.getElementById("logoutButton").addEventListener("click", function () {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
});

// Display reports when page opens
displayReports();

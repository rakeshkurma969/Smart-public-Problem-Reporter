
// Check admin login
if (localStorage.getItem("adminLoggedIn") !== "true") {
    window.location.href = "admin-login.html";
}

// Get reports
function getReports() {
    return JSON.parse(localStorage.getItem("publicReports")) || [];
}

// Update dashboard counts
function updateCounts(reports) {
    document.getElementById("totalCount").textContent = reports.length;

    document.getElementById("pendingCount").textContent =
        reports.filter(report => report.status === "Pending").length;

    document.getElementById("progressCount").textContent =
        reports.filter(report => report.status === "In Progress").length;

    document.getElementById("resolvedCount").textContent =
        reports.filter(report => report.status === "Resolved").length;
}

// Display all reports
function displayAllReports() {
    const reports = getReports();
    const allReports = document.getElementById("allReports");

    allReports.innerHTML = "";
    updateCounts(reports);

    if (reports.length === 0) {
        allReports.innerHTML = "<p>No reports submitted yet.</p>";
        return;
    }

    reports.slice().reverse().forEach(function (report) {
        const card = document.createElement("div");
        card.className = "report-card";

        const heading = document.createElement("h3");
        heading.textContent = report.category;

        const name = document.createElement("p");
        name.textContent = "Name: " + report.name;

        const email = document.createElement("p");
        email.textContent = "Email: " + report.email;

        const location = document.createElement("p");
        location.textContent = "Location: " + report.location;

        const description = document.createElement("p");
        description.textContent = "Description: " + report.description;

        const date = document.createElement("p");
        date.textContent = "Date: " + report.date;

        card.append(
            heading,
            name,
            email,
            location,
            description,
            date
        );

        // Display uploaded photo
        if (report.photo) {
            const image = document.createElement("img");
            image.src = report.photo;
            image.alt = "Uploaded problem photo";
            image.className = "report-photo";
            card.appendChild(image);
        }

        // Status update
        const statusLabel = document.createElement("label");
        statusLabel.textContent = "Update Status:";

        const statusSelect = document.createElement("select");

        ["Pending", "In Progress", "Resolved"].forEach(function (status) {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;

            if (report.status === status) {
                option.selected = true;
            }

            statusSelect.appendChild(option);
        });

        statusSelect.addEventListener("change", function () {
            const updatedReports = getReports();

            const index = updatedReports.findIndex(function (item) {
                return item.id === report.id;
            });

            if (index !== -1) {
                updatedReports[index].status = statusSelect.value;

                localStorage.setItem(
                    "publicReports",
                    JSON.stringify(updatedReports)
                );

                displayAllReports();
            }
        });

        // Delete report
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete Report";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function () {
            if (!confirm("Are you sure you want to permanently delete this report?")) {
                return;
            }

            const updatedReports = getReports().filter(function (item) {
                return item.id !== report.id;
            });

            localStorage.setItem(
                "publicReports",
                JSON.stringify(updatedReports)
            );

            displayAllReports();
        });

        card.append(statusLabel, statusSelect, deleteButton);
        allReports.appendChild(card);
    });
}

// Export reports to CSV
document.getElementById("exportButton").addEventListener("click", function () {
    const reports = getReports();

    if (reports.length === 0) {
        alert("There are no reports to export.");
        return;
    }

    const headers = [
        "Name",
        "Email",
        "Category",
        "Location",
        "Description",
        "Status",
        "Date"
    ];

    function escapeCSV(value) {
        return '"' + String(value ?? "").replace(/"/g, '""') + '"';
    }

    const rows = reports.map(function (report) {
        return [
            report.name,
            report.email,
            report.category,
            report.location,
            report.description,
            report.status,
            report.date
        ];
    });

    const csv = [
        headers.map(escapeCSV).join(","),
        ...rows.map(row => row.map(escapeCSV).join(","))
    ].join("\n");

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "public-problem-reports.csv";
    link.click();

    URL.revokeObjectURL(url);
});

// Admin logout
document.getElementById("adminLogout").addEventListener("click", function () {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "admin-login.html";
});

// Load reports
displayAllReports();

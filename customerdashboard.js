if (sessionStorage.getItem("customerLoggedIn") !== "true") {
    window.location.replace("customerdashboard.html");
}

/* CUSTOMER INFORMATION */

let customer = JSON.parse(localStorage.getItem("customerProfile")) || {
    name: "Maria Santos",
    phone: "0917 123 4567",
    email: "maria@email.com",
    address: "Lambunao, Iloilo"
};

let customerPassword = localStorage.getItem("customerPassword") || "Customer123";

let requests = JSON.parse(localStorage.getItem("customerRequests")) || [
    {
        id: "REQ-2026-001",
        date: "Nov 22, 2026",
        service: "Electrical Repair",
        location: "Lambunao, Iloilo",
        status: "In Progress",
        history: [
            {
                date: "Nov 22, 2026 - 10:30 AM",
                message: "Request submitted successfully."
            },
            {
                date: "Nov 22, 2026 - 11:15 AM",
                message: "Your request is now being processed."
            }
        ]
    },
    {
        id: "REQ-2026-002",
        date: "Nov 20, 2026",
        service: "Electrical Installation",
        location: "Lambunao, Iloilo",
        status: "Completed",
        history: [
            {
                date: "Nov 20, 2026 - 09:00 AM",
                message: "Request submitted successfully."
            },
            {
                date: "Nov 20, 2026 - 04:20 PM",
                message: "Electrical service completed."
            }
        ]
    },
    {
        id: "REQ-2026-003",
        date: "Nov 18, 2026",
        service: "Wiring Inspection",
        location: "Lambunao, Iloilo",
        status: "Completed",
        history: [
            {
                date: "Nov 18, 2026 - 08:00 AM",
                message: "Request submitted successfully."
            },
            {
                date: "Nov 18, 2026 - 03:00 PM",
                message: "Service completed successfully."
            }
        ]
    }
];

let notifications = JSON.parse(localStorage.getItem("customerNotifications")) || [
    {
        title: "Your request has been updated.",
        date: "Nov 22, 2026 - 10:30 AM",
        read: false
    },
    {
        title: "New message from electrician.",
        date: "Nov 21, 2026 - 03:15 PM",
        read: false
    },
    {
        title: "Service completed.",
        date: "Nov 20, 2026 - 04:20 PM",
        read: true
    }
];

let selectedRequest = requests.length > 0 ? requests[0].id : null;
let profilePhoto = localStorage.getItem("customerPhoto") || "";

/* SAVE DATA */

function saveData() {
    localStorage.setItem("customerProfile", JSON.stringify(customer));
    localStorage.setItem("customerRequests", JSON.stringify(requests));
    localStorage.setItem("customerNotifications", JSON.stringify(notifications));
    localStorage.setItem("customerPassword", customerPassword);
}

/* SECURITY */

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[character];
    });
}

function getInitials(name) {
    return name.trim().split(/\s+/)
        .map(word => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
}

function getStatusClass(status) {
    if (status === "Completed") {
        return "completed";
    }

    if (status === "In Progress") {
        return "progress";
    }

    return "pending";
}

/* NAVIGATION */

const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

function showPage(pageName) {
    pages.forEach(page => {
        page.classList.remove("active");
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    const selectedLink = document.querySelector(
        `.nav-link[data-page="${pageName}"]`
    );

    if (selectedLink) {
        selectedLink.classList.add("active");
    }

    if (pageName === "dashboard") {
        updateDashboard();
    }

    if (pageName === "requests") {
        displayRequests();
        displayTracking();
    }

    if (pageName === "profile") {
        updateProfileDisplay();
    }

    if (pageName === "notifications") {
        displayNotifications();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        if (this.id === "logoutButton") {
            return;
        }

        showPage(this.dataset.page);
    });
});

document.querySelectorAll("[data-goto]").forEach(button => {
    button.addEventListener("click", function() {
        showPage(this.dataset.goto);
    });
});

/* DASHBOARD */

function updateDashboard() {
    let total = requests.length;

    let progress = requests.filter(request =>
        request.status === "In Progress" ||
        request.status === "Pending"
    ).length;

    let completed = requests.filter(request =>
        request.status === "Completed"
    ).length;

    document.getElementById("totalRequests").textContent = total;
    document.getElementById("inProgress").textContent = progress;
    document.getElementById("completed").textContent = completed;

    displayRecentRequests();
    updateNotificationCount();
}

function displayRecentRequests() {
    const container = document.getElementById("recentRequests");

    if (requests.length === 0) {
        container.innerHTML = "<p>No service requests yet.</p>";
        return;
    }

    container.innerHTML = requests.slice(0, 3).map(request => `
        <div class="request-row">
            <div>
                <h3>${escapeHTML(request.service)}</h3>
                <p>${escapeHTML(request.id)} | ${escapeHTML(request.date)}</p>
            </div>

            <span class="status ${getStatusClass(request.status)}">
                ${escapeHTML(request.status)}
            </span>
        </div>
    `).join("");
}

/* MY REQUESTS */

function displayRequests() {
    const table = document.getElementById("requestTable");

    if (requests.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    No requests available.
                </td>
            </tr>
        `;
        return;
    }

    table.innerHTML = requests.map(request => `
        <tr>
            <td>${escapeHTML(request.id)}</td>
            <td>${escapeHTML(request.date)}</td>
            <td>${escapeHTML(request.service)}</td>
            <td>${escapeHTML(request.location)}</td>

            <td>
                <span class="status ${getStatusClass(request.status)}">
                    ${escapeHTML(request.status)}
                </span>
            </td>

            <td>
                <button class="view-button"
                    data-request-id="${escapeHTML(request.id)}">
                    Track
                </button>
            </td>
        </tr>
    `).join("");

    table.querySelectorAll(".view-button").forEach(button => {
        button.addEventListener("click", function() {
            selectedRequest = this.dataset.requestId;

            displayTracking();

            document.getElementById("trackingCard").scrollIntoView({
                behavior: "smooth"
            });
        });
    });
}

/* TRACK REQUEST */

function displayTracking() {
    const request = requests.find(item =>
        item.id === selectedRequest
    );

    const information = document.getElementById("requestInformation");
    const history = document.getElementById("trackingHistory");

    if (!request) {
        information.textContent = "No request selected.";
        history.innerHTML = "";
        return;
    }

    information.innerHTML = `
        <p><strong>Request ID:</strong> ${escapeHTML(request.id)}</p>
        <p><strong>Date:</strong> ${escapeHTML(request.date)}</p>
        <p><strong>Service Type:</strong> ${escapeHTML(request.service)}</p>
        <p><strong>Location:</strong> ${escapeHTML(request.location)}</p>
        <p><strong>Status:</strong>
            <span class="status ${getStatusClass(request.status)}">
                ${escapeHTML(request.status)}
            </span>
        </p>
    `;

    const step1 = document.getElementById("step1");
    const step2 = document.getElementById("step2");
    const step3 = document.getElementById("step3");

    const line1 = document.getElementById("line1");
    const line2 = document.getElementById("line2");

    [step1, step2, step3].forEach(step => {
        step.classList.remove(
            "completed-step",
            "active-step",
            "pending-step"
        );
    });

    step1.classList.add("completed-step");

    if (request.status === "Completed") {
        step2.classList.add("completed-step");
        step3.classList.add("completed-step");

        line1.style.background = "#0872df";
        line2.style.background = "#0872df";

    } else if (request.status === "In Progress") {
        step2.classList.add("active-step");
        step3.classList.add("pending-step");

        line1.style.background = "#0872df";
        line2.style.background = "#b7c5d1";

    } else {
        step2.classList.add("pending-step");
        step3.classList.add("pending-step");

        line1.style.background = "#b7c5d1";
        line2.style.background = "#b7c5d1";
    }

    if (!request.history || request.history.length === 0) {
        history.innerHTML = "<p>No tracking history available.</p>";
        return;
    }

    history.innerHTML = request.history.map(item => `
        <div class="tracking-history-item">
            <strong>${escapeHTML(item.date)}</strong>
            <p>${escapeHTML(item.message)}</p>
        </div>
    `).join("");
}

/* CREATE REQUEST */

function createRequest() {
    const service = prompt(
        "Enter your requested service:\n\nElectrical Repair\nElectrical Installation\nWiring Inspection"
    );

    if (!service || service.trim() === "") {
        return;
    }

    const location = prompt("Enter your service location:");

    if (!location || location.trim() === "") {
        return;
    }

    const newID = "REQ-2026-" +
        String(requests.length + 1).padStart(3, "0");

    const today = new Date();

    const date = today.toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric"
    });

    requests.unshift({
        id: newID,
        date: date,
        service: service.trim(),
        location: location.trim(),
        status: "Pending",
        history: [
            {
                date: today.toLocaleString(),
                message: "Request submitted successfully."
            }
        ]
    });

    selectedRequest = newID;

    notifications.unshift({
        title: "Your new service request has been submitted.",
        date: today.toLocaleString(),
        read: false
    });

    saveData();
    updateDashboard();
    displayRequests();
    displayTracking();
    updateNotificationCount();

    alert("Your service request has been submitted successfully!");

    showPage("requests");
}

document.getElementById("newRequestButton").addEventListener("click", createRequest);
document.getElementById("newRequestButton2").addEventListener("click", createRequest);

/* PROFILE */

function updateProfileDisplay() {
    const initials = getInitials(customer.name);

    document.getElementById("topName").textContent = customer.name;
    document.getElementById("welcomeName").textContent = customer.name;
    document.getElementById("profileName").textContent = customer.name;
    document.getElementById("profilePhone").textContent = customer.phone;
    document.getElementById("profileEmail").textContent = customer.email;
    document.getElementById("profileAddress").textContent = customer.address;
    document.getElementById("accountEmail").textContent = customer.email;

    const photoElements = [
        document.getElementById("profilePhoto"),
        document.getElementById("welcomeAvatar"),
        document.getElementById("topAvatar")
    ];

    photoElements.forEach(element => {
        if (profilePhoto) {
            element.innerHTML = `<img src="${profilePhoto}" alt="Customer Photo">`;
        } else {
            element.textContent = initials;
        }
    });
}

document.getElementById("editProfileButton").addEventListener("click", function() {
    document.getElementById("editName").value = customer.name;
    document.getElementById("editPhone").value = customer.phone;
    document.getElementById("editEmail").value = customer.email;
    document.getElementById("editAddress").value = customer.address;

    document.getElementById("profileForm").classList.remove("hidden");
    this.classList.add("hidden");
});

document.getElementById("cancelEdit").addEventListener("click", function() {
    document.getElementById("profileForm").classList.add("hidden");
    document.getElementById("editProfileButton").classList.remove("hidden");
});

document.getElementById("profileForm").addEventListener("submit", function(event) {
    event.preventDefault();

    customer.name = document.getElementById("editName").value.trim();
    customer.phone = document.getElementById("editPhone").value.trim();
    customer.email = document.getElementById("editEmail").value.trim();
    customer.address = document.getElementById("editAddress").value.trim();

    if (!customer.name || !customer.phone ||
        !customer.email || !customer.address) {
        alert("Please complete all profile information.");
        return;
    }

    saveData();
    updateProfileDisplay();

    this.classList.add("hidden");
    document.getElementById("editProfileButton").classList.remove("hidden");

    alert("Profile updated successfully!");
});

/* PROFILE PHOTO */

document.getElementById("photoInput").addEventListener("change", function() {
    const file = this.files[0];

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {
        profilePhoto = event.target.result;

        localStorage.setItem("customerPhoto", profilePhoto);

        updateProfileDisplay();

        alert("Profile photo updated successfully!");
    };

    reader.readAsDataURL(file);
});

/* NOTIFICATIONS */

function displayNotifications() {
    const container = document.getElementById("notificationList");

    if (notifications.length === 0) {
        container.innerHTML = "<p>No notifications available.</p>";
        updateNotificationCount();
        return;
    }

    container.innerHTML = notifications.map((notification, index) => `
        <div class="notification-item ${notification.read ? "" : "unread"}">
            <div class="notification-icon">i</div>

            <div class="notification-text">
                <h3>${escapeHTML(notification.title)}</h3>
                <p>${escapeHTML(notification.date)}</p>
            </div>

            <button class="notification-action" data-index="${index}">
                ${notification.read ? "Read" : "New"}
            </button>
        </div>
    `).join("");

    container.querySelectorAll(".notification-action").forEach(button => {
        button.addEventListener("click", function() {
            const index = Number(this.dataset.index);

            notifications[index].read = true;

            saveData();
            displayNotifications();
        });
    });

    updateNotificationCount();
}

function updateNotificationCount() {
    const unread = notifications.filter(item => !item.read).length;
    const count = document.getElementById("notificationCount");

    count.textContent = unread;
    count.style.display = unread > 0 ? "flex" : "none";
}

/* MARK ALL AS READ */

document.getElementById("markAllRead").addEventListener("click", function() {
    notifications.forEach(notification => {
        notification.read = true;
    });

    saveData();
    displayNotifications();
});

/* CHANGE PASSWORD */

document.getElementById("passwordForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const current = document.getElementById("currentPassword").value;
    const newPass = document.getElementById("newPassword").value;
    const confirmPass = document.getElementById("confirmPassword").value;

    if (current !== customerPassword) {
        alert("Incorrect current password.");
        return;
    }

    if (newPass.length < 8) {
        alert("New password must contain at least 8 characters.");
        return;
    }

    if (newPass !== confirmPass) {
        alert("New password and confirmation do not match.");
        return;
    }

    customerPassword = newPass;

    saveData();
    this.reset();

    alert("Password updated successfully!");
});

/* SETTINGS */

function saveSettings() {
    const settings = {
        email: document.getElementById("emailNotif").checked,
        push: document.getElementById("pushNotif").checked,
        desktop: document.getElementById("desktopNotif").checked,
        language: document.getElementById("language").value,
        theme: document.getElementById("theme").value,
        timezone: document.getElementById("timezone").value,
        density: document.getElementById("density").value,
        sidebarStyle: document.getElementById("sidebarStyle").value,
        headerStyle: document.getElementById("headerStyle").value
    };

    localStorage.setItem("customerSettings", JSON.stringify(settings));

    applyAppearance();

    alert("Settings saved successfully!");
}

function loadSettings() {
    const settings = JSON.parse(localStorage.getItem("customerSettings"));

    if (!settings) {
        return;
    }

    document.getElementById("emailNotif").checked = settings.email;
    document.getElementById("pushNotif").checked = settings.push;
    document.getElementById("desktopNotif").checked = settings.desktop;

    document.getElementById("language").value = settings.language;
    document.getElementById("theme").value = settings.theme;
    document.getElementById("timezone").value = settings.timezone;
    document.getElementById("density").value = settings.density;
    document.getElementById("sidebarStyle").value = settings.sidebarStyle;
    document.getElementById("headerStyle").value = settings.headerStyle;

    applyAppearance();
}

function applyAppearance() {
    const theme = document.getElementById("theme").value;
    const density = document.getElementById("density").value;
    const sidebarStyle = document.getElementById("sidebarStyle").value;
    const headerStyle = document.getElementById("headerStyle").value;

    document.body.classList.toggle("dark-theme", theme === "dark");
    document.body.classList.toggle("compact-density", density === "compact");
    document.body.classList.toggle("comfortable-density", density === "comfortable");

    const sidebar = document.querySelector(".sidebar");

    sidebar.style.background = sidebarStyle === "dark"
        ? "linear-gradient(180deg, #062c70, #031d54)"
        : "";

    document.querySelectorAll(".page-title").forEach(title => {
        title.style.background = headerStyle === "solid"
            ? "#0754bd"
            : "";
    });
}

document.getElementById("saveNotificationSettings").addEventListener("click", saveSettings);
document.getElementById("saveAccountSettings").addEventListener("click", saveSettings);
document.getElementById("applyAppearance").addEventListener("click", saveSettings);

/* LOGOUT */

document.getElementById("logoutButton").addEventListener("click", function() {
    const confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        sessionStorage.removeItem("customerLoggedIn");
        window.location.replace("select.html");
    }
});

document.getElementById("backToLogin").addEventListener("click", function() {
    window.location.replace("select.html");
});

/* INITIALIZE DASHBOARD */

document.addEventListener("DOMContentLoaded", function() {
    updateProfileDisplay();
    updateDashboard();
    displayRequests();
    displayTracking();
    displayNotifications();
    loadSettings();
    showPage("dashboard");
});

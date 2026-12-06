
document.addEventListener("DOMContentLoaded", function () {

    const sections = document.querySelectorAll(".page-section");
    const navLinks = document.querySelectorAll(".nav-link");
    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");
    const profileButton = document.getElementById("profileButton");
    const profileDropdown = document.getElementById("profileDropdown");

    const modal = document.getElementById("messageModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");

    const defaultProfile = {
        name: "Juan Dela Cruz",
        email: "juandelacruz@email.com",
        phone: "0917 123 4567",
        location: "Lambunao, Iloilo",
        specialization: "Electrical Installation and Repair"
    };

    let profile = { ...defaultProfile };

    try {
        const savedProfile = JSON.parse(localStorage.getItem("electricianProfile"));
        if (savedProfile && typeof savedProfile === "object") {
            profile = { ...profile, ...savedProfile };
        }
    } catch (error) {
        console.error("Unable to load saved profile:", error);
    }

    function updateProfileDisplay() {
        document.getElementById("topUserName").textContent = profile.name;
        document.getElementById("welcomeName").textContent = profile.name;
        document.getElementById("profileName").textContent = profile.name;
        document.getElementById("profilePhone").textContent = profile.phone;
        document.getElementById("profileEmail").textContent = profile.email;
        document.getElementById("profileLocation").textContent = profile.location;

        document.getElementById("detailName").textContent = profile.name;
        document.getElementById("detailEmail").textContent = profile.email;
        document.getElementById("detailPhone").textContent = profile.phone;
        document.getElementById("detailLocation").textContent = profile.location;
        document.getElementById("detailSpecialization").textContent = profile.specialization;
    }

    updateProfileDisplay();

    function showPage(pageId) {
        const target = document.getElementById(pageId);

        if (!target) {
            return;
        }

        sections.forEach(section => {
            section.classList.toggle("active", section.id === pageId);
        });

        navLinks.forEach(link => {
            link.classList.toggle("active", link.dataset.page === pageId);
        });

        profileDropdown.classList.remove("show");
        sidebar.classList.remove("open");

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.querySelectorAll("[data-page]").forEach(button => {
        button.addEventListener("click", function () {
            showPage(this.dataset.page);
        });
    });

    menuToggle.addEventListener("click", function () {
        sidebar.classList.toggle("open");
    });

    profileButton.addEventListener("click", function (event) {
        event.stopPropagation();
        profileDropdown.classList.toggle("show");
    });

    document.addEventListener("click", function (event) {
        if (!event.target.closest(".profile-dropdown")) {
            profileDropdown.classList.remove("show");
        }

        if (
            window.innerWidth <= 760 &&
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            sidebar.classList.remove("open");
        }
    });

    function openModal(title, content) {
        modalTitle.textContent = title;
        modalBody.innerHTML = content;
        modal.classList.add("show");
    }

    function closeModal() {
        modal.classList.remove("show");
    }

    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("modalOkay").addEventListener("click", closeModal);

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    const requestDetails = {
        "REQ-2026-001": {
            service: "Electrical Repair",
            date: "November 27, 2026 - 10:30 AM",
            status: "Pending",
            location: "Lambunao, Iloilo"
        },
        "REQ-2026-002": {
            service: "New Service Connection",
            date: "November 21, 2026 - 04:15 PM",
            status: "Approved",
            location: "Poblacion, Lambunao"
        },
        "REQ-2026-003": {
            service: "Panel Repair",
            date: "November 20, 2026 - 09:40 AM",
            status: "Cancelled",
            location: "San Roque, Lambunao"
        }
    };

    document.addEventListener("click", function (event) {
        const button = event.target.closest(".view-button");

        if (!button) {
            return;
        }

        const request = requestDetails[button.dataset.request];

        if (!request) {
            return;
        }

        openModal("Request Details", `
            <p><strong>Request ID:</strong> ${button.dataset.request}</p>
            <p><strong>Service Type:</strong> ${request.service}</p>
            <p><strong>Date Requested:</strong> ${request.date}</p>
            <p><strong>Location:</strong> ${request.location}</p>
            <p><strong>Status:</strong> ${request.status}</p>
        `);
    });

    document.getElementById("requestFilter").addEventListener("change", function () {
        const selected = this.value;

        document.querySelectorAll("#allRequests tr").forEach(row => {
            row.style.display =
                selected === "all" || row.dataset.status === selected
                    ? ""
                    : "none";
        });
    });

    const editForm = document.getElementById("editProfileForm");

    document.getElementById("editProfileButton").addEventListener("click", function () {
        document.getElementById("editName").value = profile.name;
        document.getElementById("editEmail").value = profile.email;
        document.getElementById("editPhone").value = profile.phone;
        document.getElementById("editLocation").value = profile.location;
        document.getElementById("editSpecialization").value = profile.specialization;

        editForm.hidden = false;
        editForm.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    document.getElementById("cancelEdit").addEventListener("click", function () {
        editForm.hidden = true;
    });

    editForm.addEventListener("submit", function (event) {
        event.preventDefault();

        profile = {
            name: document.getElementById("editName").value.trim(),
            email: document.getElementById("editEmail").value.trim(),
            phone: document.getElementById("editPhone").value.trim(),
            location: document.getElementById("editLocation").value.trim(),
            specialization: document.getElementById("editSpecialization").value.trim()
        };

        localStorage.setItem("electricianProfile", JSON.stringify(profile));

        updateProfileDisplay();
        editForm.hidden = true;

        openModal("Profile Updated", "<p>Your profile information has been updated successfully on this browser.</p>");
    });

    document.getElementById("clearNotifications").addEventListener("click", function () {
        document.querySelectorAll(".notification-item, .mini-notification").forEach(item => {
            item.remove();
        });

        document.getElementById("sideNotificationCount").textContent = "0";
        document.getElementById("topNotificationCount").textContent = "0";

        openModal("Notifications Cleared", "<p>All displayed notifications have been cleared.</p>");
    });

    document.getElementById("topNotificationButton").addEventListener("click", function () {
        showPage("notifications");
    });

    document.querySelectorAll("[data-setting]").forEach(button => {
        button.addEventListener("click", function () {
            const setting = this.dataset.setting;

            const messages = {
                password: "Password management will be available when your authentication system is connected.",
                notifications: "Notification preferences can be configured when notification services are connected.",
                account: "Your account information is available under My Profile.",
                appearance: "The current ElectriKonek blue theme is active.",
                help: "For assistance, contact your ElectriKonek system administrator.",
                about: "ElectriKonek is a web-based platform connecting local customers with registered electricians."
            };

            const titles = {
                password: "Change Password",
                notifications: "Notification Settings",
                account: "Account Settings",
                appearance: "Appearance",
                help: "Help & Support",
                about: "About ElectriKonek"
            };

            openModal(titles[setting], `<p>${messages[setting]}</p>`);
        });
    });

    document.getElementById("cancelLogout").addEventListener("click", function () {
        showPage("dashboard");
    });

    document.getElementById("confirmLogout").addEventListener("click", function () {
        sessionStorage.removeItem("electricianLoggedIn");
        sessionStorage.removeItem("electricianData");

        window.location.href = "select.html";
    });

    showPage("dashboard");

});

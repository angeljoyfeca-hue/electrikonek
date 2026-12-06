
document.addEventListener("DOMContentLoaded", function () {

    // CHECK ADMIN LOGIN

    if (sessionStorage.getItem("adminLoggedIn") !== "true") {
        window.location.replace("adminlogin.html");
        return;
    }

    // ADMIN PROFILE

    let adminData = {};

    try {
        adminData = JSON.parse(sessionStorage.getItem("adminData") || "{}");
    } catch (error) {
        adminData = {};
    }

    const name = adminData.fullName || "LGU Administrator";

    document.getElementById("adminName").textContent = name;
    document.getElementById("welcomeName").textContent = name + "!";

    document.getElementById("currentDate").textContent =
        new Date().toLocaleDateString("en-PH", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        });

    // APPLICATION DATA

    let applications = [];

    try {
        applications = JSON.parse(
            localStorage.getItem("electrikonekApplications") || "[]"
        );

        if (!Array.isArray(applications)) applications = [];

    } catch (error) {
        applications = [];
    }

    function saveApplications() {
        localStorage.setItem(
            "electrikonekApplications",
            JSON.stringify(applications)
        );
    }

    // SUBSCRIPTION DATA

    const plans = {
        Basic: {
            name: "Basic Plan",
            price: "Free",
            period: "No payment required",
            description: "Essential tools for getting started."
        },
        Pro: {
            name: "Pro Plan",
            price: "₱999",
            period: "per month",
            description: "More tools for growing communities."
        },
        Enterprise: {
            name: "Enterprise Plan",
            price: "₱2,499",
            period: "per month",
            description: "Advanced tools for larger communities."
        }
    };

    let currentPlan = localStorage.getItem("electrikonekPlan") || "Basic";

    if (!plans[currentPlan]) currentPlan = "Basic";

    let subscriptionHistory = [];

    try {
        subscriptionHistory = JSON.parse(
            localStorage.getItem("electrikonekSubscriptionHistory") || "[]"
        );

        if (!Array.isArray(subscriptionHistory)) {
            subscriptionHistory = [];
        }
    } catch (error) {
        subscriptionHistory = [];
    }

    // HELPER FUNCTIONS

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    function formatDate(value) {
        if (!value) return "—";

        const date = new Date(value);

        if (isNaN(date.getTime())) return "—";

        return date.toLocaleDateString("en-PH", {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
    }

    function badge(status) {
        return `<span class="status ${status.toLowerCase()}">${escapeHTML(status)}</span>`;
    }

    function countStatus(status) {
        return applications.filter(app => app.status === status).length;
    }

    // NAVIGATION

    const sections = document.querySelectorAll(".page-section");
    const navLinks = document.querySelectorAll(".nav-link");

    const pageTitles = {
        dashboard: "Dashboard Overview",
        applications: "Application Management",
        verification: "Verification Records",
        subscription: "Subscription Management"
    };

    function showSection(sectionId) {

        sections.forEach(section => {
            section.classList.toggle("active", section.id === sectionId);
        });

        navLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.dataset.section === sectionId
            );
        });

        document.getElementById("pageTitle").textContent =
            pageTitles[sectionId] || "Dashboard";

        closeSidebar();

    }

    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            showSection(this.dataset.section);
        });
    });

    document.querySelectorAll("[data-goto]").forEach(button => {
        button.addEventListener("click", function () {
            showSection(this.dataset.goto);
        });
    });

    // MOBILE SIDEBAR

    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");

    document.getElementById("menuToggle").addEventListener("click", function () {
        sidebar.classList.add("open");
        overlay.classList.add("show");
    });

    function closeSidebar() {
        sidebar.classList.remove("open");
        overlay.classList.remove("show");
    }

    document.getElementById("closeSidebar").addEventListener("click", closeSidebar);
    overlay.addEventListener("click", closeSidebar);

    // DASHBOARD OVERVIEW

    function renderDashboard() {

        const pending = countStatus("Pending");
        const approved = countStatus("Approved");
        const rejected = countStatus("Rejected");

        document.getElementById("totalUsers").textContent = applications.length;
        document.getElementById("pendingApplications").textContent = pending;
        document.getElementById("approvedApplications").textContent = approved;
        document.getElementById("rejectedApplications").textContent = rejected;

        document.getElementById("pendingCount").textContent = pending;

        document.getElementById("adminTotal").textContent =
            applications.filter(a => a.accountType === "LGU Admin").length;

        document.getElementById("electricianTotal").textContent =
            applications.filter(a => a.accountType === "Electrician").length;

        document.getElementById("customerTotal").textContent =
            applications.filter(a => a.accountType === "Customer").length;

        const recent = [...applications]
            .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt))
            .slice(0, 5);

        document.getElementById("recentApplications").innerHTML =
            recent.length
                ? recent.map(app => `
                    <tr>
                        <td><strong>${escapeHTML(app.fullName)}</strong></td>
                        <td>${escapeHTML(app.accountType)}</td>
                        <td>${formatDate(app.submittedAt)}</td>
                        <td>${badge(app.status)}</td>
                    </tr>
                `).join("")
                : `<tr><td colspan="4">No applications submitted yet.</td></tr>`;

        document.getElementById("dashboardPlan").textContent =
            plans[currentPlan].name;

    }

    // APPLICATION MANAGEMENT

    const applicationSearch = document.getElementById("applicationSearch");
    const statusFilter = document.getElementById("statusFilter");
    const accountFilter = document.getElementById("accountFilter");
    const applicationsTable = document.getElementById("applicationsTable");

    function renderApplications() {

        const search = applicationSearch.value.toLowerCase().trim();
        const selectedStatus = statusFilter.value;
        const selectedType = accountFilter.value;

        const filtered = applications.filter(app => {

            const matchesSearch =
                (app.fullName || "").toLowerCase().includes(search) ||
                (app.email || "").toLowerCase().includes(search) ||
                (app.username || "").toLowerCase().includes(search);

            const matchesStatus =
                selectedStatus === "All" || app.status === selectedStatus;

            const matchesType =
                selectedType === "All" || app.accountType === selectedType;

            return matchesSearch && matchesStatus && matchesType;

        });

        document.getElementById("appPending").textContent = countStatus("Pending");
        document.getElementById("appApproved").textContent = countStatus("Approved");
        document.getElementById("appRejected").textContent = countStatus("Rejected");

        applicationsTable.innerHTML = filtered.map(app => `
            <tr>
                <td><strong>${escapeHTML(app.fullName)}</strong></td>
                <td>${escapeHTML(app.email)}</td>
                <td>${escapeHTML(app.accountType)}</td>
                <td>${formatDate(app.submittedAt)}</td>
                <td>${badge(app.status)}</td>
                <td>
                    <button class="table-action" data-action="view" data-id="${app.id}">
                        View
                    </button>

                    ${app.status === "Pending" ? `
                        <button class="table-action" data-action="approve" data-id="${app.id}">
                            Approve
                        </button>
                        <button class="table-action danger" data-action="reject" data-id="${app.id}">
                            Reject
                        </button>
                    ` : ""}
                </td>
            </tr>
        `).join("");

        document.getElementById("applicationsEmpty").style.display =
            filtered.length ? "none" : "block";

    }

    applicationSearch.addEventListener("input", renderApplications);
    statusFilter.addEventListener("change", renderApplications);
    accountFilter.addEventListener("change", renderApplications);

    // APPLICANT DETAILS MODAL

    const modal = document.getElementById("appModal");
    const modalDetails = document.getElementById("modalDetails");
    const modalActions = document.getElementById("modalActions");

    function closeModal() {
        modal.classList.remove("show");
    }

    document.getElementById("closeModal").addEventListener("click", closeModal);

    modal.addEventListener("click", function (event) {
        if (event.target === modal) closeModal();
    });

    function showApplicant(id) {

        const app = applications.find(item => String(item.id) === String(id));

        if (!app) return;

        const details = [
            ["Full Name", app.fullName],
            ["Email Address", app.email],
            ["Contact Number", app.contactNumber],
            ["Username", app.username],
            ["Account Type", app.accountType],
            ["Address", app.address],
            ["Location", app.location],
            ["LGU Name", app.lguName],
            ["Position", app.position],
            ["Work Experience", app.experience],
            ["Certificate", app.certificate],
            ["Date Submitted", formatDate(app.submittedAt)],
            ["Review Date", formatDate(app.reviewDate)],
            ["Status", app.status]
        ];

        modalDetails.innerHTML = details
            .filter(([label, value]) => value !== undefined && value !== "")
            .map(([label, value]) => `
                <div class="detail-item">
                    <span>${escapeHTML(label)}</span>
                    <strong>${escapeHTML(value)}</strong>
                </div>
            `).join("");

        modalActions.innerHTML = app.status === "Pending"
            ? `
                <button class="table-action danger" data-modal-action="reject">
                    Reject Application
                </button>
                <button class="primary-button" data-modal-action="approve">
                    Approve Application
                </button>
            `
            : `
                <button class="primary-button" data-modal-action="close">
                    Close
                </button>
            `;

        modal.classList.add("show");

        modalActions.querySelectorAll("[data-modal-action]").forEach(button => {
            button.addEventListener("click", function () {

                const action = this.dataset.modalAction;

                if (action === "close") {
                    closeModal();
                } else {
                    updateApplication(id, action === "approve" ? "Approved" : "Rejected");
                    closeModal();
                }

            });
        });

    }

    // APPROVE AND REJECT

    function updateApplication(id, newStatus) {

        const app = applications.find(item => String(item.id) === String(id));

        if (!app || app.status !== "Pending") return;

        const confirmed = confirm(
            `Are you sure you want to ${newStatus.toLowerCase()} this application?`
        );

        if (!confirmed) return;

        app.status = newStatus;
        app.reviewDate = new Date().toISOString();

        saveApplications();

        renderAll();

        alert(`Application successfully ${newStatus.toLowerCase()}.`);

    }

    applicationsTable.addEventListener("click", function (event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const id = button.dataset.id;
        const action = button.dataset.action;

        if (action === "view") {
            showApplicant(id);
        } else if (action === "approve") {
            updateApplication(id, "Approved");
        } else if (action === "reject") {
            updateApplication(id, "Rejected");
        }

    });

    // VERIFICATION RECORDS

    const verificationSearch = document.getElementById("verificationSearch");

    function renderVerification() {

        const search = verificationSearch.value.toLowerCase().trim();

        const filtered = applications.filter(app =>
            (app.fullName || "").toLowerCase().includes(search) ||
            (app.email || "").toLowerCase().includes(search) ||
            (app.accountType || "").toLowerCase().includes(search)
        );

        document.getElementById("recordTotal").textContent = applications.length;
        document.getElementById("recordApproved").textContent = countStatus("Approved");
        document.getElementById("recordPending").textContent = countStatus("Pending");
        document.getElementById("recordRejected").textContent = countStatus("Rejected");

        document.getElementById("verificationTable").innerHTML =
            filtered.map(app => `
                <tr>
                    <td><strong>${escapeHTML(app.fullName)}</strong></td>
                    <td>${escapeHTML(app.accountType)}</td>
                    <td>${escapeHTML(app.email)}</td>
                    <td>${formatDate(app.submittedAt)}</td>
                    <td>${formatDate(app.reviewDate)}</td>
                    <td>${badge(app.status)}</td>
                </tr>
            `).join("");

        document.getElementById("verificationEmpty").style.display =
            filtered.length ? "none" : "block";

    }

    verificationSearch.addEventListener("input", renderVerification);

    // EXPORT RECORDS

    document.getElementById("exportRecords").addEventListener("click", function () {

        if (!applications.length) {
            alert("There are no verification records to export.");
            return;
        }

        const headers = [
            "Full Name",
            "Email",
            "Contact Number",
            "Account Type",
            "Username",
            "Submitted Date",
            "Review Date",
            "Status"
        ];

        const rows = applications.map(app => [
            app.fullName,
            app.email,
            app.contactNumber,
            app.accountType,
            app.username,
            formatDate(app.submittedAt),
            formatDate(app.reviewDate),
            app.status
        ]);

        const csv = [headers, ...rows]
            .map(row => row.map(value =>
                `"${String(value ?? "").replace(/"/g, '""')}"`
            ).join(","))
            .join("\n");

        const blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;"
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "ElectriKonek_Verification_Records.csv";
        link.click();

        URL.revokeObjectURL(url);

    });

    // SUBSCRIPTION

    function renderSubscription() {

        const plan = plans[currentPlan];

        document.getElementById("currentPlanName").textContent = plan.name;
        document.getElementById("currentPlanDescription").textContent = plan.description;
        document.getElementById("currentPlanPrice").textContent = plan.price;
        document.getElementById("currentPlanPeriod").textContent = plan.period;

        document.querySelectorAll(".plan-button").forEach(button => {

            const selected = button.dataset.plan === currentPlan;

            button.textContent = selected
                ? "Current Plan"
                : "Select " + button.dataset.plan;

            button.disabled = selected;
            button.classList.toggle("selected", selected);

        });

        document.getElementById("subscriptionHistory").innerHTML =
            subscriptionHistory.length
                ? subscriptionHistory.map(item => `
                    <tr>
                        <td>${escapeHTML(item.plan)}</td>
                        <td>${formatDate(item.date)}</td>
                        <td>${escapeHTML(item.amount)}</td>
                        <td>${badge("Approved")}</td>
                    </tr>
                `).join("")
                : `<tr><td colspan="4">No subscription history available.</td></tr>`;

    }

    document.querySelectorAll(".plan-button").forEach(button => {

        button.addEventListener("click", function () {

            const selectedPlan = this.dataset.plan;

            if (!plans[selectedPlan] || selectedPlan === currentPlan) return;

            if (!confirm(`Do you want to select the ${selectedPlan} Plan?`)) return;

            currentPlan = selectedPlan;

            localStorage.setItem("electrikonekPlan", currentPlan);

            subscriptionHistory.unshift({
                plan: plans[selectedPlan].name,
                date: new Date().toISOString(),
                amount: plans[selectedPlan].price
            });

            localStorage.setItem(
                "electrikonekSubscriptionHistory",
                JSON.stringify(subscriptionHistory)
            );

            renderSubscription();
            renderDashboard();

            alert("Plan selected successfully. This is a demonstration only; no payment was processed.");

        });

    });

    // LOGOUT

    document.getElementById("logoutButton").addEventListener("click", function () {

        if (!confirm("Are you sure you want to logout?")) return;

        sessionStorage.removeItem("adminLoggedIn");
        sessionStorage.removeItem("adminData");

        window.location.replace("adminlogin.html");

    });

    // INITIALIZE

    function renderAll() {
        renderDashboard();
        renderApplications();
        renderVerification();
        renderSubscription();
    }

    renderAll();

});

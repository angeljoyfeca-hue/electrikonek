
document.addEventListener("DOMContentLoaded", function () {

    const accountTitle = document.getElementById("accountTitle");
    const pageSubtitle = document.getElementById("pageSubtitle");
    const accountOptions = document.getElementById("accountOptions");
    const loginButton = document.getElementById("loginButton");
    const registerButton = document.getElementById("registerButton");
    const formContainer = document.getElementById("formContainer");
    const backButton = document.getElementById("backButton");
    const accountForm = document.getElementById("accountForm");
    const formTitle = document.getElementById("formTitle");
    const formSubtitle = document.getElementById("formSubtitle");
    const formFields = document.getElementById("formFields");
    const submitButton = document.getElementById("submitButton");
    const switchText = document.getElementById("switchText");
    const registerDescription = document.getElementById("registerDescription");

    const validAccountTypes = [
        "LGU Admin",
        "Electrician",
        "Customer"
    ];

    const demoAccounts = {
        "LGU Admin": {
            email: "admin@electrikonek.com",
            password: "Admin123",
            username: "admin",
            fullName: "LGU Administrator",
            dashboard: "admindashboard.html"
        },

        "Electrician": {
            email: "electrician@electrikonek.com",
            password: "Electric123",
            username: "electrician",
            fullName: "Demo Electrician",
            dashboard: "electriciandashboard.html"
        },

        "Customer": {
            email: "customer@electrikonek.com",
            password: "Customer123",
            username: "customer",
            fullName: "Demo Customer",
            dashboard: "customerdashboard.html"
        }
    };

    let currentForm = "login";

    const selectedAccountType =
        sessionStorage.getItem("selectedAccountType");

    if (!selectedAccountType ||
        !validAccountTypes.includes(selectedAccountType)) {

        window.location.href = "homepage.html";
        return;
    }

    accountTitle.textContent = selectedAccountType + " Account";

    pageSubtitle.textContent = "Choose an option to continue.";

    registerDescription.textContent =
        "Create your " + selectedAccountType + " account.";

    function showOptions() {

        accountOptions.style.display = "flex";
        formContainer.style.display = "none";

        pageSubtitle.textContent = "Choose an option to continue.";

    }

    function showForm(formType) {

        currentForm = formType;

        accountOptions.style.display = "none";
        formContainer.style.display = "block";

        formFields.innerHTML = "";

        if (formType === "login") {

            formTitle.textContent = selectedAccountType + " Login";

            formSubtitle.textContent =
                "Enter your account credentials.";

            submitButton.textContent = "Login";

            formFields.innerHTML = `
                <div class="form-group">
                    <label for="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Enter your email address"
                        required
                    >
                </div>

                <div class="form-group">
                    <label for="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Enter your password"
                        required
                    >
                </div>
            `;

            switchText.innerHTML = `
                Don't have an account?
                <button type="button" id="switchFormButton">
                    Register
                </button>
            `;

        } else {

            formTitle.textContent =
                selectedAccountType + " Registration";

            formSubtitle.textContent =
                "Fill in the required information to create your account.";

            submitButton.textContent = "Register";

            let additionalFields = "";

            if (selectedAccountType === "LGU Admin") {

                additionalFields = `
                    <div class="form-group">
                        <label for="lguName">LGU Name</label>
                        <input type="text" id="lguName"
                            placeholder="Enter LGU name" required>
                    </div>

                    <div class="form-group">
                        <label for="position">Position</label>
                        <input type="text" id="position"
                            placeholder="Enter your position" required>
                    </div>
                `;

            } else if (selectedAccountType === "Electrician") {

                additionalFields = `
                    <div class="form-group">
                        <label for="address">Complete Address</label>
                        <input type="text" id="address"
                            placeholder="Enter your address" required>
                    </div>

                    <div class="form-group">
                        <label for="experience">Work Experience</label>
                        <input type="text" id="experience"
                            placeholder="Enter work experience" required>
                    </div>

                    <div class="form-group">
                        <label for="certificate">Certificate / NC II Details</label>
                        <input type="text" id="certificate"
                            placeholder="Enter certificate details" required>
                    </div>
                `;

            } else if (selectedAccountType === "Customer") {

                additionalFields = `
                    <div class="form-group">
                        <label for="address">Complete Address</label>
                        <input type="text" id="address"
                            placeholder="Enter your address" required>
                    </div>

                    <div class="form-group">
                        <label for="location">Location / Municipality</label>
                        <input type="text" id="location"
                            placeholder="Enter your location" required>
                    </div>
                `;

            }

            formFields.innerHTML = `
                <div class="form-group">
                    <label for="fullName">Full Name</label>
                    <input type="text" id="fullName"
                        placeholder="Enter your full name" required>
                </div>

                <div class="form-group">
                    <label for="email">Email Address</label>
                    <input type="email" id="email"
                        placeholder="Enter your email address" required>
                </div>

                <div class="form-group">
                    <label for="contactNumber">Contact Number</label>
                    <input type="tel" id="contactNumber"
                        placeholder="Enter your contact number" required>
                </div>

                ${additionalFields}

                <div class="form-group">
                    <label for="username">Username</label>
                    <input type="text" id="username"
                        placeholder="Create a username" required>
                </div>

                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password"
                        placeholder="Create a password"
                        minlength="8" required>
                </div>

                <div class="form-group">
                    <label for="confirmPassword">Confirm Password</label>
                    <input type="password" id="confirmPassword"
                        placeholder="Confirm your password"
                        minlength="8" required>
                </div>
            `;

            switchText.innerHTML = `
                Already have an account?
                <button type="button" id="switchFormButton">
                    Login
                </button>
            `;

        }

        pageSubtitle.textContent =
            formType === "login"
                ? "Login to your " + selectedAccountType + " account."
                : "Register your " + selectedAccountType + " account.";

        document.getElementById("switchFormButton")
            .addEventListener("click", function () {

                showForm(
                    currentForm === "login" ? "register" : "login"
                );

            });

    }

    loginButton.addEventListener("click", function () {
        showForm("login");
    });

    registerButton.addEventListener("click", function () {
        showForm("register");
    });

    backButton.addEventListener("click", function () {
        showOptions();
    });

    accountForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!accountForm.reportValidity()) {
            return;
        }

        const email = document.getElementById("email").value.trim();

        const password = document.getElementById("password").value;

        if (currentForm === "login") {

            const demoAccount = demoAccounts[selectedAccountType];

            if (
                email === demoAccount.email &&
                password === demoAccount.password
            ) {

                sessionStorage.setItem(
                    "loggedInUser",
                    JSON.stringify({
                        accountType: selectedAccountType,
                        email: demoAccount.email,
                        username: demoAccount.username,
                        fullName: demoAccount.fullName
                    })
                );

                sessionStorage.setItem("isLoggedIn", "true");

                window.location.href = demoAccount.dashboard;

                return;

            }

            alert("Invalid email or password. Please try again.");

            return;

        }

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {

            alert("Passwords do not match. Please try again.");

            return;

        }

        if (password.length < 8) {

            alert("Password must contain at least 8 characters.");

            return;

        }

        const registrationData = {
            accountType: selectedAccountType,
            fullName: document.getElementById("fullName").value.trim(),
            email: email,
            contactNumber: document.getElementById("contactNumber").value.trim(),
            username: document.getElementById("username").value.trim(),
            submittedAt: new Date().toISOString()
        };

        if (selectedAccountType === "LGU Admin") {

            registrationData.lguName =
                document.getElementById("lguName").value.trim();

            registrationData.position =
                document.getElementById("position").value.trim();

        }

        if (selectedAccountType === "Electrician") {

            registrationData.address =
                document.getElementById("address").value.trim();

            registrationData.experience =
                document.getElementById("experience").value.trim();

            registrationData.certificate =
                document.getElementById("certificate").value.trim();

        }

        if (selectedAccountType === "Customer") {

            registrationData.address =
                document.getElementById("address").value.trim();

            registrationData.location =
                document.getElementById("location").value.trim();

        }

        sessionStorage.setItem(
            "registrationData",
            JSON.stringify(registrationData)
        );

        window.location.href = "submit.html";

    });

    showOptions();

});

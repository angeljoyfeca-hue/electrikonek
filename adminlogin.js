
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("adminLoginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");
    const rememberMe = document.getElementById("rememberMe");
    const loginMessage = document.getElementById("loginMessage");
    const forgotPassword = document.getElementById("forgotPassword");

    const ADMIN_EMAIL = "admin@electrikonek.com";
    const ADMIN_PASSWORD = "Admin123";

    if (sessionStorage.getItem("adminLoggedIn") === "true") {
        window.location.replace("admindashboard.html");
        return;
    }

    const rememberedEmail = localStorage.getItem("rememberedAdminEmail");

    if (rememberedEmail) {
        emailInput.value = rememberedEmail;
        rememberMe.checked = true;
    }

    togglePassword.addEventListener("click", function () {

        const isPassword = passwordInput.type === "password";

        passwordInput.type = isPassword ? "text" : "password";

        togglePassword.innerHTML = isPassword
            ? '<i class="fa-regular fa-eye-slash"></i>'
            : '<i class="fa-regular fa-eye"></i>';

    });

    forgotPassword.addEventListener("click", function (event) {
        event.preventDefault();
        alert("Please contact the ElectriKonek system administrator to reset your password.");
    });

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = emailInput.value.trim().toLowerCase();
        const password = passwordInput.value;

        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {

            if (rememberMe.checked) {
                localStorage.setItem("rememberedAdminEmail", email);
            } else {
                localStorage.removeItem("rememberedAdminEmail");
            }

            sessionStorage.setItem("adminLoggedIn", "true");

            sessionStorage.setItem("adminData", JSON.stringify({
                fullName: "LGU Administrator",
                email: ADMIN_EMAIL,
                accountType: "LGU Admin"
            }));

            loginMessage.textContent = "Login successful. Redirecting to dashboard...";
            loginMessage.style.color = "#16875a";

            window.location.replace("admindashboard.html");

        } else {

            loginMessage.textContent = "Invalid email address or password. Please try again.";
            loginMessage.style.color = "#d44c4c";

            passwordInput.value = "";
            passwordInput.focus();

        }

    });

});

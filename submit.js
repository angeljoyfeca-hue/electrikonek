
document.addEventListener("DOMContentLoaded", function () {

    const registrationData = JSON.parse(
        sessionStorage.getItem("registrationData") || "{}"
    );

    if (!registrationData.accountType) {
        alert("No registration information found.");
        window.location.href = "homepage.html";
        return;
    }

    const accountType = registrationData.accountType;

    const successMessages = {
        "LGU Admin":
            "You have successfully submitted your LGU Admin registration request.",

        "Electrician":
            "You have successfully submitted your Electrician registration request.",

        "Customer":
            "You have successfully submitted your Customer registration request."
    };

    document.getElementById("successMessage").textContent =
        successMessages[accountType];

    document.getElementById("userName").textContent =
        registrationData.fullName || "Not provided";

    document.getElementById("userEmail").textContent =
        registrationData.email || "Not provided";

    document.getElementById("userType").textContent =
        accountType;

    document.getElementById("userContact").textContent =
        registrationData.contactNumber || "Not provided";

    document.getElementById("userUsername").textContent =
        registrationData.username || "Not provided";

    const date = registrationData.submittedAt
        ? new Date(registrationData.submittedAt)
        : new Date();

    document.getElementById("submittedDate").textContent =
        date.toLocaleDateString("en-PH", {
            month: "short",
            day: "numeric",
            year: "numeric"
        }) + " • " +
        date.toLocaleTimeString("en-PH", {
            hour: "2-digit",
            minute: "2-digit"
        });

    document.getElementById("homeButton").addEventListener("click", function () {

        sessionStorage.removeItem("selectedAccountType");
        sessionStorage.removeItem("registrationData");

        window.location.href = "homepage.html";

    });

    document.getElementById("loginButton").addEventListener("click", function () {

        sessionStorage.setItem("selectedAccountType", accountType);

        window.location.href = "select.html";

    });

});

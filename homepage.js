
document.addEventListener("DOMContentLoaded", function () {

    const accountCards = document.querySelectorAll(".account-card");

    accountCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const accountType = card.dataset.account;

            const allowedAccounts = [
                "LGU Admin",
                "Electrician",
                "Customer"
            ];

            if (!allowedAccounts.includes(accountType)) {
                alert("Invalid account type selected.");
                return;
            }

            sessionStorage.setItem("selectedAccountType", accountType);

            window.location.href = "select.html";

        });

    });

});

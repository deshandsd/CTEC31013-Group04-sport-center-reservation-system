/* Client-side form validation for Login & Registration screens */

document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    // Login Form Validation & Frontend Demo Redirect
    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (!loginForm.checkValidity()) {
                loginForm.classList.add("was-validated");
                return;
            }

            loginForm.classList.add("was-validated");
            const alertBox = document.getElementById("loginAlert");
            if (alertBox) {
                alertBox.classList.remove("d-none");
            }
            setTimeout(function () {
                window.location.href = "index.html";
            }, 900);
        });
    }

    // Registration Form Validation & Password Match Check
    if (registerForm) {
        const passwordInput = document.getElementById("signupPassword");
        const confirmInput = document.getElementById("confirmPassword");

        const validatePasswordMatch = function () {
            if (confirmInput.value && passwordInput.value !== confirmInput.value) {
                confirmInput.setCustomValidity("Passwords do not match");
            } else {
                confirmInput.setCustomValidity("");
            }
        };

        if (passwordInput && confirmInput) {
            passwordInput.addEventListener("input", validatePasswordMatch);
            confirmInput.addEventListener("input", validatePasswordMatch);
        }

        registerForm.addEventListener("submit", function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (passwordInput && confirmInput) {
                validatePasswordMatch();
            }

            if (!registerForm.checkValidity()) {
                registerForm.classList.add("was-validated");
                return;
            }

            registerForm.classList.add("was-validated");
            const alertBox = document.getElementById("registerAlert");
            if (alertBox) {
                alertBox.classList.remove("d-none");
            }
            setTimeout(function () {
                window.location.href = "login.html";
            }, 1000);
        });
    }
});

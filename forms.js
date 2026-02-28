document.addEventListener("DOMContentLoaded", function () {

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

const signupForm = document.querySelector(".signup-card form");

if (signupForm) {
    const messageBox = signupForm.querySelector(".form-message");

    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const inputs = signupForm.querySelectorAll("input");
        const firstName = inputs[0].value.trim();
        const lastName = inputs[1].value.trim();
        const email = signupForm.querySelector('input[type="email"]').value.trim();
        const password = signupForm.querySelector('#passbox').value.trim();
        const confirmPassword = signupForm.querySelectorAll('input[type="password"]')[1].value.trim();

        messageBox.textContent = "";
        messageBox.className = "form-message";

        if (firstName === "" || lastName === "") {
            messageBox.textContent = "Please enter your full name.";
            messageBox.classList.add("error");
            return;
        }

        if (!validateEmail(email)) {
            messageBox.textContent = "Please enter a valid email address.";
            messageBox.classList.add("error");
            return;
        }

        if (password.length < 8) {
            messageBox.textContent = "Password must be at least 8 characters long.";
            messageBox.classList.add("error");
            return;
        }

        if (password !== confirmPassword) {
            messageBox.textContent = "Passwords do not match.";
            messageBox.classList.add("error");
            return;
        }

        messageBox.textContent = "Account created successfully!";
        messageBox.classList.add("success");
        signupForm.reset();
    });
}

const loginForm = document.querySelector(".login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const emailInput = loginForm.querySelector('input[type="email"]');
        const passwordInput = loginForm.querySelector('input[type="password"]');
        const messageBox = loginForm.querySelector(".form-message");

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        messageBox.textContent = "";
        messageBox.className = "form-message";

        if (email === "" || password === "") {
            messageBox.textContent = "Please fill in all fields.";
            messageBox.classList.add("error");
            return;
        }

        messageBox.textContent = "Login successful!";
        messageBox.classList.add("success");

        loginForm.reset();
    });
}

const contactForm = document.querySelector(".message-form");

if (contactForm) {
    const messageBox = contactForm.querySelector(".form-message");

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const firstName = contactForm.querySelector('input[type="text"]').value.trim();
        const email = contactForm.querySelector('input[type="email"]').value.trim();
        const message = contactForm.querySelector('textarea').value.trim();

        messageBox.textContent = "";
        messageBox.className = "form-message";

        if (firstName === "") {
            messageBox.textContent = "Please enter your name.";
            messageBox.classList.add("error");
            return;
        }

        if (!validateEmail(email)) {
            messageBox.textContent = "Please enter a valid email.";
            messageBox.classList.add("error");
            return;
        }

        if (message === "") {
            messageBox.textContent = "Please enter your message.";
            messageBox.classList.add("error");
            return;
        }

        messageBox.textContent = "Message sent successfully!";
        messageBox.classList.add("success");
        contactForm.reset();
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

});
// Wait for the document to be fully loaded before running script
document.addEventListener("DOMContentLoaded", function() {
    
    const registerForm = document.getElementById("register-form");

    // Only run this code if we are on a page with the register-form
    if (registerForm) {
        
        registerForm.addEventListener("submit", function(event) {
            // Stop the form from submitting normally
            event.preventDefault(); 
            
            // Clear all previous errors
            clearErrors();
            
            // Perform validation
            let isValid = validateRegistration();
            
            if (isValid) {
                // If everything is good, show a success message
                alert("Registration successful! (In a real app, this would send data to a server)");
                registerForm.reset(); // Clear the form
            }
        });
    }

    // You can add a similar check for the login-form here
});


function validateRegistration() {
    let isValid = true;
    
    // Get form inputs
    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const passwordConfirm = document.getElementById("password-confirm");

    // 1. Username Check
    if (username.value.trim() === "") {
        setError("username-error", "Username is required.");
        isValid = false;
    }

    // 2. Email Check (basic format)
    if (!isValidEmail(email.value.trim())) {
        setError("email-error", "Please enter a valid email address.");
        isValid = false;
    }

    // 3. Password Check
    if (password.value.length < 8) {
        setError("password-error", "Password must be at least 8 characters long.");
        isValid = false;
    }

    // 4. Password Confirm Check
    if (password.value !== passwordConfirm.value) {
        setError("password-confirm-error", "Passwords do not match.");
        isValid = false;
    } else if (passwordConfirm.value.trim() === "") {
        setError("password-confirm-error", "Please confirm your password.");
        isValid = false;
    }
    
    return isValid;
}

// --- Helper Functions ---

// Sets an error message for a specific field
function setError(errorId, message) {
    document.getElementById(errorId).textContent = message;
}

// Clears all error messages
function clearErrors() {
    const errorElements = document.querySelectorAll(".error");
    errorElements.forEach(element => {
        element.textContent = "";
    });
}

// Simple regex for email validation
function isValidEmail(email) {
    const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return re.test(email);
}
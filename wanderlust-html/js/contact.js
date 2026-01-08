// Contact Form - Validation and Submission Logic

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('inquiryForm');
    
    // Form submit event
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Validate form
        if (validateForm()) {
            // Show success message
            showSuccessMessage();
            
            // Reset form
            form.reset();
            
            // Clear validation classes
            clearValidationClasses();
            
            // Hide error message if visible
            hideErrorMessage();
        }
    });

    // Real-time validation on input
    document.getElementById('fullName').addEventListener('blur', validateName);
    document.getElementById('email').addEventListener('blur', validateEmail);
    document.getElementById('contactNumber').addEventListener('blur', validatePhone);
    document.getElementById('destination').addEventListener('blur', validateDestination);
});

/**
 * Validate entire form
 * @returns {boolean} - True if form is valid, false otherwise
 */
function validateForm() {
    let isValid = true;

    // Validate name
    if (!validateName()) {
        isValid = false;
    }

    // Validate email
    if (!validateEmail()) {
        isValid = false;
    }

    // Validate phone
    if (!validatePhone()) {
        isValid = false;
    }

    // Validate destination
    if (!validateDestination()) {
        isValid = false;
    }

    return isValid;
}

/**
 * Validate name field
 * @returns {boolean} - True if valid, false otherwise
 */
function validateName() {
    const nameInput = document.getElementById('fullName');
    const nameError = document.getElementById('nameError');
    const name = nameInput.value.trim();

    if (name === '') {
        nameInput.classList.add('is-invalid');
        nameError.textContent = 'Name cannot be empty.';
        return false;
    } else if (name.length < 3) {
        nameInput.classList.add('is-invalid');
        nameError.textContent = 'Name must be at least 3 characters long.';
        return false;
    } else {
        nameInput.classList.remove('is-invalid');
        nameInput.classList.add('is-valid');
        nameError.textContent = '';
        return true;
    }
}

/**
 * Validate email field
 * @returns {boolean} - True if valid, false otherwise
 */
function validateEmail() {
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const email = emailInput.value.trim();

    // Email regex pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === '') {
        emailInput.classList.add('is-invalid');
        emailError.textContent = 'Email cannot be empty.';
        return false;
    } else if (!emailPattern.test(email)) {
        emailInput.classList.add('is-invalid');
        emailError.textContent = 'Email must contain an "@" symbol and be valid.';
        return false;
    } else {
        emailInput.classList.remove('is-invalid');
        emailInput.classList.add('is-valid');
        emailError.textContent = '';
        return true;
    }
}

/**
 * Validate phone number field
 * @returns {boolean} - True if valid, false otherwise
 */
function validatePhone() {
    const phoneInput = document.getElementById('contactNumber');
    const phoneError = document.getElementById('phoneError');
    const phone = phoneInput.value.trim();

    // Check if phone contains only numbers (and optional +, -, spaces)
    const phonePattern = /^[\d\s\-\+\(\)]+$/;

    if (phone === '') {
        phoneInput.classList.add('is-invalid');
        phoneError.textContent = 'Contact number cannot be empty.';
        return false;
    } else if (!phonePattern.test(phone)) {
        phoneInput.classList.add('is-invalid');
        phoneError.textContent = 'Contact number must be numeric.';
        return false;
    } else if (phone.replace(/\D/g, '').length < 7) {
        phoneInput.classList.add('is-invalid');
        phoneError.textContent = 'Contact number must have at least 7 digits.';
        return false;
    } else {
        phoneInput.classList.remove('is-invalid');
        phoneInput.classList.add('is-valid');
        phoneError.textContent = '';
        return true;
    }
}

/**
 * Validate destination field
 * @returns {boolean} - True if valid, false otherwise
 */
function validateDestination() {
    const destinationInput = document.getElementById('destination');
    const destinationError = document.getElementById('destinationError');
    const destination = destinationInput.value;

    if (destination === '') {
        destinationInput.classList.add('is-invalid');
        destinationError.textContent = 'Please select a destination.';
        return false;
    } else {
        destinationInput.classList.remove('is-invalid');
        destinationInput.classList.add('is-valid');
        destinationError.textContent = '';
        return true;
    }
}

/**
 * Show success message alert
 */
function showSuccessMessage() {
    const successAlert = document.getElementById('successAlert');
    const errorAlert = document.getElementById('errorAlert');

    // Hide error alert if visible
    errorAlert.classList.add('d-none');

    // Show success alert
    successAlert.classList.remove('d-none');

    // Auto-hide success message after 5 seconds
    setTimeout(function() {
        successAlert.classList.add('d-none');
    }, 5000);

    // Scroll to alert
    successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/**
 * Show error message alert
 * @param {string} message - Error message to display
 */
function showErrorMessage(message) {
    const errorAlert = document.getElementById('errorAlert');
    const errorMessage = document.getElementById('errorMessage');

    errorMessage.textContent = message;
    errorAlert.classList.remove('d-none');

    // Auto-hide error message after 5 seconds
    setTimeout(function() {
        errorAlert.classList.add('d-none');
    }, 5000);
}

/**
 * Hide error message alert
 */
function hideErrorMessage() {
    const errorAlert = document.getElementById('errorAlert');
    errorAlert.classList.add('d-none');
}

/**
 * Clear validation classes from all form fields
 */
function clearValidationClasses() {
    const formFields = document.querySelectorAll('.form-control, .form-select');
    formFields.forEach(field => {
        field.classList.remove('is-valid', 'is-invalid');
    });

    // Clear error messages
    document.getElementById('nameError').textContent = '';
    document.getElementById('emailError').textContent = '';
    document.getElementById('phoneError').textContent = '';
    document.getElementById('destinationError').textContent = '';
}

/* ============================================
   REGISTRATION FORM VALIDATION SCRIPT
   jQuery-based Client-Side Validation
   ============================================ */

$(document).ready(function () {

    // ============================================
    // REGEX PATTERNS & CONSTANTS
    // ============================================
    const nameRegex = /^[A-Za-z]+$/;
    const emailFullRegex = /^[a-zA-Z0-9._%-]{1,64}@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    const allowedFileExtensions = ['jpg', 'jpeg', 'png'];
    const maxFileSize = 1024 * 1024; // 1 MB
    
    // Valid top-level domains list
    const validTLDs = ['com', 'org', 'net', 'edu', 'gov', 'mil', 'int', 'co', 'uk', 'us', 'ca', 'au', 'de', 'fr', 'it', 'es', 'nl', 'be', 'ch', 'se', 'no', 'dk', 'fi', 'pl', 'ru', 'cn', 'jp', 'kr', 'in', 'br', 'mx', 'za', 'ae', 'sg', 'hk', 'tw', 'nz', 'ie', 'pt', 'gr', 'cz', 'hu', 'ro', 'bg', 'hr', 'sk', 'si', 'lt', 'lv', 'ee', 'ph', 'th', 'my', 'id', 'vn', 'pk', 'bd', 'ar', 'cl', 'pe', 'co', 've', 'ec', 'uy', 'py', 'bo', 'ng', 'ke', 'gh', 'tz', 'ug', 'eg', 'ma', 'tn', 'ht', 'do', 'cu', 'jm', 'bs', 'ag', 'bz', 'sv', 'ni', 'gt', 'cr', 'pa', 'info', 'biz', 'name', 'pro', 'aero', 'asia', 'cat', 'coop', 'jobs', 'mobi', 'museum', 'tel', 'travel', 'xxx', 'dev', 'app', 'blog', 'cloud', 'digital', 'online', 'site', 'space', 'tech', 'store', 'tv', 'cc', 'ws'];

    // ============================================
    // EVENT LISTENERS - FORM INTERACTIONS
    // ============================================

    // Department change - Update form styling based on selected department
    $('#department').on('change', function () {
        const selectedDept = $(this).val();
        const allFormGroups = $('.form-group');

        // Remove all department classes
        allFormGroups.removeClass('hr-dept it-dept sales-dept finance-dept');

        // Add appropriate department class
        if (selectedDept) {
            allFormGroups.addClass(selectedDept + '-dept');
        }

        // Clear all error messages
        $('.error-message').text('');
    });

    // Real-time validation on blur events
    $('#fname').on('blur', function () { validateFirstName(); });
    $('#mname').on('blur', function () { validateMiddleName(); });
    $('#lname').on('blur', function () { validateLastName(); });
    $('#email').on('blur', function () { validateEmail(); });
    $('#password').on('blur', function () { validatePassword(); });
    $('#confirmPassword').on('blur', function () { validateConfirmPassword(); });

    // Live password requirement checker on input
    $('#password').on('input', function () {
        checkPasswordRequirements();
    });

    // Password visibility toggles (Show/Hide)
    $('#passwordToggle').on('click', function (e) {
        e.preventDefault();
        togglePasswordVisibility('#password', this);
    });

    $('#confirmPasswordToggle').on('click', function (e) {
        e.preventDefault();
        togglePasswordVisibility('#confirmPassword', this);
    });

    // Profile picture validation on file selection
    $('#profilePic').on('change', function () {
        validateProfilePic();
    });

    // ============================================
    // VALIDATION FUNCTIONS - INDIVIDUAL FIELDS
    // ============================================

    /**
     * Validate First Name
     * - Required field
     * - Only letters allowed
     * - Minimum 2 characters
     */
    function validateFirstName() {
        const fname = $('#fname').val().trim();
        const errorElem = $('#fnameError');

        if (fname === '') {
            errorElem.text('First Name is required');
            $('#fname').addClass('invalid').removeClass('valid');
            return false;
        }

        if (!nameRegex.test(fname)) {
            errorElem.text('First Name must contain only letters');
            $('#fname').addClass('invalid').removeClass('valid');
            return false;
        }

        if (fname.length < 2) {
            errorElem.text('First Name must be at least 2 characters');
            $('#fname').addClass('invalid').removeClass('valid');
            return false;
        }

        errorElem.text('');
        $('#fname').addClass('valid').removeClass('invalid');
        return true;
    }

    /**
     * Validate Middle Name
     * - Optional field
     * - Only letters allowed if provided
     */
    function validateMiddleName() {
        const mname = $('#mname').val().trim();
        const errorElem = $('#mnameError');

        if (mname === '') {
            errorElem.text('');
            $('#mname').removeClass('invalid valid');
            return true;
        }

        if (!nameRegex.test(mname)) {
            errorElem.text('Middle Name must contain only letters');
            $('#mname').addClass('invalid').removeClass('valid');
            return false;
        }

        errorElem.text('');
        $('#mname').addClass('valid').removeClass('invalid');
        return true;
    }

    /**
     * Validate Last Name
     * - Required field
     * - Only letters allowed
     * - Minimum 2 characters
     */
    function validateLastName() {
        const lname = $('#lname').val().trim();
        const errorElem = $('#lnameError');

        if (lname === '') {
            errorElem.text('Last Name is required');
            $('#lname').addClass('invalid').removeClass('valid');
            return false;
        }

        if (!nameRegex.test(lname)) {
            errorElem.text('Last Name must contain only letters');
            $('#lname').addClass('invalid').removeClass('valid');
            return false;
        }

        if (lname.length < 2) {
            errorElem.text('Last Name must be at least 2 characters');
            $('#lname').addClass('invalid').removeClass('valid');
            return false;
        }

        errorElem.text('');
        $('#lname').addClass('valid').removeClass('invalid');
        return true;
    }

    /**
     * Validate Email Address
     * - Required field
     * - Proper email format
     * - Maximum 254 characters (RFC 5321)
     * - Valid TLD (Top-Level Domain)
     */
    function validateEmail() {
        const email = $('#email').val().trim();
        const errorElem = $('#emailError');

        if (email === '') {
            errorElem.text('Email Address is required');
            $('#email').addClass('invalid').removeClass('valid');
            return false;
        }

        if (!emailFullRegex.test(email)) {
            errorElem.text('Invalid email format. Use format: username@domain.com');
            $('#email').addClass('invalid').removeClass('valid');
            return false;
        }

        if (email.length > 254) {
            errorElem.text('Email is too long (maximum 254 characters)');
            $('#email').addClass('invalid').removeClass('valid');
            return false;
        }

        // Validate TLD (top-level domain)
        const domain = email.split('@')[1];
        const tld = domain.split('.').pop().toLowerCase();

        if (!validTLDs.includes(tld)) {
            errorElem.text(`Invalid domain extension ".${tld}". Please use a valid TLD (e.g., .com, .org, .net)`);
            $('#email').addClass('invalid').removeClass('valid');
            return false;
        }

        errorElem.text('');
        $('#email').addClass('valid').removeClass('invalid');
        return true;
    }

    /**
     * Validate Password
     * - Required field
     * - Minimum 8 characters
     * - Must include uppercase, lowercase, number, and special character
     */
    function validatePassword() {
        const password = $('#password').val();
        const errorElem = $('#passwordError');

        if (password === '') {
            errorElem.text('Password is required');
            $('#password').addClass('invalid').removeClass('valid');
            return false;
        }

        if (password.length < 8) {
            errorElem.text('Password must be at least 8 characters');
            $('#password').addClass('invalid').removeClass('valid');
            return false;
        }

        if (!passwordRegex.test(password)) {
            errorElem.text('Password must include uppercase, lowercase, number & special character');
            $('#password').addClass('invalid').removeClass('valid');
            return false;
        }

        errorElem.text('');
        $('#password').addClass('valid').removeClass('invalid');
        return true;
    }

    /**
     * Check Password Requirements in Real-Time
     * - Shows/hides requirements box based on input
     * - Updates each requirement indicator
     */
    function checkPasswordRequirements() {
        const password = $('#password').val();
        const requirementsBox = $('.password-requirements');

        // Show requirements box when user starts typing
        if (password.length > 0) {
            requirementsBox.addClass('show');
        } else {
            requirementsBox.removeClass('show');
        }

        // Check each requirement
        const hasLength = password.length >= 8;
        const hasUppercase = /[A-Z]/.test(password);
        const hasLowercase = /[a-z]/.test(password);
        const hasNumber = /\d/.test(password);
        const hasSpecial = /[@$!%*?&]/.test(password);

        // Update requirement indicators
        updateRequirement('req-length', hasLength);
        updateRequirement('req-uppercase', hasUppercase);
        updateRequirement('req-lowercase', hasLowercase);
        updateRequirement('req-number', hasNumber);
        updateRequirement('req-special', hasSpecial);
    }

    /**
     * Update Requirement Status
     * - Adds 'met' class if requirement is met
     * - Removes 'met' class if requirement is not met
     */
    function updateRequirement(elementId, isMet) {
        const element = $('#' + elementId);
        if (isMet) {
            element.addClass('met').removeClass('unmet');
        } else {
            element.removeClass('met').addClass('unmet');
        }
    }

    /**
     * Validate Confirm Password
     * - Required field
     * - Must match password field
     */
    function validateConfirmPassword() {
        const password = $('#password').val();
        const confirmPassword = $('#confirmPassword').val();
        const errorElem = $('#confirmPasswordError');

        if (confirmPassword === '') {
            errorElem.text('Please confirm your password');
            $('#confirmPassword').addClass('invalid').removeClass('valid');
            return false;
        }

        if (password !== confirmPassword) {
            errorElem.text('Passwords do not match');
            $('#confirmPassword').addClass('invalid').removeClass('valid');
            return false;
        }

        errorElem.text('');
        $('#confirmPassword').addClass('valid').removeClass('invalid');
        return true;
    }

    /**
     * Validate Department Selection
     * - Required field
     */
    function validateDepartment() {
        const department = $('#department').val();
        const errorElem = $('#departmentError');

        if (department === '') {
            errorElem.text('Please select a department');
            $('#department').addClass('invalid').removeClass('valid');
            return false;
        }

        errorElem.text('');
        $('#department').addClass('valid').removeClass('invalid');
        return true;
    }

    /**
     * Validate Profile Picture
     * - Required field
     * - Allowed formats: JPG, JPEG, PNG
     * - Maximum size: 1 MB
     * - Validates both extension and MIME type
     */
    function validateProfilePic() {
        const file = $('#profilePic')[0].files[0];
        const errorElem = $('#profilePicError');

        if (!file) {
            errorElem.text('Profile Picture is required');
            $('#profilePic').addClass('invalid').removeClass('valid');
            return false;
        }

        // Check file extension
        const fileName = file.name.toLowerCase();
        const fileExtension = fileName.split('.').pop();

        if (!allowedFileExtensions.includes(fileExtension)) {
            errorElem.text('Only JPG, JPEG, and PNG files are allowed');
            $('#profilePic').addClass('invalid').removeClass('valid');
            return false;
        }

        // Check file size (1 MB max)
        if (file.size > maxFileSize) {
            const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
            errorElem.text(`File size is ${sizeMB} MB. Maximum allowed is 1 MB`);
            $('#profilePic').addClass('invalid').removeClass('valid');
            return false;
        }

        // Check file type (MIME type)
        const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        if (!allowedMimeTypes.includes(file.type)) {
            errorElem.text('Invalid file type. Please upload an image file');
            $('#profilePic').addClass('invalid').removeClass('valid');
            return false;
        }

        errorElem.text('');
        $('#profilePic').addClass('valid').removeClass('invalid');
        return true;
    }

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================

    /**
     * Toggle Password Visibility
     * - Changes input type from 'password' to 'text' and vice versa
     * - Updates Font Awesome icon (fa-eye / fa-eye-slash)
     */
    function togglePasswordVisibility(fieldSelector, toggleButton) {
        const passwordField = $(fieldSelector);
        const currentType = passwordField.attr('type');
        const icon = $(toggleButton).find('i');

        if (currentType === 'password') {
            // Show password
            passwordField.attr('type', 'text');
            icon.removeClass('fa-eye').addClass('fa-eye-slash');
        } else {
            // Hide password
            passwordField.attr('type', 'password');
            icon.removeClass('fa-eye-slash').addClass('fa-eye');
        }
    }

    /**
     * Show Flash Message Notification
     * - Displays success or error messages
     * - Auto-hides after 4 seconds
     */
    function showFlashMessage(message, type = 'success') {
        const flashMessage = $('#flashMessage');
        
        // Remove any existing classes
        flashMessage.removeClass('success error warning');
        
        // Add the type class and content
        flashMessage.addClass(type).text(message);
        
        // Show the message
        flashMessage.addClass('show');
        
        // Auto-hide after 4 seconds
        setTimeout(function() {
            flashMessage.removeClass('show');
        }, 4000);
    }

    // ============================================
    // FORM SUBMISSION
    // ============================================

    /**
     * Handle Form Submission
     * - Validates all fields
     * - Shows flash message based on validation result
     */
    $('#registerForm').on('submit', function (e) {
        e.preventDefault();

        // Validate all fields
        const isValidDept = validateDepartment();
        const isValidFname = validateFirstName();
        const isValidMname = validateMiddleName();
        const isValidLname = validateLastName();
        const isValidEmail = validateEmail();
        const isValidPassword = validatePassword();
        const isValidConfirmPassword = validateConfirmPassword();
        const isValidProfilePic = validateProfilePic();

        // Check if all validations passed
        if (isValidDept && isValidFname && isValidMname && isValidLname && isValidEmail && isValidPassword && isValidConfirmPassword && isValidProfilePic) {
            // Show success flash message
            showFlashMessage('✓ Form submitted successfully! Your registration is complete.', 'success');
            
            // Optional: Uncomment to clear form after successful submission
            // this.reset();
        } else {
            // Show error flash message
            showFlashMessage('✗ Please fix all errors before submitting the form', 'error');
        }
    });

});

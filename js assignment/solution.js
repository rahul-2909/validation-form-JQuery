function validateForm() {

  const fname = document.getElementById("fname").value.trim();
  const mname = document.getElementById("mname").value.trim();
  const lname = document.getElementById("lname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const fileInput = document.getElementById("profilePic");

  const nameRegex = /^[A-Za-z]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Mandatory fields (middle name optional)
  if (!fname || !lname || !email || !password || !confirmPassword) {
    alert("All fields are mandatory except Middle Name.");
    return false;
  }

  // Name validation
  if (!nameRegex.test(fname) || !nameRegex.test(lname)) {
    alert("First and Last name must contain only alphabets.");
    return false;
  }

  if (mname && !nameRegex.test(mname)) {
    alert("Middle name must contain only alphabets.");
    return false;
  }

  // Email validation
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address.");
    return false;
  }

  // Password length
  if (password.length < 8) {
    alert("Password must be at least 8 characters long.");
    return false;
  }

  // Password match
  if (password !== confirmPassword) {
    alert("Password and Confirm Password must match.");
    return false;
  }

  // Profile picture validation
  if (fileInput.files.length === 0) {
    alert("Please upload a profile picture.");
    return false;
  }

  const file = fileInput.files[0];
  const allowedExtensions = ["image/jpeg", "image/png", "image/jpg"];

  if (!allowedExtensions.includes(file.type)) {
    alert("Only JPG, JPEG, and PNG files are allowed.");
    return false;
  }

  if (file.size > 1024 * 1024) {
    alert("File size must be less than 1 MB.");
    return false;
  }

  alert("Form submitted successfully!");
  return true;
}


function changeDepartment() {
  const dept = document.getElementById("department").value;
  const labels = document.querySelectorAll(".form-label");
  const inputs = document.querySelectorAll(".form-input");

  const departments = ["sales", "hr", "it"];

  labels.forEach(label => {
    departments.forEach(d => label.classList.remove(d + "-label"));
  });

  inputs.forEach(input => {
    departments.forEach(d => input.classList.remove(d + "-input"));
  });

  if (dept) {
    labels.forEach(label => label.classList.add(dept + "-label"));
    inputs.forEach(input => input.classList.add(dept + "-input"));
  }
}

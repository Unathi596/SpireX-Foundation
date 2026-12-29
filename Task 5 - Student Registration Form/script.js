// Get the button and the message paragraph
const button = document.getElementById("register-button");
const message = document.getElementById("message");

// Function that validates the form
function validateForm() {
  const studentName = document.getElementById("student-name").value;
  const age = document.getElementById("student-age").value;
  const email = document.getElementById("student-email").value;
  const course = document.getElementById("student-course").value;
  const password = document.getElementById("student-password").value;

  // Check empty fields
  if (
    studentName === "" ||
    age === "" ||
    email === "" ||
    course === "" ||
    password === ""
  ) {
    message.textContent = "Please fill in all the fields";
    return false;
  }

  // Check if password is at least 10 characters
  if (password.length < 10) {
    message.textContent =
      "Please make sure your password is at least 10 characters";
    return false;
  }

  return true;
}

// Run when the button is clicked
button.addEventListener("click", function (event) {
  event.preventDefault(); // stop the form from reloading the page

  const isFormValid = validateForm();
  if (isFormValid === true) {
    message.textContent = "Registration Successful!";
    document.querySelector(".student-form").reset(); // Clearing the form
  }
});

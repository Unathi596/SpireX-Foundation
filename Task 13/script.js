// Get ID for password and button
const password = document.getElementById("password");
const button = document.getElementById("password-hide");
const confirmation = document.getElementById("check-password");

// Message describing what's missing in the password
let message = document.getElementById("message");

button.addEventListener("click", function () {
  if (password.type === "password") // If password is hidden
  {
    password.type = "text";
    button.textContent = "Hide Password";
  } else {
    password.type = "password";
    button.textContent = "Show Password";
  }
});

confirmation.addEventListener("click", function () {
  // Clear old messages so they don't pile up
  message.innerHTML = "";

  // Check number of characters
  if (password.value.length < 8) {
    message.innerHTML = "Password should be at least 8 characters<br>";
  }

  // Check if a special character exists
  let specialExist = false;
  for (let character of password.value) {
    if (character === "@" || character === "#" || character === "!") {
      specialExist = true;
      break;
    }
  }

  if (specialExist === false) {
    message.innerHTML +=
      "Password should contain at least one special character like @, # or !<br>";
  }

  // Check if a number exist
  let numExist = false;
  for (let character of password.value) {
    if (character >= "0" && character <= "9") {
      numExist = true;
      break;
    }
  }

  if (numExist === false) {
    message.innerHTML += "Password doesn't contain a number<br>";
  }

  // Check for uppercase and lowercase
  // If the password equals its lowercase version, it has NO uppercase letters
  let checkUpperCase = password.value === password.value.toLowerCase();
  let checkLowerCase = password.value === password.value.toUpperCase();

  if (checkUpperCase) {
    message.innerHTML += "Should have at least one uppercase letter<br>";
  }

  if (checkLowerCase) {
    message.innerHTML += "Should have at least one lowercase letter<br>";
  }
});

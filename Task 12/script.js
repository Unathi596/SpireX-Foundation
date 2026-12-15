// Get ID of button, input and attempt-text
const button = document.getElementById("submit");
const user_input = document.getElementById("guess-number");
const attempt_text = document.getElementById("attempts");

// Number of attempts
let numAttempts = 5;

// Range text
let range_text = document.getElementById("range");

// Display Attempts remaining.
attempt_text.textContent = "Attempts: " + numAttempts + "/5";

// Random-Number generator function
function GetRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

// Generate Random Number
const randNum = GetRandom(1, 5);

button.addEventListener("click", function (event) {
  event.preventDefault(); // Stops reloading the page

  // If the field is empty
  if (user_input.value === "") {
    range_text.textContent = "Please fill in the field! To continue the game.";
    return;
  }

  // Convert Input string to a number
  const guess = Number(user_input.value);

  if (numAttempts > 0) {
    // If value entered by the user is higher than the generated random number
    if (guess > randNum) {
      range_text.textContent = "Too high!";
      numAttempts--;

      // Display Attempts remaining.
      attempt_text.textContent = "Attempts: " + numAttempts + "/5";
    }

    // If value entered by the user is less than the generated random number
    if (guess < randNum) {
      range_text.textContent = "Too Low!";
      numAttempts--;

      // Display Attempts remaining.
      attempt_text.textContent = "Attempts: " + numAttempts + "/5";
    }

    // If values are equal
    if (guess === randNum) {
      range_text.textContent = "Value Found!";

      // Display Attempts remaining.
      attempt_text.textContent = "Attempts: " + numAttempts + "/5";
    }
  }

  // Reset the form
  let form = document.querySelector(".container").reset();
});

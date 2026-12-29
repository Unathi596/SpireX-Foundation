// Correct Answers
const answer1 = document.getElementById("1B");
const answer2 = document.getElementById("2B");
const answer3 = document.getElementById("3B");

// Submit button and the number of correct answers
const button = document.querySelector("button");
const message = document.getElementById("message");
let numAnswers = 0;

// Event Listener
button.addEventListener("click", function (event) {
  event.preventDefault(); // Stops reloading the page
  numAnswers = 0; // Initializing

  // Check if answers are checked
  if (answer1.checked) {
    numAnswers++;
  }

  if (answer2.checked) {
    numAnswers++;
  }

  if (answer3.checked) {
    numAnswers++;
  }

  // Display Score
  message.textContent = "Score: " + numAnswers + "/3";
});

// Access textarea
const textarea = document.querySelector("textarea");

// Get Element By ID
let charText = document.getElementById("character-count");
let wordText = document.getElementById("word-count");

let errorMessage = document.createElement("p");
errorMessage.id = "message";

// Attach to website
document.querySelector(".container").appendChild(errorMessage);

textarea.addEventListener("input", function () {
  if (textarea.value.length <= 100) {
    charText.textContent = "Characters: " + textarea.value.length + " / 100";
    wordText.textContent =
      "Word Count: " + textarea.value.trim().split(/\s+/).length;
  }

  if (textarea.value.length === 100) {
    errorMessage.textContent =
      "Please do not exceed hundered characters we have heard enough!";
  }
});

// Button that clears text
const btnClear = document.getElementById("clear");

btnClear.addEventListener("click", function () {
  textarea.value = "";
  charText.textContent = "Characters: " + textarea.value.length + " / 100";
  wordText.textContent =
    "Word Count: " + textarea.value.trim().split(/\s+/).length;
});

// Access textarea
const textarea = document.querySelector("textarea");

// Get Element By ID
let charText = document.getElementById("character-count");
let wordText = document.getElementById("word-count");

let errorMessage = document.createElement("p");
errorMessage.id = "message";

// Attach to website
document.querySelector(".container").appendChild(errorMessage);

function updateWordCount() {
  const text = textarea.value.trim();
  wordText.textContent =
    "Word Count: " + (text ? text.split(/\s+/).length : 0);
}

charText.textContent = "Characters: 0 / 100";
updateWordCount();

textarea.addEventListener("input", function () {
  if (textarea.value.length <= 100) {
    charText.textContent = "Characters: " + textarea.value.length + " / 100";
    updateWordCount();
  }

  if (textarea.value.length === 100) {
    errorMessage.textContent =
      "Please do not exceed 100 characters.";
  } else {
    errorMessage.textContent = "";
  }
});

// Button that clears text
const btnClear = document.getElementById("clear");

btnClear.addEventListener("click", function () {
  textarea.value = "";
  charText.textContent = "Characters: " + textarea.value.length + " / 100";
  updateWordCount();
  errorMessage.textContent = "";
});

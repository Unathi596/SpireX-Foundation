// Get ID of each button
const increment = document.getElementById("increment");
const decrement = document.getElementById("decrement");
const reset = document.getElementById("reset");
const addfive = document.getElementById("add-five");

// Counter Variable that will keep of the value
let counter = 0;

// Displays the current value
let text = document.getElementById("number");
text.textContent = counter;

// Increment
increment.addEventListener("click", function () {
  // Increase counter by 1
  counter++;
  text.textContent = counter;
});

// decrement
decrement.addEventListener("click", function () {
  // decrease counter by 1
  if (counter > 0) {
    // Prevents the counter from going below zero
    counter--;
    text.textContent = counter;
  }
});

// Reset
reset.addEventListener("click", function () {
  // Reset to 0
  counter = 0;
  text.textContent = counter;
});

// Add-Five
addfive.addEventListener("click", function () {
  counter += 5;
  text.textContent = counter;
});

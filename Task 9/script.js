// Get ID's of all button
const red = document.getElementById("red");
const blue = document.getElementById("blue");
const green = document.getElementById("green");
const yellow = document.getElementById("yellow");
const reset = document.getElementById("reset");

// Access body element using a CSS Selector
let body = document.querySelector("body");
const defaultColor = body.style.backgroundColor;

// Text that displays the colour name
let text = document.getElementById("color");
text.textContent = "Default";

// Red
red.addEventListener("click", function () {
  body.style.backgroundColor = "red";
  text.textContent = "Red";
  text.style.color = "white";
  text.style.backgroundColor = "red";
});

// Blue
blue.addEventListener("click", function () {
  body.style.backgroundColor = "blue";
  text.textContent = "Blue";
  text.style.color = "white";
  text.style.backgroundColor = "blue";
});

// Green
green.addEventListener("click", function () {
  body.style.backgroundColor = "green";
  text.textContent = "Green";
  text.style.color = "white";
  text.style.backgroundColor = "green";
});

// Yellow
yellow.addEventListener("click", function () {
  body.style.backgroundColor = "yellow";
  text.textContent = "Yellow";
  text.style.color = "black";
  text.style.backgroundColor = "yellow";
});

// Reset
reset.addEventListener("click", function () {
  body.style.backgroundColor = defaultColor;
  text.style.backgroundColor = "grey";
  text.style.color = "white";
  text.textContent = "Default";
});

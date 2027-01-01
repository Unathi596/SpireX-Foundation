// Get ID of each button
const button1 = document.getElementById("profile-1");
const button2 = document.getElementById("profile-2");
const button3 = document.getElementById("profile-3");

// Get message ID
let message1 = document.getElementById("message1");
let message2 = document.getElementById("message2");
let message3 = document.getElementById("message3");

// DOM
button1.addEventListener("click", function () {
  message1.textContent = "Welcome to my profile!! I'm Unathi Mashaba.";
});

button2.addEventListener("click", function () {
  message2.textContent = "Welcome to my profile!! I'm Andile Maziya";
});

button3.addEventListener("click", function () {
  message3.textContent = "Welcome to my profile!! I'm Sibusiso Mashaba";
});

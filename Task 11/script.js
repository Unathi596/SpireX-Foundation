// Get ID of button
const next = document.getElementById("next");
const previous = document.getElementById("previous");

// Access img Element using a CSS Selector
let image = document.querySelector("img");

// Text that will display the page number and describes the image
let text = document.getElementById("page-number");

// Create an array of strings that stores the URL of the images
const arrImage = [
  "https://tse2.mm.bing.net/th/id/OIP.ksGVjgpdL7vkUVX2ak10kgHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse4.mm.bing.net/th/id/OIP.HOcJ447hO5SVegDn7XmToAHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse1.mm.bing.net/th/id/OIF.4qP5HwH4rQPWIojcT6pMLg?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://tse2.mm.bing.net/th/id/OIP.fegqxA0gI-z7I5XC3AQbeQHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
];

// Create a variable that will track the index of the array
let index = 0;

// Display the first Image and page number
image.setAttribute("src", arrImage[0]);
text.textContent = "Page " + (index + 1) + " of " + arrImage.length;

// Move to the next image when the button is clicked
next.addEventListener("click", function () {
  // Validation
  if (index < 4 && index >= 0) {
    // Move to the next image
    index++;
    if (index >= 0 && index < 4) {
      image.setAttribute("src", arrImage[index]);
      text.textContent = "Page " + (index + 1) + " of " + arrImage.length;
    } else {
      index--;
    }
  }
});

// Move to the previous image when the button is clicked
previous.addEventListener("click", function () {
  // Validation
  if (index < 4 && index >= 0) {
    // Move to the next image
    index--;
    if (index >= 0 && index < 4) {
      image.setAttribute("src", arrImage[index]);
      text.textContent = "Page " + (index + 1) + " of " + arrImage.length;
    } else {
      index++;
    }
  }
});

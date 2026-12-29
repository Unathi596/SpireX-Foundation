// Get ID of button
const next = document.getElementById("next");
const previous = document.getElementById("previous");

// Access img Element using a CSS Selector
let image = document.querySelector("img");

// Text that will display the page number and figure caption
let text = document.getElementById("page-number");

// Create an array of strings that stores the URL of the images
const arrImage = [
  "https://th.bing.com/th/id/R.9bcf216ba66d755d01307dd6e62e58b4?rik=Jrd94WgAuN8Ohw&riu=http%3a%2f%2fgetwallpapers.com%2fwallpaper%2ffull%2fc%2f7%2f1%2f460702.jpg&ehk=Nv7Yrbgxp8%2feoSXfYXHknPBkG%2bGt7Ytdwg%2bl0nYhpi0%3d&risl=&pid=ImgRaw&r=0",
  "https://tse3.mm.bing.net/th/id/OIP.kwcb49i1Ohajsdiu5fg5AgHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  "https://wallpapers.com/images/hd/beautiful-landscape-pictures-u7osftc36akbq4ox.jpg",
  "https://tse3.mm.bing.net/th/id/OIP.7_4hdYjCy9fglbp7Qe13iQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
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

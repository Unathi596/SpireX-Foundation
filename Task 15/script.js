// Get ID of all buttons
const btnPlaystation = document.getElementById("btn-playstation");
const btnNike = document.getElementById("btn-Nike");
const btnSneaker = document.getElementById("btn-Sneaker");
const btnHeadphones = document.getElementById("btn-headphones");
const txtNumItems = document.getElementById("numItems");
const txtPrice = document.getElementById("totalPrice");

// Variable that displays the total price and number of items
let numItems = 0;
let price = 0;

// function that displays all prices and the number of items
function display(numItems, price) {
  // Display Number of items
  txtNumItems.textContent = "Number of items: " + numItems;

  // Display price
  txtPrice.textContent = "Price: R" + price;
}

// Just Display
display(numItems, price);

// Playstation
btnPlaystation.addEventListener("click", function () {
  // Increase the number of items
  numItems++;

  // Increase the total price
  price += 5000;

  // Display info
  display(numItems, price);
});

// Nike bag
btnNike.addEventListener("click", function () {
  numItems++;
  price += 750;
  display(numItems, price);
});

// Superstar sneaker
btnSneaker.addEventListener("click", function () {
  numItems++;
  price += 2000;
  display(numItems, price);
});

// Headphones
btnHeadphones.addEventListener("click", function () {
  numItems++;
  price += 350;
  display(numItems, price);
});

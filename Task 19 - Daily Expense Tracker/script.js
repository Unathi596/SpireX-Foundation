// Get ID of every input
const monthly_budget = document.getElementById("monthly-budget");
const expense_name = document.getElementById("expense-name");
const expense_amount = document.getElementById("expense-amount");
const categories = document.getElementById("categories");

// Button Id
const btnAddExpense = document.getElementById("add-expense");
const btnDeleteExpense = document.getElementById("delete-expense");

// Error message
let message = document.createElement("p");
message.id = "error-message";

// Add Expense
btnAddExpense.addEventListener("click", function (event) {
  // Stop form from reloading
  event.preventDefault();

  // Attachment to the website
  document.querySelector(".container").appendChild(message);

  // Check if every field is entered
  if (
    monthly_budget.value === "" ||
    expense_name.value === "" ||
    expense_amount.value === ""
  ) {
    message.textContent =
      "Please enter all fields required before you can continue";
    return;
  }

  // Clear message
  message.textContent = "";
  // Access unordered list
  const expense_list = document.querySelector(".expense-list");

  // Create list item that displays all list items
  let list_item = document.createElement("li");

  list_item.textContent =
    "Expense Name: " +
    expense_name.value +
    "\n" +
    "Expense Amount: " +
    "R" +
    expense_amount.value +
    "\n" +
    "Category: " +
    categories.value;

  // Append to unordered list
  expense_list.appendChild(list_item);
});

btnDeleteExpense.addEventListener("click", function (event) {
  event.preventDefault();

  const expense_list = document.querySelector(".expense-list");
  if (expense_list.lastElementChild) {
    expense_list.lastElementChild.remove();
  }
});

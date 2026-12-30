const monthlyBudget = document.getElementById("monthly-budget");
const expenseName = document.getElementById("expense-name");
const expenseAmount = document.getElementById("expense-amount");
const categories = document.getElementById("categories");
const expenseList = document.querySelector(".expense-list");
const totalExpensesDisplay = document.getElementById("total-expenses");
const remainingBalanceDisplay = document.getElementById("remaining-balance");
const btnAddExpense = document.getElementById("add-expense");
const btnDeleteExpense = document.getElementById("delete-expense");

const expenses = [];

const message = document.createElement("p");
message.id = "error-message";
document.querySelector(".container").appendChild(message);

function formatCurrency(amount) {
  return `R${amount.toFixed(2)}`;
}

function updateBalances() {
  const budget = Number(monthlyBudget.value);
  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0,
  );
  const remainingBalance =
    monthlyBudget.value !== "" && Number.isFinite(budget)
      ? budget - totalExpenses
      : 0;

  totalExpensesDisplay.textContent =
    "Total Expenses: " + formatCurrency(totalExpenses);
  remainingBalanceDisplay.textContent =
    "Balance remaining: " + formatCurrency(remainingBalance);
}

btnAddExpense.addEventListener("click", function (event) {
  event.preventDefault();

  const budget = Number(monthlyBudget.value);
  const amount = Number(expenseAmount.value);

  if (
    monthlyBudget.value === "" ||
    expenseName.value.trim() === "" ||
    expenseAmount.value === ""
  ) {
    message.textContent =
      "Please enter all fields required before you can continue";
    return;
  }

  if (
    !Number.isFinite(budget) ||
    budget < 0 ||
    !Number.isFinite(amount) ||
    amount <= 0
  ) {
    message.textContent = "Please enter a valid budget and expense amount";
    return;
  }

  message.textContent = "";

  expenses.push({
    name: expenseName.value.trim(),
    amount,
    category: categories.value,
  });

  const listItem = document.createElement("li");
  listItem.textContent =
    "Expense Name: " +
    expenseName.value.trim() +
    "\n" +
    "Expense Amount: " +
    formatCurrency(amount) +
    "\n" +
    "Category: " +
    categories.value;

  expenseList.appendChild(listItem);
  updateBalances();

  expenseName.value = "";
  expenseAmount.value = "";
});

btnDeleteExpense.addEventListener("click", function (event) {
  event.preventDefault();

  if (expenseList.lastElementChild) {
    expenseList.lastElementChild.remove();
    expenses.pop();
    message.textContent = "";
    updateBalances();
  }
});

monthlyBudget.addEventListener("input", updateBalances);

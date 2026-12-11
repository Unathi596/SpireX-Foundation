// Get ID of input, button and unordered list
const user_input = document.getElementById("task");
const button = document.getElementById("add-task");
const list = document.getElementById("items");

button.addEventListener("click", function () {
  const text = user_input.value.trim();
  if (text === "") {
    return; // ignore empty tasks
  }

  // Create
  const li = document.createElement("li");
  const check_input = document.createElement("input");
  const task = document.createElement("p");

  // Fill and add class
  check_input.type = "checkbox";
  check_input.classList.add("task-checkbox");
  task.classList.add("task-text");
  task.textContent = text;

  // Assemble (nest inside the li)
  li.appendChild(check_input);
  li.appendChild(task);

  // Attach to the page
  list.appendChild(li);

  // Reset the input for the next task
  user_input.value = "";
  user_input.focus();
});

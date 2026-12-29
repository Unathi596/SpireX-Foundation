const screen = document.getElementById("number");
const buttons = document.querySelectorAll(".calculator-buttons button");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const value = button.textContent.trim();

    if (value === "C") {
      screen.value = "";
    } else if (value === "DEL") {
      screen.value = screen.value.slice(0, -1);
    } else if (value === "=") {
      const sum = screen.value.replaceAll("x", "*");
      screen.value = eval(sum);
    } else if (value === "=") {
      const sum = screen.value.replaceAll("x", "*");
      screen.value = eval(sum);
    } else {
      screen.value += value;
    }
  });
});

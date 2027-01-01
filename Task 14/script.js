// Scores of the Computer and the player
let computer_score = 0;
let player_score = 0;

// Display user and player score on their containers
let text_user_score = document.getElementById("user-score");
let text_computer_score = document.getElementById("computer-score");

text_user_score.textContent = player_score;
text_computer_score.textContent = computer_score;

// Get access of the buttons
const btnRock = document.getElementById("rock");
const btnPaper = document.getElementById("paper");
const btnScissors = document.getElementById("scissors");

// Get ID of the choices and result
let text_result = document.getElementById("result");
let text_choices = document.getElementById("choices");

// Function that generates a random number
function GetRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function DisplayChoices(computerChoice, playerChoice, result) {
  text_choices.innerHTML =
    "Computer Choice: " +
    computerChoice +
    "<br>" +
    "Player Choice: " +
    playerChoice +
    "<br>";
  text_result.innerHTML = result;
}

// Button elements
btnRock.addEventListener("click", function () {
  // Generate a random value between 1 and 3
  const randNum = GetRandom(1, 3); // Refer it as the Computer Choice

  // Cases
  switch (randNum) {
    // Rock
    case 1:
      {
        DisplayChoices("Rock", "Rock", "DRAW");
        text_user_score.textContent = player_score;
        text_computer_score.textContent = computer_score;
      }

      break;

    // Paper
    case 2:
      {
        DisplayChoices("Paper", "Rock", "YOU LOST");
        computer_score++;
        text_user_score.textContent = player_score;
        text_computer_score.textContent = computer_score;
      }

      break;

    // Scissors
    case 3: {
      DisplayChoices("Scissors", "Rock", "YOU WIN");
      player_score++;
      text_user_score.textContent = player_score;
      text_computer_score.textContent = computer_score;
    }
  }
});

// Button elements
btnPaper.addEventListener("click", function () {
  // Generate a random value between 1 and 3
  const randNum = GetRandom(1, 3); // Refer it as the Computer Choice

  // Cases
  switch (randNum) {
    // Rock
    case 1:
      {
        DisplayChoices("Rock", "Paper", "YOU WIN");
        player_score++;
        text_user_score.textContent = player_score;
        text_computer_score.textContent = computer_score;
      }

      break;

    // Paper
    case 2:
      {
        DisplayChoices("Paper", "Paper", "DRAW");
        text_user_score.textContent = player_score;
        text_computer_score.textContent = computer_score;
      }

      break;

    // Scissors
    case 3: {
      DisplayChoices("Scissors", "Paper", "YOU LOST");
      computer_score++;
      text_user_score.textContent = player_score;
      text_computer_score.textContent = computer_score;
    }
  }
});

// Button elements
btnScissors.addEventListener("click", function () {
  // Generate a random value between 1 and 3
  const randNum = GetRandom(1, 3); // Refer it as the Computer Choice

  // Cases
  switch (randNum) {
    // Rock
    case 1:
      {
        DisplayChoices("Rock", "Scissors", "YOU LOST");
        computer_score++;
        text_user_score.textContent = player_score;
        text_computer_score.textContent = computer_score;
      }

      break;

    // Paper
    case 2:
      {
        DisplayChoices("Paper", "Scissors", "YOU WIN");
        player_score++;
        text_user_score.textContent = player_score;
        text_computer_score.textContent = computer_score;
      }

      break;

    // Scissors
    case 3: {
      DisplayChoices("Scissors", "Scissors", "DRAW");
      text_user_score.textContent = player_score;
      text_computer_score.textContent = computer_score;
    }
  }
});

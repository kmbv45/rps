let humanScore = 0;
let cpuScore = 0;

function getComputerChoice(max = 3) {
  let getCPU = Math.floor(Math.random() * max);
  let cpuChoice = " ";

  if (getCPU === 1) {
    cpuChoice = "Rock";
  } else if (getCPU === 0) {
    cpuChoice = "Paper";
  } else {
    cpuChoice = "Scissors";
  }
  return cpuChoice;
}

function getHumanChoice(selection) {
  let human = prompt("Rock, Paper, Scissors?");
  return human;
}

function playRound(getHumanChoice, getComputerChoice) {
  let gameResult = "";
  let player = getHumanChoice.toLowerCase();
  let cpu = getComputerChoice.toLowerCase();

  if (player === cpu) {
    gameResult = "Tie";
    return console.log(
      `${gameResult} Human Score: ${humanScore} CPU Score: ${cpuScore}`,
    );
  } else if (player === "rock" && cpu === "Paper") {
    gameResult = "CPU Wins!";
    cpuScore++;
    return console.log(
      `${gameResult} Human Score: ${humanScore} CPU Score: ${cpuScore}`,
    );
  } else if (player === "paper" && cpu === "Scissors") {
    gameResult = "CPU Wins!";
    cpuScore++;
    return console.log(
      `${gameResult} Human Score: ${humanScore} CPU Score: ${cpuScore}`,
    );
  } else if (player === "scissors" && cpu === "Rock") {
    gameResult = "CPU Wins!";
    cpuScore++;
    return console.log(
      `${gameResult} Human Score: ${humanScore} CPU Score: ${cpuScore}`,
    );
  } else {
    gameResult = "Player Wins!";
    humanScore++;
    return console.log(
      `${gameResult} Human Score: ${humanScore} CPU Score: ${cpuScore}`,
    );
  }
}

const humanSelection = getHumanChoice();
const cpuSelection = getComputerChoice();

playRound(humanSelection, cpuSelection);

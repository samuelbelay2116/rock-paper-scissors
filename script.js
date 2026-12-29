console.log("Hello World")
function getComputerChoice(){
    const randomNumber = Math.random();
    if (randomNumber <1 / 3){
        return "rock";
    }else if (randomNumber < 2 / 3){
        return "paper";
    }else{
        return "scissors";
    }
}
function getHumanChoice(){
    const HumanChoice = prompt("Choose rock, paper, or scissors:");
    return HumanChoice;
}
function playGame() {
  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanChoice, computerChoice) {
    if (!humanChoice) return;
    const human = humanChoice.toLowerCase();

    if (human === computerChoice) {
      console.log(`It's a tie! You both chose ${human}.`);
    } else if (
      (human === "rock" && computerChoice === "scissors") ||
      (human === "paper" && computerChoice === "rock") ||
      (human === "scissors" && computerChoice === "paper")
    ) {
      humanScore++;
      console.log(`You win! ${human} beats ${computerChoice}.`);
    } else {
      computerScore++;
      console.log(`You lose! ${computerChoice} beats ${human}.`);
    }
  }

  function playSingleRound() {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    playRound(humanSelection, computerSelection);
  }

  playSingleRound();
  playSingleRound();
  playSingleRound();
  playSingleRound();
  playSingleRound();

  console.log(`Final Score -> You: ${humanScore} | Computer: ${computerScore}`);

  if (humanScore > computerScore) {
    console.log("Congratulations! You won the game!");
  } else if (computerScore > humanScore) {
    console.log("Game over! The computer won the game.");
  } else {
    console.log("The game ended in a tie!");
  }
}

playGame();
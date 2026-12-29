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
console.log(getComputerChoice());
function getHumanChoice(){
    const HumanChoice = prompt("Choose rock, paper, or scissors:");
    return HumanChoice;
}
console.log(getHumanChoice());
let humanscore = 0;
let computerscore = 0;

function playRound(humanChoice, computerChoice){
    const human = humanChoice.toLowerCase();

    if (human === getComputerChoice){
        console.log("It's a tie! You both chose ${human}.")
    }else if(
        human === "rock"  && getComputerChoice === "scissors" ||
        human === "paper" && computerChoice === "rock" ||
        human === "scissors" && computerChoice === "paper"

    ){
        humanscore++;
        console.log(`You win! ${human} beats $(computerChoice}.`)
    }else{
        computerscore++;
        console.log(`You lose! ${computerChoice} beats ${human}.`);
    }

}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
var PlayerOneChoice = "scissors";
var PlayerTwoChoice = "Rock";

if (PlayerOneChoice === "Rock" && PlayerTwoChoice === "Paper") {
    console.log("Player Two wins! Paper covers Rock.");
} else if (PlayerOneChoice === "Paper" && PlayerTwoChoice === "Rock") {
    console.log("Player One wins! Paper covers Rock.");
} else if (PlayerOneChoice === "Rock" && PlayerTwoChoice === "scissors") {
    console.log("Player One wins! Rock crushes Scissors.");
} else if (PlayerOneChoice === "scissors" && PlayerTwoChoice === "Rock") {
    console.log("Player Two wins! Rock crushes Scissors.");
} else if (PlayerOneChoice === "Paper" && PlayerTwoChoice === "scissors") {
    console.log("Player Two wins! Scissors cut Paper.");
} else if (PlayerOneChoice === "scissors" && PlayerTwoChoice === "Paper") {
    console.log("Player One wins! Scissors cut Paper.");
} else if (PlayerOneChoice === PlayerTwoChoice) {
    console.log("It's a tie! Both players chose " + PlayerOneChoice + ".");
}
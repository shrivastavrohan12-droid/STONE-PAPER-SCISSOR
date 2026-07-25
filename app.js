let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const banner = document.querySelector(".msg-banner");
const msgMain = document.querySelector("#msg-main");
const msgDetails = document.querySelector("#msg-details");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const resetBtn = document.querySelector("#reset-btn");

let isPlaying = false;

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = (userChoice, compChoice) => {
  msgMain.innerText = "It's a Draw";
  msgDetails.innerText = `You both picked ${userChoice}`;
  banner.className = "msg-banner banner-draw";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msgMain.innerText = "You Win";
    msgDetails.innerText = `Your ${userChoice} beats computer's ${compChoice}`;
    banner.className = "msg-banner banner-win";
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msgMain.innerText = "Computer Wins";
    msgDetails.innerText = `Computer's ${compChoice} beats your ${userChoice}`;
    banner.className = "msg-banner banner-lose";
  }
};

const playGame = (userChoice) => {
  if (isPlaying) return;
  isPlaying = true;

  // Generate computer choice
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    // Draw Game
    drawGame(userChoice, compChoice);
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      // scissors, paper
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      // rock, scissors
      userWin = compChoice === "scissors" ? false : true;
    } else {
      // rock, paper
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }

  // Allow clicking again after a short delay for better UX
  setTimeout(() => {
    isPlaying = false;
  }, 250);
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});

resetBtn.addEventListener("click", () => {
  userScore = 0;
  compScore = 0;
  userScorePara.innerText = userScore;
  compScorePara.innerText = compScore;
  
  // Reset banner UI
  banner.className = "msg-banner banner-default";
  msgMain.innerText = "Play your move";
  msgDetails.innerText = "";
});

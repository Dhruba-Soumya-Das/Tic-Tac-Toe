//all the needed buttons and variables
let box = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let ng = document.querySelector("#ng");
let winAcc = document.querySelector("#win-ann");

let turnX = true;

let moveCount = 0;

//all the winning patterns
const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

//all buttons
box.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnX) {
      box.innerText = "X";
      turnX = false;
    } else {
      box.innerText = "O";
      turnX = true;
    }
    box.disabled = true;

    moveCount++;

    checkWinner();
  });
});

//function to disable all the buttons
const disableBoxes = () => {
  box.forEach((btn) => {
    btn.disabled = true;
  });
};

//function to enable all the buttons
const enableBoxes = () => {
  box.forEach((btn) => {
    btn.disabled = false;
    btn.innerText = "";
  });
};

//checking for check
const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = box[pattern[0]].innerText;
    let pos2Val = box[pattern[1]].innerText;
    let pos3Val = box[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        disableBoxes();
        winAcc.innerText = `Congratulations, Winner is ${pos1Val}`;
        return;
      }
    }
  }
  //Draw condition
  if (moveCount === 9) {
    winAcc.innerText = `It's a DRAW`;
  }
};

//function to reset game
const resetGame = () => {
  turnX = true;
  moveCount = 0;
  enableBoxes();
  winAcc.innerText = "";
};

//Reset and new game button
reset.addEventListener("click", resetGame);
ng.addEventListener("click", resetGame);

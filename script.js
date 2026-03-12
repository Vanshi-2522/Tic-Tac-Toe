let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset");
let newGameBtn = document.querySelectorAll(".new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");

let turnMsg = document.querySelector(".turn");
let timerText = document.querySelector(".timer");

let scoreOText = document.querySelector("#scoreO");
let scoreXText = document.querySelector("#scoreX");

let undoBtn = document.querySelector(".undo");
let resetScoreBtn = document.querySelector(".resetScore");

let turnO = true;
let gameOver = false;

let moveHistory = [];

let timeLeft = 30;
let timer;

/* LOAD SCORE FROM LOCAL STORAGE */

let scoreO = localStorage.getItem("scoreO") || 0;
let scoreX = localStorage.getItem("scoreX") || 0;

scoreOText.innerText = scoreO;
scoreXText.innerText = scoreX;

/* WIN PATTERNS */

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

/* TIMER FUNCTION */

function startTimer() {
  clearInterval(timer);

  timeLeft = 30;
  timerText.innerText = "Time Left: " + timeLeft + "s";

  timer = setInterval(() => {
    if (gameOver) {
      clearInterval(timer);
      return;
    }

    timeLeft--;

    timerText.innerText = "Time Left: " + timeLeft + "s";

    if (timeLeft <= 0) {
      turnO = !turnO;

      turnMsg.innerText = turnO ? "Player O Turn" : "Player X Turn";

      startTimer();
    }
  }, 1000);
}

/* SAVE SCORE */

function saveScore() {
  localStorage.setItem("scoreO", scoreO);
  localStorage.setItem("scoreX", scoreX);
}

/* HIGHLIGHT WINNER */

function highlightWinner(pattern) {
  pattern.forEach((index) => {
    boxes[index].style.backgroundColor = "lightgreen";
  });
}

/* RESET GAME */

function resetGame() {
  turnO = true;
  gameOver = false;

  enableBoxes();

  msgContainer.classList.add("hide");

  turnMsg.innerText = "Player O Turn";

  moveHistory = [];

  startTimer();
}

/* ENABLE BOXES */

function enableBoxes() {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
    box.style.backgroundColor = "";
  });
}

/* DISABLE BOXES */

function disableBoxes() {
  boxes.forEach((box) => {
    box.disabled = true;
  });
}

/* SHOW WINNER */

function showWinner(winner) {
  gameOver = true;

  if (winner === "O") {
    scoreO++;
    scoreOText.innerText = scoreO;
  } else {
    scoreX++;
    scoreXText.innerText = scoreX;
  }

  saveScore();

  msg.innerText = "🏆 Player " + winner + " Wins!";
  msgContainer.classList.remove("hide");

  disableBoxes();

  clearInterval(timer);
}

/* CHECK WINNER */

function checkWinner() {
  let winnerFound = false;

  for (let pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
      if (pos1 === pos2 && pos2 === pos3) {
        highlightWinner(pattern);
        showWinner(pos1);

        winnerFound = true;
        return;
      }
    }
  }

  /* DRAW CONDITION */

  if (!winnerFound) {
    let filled = 0;

    boxes.forEach((box) => {
      if (box.innerText !== "") {
        filled++;
      }
    });

    if (filled === 9) {
      gameOver = true;

      msg.innerText = "🤝 It's a Draw";

      msgContainer.classList.remove("hide");

      clearInterval(timer);
      gameOver = true;
    }
  }
}

/* BOX CLICK */

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (gameOver) return;

    let player;

    if (box.innerText !== "") return;

    if (turnO) {
      box.innerText = "O";
      box.style.color = "brown";
      player = "O";
      turnO = false;
      turnMsg.innerText = "Player X Turn";
    } else {
      box.innerText = "X";
      box.style.color = "darkgreen";
      player = "X";
      turnO = true;
      turnMsg.innerText = "Player O Turn";
    }

    moveHistory.push({
      box: box,
      player: player,
    });

    box.disabled = true;

    checkWinner();

    startTimer();
  });
});

/* UNDO MOVE */

undoBtn.addEventListener("click", () => {
  let lastMove = moveHistory.pop();

  if (lastMove) {
    lastMove.box.innerText = "";
    lastMove.box.disabled = false;

    turnO = lastMove.player === "O";

    turnMsg.innerText = turnO ? "Player O Turn" : "Player X Turn";
  }
});

/* RESET SCORE */

resetScoreBtn.addEventListener("click", () => {
  scoreO = 0;
  scoreX = 0;

  scoreOText.innerText = 0;
  scoreXText.innerText = 0;

  localStorage.removeItem("scoreO");
  localStorage.removeItem("scoreX");
});

/* BUTTON EVENTS */

resetBtn.addEventListener("click", resetGame);

newGameBtn.forEach((btn) => {
  btn.addEventListener("click", resetGame);
});

/* START TIMER FIRST TIME */

startTimer();

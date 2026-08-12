const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

const playerScoreText = document.getElementById("playerScore");
const computerScoreText = document.getElementById("computerScore");

let board = ["", "", "", "", "", "", "", "",];

let playerScore = 0;
let computerScore = 0;

let gameOver = false;

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach(cell => {
    cell.addEventListener("click", playerMove);
});

restartButton.addEventListener("click", restartGame);


function playerMove() {

    const index = this.dataset.index;

    if (board[index] !== "" || gameOver) {
        return;
    }

    board[index] = "X";

    this.textContent = "X";
    this.classList.add("x");

    if (checkWinner("X")) {
        playerScore++;
        playerScoreText.textContent = playerScore;

        statusText.textContent = "🎉 You Win!";
        gameOver = true;
        return;
    }

    if (checkDraw()) {
        statusText.textContent = "🤝 It's a Draw!";
        gameOver = true;
        return;
    }

    statusText.textContent = "Computer's turn...";

    setTimeout(computerMove, 500);
}


function computerMove() {

    if (gameOver) {
        return;
    }

    let emptyCells = [];

    for (let i = 0; i < board.length; i++) {

        if (board[i] === "") {
            emptyCells.push(i);
        }
    }

    if (emptyCells.length === 0) {
        return;
    }

    const randomIndex =
        emptyCells[Math.floor(Math.random() * emptyCells.length)];

    board[randomIndex] = "O";

    cells[randomIndex].textContent = "O";
    cells[randomIndex].classList.add("o");

    if (checkWinner("O")) {

        computerScore++;
        computerScoreText.textContent = computerScore;

        statusText.textContent = "😢 Computer Wins!";
        gameOver = true;

        return;
    }

    if (checkDraw()) {

        statusText.textContent = "🤝 It's a Draw!";
        gameOver = true;

        return;
    }

    statusText.textContent = "Your turn! Choose a box.";
}


function checkWinner(player) {

    return winningPatterns.some(pattern => {

        return pattern.every(index => {
            return board[index] === player;
        });

    });
}


function checkDraw() {

    return board.every(cell => cell !== "");
}


function restartGame() {

    board = ["", "", "", "", "", "", "", ""];

    gameOver = false;

    cells.forEach(cell => {

        cell.textContent = "";
        cell.classList.remove("x");
        cell.classList.remove("o");

    });

    statusText.textContent = "Your turn! Choose a box.";
}
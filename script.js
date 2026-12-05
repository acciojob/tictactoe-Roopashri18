//your JS code here. If required.
const player1 = document.getElementById("player-1");
const player2 = document.getElementById("player-2");
const submit = document.getElementById("submit");

const playerForm = document.getElementById("player-form");
const gameBoard = document.getElementById("game-board");
const message = document.querySelector(".message");

const cells = document.querySelectorAll(".cell");

let currentPlayer = 1;
let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

let players = [];

// Winning combinations
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Start Game
submit.addEventListener("click", function() {

    if (player1.value.trim() === "" || player2.value.trim() === "") {
        alert("Please enter both player names");
        return;
    }

    players = [
        player1.value,
        player2.value
    ];

    playerForm.style.display = "none";
    gameBoard.style.display = "block";

    message.textContent = players[0] + ", you're up";

});

// Handle Cell Click
cells.forEach(function(cell, index) {

    cell.addEventListener("click", function() {

        if (board[index] !== "" || !gameActive) {
            return;
        }

        let symbol;

        if (currentPlayer === 1) {
            symbol = "X";
        } else {
            symbol = "O";
        }

        board[index] = symbol;
        cell.textContent = symbol;

        checkWinner();

        if (gameActive) {

            currentPlayer = currentPlayer === 1 ? 2 : 1;

            message.textContent = players[currentPlayer - 1] + ", you're up";

        }

    });

});

// Check Winner
function checkWinner() {

    for (let condition of winningConditions) {

        const [a, b, c] = condition;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            message.textContent = players[currentPlayer - 1] +
                ", congratulations you won!";

            gameActive = false;

            return;
        }

    }

    // Check Draw
    if (!board.includes("")) {

        message.textContent = "It's a draw!";

        gameActive = false;

    }

}
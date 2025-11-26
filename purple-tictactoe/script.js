let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let history = [];

let scoreX = 0;
let scoreO = 0;
let draws = 0;

const boardDiv = document.getElementById("board");
const turnText = document.getElementById("turnText");

/* Soft click */
function playClick() {
    let ctx = new AudioContext();
    let osc = ctx.createOscillator();
    let gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.value = 300;
    gain.gain.value = 0.12;

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.1);
}

/* Soft win beep */
function playWin() {
    let ctx = new AudioContext();
    let osc = ctx.createOscillator();
    let gain = ctx.createGain();

    osc.type = "square";
    osc.frequency.value = 180;
    gain.gain.value = 0.25;

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1);
    osc.stop(ctx.currentTime + 1);
}

/* Reset grid */
function resetBoard() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    history = [];

    turnText.textContent = "Player X's turn";
    boardDiv.innerHTML = "";

    for (let i = 0; i < 9; i++) {
        let cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.index = i;
        cell.onclick = () => makeMove(i);
        boardDiv.appendChild(cell);
    }
}

/* Player move */
function makeMove(i) {
    if (!gameActive || board[i] !== "") return;

    playClick();
    board[i] = currentPlayer;
    history.push(i);

    boardDiv.children[i].textContent = currentPlayer;

    if (checkWinner()) return;

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    turnText.textContent = `Player ${currentPlayer}'s turn`;
}

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

/* Check Win */
function checkWinner() {
    for (let p of winPatterns) {
        let [a, b, c] = p;

        if (board[a] && board[a] === board[b] && board[a] === board[c]) {

            playWin();
            boardDiv.children[a].classList.add("win");
            boardDiv.children[b].classList.add("win");
            boardDiv.children[c].classList.add("win");

            updateScore();
            gameActive = false;
            return true;
        }
    }

    if (!board.includes("")) {
        draws++;
        document.getElementById("draws").textContent = draws;
        turnText.textContent = "Draw!";
        gameActive = false;
        return true;
    }

    return false;
}

/* Score update */
function updateScore() {
    if (currentPlayer === "X") scoreX++;
    else scoreO++;

    document.getElementById("scoreX").textContent = scoreX;
    document.getElementById("scoreO").textContent = scoreO;

    turnText.textContent = `Player ${currentPlayer} wins!`;
}

/* Undo */
function undoMove() {
    if (!history.length || !gameActive) return;

    let last = history.pop();
    board[last] = "";
    boardDiv.children[last].textContent = "";

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    turnText.textContent = `Player ${currentPlayer}'s turn`;
}

resetBoard();

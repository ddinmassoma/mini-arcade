const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');

let board = Array(9).fill(null);
let currentPlayer = 'X';
let gameActive = true;

const winningCombos = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

function createBoard() {
    boardElement.innerHTML = '';
    board.forEach((_, index) => {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = index;
    cell.addEventListener('click', handleMove);
    boardElement.appendChild(cell);
    });
}

function handleMove(e) {
    const index = e.target.dataset.index;

    if (!gameActive || board[index]) return;

    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;

    if (checkWinner()) {
    statusElement.textContent = `Le joueur ${currentPlayer} gagne !`;
    gameActive = false;
    return;
    }

    if (board.every(cell => cell !== null)) {
    statusElement.textContent = 'Match nul !';
    gameActive = false;
    return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusElement.textContent = `Tour du joueur ${currentPlayer}`;
}

function checkWinner() {
    return winningCombos.some(combo => {
    const [a,b,c] = combo;
    return board[a] && board[a] === board[b] && board[a] === board[c];
    });
}

function resetGame() {
    board = Array(9).fill(null);
    currentPlayer = 'X';
    gameActive = true;
    statusElement.textContent = 'Tour du joueur X';
    createBoard();
}

createBoard();
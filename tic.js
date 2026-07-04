const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.page-section');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.dataset.target;

    sections.forEach(sec => sec.classList.add('hidden'));
    document.getElementById(targetId).classList.remove('hidden');

    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    
    if (targetId === 'highscores-section') {
      updateHighScoresDisplay();
    }
  });
});


let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');

const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];


function getScores() {
  const saved = localStorage.getItem('tttScores');
  return saved ? JSON.parse(saved) : { x: 0, o: 0, draws: 0 };
}

function saveScores(scores) {
  localStorage.setItem('tttScores', JSON.stringify(scores));
}

function updateScoreDisplay() {
  const scores = getScores();
  document.getElementById('scoreX').textContent = scores.x;
  document.getElementById('scoreO').textContent = scores.o;
  document.getElementById('draws').textContent = scores.draws;
}

function updateHighScoresDisplay() {
  const scores = getScores();
  document.getElementById('hsX').textContent = scores.x;
  document.getElementById('hsO').textContent = scores.o;
  document.getElementById('hsDraws').textContent = scores.draws;
}


function createBoard() {
  boardEl.innerHTML = '';
  board.forEach((cell, index) => {
    const cellEl = document.createElement('div');
    cellEl.classList.add('cell');
    cellEl.dataset.index = index;
    cellEl.addEventListener('click', handleCellClick);
    boardEl.appendChild(cellEl);
  });
}


function handleCellClick(e) {
  const index = e.target.dataset.index;

  if (board[index] !== '' || !gameActive) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add(currentPlayer.toLowerCase());

  if (checkWinner()) {
    statusEl.textContent = `PLAYER ${currentPlayer === 'X' ? '1 (X)' : '2 (O)'} WINS! Game Over.`;
    gameActive = false;

    const scores = getScores();
    if (currentPlayer === 'X') scores.x++; else scores.o++;
    saveScores(scores);
    updateScoreDisplay();
    return;
  }

  if (checkDraw()) {
    statusEl.textContent = "IT'S A DRAW! Game Over.";
    gameActive = false;

    const scores = getScores();
    scores.draws++;
    saveScores(scores);
    updateScoreDisplay();
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}


function checkWinner() {
  return winningCombos.some(combo => {
    const [a, b, c] = combo;
    return board[a] !== '' && board[a] === board[b] && board[b] === board[c];
  });
}

function checkDraw() {
  return board.every(cell => cell !== '');
}


function resetBoard() {
  board = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameActive = true;
  statusEl.textContent = '';
  createBoard();
}

document.getElementById('resetBtn').addEventListener('click', resetBoard);

document.getElementById('newGameBtn').addEventListener('click', () => {
  saveScores({ x: 0, o: 0, draws: 0 });
  updateScoreDisplay();
  resetBoard();
});

document.getElementById('clearScoresBtn').addEventListener('click', () => {
  saveScores({ x: 0, o: 0, draws: 0 });
  updateScoreDisplay();
  updateHighScoresDisplay();
});


createBoard();
updateScoreDisplay();
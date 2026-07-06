const choices = ['rock', 'paper', 'scissors'];
const emojis = {
    rock: '✊',
    paper: '✋',
    scissors: '✌️'
};

let playerScore = 0;
let computerScore = 0;

const playerChoiceDisplay = document.getElementById('player-choice-display');
const computerChoiceDisplay = document.getElementById('computer-choice-display');
const statusMessage = document.getElementById('status-message');
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const choiceBtns = document.querySelectorAll('.choice-btn');
const resetBtn = document.getElementById('reset-btn');
const matchModal = document.getElementById('match-modal');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');
const redoBtn = document.getElementById('redo-btn');
const nextMatchBtn = document.getElementById('next-match-btn');

const MAX_POINTS = 5;
let isMatchOver = false;

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

function determineWinner(player, computer) {
    if (player === computer) {
        return 'draw';
    }
    
    if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        return 'win';
    }
    
    return 'lose';
}

function updateDisplay(playerChoice, computerChoice, result) {
    // Reset animations
    playerChoiceDisplay.classList.remove('pop-in', 'win-border', 'lose-border');
    computerChoiceDisplay.classList.remove('pop-in', 'win-border', 'lose-border');
    statusMessage.classList.remove('win-text', 'lose-text', 'draw-text');
    
    // Trigger reflow for animation restart
    void playerChoiceDisplay.offsetWidth;
    
    // Update emojis
    playerChoiceDisplay.textContent = emojis[playerChoice];
    computerChoiceDisplay.textContent = emojis[computerChoice];
    
    // Add animations
    playerChoiceDisplay.classList.add('pop-in');
    computerChoiceDisplay.classList.add('pop-in');
    
    // Update result message and borders
    if (result === 'win') {
        statusMessage.textContent = 'You Win! 🎉';
        statusMessage.classList.add('win-text');
        playerChoiceDisplay.classList.add('win-border');
        computerChoiceDisplay.classList.add('lose-border');
        playerScore++;
        playerScoreEl.textContent = playerScore;
    } else if (result === 'lose') {
        statusMessage.textContent = 'Computer Wins! 😔';
        statusMessage.classList.add('lose-text');
        playerChoiceDisplay.classList.add('lose-border');
        computerChoiceDisplay.classList.add('win-border');
        computerScore++;
        computerScoreEl.textContent = computerScore;
    } else {
        statusMessage.textContent = 'It\'s a Draw! 🤝';
        statusMessage.classList.add('draw-text');
    }
    
    checkMatchOver();
}

function checkMatchOver() {
    if (playerScore >= MAX_POINTS || computerScore >= MAX_POINTS) {
        isMatchOver = true;
        setTimeout(() => showModal(), 500);
    }
}

function showModal() {
    matchModal.classList.remove('hidden');
    redoBtn.classList.add('hidden');
    nextMatchBtn.classList.add('hidden');
    
    modalMessage.textContent = `Final Score: ${playerScore} - ${computerScore}`;
    
    if (playerScore >= MAX_POINTS) {
        modalTitle.textContent = 'You Won the Match! 🏆';
        modalTitle.style.color = 'var(--win)';
        nextMatchBtn.classList.remove('hidden');
    } else {
        modalTitle.textContent = 'Computer Won! 💥';
        modalTitle.style.color = 'var(--lose)';
        redoBtn.classList.remove('hidden');
    }
}

function handleChoice(e) {
    if (isMatchOver) return;

    // Find the closest button element in case the click was on the child span
    const btn = e.target.closest('.choice-btn');
    if (!btn) return;
    
    const playerChoice = btn.dataset.choice;
    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);
    
    updateDisplay(playerChoice, computerChoice, result);
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = '0';
    computerScoreEl.textContent = '0';
    
    playerChoiceDisplay.textContent = '?';
    computerChoiceDisplay.textContent = '?';
    
    playerChoiceDisplay.classList.remove('win-border', 'lose-border', 'pop-in');
    computerChoiceDisplay.classList.remove('win-border', 'lose-border', 'pop-in');
    
    statusMessage.textContent = 'Make your move!';
    statusMessage.classList.remove('win-text', 'lose-text', 'draw-text');
    
    matchModal.classList.add('hidden');
    isMatchOver = false;
}

choiceBtns.forEach(btn => {
    btn.addEventListener('click', handleChoice);
});

resetBtn.addEventListener('click', resetGame);
redoBtn.addEventListener('click', resetGame);
nextMatchBtn.addEventListener('click', resetGame);

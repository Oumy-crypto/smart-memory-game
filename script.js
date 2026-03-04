// DOM Elements selection
const gameBoard = document.getElementById('game-board');
const victoryScreen = document.getElementById('victory-screen');
const restartBtn = document.getElementById('restart-btn');
const movesDisplay = document.getElementById('moves');
const feedbackText = document.getElementById('feedback-text');
const timeDisplay = document.getElementById('time')


// Array of card symbols (using emojis for simplicity)
const cardSymbols = ['🍎', '🍌', '🍒', '🍇', '🍉', '🍓', '🥑', '🍍'];

// Game state variables
let cardsArray = [];
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let matchedPairs = 0;
let moves = 0; // Variable to track player's moves
let seconds = 0;
let minutes = 0;
let timeInterval = null; // Variable for the timer

// Initialize the game
function initGame() {
    // Reset game state
    gameBoard.innerHTML = '';
    victoryScreen.classList.add('hidden');
    matchedPairs = 0;
    moves = 0;
    movesDisplay.innerText = moves; // Reset moves display to 0

    // Reset Timer
    clearInterval(timeInterval);
    seconds = 0;
    minutes = 0;
    timeDisplay.innerText = "00:00";
    timeInterval = null;

    hasFlippedCard = false;
    lockBoard = false;
    firstCard = null;
    secondCard = null;

    // Create pairs and shuffle them
    cardsArray = [...cardSymbols, ...cardSymbols];
    shuffle(cardsArray);

    // Generate HTML for each card
    cardsArray.forEach(symbol => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('memory-card');
        cardElement.dataset.symbol = symbol;

        cardElement.innerHTML = `
            <div class="front-face">${symbol}</div>
            <div class="back-face"></div>
        `;

        cardElement.addEventListener('click', flipCard);
        gameBoard.appendChild(cardElement);
    });
}

// Timer function
function startTimer() {
    // Prevent the timer from starting multiple times
    if (timeInterval !== null) return; 

    timeInterval = setInterval(() => {
        seconds++;
        if (seconds === 60) {
            minutes++;
            seconds = 0;
        }

        // Format the time as MM:SS
        const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
        const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds;
        
        timeDisplay.innerText = `${formattedMinutes}:${formattedSeconds}`;
    }, 1000);
}

// Fisher-Yates shuffle algorithm
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Logic to flip a card
function flipCard() {
    // Prevent flipping more than 2 cards or clicking the same card twice
    if (lockBoard) return;
    if (this === firstCard) return;

    // Start the timer on the first interaction
    startTimer();

    this.classList.add('flip');

    if (!hasFlippedCard) {
        // First click
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    // Second click
    secondCard = this;

    // Update moves counter every time 2 cards are flipped
    moves++;
    movesDisplay.innerText = moves;

    checkForMatch();
}

// Check if the two flipped cards match
function checkForMatch() {
    let isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;

    isMatch ? disableCards() : unflipCards();
}

// If it's a match, keep them flipped and check win condition
function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    
    matchedPairs++;

// Check if all pairs are matched (Win condition)
    if (matchedPairs === cardSymbols.length) {
        showVictoryScreen(); // We call the new function here!
    }

    resetBoard();
}

// Handle the victory screen and performance feedback
function showVictoryScreen() {
    // Stop the timer
    clearInterval(timeInterval);
    
    let feedback = "";
    const victoryTitle = document.querySelector('#victory-screen h2');

    if (moves <= 10) {
        victoryTitle.innerText = "Félicitations ! 🎉";
        feedback = `Incroyable ! Tu as une mémoire de robot ! 🤖 Terminé en ${minutes}m et ${seconds}s`;
    } else if (moves <= 15) {
        victoryTitle.innerText = "Bien joué ! 👍";
        feedback = `Très bonne partie, t'as géré ! 🔥 Terminé en ${minutes}m et ${seconds}s`;
    } else {
        victoryTitle.innerText = "Ouf, c'était laborieux ! 😅";
        feedback = `Tu as gagné, mais tu peux faire mieux niveau mémoire ! 🐢 Terminé en ${minutes}m et ${seconds}s`;
    }

    feedbackText.innerText = feedback;

    setTimeout(() => {
        victoryScreen.classList.remove('hidden');
    }, 500);
}

// If not a match, unflip them after a short delay
function unflipCards() {
    lockBoard = true;

    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');
        resetBoard();
    }, 1000);
}

// Reset variables for the next turn
function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

// Event listener for the restart button
restartBtn.addEventListener('click', initGame);

// Start the game on page load
initGame();
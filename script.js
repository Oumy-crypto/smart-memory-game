// DOM Elements selection
const gameBoard = document.getElementById('game-board');
const victoryScreen = document.getElementById('victory-screen');
const restartBtn = document.getElementById('restart-btn');
const movesDisplay = document.getElementById('moves');
const feedbackText = document.getElementById('feedback-text');


// Array of card symbols (using emojis for simplicity)
const cardSymbols = ['🍎', '🍌', '🍒', '🍇', '🍉', '🍓', '🥑', '🍍'];

// Game state variables
let cardsArray = [];
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let matchedPairs = 0;
let moves = 0; // Variable to track player's moves

// Initialize the game
function initGame() {
    // Reset game state
    gameBoard.innerHTML = '';
    victoryScreen.classList.add('hidden');
    matchedPairs = 0;
    moves = 0;
    movesDisplay.innerText = moves; // Reset moves display to 0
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
    // Determine feedback based on the number of moves
    let feedback = "";
    if (moves <= 10) {
        feedback = "Incroyable ! Tu as une mémoire de robot ! 🤖";
    } else if (moves <= 15) {
        feedback = "Très bonne partie, t'as géré ! 🔥";
    } else {
        feedback = "Tu as gagné, mais tu peux faire mieux niveau mémoire ! 🐢";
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
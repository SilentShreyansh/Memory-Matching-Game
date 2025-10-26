const gameBoard = document.getElementById("gameBoard");
const movesCount = document.getElementById("moves");
const restartBtn = document.getElementById("restart");

const icons = ["🍎", "🍌", "🍇", "🍓", "🍉", "🍒", "🍍", "🥝"];
let cards = [...icons, ...icons];
let flippedCards = [];
let matchedCount = 0;
let moves = 0;

function shuffle(array) {
  return array.sort(() => 0.5 - Math.random());
}

function createBoard() {
  gameBoard.innerHTML = "";
  cards = shuffle(cards);
  cards.forEach((icon) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.icon = icon;
    card.addEventListener("click", flipCard);
    gameBoard.appendChild(card);
  });
}

function flipCard() {
  if (this.classList.contains("flipped") || flippedCards.length === 2) return;

  this.classList.add("flipped");
  this.textContent = this.dataset.icon;
  flippedCards.push(this);

  if (flippedCards.length === 2) {
    moves++;
    movesCount.textContent = moves;
    checkMatch();
  }
}

// Checking that the two flipped cards are same or not

function checkMatch() {
  const [card1, card2] = flippedCards;

  if (card1.dataset.icon === card2.dataset.icon) {
    card1.classList.add("matched");
    card2.classList.add("matched");
    matchedCount += 2;
    flippedCards = [];
    if (matchedCount === cards.length) {
      setTimeout(() => alert(`🎉 You won in ${moves} moves!`), 300);
    }
  } 
  else {
    setTimeout(() => {
      card1.classList.remove("flipped");
      card2.classList.remove("flipped");
      card1.textContent = "";
      card2.textContent = "";
      flippedCards = [];
    }, 1000);
  }
}

restartBtn.addEventListener("click", startGame);

function startGame() {
  matchedCount = 0;
  moves = 0;
  movesCount.textContent = 0;
  flippedCards = [];
  createBoard();
}

startGame();

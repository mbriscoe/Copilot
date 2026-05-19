// Card class
class Card {
    static SUITS = ['♠', '♥', '♦', '♣'];
    static RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

    constructor(rank, suit) {
        this.rank = rank;
        this.suit = suit;
        this.value = Card.RANKS.indexOf(rank) + 2; // 2 has value 2, A has value 14
    }

    isRed() {
        return this.suit === '♥' || this.suit === '♦';
    }

    toString() {
        return `${this.rank}${this.suit}`;
    }
}

// Deck class
class Deck {
    constructor() {
        this.cards = [];
        for (let suit of Card.SUITS) {
            for (let rank of Card.RANKS) {
                this.cards.push(new Card(rank, suit));
            }
        }
    }

    shuffle() {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
    }

    dealCard() {
        return this.cards.pop();
    }

    hasCards() {
        return this.cards.length > 0;
    }
}

// Player class
class Player {
    constructor(name) {
        this.name = name;
        this.cardsWon = [];
    }

    addCards(cards) {
        this.cardsWon.push(...cards);
    }

    getScore() {
        return this.cardsWon.length;
    }
}

// Game class
class Game {
    constructor() {
        this.player1 = new Player('Player 1');
        this.player2 = new Player('Player 2');
        this.deck = new Deck();
        this.handNumber = 1;
        this.currentCard1 = null;
        this.currentCard2 = null;

        this.setupEventListeners();
    }

    setupEventListeners() {
        document.getElementById('startBtn').addEventListener('click', () => this.startGame());
        document.getElementById('nextBtn').addEventListener('click', () => this.playNextHand());
    }

    startGame() {
        // Hide instructions, show game
        document.getElementById('instructions').classList.add('hidden');
        document.getElementById('gamePlay').classList.remove('hidden');

        // Reset game state
        this.player1 = new Player('Player 1');
        this.player2 = new Player('Player 2');
        this.deck = new Deck();
        this.deck.shuffle();
        this.handNumber = 1;

        // Play first hand
        this.playNextHand();
    }

    playNextHand() {
        if (!this.deck.hasCards() || this.deck.cards.length < 2) {
            this.endGame();
            return;
        }

        // Deal cards
        this.currentCard1 = this.deck.dealCard();
        this.currentCard2 = this.deck.dealCard();

        // Update display
        document.getElementById('handNumber').textContent = `Hand #${this.handNumber}`;
        this.displayCards();
        this.determineWinner();
        this.updateScores();

        this.handNumber++;
    }

    displayCards() {
        const container = document.getElementById('cardsContainer');
        container.innerHTML = '';

        // Player 1 card
        container.appendChild(this.createCardElement(this.currentCard1, this.player1.name));

        // Player 2 card
        container.appendChild(this.createCardElement(this.currentCard2, this.player2.name));
    }

    createCardElement(card, playerName) {
        const wrapper = document.createElement('div');
        wrapper.className = 'card-wrapper';

        const cardDiv = document.createElement('div');
        cardDiv.className = `card ${card.isRed() ? 'red' : 'black'}`;

        const rankTop = document.createElement('div');
        rankTop.className = 'card-rank-top';
        rankTop.textContent = card.rank;

        const suitCenter = document.createElement('div');
        suitCenter.className = 'card-suit-center';
        suitCenter.textContent = card.suit;

        const rankBottom = document.createElement('div');
        rankBottom.className = 'card-rank-bottom';
        rankBottom.textContent = card.rank;

        cardDiv.appendChild(rankTop);
        cardDiv.appendChild(suitCenter);
        cardDiv.appendChild(rankBottom);

        const nameDiv = document.createElement('div');
        nameDiv.className = 'player-name';
        nameDiv.textContent = playerName;

        const valueDiv = document.createElement('div');
        valueDiv.className = 'card-value';
        valueDiv.textContent = `Value: ${card.value}`;

        wrapper.appendChild(cardDiv);
        wrapper.appendChild(nameDiv);
        wrapper.appendChild(valueDiv);

        return wrapper;
    }

    determineWinner() {
        const resultDiv = document.getElementById('result');

        if (this.currentCard1.value > this.currentCard2.value) {
            this.player1.addCards([this.currentCard1, this.currentCard2]);
            resultDiv.textContent = `✓ ${this.player1.name} wins this hand!`;
            resultDiv.className = 'result winner';
        } else if (this.currentCard2.value > this.currentCard1.value) {
            this.player2.addCards([this.currentCard1, this.currentCard2]);
            resultDiv.textContent = `✓ ${this.player2.name} wins this hand!`;
            resultDiv.className = 'result winner';
        } else {
            this.player1.addCards([this.currentCard1]);
            this.player2.addCards([this.currentCard2]);
            resultDiv.textContent = `= Tie! Each player keeps their card.`;
            resultDiv.className = 'result tie';
        }
    }

    updateScores() {
        document.getElementById('score1').textContent = this.player1.getScore();
        document.getElementById('score2').textContent = this.player2.getScore();
    }

    endGame() {
        // Hide game play, show final results
        document.getElementById('gamePlay').classList.add('hidden');

        const finalResults = document.getElementById('finalResults');
        finalResults.classList.remove('hidden');

        let winnerText;
        if (this.player1.getScore() > this.player2.getScore()) {
            winnerText = `🏆 ${this.player1.name} WINS THE GAME! 🏆`;
        } else if (this.player2.getScore() > this.player1.getScore()) {
            winnerText = `🏆 ${this.player2.name} WINS THE GAME! 🏆`;
        } else {
            winnerText = `🤝 It's a TIE! 🤝`;
        }

        finalResults.innerHTML = `
            <h2>GAME OVER!</h2>
            <div class="scores">
                <div class="score-item">
                    <div class="score-label">${this.player1.name}</div>
                    <div class="score-value">${this.player1.getScore()} cards</div>
                </div>
                <div class="score-item">
                    <div class="score-label">${this.player2.name}</div>
                    <div class="score-value">${this.player2.getScore()} cards</div>
                </div>
            </div>
            <div class="winner-announcement">${winnerText}</div>
            <button id="playAgainBtn">Play Again</button>
        `;

        document.getElementById('playAgainBtn').addEventListener('click', () => {
            finalResults.classList.add('hidden');
            document.getElementById('instructions').classList.remove('hidden');
        });
    }
}

// Initialize game when page loads
window.addEventListener('DOMContentLoaded', () => {
    new Game();
});

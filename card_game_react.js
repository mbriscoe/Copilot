const { useState, useEffect } = React;

/**
 * Represents a playing card with a rank and suit.
 * @class
 */
class Card {
    /** @type {string[]} Array of card suits */
    static SUITS = ['♠', '♥', '♦', '♣'];

    /** @type {string[]} Array of card ranks from lowest to highest */
    static RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

    /**
     * Creates a new Card instance.
     * @param {string} rank - The rank of the card (2-10, J, Q, K, A)
     * @param {string} suit - The suit of the card (♠, ♥, ♦, ♣)
     */
    constructor(rank, suit) {
        this.rank = rank;
        this.suit = suit;
        this.value = Card.RANKS.indexOf(rank) + 2;
    }

    /**
     * Determines if the card is red (hearts or diamonds).
     * @returns {boolean} True if the card is hearts or diamonds, false otherwise
     */
    isRed() {
        return this.suit === '♥' || this.suit === '♦';
    }
}

/**
 * Represents a deck of 52 playing cards.
 * @class
 */
class Deck {
    /**
     * Creates a new Deck with all 52 cards.
     */
    constructor() {
        this.cards = [];
        for (let suit of Card.SUITS) {
            for (let rank of Card.RANKS) {
                this.cards.push(new Card(rank, suit));
            }
        }
    }

    /**
     * Shuffles the deck using the Fisher-Yates algorithm.
     */
    shuffle() {
        for (let i = this.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
        }
    }

    /**
     * Deals (removes and returns) the top card from the deck.
     * @returns {Card} The top card from the deck
     */
    dealCard() {
        return this.cards.pop();
    }

    /**
     * Checks if the deck has at least 2 cards remaining.
     * @returns {boolean} True if 2 or more cards remain, false otherwise
     */
    hasCards() {
        return this.cards.length >= 2;
    }
}

/**
 * React component that displays a single card with player name and value.
 * @param {Object} props - Component props
 * @param {Card} props.card - The card to display
 * @param {string} props.playerName - Name of the player who has this card
 * @returns {JSX.Element} Card display component
 */
const CardDisplay = ({ card, playerName }) => {
    return (
        <div className="card-wrapper">
            <div className={`card ${card.isRed() ? 'red' : 'black'}`}>
                <div className="card-rank-top">{card.rank}</div>
                <div className="card-suit-center">{card.suit}</div>
                <div className="card-rank-bottom">{card.rank}</div>
            </div>
            <div className="player-name">{playerName}</div>
            <div className="card-value">Value: {card.value}</div>
        </div>
    );
};

/**
 * React component that displays game instructions and start button.
 * @param {Object} props - Component props
 * @param {Function} props.onStart - Callback function when start button is clicked
 * @returns {JSX.Element} Instructions component
 */
const Instructions = ({ onStart }) => {
    return (
        <div className="instructions">
            <h2>INSTRUCTIONS</h2>
            <ul>
                <li>Two players compete in a battle of cards</li>
                <li>Each hand, both players are dealt one card</li>
                <li>The player with the highest card wins both cards</li>
                <li>Card values: 2 (lowest) → A (highest)</li>
                <li>If tied, each player keeps their own card</li>
                <li>After 26 hands, the player with the most cards wins!</li>
            </ul>
            <button onClick={onStart}>Start Game</button>
        </div>
    );
};

/**
 * React component that displays the active game state with cards, scores, and results.
 * @param {Object} props - Component props
 * @param {number} props.handNumber - Current hand number
 * @param {Card} props.card1 - Player 1's current card
 * @param {Card} props.card2 - Player 2's current card
 * @param {number} props.score1 - Player 1's score
 * @param {number} props.score2 - Player 2's score
 * @param {string} props.result - Text describing the hand result
 * @param {string} props.resultClass - CSS class for result styling (winner/tie)
 * @param {Function} props.onNextHand - Callback function to deal next hand
 * @returns {JSX.Element} GamePlay component
 */
const GamePlay = ({ handNumber, card1, card2, score1, score2, result, resultClass, onNextHand }) => {
    return (
        <div>
            <div className="game-info">
                <div>Hand #{handNumber}</div>
            </div>

            <div className="cards-container">
                <CardDisplay card={card1} playerName="Player 1" />
                <CardDisplay card={card2} playerName="Player 2" />
            </div>

            <div className={`result ${resultClass}`}>{result}</div>

            <div className="scores">
                <div className="score-item">
                    <div className="score-label">Player 1</div>
                    <div className="score-value">{score1}</div>
                </div>
                <div className="score-item">
                    <div className="score-label">Player 2</div>
                    <div className="score-value">{score2}</div>
                </div>
            </div>

            <button onClick={onNextHand}>Next Hand</button>
        </div>
    );
};

/**
 * React component that displays the final game results and winner.
 * @param {Object} props - Component props
 * @param {number} props.score1 - Player 1's final score
 * @param {number} props.score2 - Player 2's final score
 * @param {Function} props.onPlayAgain - Callback function to restart the game
 * @returns {JSX.Element} FinalResults component
 */
const FinalResults = ({ score1, score2, onPlayAgain }) => {
    let winnerText;
    if (score1 > score2) {
        winnerText = '🏆 Player 1 WINS THE GAME! 🏆';
    } else if (score2 > score1) {
        winnerText = '🏆 Player 2 WINS THE GAME! 🏆';
    } else {
        winnerText = "🤝 It's a TIE! 🤝";
    }

    return (
        <div className="final-results">
            <h2>GAME OVER!</h2>
            <div className="scores">
                <div className="score-item">
                    <div className="score-label">Player 1</div>
                    <div className="score-value">{score1} cards</div>
                </div>
                <div className="score-item">
                    <div className="score-label">Player 2</div>
                    <div className="score-value">{score2} cards</div>
                </div>
            </div>
            <div className="winner-announcement">{winnerText}</div>
            <button onClick={onPlayAgain}>Play Again</button>
        </div>
    );
};

/**
 * Main App component that manages the entire card game state and flow.
 * @returns {JSX.Element} App component
 */
const App = () => {
    // Game state: 'instructions', 'playing', or 'finished'
    const [gameState, setGameState] = useState('instructions');
    const [deck, setDeck] = useState(null);
    const [handNumber, setHandNumber] = useState(1);
    const [card1, setCard1] = useState(null);
    const [card2, setCard2] = useState(null);
    const [score1, setScore1] = useState(0);
    const [score2, setScore2] = useState(0);
    const [result, setResult] = useState('');
    const [resultClass, setResultClass] = useState('');

    /**
     * Initializes a new game with a shuffled deck and deals the first hand.
     */
    const startGame = () => {
        const newDeck = new Deck();
        newDeck.shuffle();
        setDeck(newDeck);
        setHandNumber(1);
        setScore1(0);
        setScore2(0);
        setGameState('playing');

        // Deal first hand
        dealHand(newDeck, 1, 0, 0);
    };

    /**
     * Deals a hand by drawing two cards, determining the winner, and updating scores.
     * @param {Deck} currentDeck - The current deck to deal from
     * @param {number} currentHandNumber - The current hand number
     * @param {number} currentScore1 - Player 1's current score
     * @param {number} currentScore2 - Player 2's current score
     */
    const dealHand = (currentDeck, currentHandNumber, currentScore1, currentScore2) => {
        if (!currentDeck.hasCards()) {
            setGameState('finished');
            return;
        }

        const newCard1 = currentDeck.dealCard();
        const newCard2 = currentDeck.dealCard();

        setCard1(newCard1);
        setCard2(newCard2);

        // Determine winner
        let newScore1 = currentScore1;
        let newScore2 = currentScore2;
        let resultText = '';
        let resultClassName = '';

        if (newCard1.value > newCard2.value) {
            newScore1 += 2;
            resultText = '✓ Player 1 wins this hand!';
            resultClassName = 'winner';
        } else if (newCard2.value > newCard1.value) {
            newScore2 += 2;
            resultText = '✓ Player 2 wins this hand!';
            resultClassName = 'winner';
        } else {
            newScore1 += 1;
            newScore2 += 1;
            resultText = '= Tie! Each player keeps their card.';
            resultClassName = 'tie';
        }

        setScore1(newScore1);
        setScore2(newScore2);
        setResult(resultText);
        setResultClass(resultClassName);
        setHandNumber(currentHandNumber);
    };

    /**
     * Advances to the next hand or ends the game if no cards remain.
     */
    const nextHand = () => {
        if (!deck.hasCards()) {
            setGameState('finished');
            return;
        }

        const nextHandNumber = handNumber + 1;
        dealHand(deck, nextHandNumber, score1, score2);
    };

    /**
     * Resets the game state to show instructions screen for a new game.
     */
    const playAgain = () => {
        setGameState('instructions');
        setDeck(null);
        setCard1(null);
        setCard2(null);
        setResult('');
        setResultClass('');
    };

    return (
        <div className="game-container">
            <h1>🎴 Card Game - Highest Card Wins! 🎴</h1>

            {gameState === 'instructions' && <Instructions onStart={startGame} />}

            {gameState === 'playing' && card1 && card2 && <GamePlay handNumber={handNumber} card1={card1} card2={card2} score1={score1} score2={score2} result={result} resultClass={resultClass} onNextHand={nextHand} />}

            {gameState === 'finished' && <FinalResults score1={score1} score2={score2} onPlayAgain={playAgain} />}
        </div>
    );
};

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

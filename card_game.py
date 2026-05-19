import random
import os

def clear_console():
    """Clear the console screen"""
    os.system('cls' if os.name == 'nt' else 'clear')

def display_cards_side_by_side(card1, card2, player1_name, player2_name):
    """Display two cards side by side with colored ASCII art"""
    # ANSI color codes
    RESET = '\033[0m'
    WHITE_BG = '\033[47m'
    BLACK_TEXT = '\033[30m'
    RED_TEXT = '\033[31m'
    
    # Determine colors based on suit
    color1 = RED_TEXT if card1.suit in ['♥', '♦'] else BLACK_TEXT
    color2 = RED_TEXT if card2.suit in ['♥', '♦'] else BLACK_TEXT
    
    # Format rank to ensure 2-character width
    rank1 = f"{card1.rank:<2}"
    rank2 = f"{card2.rank:<2}"
    
    # Build the cards
    cards = [
        f"{WHITE_BG}{BLACK_TEXT}┌─────────┐{RESET}     {WHITE_BG}{BLACK_TEXT}┌─────────┐{RESET}",
        f"{WHITE_BG}{BLACK_TEXT}│{color1}{rank1}       {BLACK_TEXT}│{RESET}     {WHITE_BG}{BLACK_TEXT}│{color2}{rank2}       {BLACK_TEXT}│{RESET}",
        f"{WHITE_BG}{BLACK_TEXT}│{color1}         {BLACK_TEXT}│{RESET}     {WHITE_BG}{BLACK_TEXT}│{color2}         {BLACK_TEXT}│{RESET}",
        f"{WHITE_BG}{BLACK_TEXT}│{color1}    {card1.suit}    {BLACK_TEXT}│{RESET}     {WHITE_BG}{BLACK_TEXT}│{color2}    {card2.suit}    {BLACK_TEXT}│{RESET}",
        f"{WHITE_BG}{BLACK_TEXT}│{color1}         {BLACK_TEXT}│{RESET}     {WHITE_BG}{BLACK_TEXT}│{color2}         {BLACK_TEXT}│{RESET}",
        f"{WHITE_BG}{BLACK_TEXT}│{color1}       {rank1}{BLACK_TEXT}│{RESET}     {WHITE_BG}{BLACK_TEXT}│{color2}       {rank2}{BLACK_TEXT}│{RESET}",
        f"{WHITE_BG}{BLACK_TEXT}└─────────┘{RESET}     {WHITE_BG}{BLACK_TEXT}└─────────┘{RESET}",
        f"  {player1_name}           {player2_name}",
        f" (value: {card1.value})        (value: {card2.value})"
    ]
    
    for line in cards:
        print(line)

class Card:
    """Represents a playing card"""
    SUITS = ['♠', '♥', '♦', '♣']
    RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']
    
    def __init__(self, rank, suit):
        self.rank = rank
        self.suit = suit
        self.value = self.RANKS.index(rank) + 2  # 2 has value 2, A has value 14
    
    def __str__(self):
        return f"{self.rank}{self.suit}"
    
    def __repr__(self):
        return self.__str__()

class Deck:
    """Represents a deck of 52 cards"""
    def __init__(self):
        self.cards = [Card(rank, suit) for suit in Card.SUITS for rank in Card.RANKS]
    
    def shuffle(self):
        random.shuffle(self.cards)
    
    def deal_card(self):
        return self.cards.pop() if self.cards else None

class Player:
    """Represents a player in the game"""
    def __init__(self, name):
        self.name = name
        self.cards_won = []
    
    def add_cards(self, cards):
        self.cards_won.extend(cards)
    
    def get_score(self):
        return len(self.cards_won)

def play_game():
    """Main game function"""
    clear_console()
    print("=" * 50)
    print("CARD GAME - Highest Card Wins!")
    print("=" * 50)
    print()
    print("INSTRUCTIONS:")
    print("• Two players compete in a battle of cards")
    print("• Each hand, both players are dealt one card")
    print("• The player with the highest card wins both cards")
    print("• Card values: 2 (lowest) → A (highest)")
    print("• If tied, each player keeps their own card")
    print("• After 26 hands, the player with the most cards wins!")
    print()
    input("Press Enter to start the game...")
    print()
    
    # Initialize players
    player1 = Player("Player 1")
    player2 = Player("Player 2")
    
    # Create and shuffle deck
    deck = Deck()
    deck.shuffle()
    
    print(f"Deck shuffled! Starting game with 52 cards.\n")
    
    hand_number = 1
    
    # Play until all cards are dealt
    while deck.cards:
        print(f"Hand #{hand_number}")
        print("-" * 30)
        print()
        
        # Deal one card to each player
        card1 = deck.deal_card()
        card2 = deck.deal_card()
        
        if not card1 or not card2:
            break
        
        # Display cards side by side
        display_cards_side_by_side(card1, card2, player1.name, player2.name)
        print()
        
        # Determine winner
        if card1.value > card2.value:
            player1.add_cards([card1, card2])
            print(f"✓ {player1.name} wins this hand!")
        elif card2.value > card1.value:
            player2.add_cards([card1, card2])
            print(f"✓ {player2.name} wins this hand!")
        else:
            # In case of tie, split the cards (each keeps their own)
            player1.add_cards([card1])
            player2.add_cards([card2])
            print(f"= Tie! Each player keeps their card.")
        
        print(f"Current score: {player1.name}: {player1.get_score()} | {player2.name}: {player2.get_score()}")
        print()
        
        # Pause until Enter is pressed
        input("Press Enter to continue to next hand...")
        clear_console()
        
        hand_number += 1
    
    # Display final results
    print("=" * 50)
    print("GAME OVER!")
    print("=" * 50)
    print(f"\nFinal Scores:")
    print(f"{player1.name}: {player1.get_score()} cards")
    print(f"{player2.name}: {player2.get_score()} cards")
    print()
    
    # Determine overall winner
    if player1.get_score() > player2.get_score():
        print(f"🏆 {player1.name} WINS THE GAME! 🏆")
    elif player2.get_score() > player1.get_score():
        print(f"🏆 {player2.name} WINS THE GAME! 🏆")
    else:
        print("🤝 It's a TIE! 🤝")
    
    print("=" * 50)

if __name__ == "__main__":
    play_game()

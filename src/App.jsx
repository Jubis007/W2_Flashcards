import { useState } from 'react';
import './App.css';

const App = () => {
  // Added difficulty categories to fulfill the stretch feature
  const cardData = [
    { question: "What are the four suits of cards in Root?", answer: "Fox, Rabbit, Mouse, and Bird (Wild)", difficulty: "easy" },
    { question: "Which faction scores points by crafting items and acts as the main imperial power in the woodland?", answer: "Marquise de Cat", difficulty: "easy" },
    { question: "Which faction has only one pawn on the board and scores by completing quests?", answer: "The Vagabond", difficulty: "easy" },
    { question: "Which faction builds Roosts and is heavily constrained by their Leader's Decree?", answer: "Eyrie Dynasties", difficulty: "medium" },
    { question: "Which faction starts with no warriors on the board and spreads Sympathy tokens?", answer: "Woodland Alliance", difficulty: "medium" },
    { question: "Which expansion faction acts as a merchant, establishing trade posts along the river?", answer: "Riverfolk Company", difficulty: "medium" },
    { question: "Which faction operates out of a Burrow and recruits ministers to their cause?", answer: "Underground Duchy", difficulty: "hard" },
    { question: "Which expansion faction uses Mobs to burn down enemy buildings and oppress the woodland?", answer: "Lord of the Hundreds", difficulty: "hard" },
    { question: "Which faction relies on Outcast cards and conspiracy tokens to score points?", answer: "Corvid Conspiracy", difficulty: "hard" },
    { question: "What is the primary win condition in Root (without playing a Dominance card)?", answer: "Reaching 30 victory points", difficulty: "easy" }
  ];

  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNextCard = () => {
    const randomIndex = Math.floor(Math.random() * cardData.length);
    setCurrentCardIndex(randomIndex);
    setIsFlipped(false);
  };

  // Grab the current card's data for cleaner rendering below
  const currentCard = cardData[currentCardIndex];

  return (
    <div className="App">
      <div className="header">
        <h1>Root: The Woodland Flashcards 🦊</h1>
        <h2>Test your knowledge of factions, rules, and strategies in the ultimate asymmetrical board game!</h2>
        <p>Total Cards: {cardData.length}</p>
      </div>

      <div className="card-container" onClick={handleCardClick}>
        {/* We dynamically add the difficulty class (easy, medium, hard) to the card */}
        <div className={`card ${isFlipped ? 'flipped' : ''} ${currentCard.difficulty}`}>
          {isFlipped ? currentCard.answer : currentCard.question}
        </div>
      </div>

      <button className="next-button" onClick={handleNextCard}>Next Card ➡️</button>
    </div>
  );
};

export default App;
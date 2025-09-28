// src/components/KidsSection.js

import React, { useState } from 'react';
import { Gamepad2, Target, Zap, Swords, Map, BrainCircuit } from 'lucide-react'; 

// Import all the game components
import MemoryGame from './MemoryGame';
import DistractionBuster from './DistractionBuster';
import ReactionDash from './ReactionDash';
import FocusNinja from './FocusNinja';
import WordTreasureHunt from './WordTreasureHunt';
import PatternPathfinder from './PatternPathfinder'; 

// Reusable Game Card component
const GameCard = ({ icon, title, age, description, onClick }) => (
  <div
    onClick={onClick}
    className="bg-pastel-lavender dark:bg-pastel-purple p-6 rounded-2xl shadow-lg transform transition-transform duration-300 hover:scale-105 cursor-pointer flex flex-col text-center"
  >
    <div className="flex-shrink-0 mx-auto mb-4 text-pastel-blue dark:text-pastel-mint">{icon}</div>
    <h3 className="text-2xl font-bold text-pastel-dark dark:text-pastel-light mb-2">{title}</h3>
    <p className="font-semibold text-pastel-dark dark:text-pastel-light mb-3">{age}</p>
    <p className="text-pastel-dark dark:text-pastel-light flex-grow">{description}</p>
  </div>
);

// The complete list of games including the new one
const games = [
  { id: 'memory', title: 'Memory Match', age: '6–10 yrs', description: 'Find matching pairs to improve focus and memory.', icon: <Gamepad2 size={48} /> },
  { id: 'patternPathfinder', title: 'Pattern Pathfinder', age: '6–12 yrs', description: 'Watch the sequence and repeat the pattern to test your memory.', icon: <BrainCircuit size={48} /> },
  { id: 'distractionBuster', title: 'Distraction Buster', age: '6–12 yrs', description: 'Ignore distractions and find the target object.', icon: <Target size={48} /> },
  { id: 'reactionDash', title: 'Reaction Dash', age: '8–12 yrs', description: 'Tap only when the right signal appears to improve impulse control.', icon: <Zap size={48} /> },
  { id: 'focusNinja', title: 'Focus Ninja', age: 'ADHD-focused', description: 'Tap only the correct falling objects, like fruits not junk food.', icon: <Swords size={48} /> },
  { id: 'wordTreasure', title: 'Word Treasure Hunt', age: '7–12 yrs', description: 'Follow the on-screen prompt to find the matching word.', icon: <Map size={48} /> },
];

const KidsSection = () => {
  const [activeGame, setActiveGame] = useState(null);

  const renderActiveGame = () => {
    const goBack = () => setActiveGame(null);
    switch (activeGame) {
      case 'memory':
        return <MemoryGame onGoBack={goBack} />;
      case 'patternPathfinder':
        return <PatternPathfinder onGoBack={goBack} />;
      case 'distractionBuster':
        return <DistractionBuster onGoBack={goBack} />;
      case 'reactionDash':
        return <ReactionDash onGoBack={goBack} />;
      case 'focusNinja':
        return <FocusNinja onGoBack={goBack} />;
      case 'wordTreasure':
        return <WordTreasureHunt onGoBack={goBack} />;
      default:
        return null;
    }
  };
  
  return (
    <div className="flex-grow pt-24 p-6 max-w-6xl mx-auto text-center w-full">
      <div className="flex items-center justify-center mb-6">
        <Gamepad2 className="h-16 w-16 text-pastel-pink dark:text-pastel-lavender" />
        <h2 className="text-4xl font-extrabold text-pastel-dark dark:text-pastel-light ml-4">Kids Gaming Playground</h2>
      </div>
      <p className="text-xl text-pastel-dark dark:text-pastel-light mb-10">
        Welcome! Choose a fun and engaging game designed to help you focus and learn.
      </p>

      {activeGame ? (
        renderActiveGame()
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game) => (
            <GameCard
              key={game.id}
              icon={game.icon}
              title={game.title}
              age={game.age}
              description={game.description}
              onClick={() => setActiveGame(game.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default KidsSection;
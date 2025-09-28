// src/components/PatternPathfinder.js

import React, { useState, useEffect } from 'react';
import { BrainCircuit, ArrowLeft } from 'lucide-react';

const GRID_SIZE = 9; // 3x3 grid

const PatternPathfinder = ({ onGoBack }) => {
  const [gameState, setGameState] = useState('start'); // 'start', 'showing', 'playing', 'over'
  const [sequence, setSequence] = useState([]);
  const [playerSequence, setPlayerSequence] = useState([]);
  const [activeTile, setActiveTile] = useState(null); // For the computer's sequence
  const [playerActiveTile, setPlayerActiveTile] = useState(null); // For the player's clicks
  const [level, setLevel] = useState(0);

  // Effect to show the sequence to the player
  useEffect(() => {
    if (gameState !== 'showing' || sequence.length === 0) return;

    let showIndex = 0;
    const interval = setInterval(() => {
      setActiveTile(sequence[showIndex]);
      showIndex++;
      if (showIndex >= sequence.length) {
        clearInterval(interval);
        setTimeout(() => {
          setActiveTile(null);
          setGameState('playing');
        }, 500);
      }
    }, 600); 

    return () => clearInterval(interval);
  }, [gameState, sequence]);
  
  const startGame = () => {
    setLevel(1);
    const firstTile = Math.floor(Math.random() * GRID_SIZE);
    setSequence([firstTile]);
    setPlayerSequence([]);
    setGameState('showing');
  };

  // --- IMPROVED LOGIC: No repeats in sequence ---
  const addNewToSequence = () => {
    const lastTile = sequence[sequence.length - 1];
    let nextTile;
    do {
      nextTile = Math.floor(Math.random() * GRID_SIZE);
    } while (nextTile === lastTile); // Keep generating until it's a new tile

    setSequence(prev => [...prev, nextTile]);
  };
  
  const nextLevel = () => {
    setLevel(l => l + 1);
    setPlayerSequence([]);
    setGameState('showing');
    addNewToSequence();
  };
  
  const handleTileClick = (tileIndex) => {
    if (gameState !== 'playing') return;

    // --- NEW FEATURE: Highlight player's click ---
    setPlayerActiveTile(tileIndex);
    setTimeout(() => setPlayerActiveTile(null), 300); // Highlight for 300ms

    const newPlayerSequence = [...playerSequence, tileIndex];
    setPlayerSequence(newPlayerSequence);

    if (newPlayerSequence[newPlayerSequence.length - 1] !== sequence[newPlayerSequence.length - 1]) {
      setGameState('over');
      return;
    }

    if (newPlayerSequence.length === sequence.length) {
      setTimeout(() => {
        nextLevel();
      }, 1000);
    }
  };
  
  const getStatusMessage = () => {
    if (gameState === 'showing') return "Watch carefully...";
    if (gameState === 'playing') return "Your turn!";
    if (gameState === 'over') return `Game Over! You reached level ${level}.`;
    return "";
  };
  
  return (
    <div className="w-full max-w-4xl mx-auto p-8 bg-pastel-lavender dark:bg-pastel-purple rounded-2xl shadow-lg text-center">
      <div className="flex justify-between items-center mb-4">
        <button onClick={onGoBack} className="flex items-center text-pastel-dark dark:text-pastel-light hover:underline">
          <ArrowLeft className="h-5 w-5 mr-2" /> Back to Games
        </button>
        <h2 className="text-3xl font-bold text-pastel-dark dark:text-pastel-light">Pattern Pathfinder</h2>
        <div className="w-28"></div>
      </div>
      
      <div className="relative bg-pastel-light dark:bg-pastel-dark rounded-lg p-4 mx-auto max-w-sm">
        {gameState === 'start' && (
          <div className="absolute inset-0 z-10 flex flex-col justify-center items-center bg-black/50 rounded-lg">
            <BrainCircuit className="h-24 w-24 text-white mb-4" />
            <p className="text-lg text-white mb-4">Repeat the pattern to test your memory!</p>
            <button onClick={startGame} className="bg-pastel-mint text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl">Start Game</button>
          </div>
        )}
        
        {gameState === 'over' && (
           <div className="absolute inset-0 z-10 flex flex-col justify-center items-center bg-black/50 rounded-lg">
            <h3 className="text-4xl font-bold text-white">Good Try!</h3>
            <p className="text-white text-xl mt-2 mb-6">You reached level {level}.</p>
            <button onClick={startGame} className="bg-pastel-mint text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl">Play Again</button>
          </div>
        )}

        <div className="grid grid-cols-3 gap-3 w-full aspect-square">
          {Array.from({ length: GRID_SIZE }).map((_, index) => (
            <div
              key={index}
              onClick={() => handleTileClick(index)}
              // --- ALL STYLING IMPROVEMENTS ARE HERE ---
              className={`rounded-lg cursor-pointer transition-all duration-200 shadow-inner
                ${activeTile === index ? 'bg-pastel-mint scale-105' : ''}
                ${playerActiveTile === index ? 'bg-pastel-peach' : ''}
                ${activeTile !== index && playerActiveTile !== index ? 'bg-white/70 dark:bg-pastel-lilac' : ''}
                ${gameState === 'playing' ? 'hover:bg-pastel-peach/80' : ''}
              `}
            />
          ))}
        </div>
      </div>
      
      <div className="mt-4 text-2xl font-bold h-8 text-pastel-dark dark:text-pastel-light">
          {gameState !== 'start' && `Level: ${level}`}
      </div>
      <div className="text-xl h-8 text-pastel-dark dark:text-pastel-light">
          {getStatusMessage()}
      </div>
    </div>
  );
};

export default PatternPathfinder;
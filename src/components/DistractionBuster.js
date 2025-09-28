// src/components/DistractionBuster.js

import React, { useState, useEffect } from 'react';
import { Target, ArrowLeft, Clock } from 'lucide-react';

const TARGET_EMOJI = '🍎';
const DISTRACTIONS = ['🎈', '🦋', '⭐', '🚗', '🦆'];
const GRID_SIZE = 5;

const DistractionBuster = ({ onGoBack }) => {
  const [gameState, setGameState] = useState('start'); // 'start', 'playing', 'over'
  const [grid, setGrid] = useState([]);
  const [targetsLeft, setTargetsLeft] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);

  const generateGrid = () => {
    let newGrid = [];
    let targetCount = 0;
    const totalCells = GRID_SIZE * GRID_SIZE;
    const numTargets = 5 + Math.floor(score / 50); // Difficulty scales with score

    for (let i = 0; i < totalCells; i++) {
      const isTarget = Math.random() < (numTargets - targetCount) / (totalCells - i);
      const isDistraction = !isTarget && Math.random() < 0.5;

      let item = { id: i, type: 'empty', emoji: '' };

      if (isTarget) {
        item = { id: i, type: 'target', emoji: TARGET_EMOJI };
        targetCount++;
      } else if (isDistraction) {
        const animationDelay = `${Math.random() * 2}s`;
        const animationDuration = `${2 + Math.random() * 3}s`;
        item = {
          id: i,
          type: 'distraction',
          emoji: DISTRACTIONS[Math.floor(Math.random() * DISTRACTIONS.length)],
          style: { animation: `moveAround ${animationDuration} ease-in-out infinite alternate`, animationDelay }
        };
      }
      newGrid.push(item);
    }

    setGrid(newGrid);
    setTargetsLeft(targetCount);
  };
  
  const startGame = () => {
    setScore(0);
    setTimeLeft(60);
    generateGrid();
    setGameState('playing');
  };

  const nextLevel = () => {
    setTimeLeft(t => t + 5); // Time bonus
    generateGrid();
  }

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
      return () => clearTimeout(timer);
    }
    if (timeLeft === 0) {
      setGameState('over');
    }
  }, [gameState, timeLeft]);
  
  useEffect(() => {
    if (targetsLeft === 0 && gameState === 'playing') {
        setScore(s => s + 20); // Level complete bonus
        nextLevel();
    }
  }, [targetsLeft, gameState]);

  const handleCellClick = (cell) => {
    if (cell.type === 'target') {
      setTargetsLeft(t => t - 1);
      setScore(s => s + 10);
      setGrid(g => g.map(c => c.id === cell.id ? { ...c, type: 'found' } : c));
    } else if (cell.type === 'distraction') {
      setScore(s => Math.max(0, s - 2));
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-8 bg-pastel-lavender dark:bg-pastel-purple rounded-2xl shadow-lg text-center">
      <style>{`
        @keyframes moveAround {
          0% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(10px, -10px) rotate(15deg); }
          50% { transform: translate(-10px, 10px) rotate(-15deg); }
          75% { transform: translate(5px, 5px) rotate(5deg); }
          100% { transform: translate(0, 0) rotate(0deg); }
        }
      `}</style>
      <div className="flex justify-between items-center mb-4">
        <button onClick={onGoBack} className="flex items-center text-pastel-dark dark:text-pastel-light hover:underline">
          <ArrowLeft className="h-5 w-5 mr-2" /> Back to Games
        </button>
        <h2 className="text-3xl font-bold text-pastel-dark dark:text-pastel-light">Distraction Buster</h2>
        <div className="w-28"></div>
      </div>
      <p className="text-lg text-pastel-dark dark:text-pastel-light mb-4">Find all the apples ({TARGET_EMOJI}) while ignoring the distractions!</p>

      <div className="flex justify-around items-center text-xl font-bold my-4 text-pastel-dark dark:text-pastel-light">
        <div>Score: {score}</div>
        <div>Targets Left: {targetsLeft}</div>
        <div className="flex items-center"><Clock className="h-6 w-6 mr-2" /> Time: {timeLeft}s</div>
      </div>

      <div className="relative bg-pastel-light dark:bg-pastel-dark rounded-lg p-4">
        {gameState !== 'playing' && (
          <div className="absolute inset-0 z-10 flex flex-col justify-center items-center bg-black/50 rounded-lg">
            {gameState === 'start' && (
              <>
                <Target className="h-24 w-24 text-white mb-4" />
                <button onClick={startGame} className="bg-pastel-mint text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl">Start Game</button>
              </>
            )}
            {gameState === 'over' && (
              <>
                <h3 className="text-4xl font-bold text-white">Game Over</h3>
                <p className="text-white text-2xl mt-2 mb-6">Final Score: {score}</p>
                <button onClick={startGame} className="bg-pastel-mint text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl">Play Again</button>
              </>
            )}
          </div>
        )}

        <div className={`grid grid-cols-5 gap-2 w-full aspect-square mx-auto max-w-lg`}>
          {grid.map((cell) => (
            <div
              key={cell.id}
              onClick={() => handleCellClick(cell)}
              className={`flex items-center justify-center text-4xl rounded-md cursor-pointer transition-all duration-300 ${cell.type === 'found' ? 'opacity-20' : ''}`}
            >
              <span style={cell.style}>{cell.emoji}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DistractionBuster;
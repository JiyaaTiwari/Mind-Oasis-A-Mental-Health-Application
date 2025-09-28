// src/components/FocusNinja.js

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Swords, ArrowLeft, Heart, XCircle } from 'lucide-react';

const FRUITS = ['🍎', '🍌', '🍓', '🍇', '🍊', '🥝'];
const JUNK = ['🍔', '🍕', '🍩', '🍟', '🍫'];
const GAME_WIDTH = 500;
const GAME_HEIGHT = 400;

const FocusNinja = ({ onGoBack }) => {
  const [gameState, setGameState] = useState('start'); // 'start', 'playing', 'over'
  const [items, setItems] = useState([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const gameLoopRef = useRef();
  const lastSpawnTimeRef = useRef(0);

  const spawnItem = useCallback(() => {
    const isFruit = Math.random() > 0.3; // 70% chance of being a fruit
    const emoji = isFruit ? FRUITS[Math.floor(Math.random() * FRUITS.length)] : JUNK[Math.floor(Math.random() * JUNK.length)];
    const newItem = {
      id: Date.now() + Math.random(),
      emoji,
      type: isFruit ? 'fruit' : 'junk',
      x: Math.random() * (GAME_WIDTH - 40),
      y: -40,
      speed: 1 + Math.random() * 2,
    };
    setItems(prev => [...prev, newItem]);
  }, []);

  const gameTick = useCallback((timestamp) => {
    setItems(prevItems =>
      prevItems
        .map(item => ({ ...item, y: item.y + item.speed }))
        .filter(item => {
          if (item.y > GAME_HEIGHT) {
            if (item.type === 'fruit') {
              setLives(l => Math.max(0, l - 1));
            }
            return false;
          }
          return true;
        })
    );

    if (timestamp - lastSpawnTimeRef.current > 1000) { // Spawn every second
      lastSpawnTimeRef.current = timestamp;
      spawnItem();
    }
    
    gameLoopRef.current = requestAnimationFrame(gameTick);
  }, [spawnItem]);
  
  useEffect(() => {
    if (gameState === 'playing') {
      lastSpawnTimeRef.current = performance.now();
      gameLoopRef.current = requestAnimationFrame(gameTick);
    }
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState, gameTick]);
  
  useEffect(() => {
    if (lives <= 0) {
      setGameState('over');
    }
  }, [lives]);

  const handleItemClick = (clickedItem) => {
    if (gameState !== 'playing') return;

    if (clickedItem.type === 'fruit') {
      setScore(s => s + 10);
    } else {
      setLives(l => Math.max(0, l - 1));
    }
    setItems(prev => prev.filter(item => item.id !== clickedItem.id));
  };

  const startGame = () => {
    setScore(0);
    setLives(3);
    setItems([]);
    setGameState('playing');
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-8 bg-pastel-lavender dark:bg-pastel-purple rounded-2xl shadow-lg text-center">
      <div className="flex justify-between items-center mb-4">
        <button onClick={onGoBack} className="flex items-center text-pastel-dark dark:text-pastel-light hover:underline">
          <ArrowLeft className="h-5 w-5 mr-2" /> Back to Games
        </button>
        <h2 className="text-3xl font-bold text-pastel-dark dark:text-pastel-light">Focus Ninja</h2>
        <div className="w-28"></div> {/* Spacer */}
      </div>
      
      <div
        className="relative bg-pastel-light dark:bg-pastel-dark rounded-lg mx-auto overflow-hidden border-2 border-pastel-dark/20 dark:border-pastel-light/20"
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
      >
        {gameState === 'start' && (
          <div className="absolute inset-0 flex flex-col justify-center items-center bg-black/30">
            <Swords className="h-24 w-24 text-white mb-4" />
            <p className="text-white text-lg mb-4">Tap the fruits, avoid the junk food!</p>
            <button onClick={startGame} className="bg-pastel-mint text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl">Start Game</button>
          </div>
        )}

        {gameState === 'playing' && items.map(item => (
          <div
            key={item.id}
            className="absolute cursor-pointer text-4xl"
            style={{ left: item.x, top: item.y, userSelect: 'none' }}
            onClick={() => handleItemClick(item)}
          >
            {item.emoji}
          </div>
        ))}
        
        {gameState === 'over' && (
           <div className="absolute inset-0 flex flex-col justify-center items-center bg-black/50">
            <h3 className="text-4xl font-bold text-white">Game Over</h3>
            <p className="text-white text-2xl mt-2 mb-6">Final Score: {score}</p>
            <button onClick={startGame} className="bg-pastel-mint text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl">Play Again</button>
          </div>
        )}

      </div>
      
      {gameState === 'playing' && (
        <div className="flex justify-between items-center mt-4 text-pastel-dark dark:text-pastel-light text-xl font-semibold" style={{ maxWidth: GAME_WIDTH, margin: '1rem auto 0' }}>
            <div>Score: {score}</div>
            <div className="flex items-center">
                Lives: 
                {Array(lives).fill().map((_, i) => <Heart key={i} className="h-6 w-6 text-red-500 fill-current ml-2" />)}
                {Array(3 - lives).fill().map((_, i) => <XCircle key={i} className="h-6 w-6 text-gray-500 ml-2" />)}
            </div>
        </div>
      )}
    </div>
  );
};

export default FocusNinja;
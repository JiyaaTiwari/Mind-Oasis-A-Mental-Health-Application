// src/components/ReactionDash.js

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Zap, ArrowLeft, CheckCircle, XCircle, Clock } from 'lucide-react';

const ReactionDash = ({ onGoBack }) => {
  const [gameState, setGameState] = useState('start'); // 'start', 'playing', 'over'
  const [score, setScore] = useState(0);
  const [signal, setSignal] = useState('red'); // 'red', 'yellow', 'green'
  const [message, setMessage] = useState('');
  const [timeLeft, setTimeLeft] = useState(30);
  
  const gameTimerRef = useRef(null);
  const signalTimeoutRef = useRef(null);

  const nextCycle = useCallback(() => {
    // Clear any pending signal changes
    clearTimeout(signalTimeoutRef.current);
    setSignal('red'); // Start next cycle from red
    setMessage('');

    // Wait for a random time, then turn green
    const delay = 1000 + Math.random() * 2000;
    signalTimeoutRef.current = setTimeout(() => {
      setSignal('green');
      
      // The green light only stays for a limited time
      const greenDuration = Math.max(500, 1200 - score * 6);
      signalTimeoutRef.current = setTimeout(() => {
        // This timeout fires if the user *misses* the green light
        if (gameState === 'playing') {
            setMessage('Missed it!');
            setScore(s => Math.max(0, s - 5));
            nextCycle(); // Start the next cycle
        }
      }, greenDuration);

    }, delay);
  }, [score, gameState]);

  const handleSignalClick = () => {
    if (gameState !== 'playing') return;
    
    // User clicked, so stop any pending timeouts
    clearTimeout(signalTimeoutRef.current);
    
    if (signal === 'green') {
      setScore(s => s + 10);
      setMessage('Great!');
    } else {
      setScore(s => Math.max(0, s - 5));
      setMessage('Oops! Too soon.');
    }
    // Immediately start the next cycle after a click
    nextCycle();
  };
  
  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setGameState('playing');
    setMessage('Get Ready...');
    nextCycle();
  };

  useEffect(() => {
    if (gameState === 'playing') {
      gameTimerRef.current = setInterval(() => {
        setTimeLeft(t => t - 1);
      }, 1000);
    }
    return () => clearInterval(gameTimerRef.current);
  }, [gameState]);

  useEffect(() => {
    if (timeLeft <= 0) {
      setGameState('over');
      clearInterval(gameTimerRef.current);
      clearTimeout(signalTimeoutRef.current);
      setSignal('red');
    }
  }, [timeLeft]);


  const getSignalColor = () => {
    if (signal === 'green') return 'bg-green-500';
    return 'bg-red-500';
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-8 bg-pastel-lavender dark:bg-pastel-purple rounded-2xl shadow-lg text-center">
       <div className="flex justify-between items-center mb-4">
        <button onClick={onGoBack} className="flex items-center text-pastel-dark dark:text-pastel-light hover:underline">
          <ArrowLeft className="h-5 w-5 mr-2" /> Back to Games
        </button>
        <h2 className="text-3xl font-bold text-pastel-dark dark:text-pastel-light">Reaction Dash</h2>
        <div className="w-28"></div> {/* Spacer */}
      </div>
      
      <div className="flex justify-around items-center text-xl font-bold my-4 text-pastel-dark dark:text-pastel-light">
          <div>Score: {score}</div>
          <div className="flex items-center"><Clock className="h-6 w-6 mr-2" /> Time: {timeLeft}s</div>
      </div>
      
      <div className="flex flex-col items-center justify-center h-64">
        {gameState === 'start' && (
          <>
            <Zap className="h-24 w-24 text-pastel-pink dark:text-pastel-peach mb-4" />
            <p className="text-lg text-pastel-dark dark:text-pastel-light mb-4">Click the circle ONLY when it turns green!</p>
            <button onClick={startGame} className="bg-pastel-mint text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl">Start Game</button>
          </>
        )}
        
        {gameState === 'playing' && (
            <>
              <div 
                onClick={handleSignalClick}
                className={`w-48 h-48 rounded-full cursor-pointer transition-colors duration-200 border-8 border-white/50 shadow-2xl ${getSignalColor()}`}
              ></div>
              <p className="mt-4 h-8 text-xl font-semibold text-pastel-dark dark:text-pastel-light">
                {message.includes('Great') && <CheckCircle className="inline-block mr-2 text-green-600" />}
                {message.includes('Oops') && <XCircle className="inline-block mr-2 text-red-600" />}
                {message.includes('Missed') && <XCircle className="inline-block mr-2 text-orange-500" />}
                {message}
              </p>
            </>
        )}
        
        {gameState === 'over' && (
           <div className="flex flex-col justify-center items-center">
            <h3 className="text-4xl font-bold text-pastel-dark dark:text-pastel-light">Time's Up!</h3>
            <p className="text-pastel-dark dark:text-pastel-light text-2xl mt-2 mb-6">Final Score: {score}</p>
            <button onClick={startGame} className="bg-pastel-mint text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl">Play Again</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReactionDash;
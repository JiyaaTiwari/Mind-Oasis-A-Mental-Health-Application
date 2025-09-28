// src/components/WordTreasureHunt.js

import React, { useState } from 'react';
import { Map, ArrowLeft, Gift } from 'lucide-react';
import { shuffle } from 'lodash';

const WORD_LIST = [
  'CAT', 'DOG', 'SUN', 'HAT', 'BALL', 'TREE', 'STAR', 'MOON',
  'APPLE', 'HOUSE', 'BEAR', 'SHIP', 'FISH', 'DUCK'
];

const getDistractors = (word) => {
    const distractors = new Set();
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let i = 0; i < word.length; i++) {
        const newLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
        const newWord = word.substring(0, i) + newLetter + word.substring(i + 1);
        if (newWord !== word) distractors.add(newWord);
    }
    distractors.add(word + alphabet[Math.floor(Math.random() * alphabet.length)]);
    return shuffle(Array.from(distractors)).slice(0, 3);
};


const WordTreasureHunt = ({ onGoBack }) => {
  const [gameState, setGameState] = useState('start');
  const [score, setScore] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [currentWord, setCurrentWord] = useState('');
  const [options, setOptions] = useState([]);
  const [feedback, setFeedback] = useState('');

  const generateQuestion = () => {
    const newWord = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
    const distractorOptions = getDistractors(newWord);
    const newOptions = shuffle([newWord, ...distractorOptions]);
    
    setCurrentWord(newWord);
    setOptions(newOptions);
    setFeedback('');
  };

  const startGame = () => {
    setScore(0);
    setQuestionsAnswered(0);
    generateQuestion();
    setGameState('playing');
  };
  
  const handleOptionClick = (option) => {
    if (feedback) return;

    setQuestionsAnswered(q => q + 1);
    if (option === currentWord) {
      setScore(s => s + 1);
      setFeedback('correct');
    } else {
      setFeedback('incorrect');
    }

    setTimeout(() => {
        // --- THIS IS THE CORRECTED LOGIC ---
        // We check if we have just finished the 10th question (where questionsAnswered is 9).
        if (questionsAnswered === 9) {
            setGameState('over');
        } else {
            generateQuestion();
        }
    }, 1500);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-8 bg-pastel-lavender dark:bg-pastel-purple rounded-2xl shadow-lg text-center">
      <div className="flex justify-between items-center mb-4">
        <button onClick={onGoBack} className="flex items-center text-pastel-dark dark:text-pastel-light hover:underline">
          <ArrowLeft className="h-5 w-5 mr-2" /> Back to Games
        </button>
        <h2 className="text-3xl font-bold text-pastel-dark dark:text-pastel-light">Word Treasure Hunt</h2>
        <div className="w-28"></div>
      </div>
      
      {gameState === 'start' && (
        <div className="flex flex-col items-center justify-center h-64">
          <Map className="h-24 w-24 text-pastel-peach dark:text-pastel-blue mb-4" />
          <p className="text-lg text-pastel-dark dark:text-pastel-light mb-4">Find the word on the screen to collect treasure!</p>
          <button onClick={startGame} className="bg-pastel-mint text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl">Start Hunting</button>
        </div>
      )}

      {gameState === 'over' && (
        <div className="flex flex-col justify-center items-center h-64">
          <h3 className="text-4xl font-bold text-pastel-dark dark:text-pastel-light">Adventure Complete!</h3>
          <p className="text-pastel-dark dark:text-pastel-light text-2xl mt-2 mb-6">You found {score} out of 10 treasures!</p>
          <button onClick={startGame} className="bg-pastel-mint text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl">Play Again</button>
        </div>
      )}

      {gameState === 'playing' && (
        <div className="flex flex-col items-center">
            <p className="text-xl text-pastel-dark dark:text-pastel-light mb-4">Question {questionsAnswered + 1} of 10</p>

            <div className="flex items-center justify-center p-6 bg-pastel-light dark:bg-pastel-dark rounded-lg shadow-inner mb-8 w-full">
                <span className="text-3xl font-bold text-pastel-dark dark:text-pastel-light">
                    Find the word: "{currentWord}"
                </span>
            </div>

            <div className="grid grid-cols-2 gap-6 w-full">
                {options.map((option, index) => (
                    <button
                        key={index}
                        onClick={() => handleOptionClick(option)}
                        disabled={!!feedback}
                        className={`p-4 rounded-lg text-2xl font-bold transition-all duration-300 
                            ${feedback === 'correct' && option === currentWord ? 'bg-green-500 text-white transform scale-105' : ''}
                            ${feedback === 'incorrect' && option !== currentWord ? 'bg-gray-400 text-white opacity-50' : ''}
                            ${feedback === 'incorrect' && option === currentWord ? 'bg-green-500 text-white' : ''}
                            ${!feedback ? 'bg-pastel-peach text-pastel-dark hover:bg-pastel-blue hover:text-white' : ''}
                        `}
                    >
                        <Gift className="inline-block h-8 w-8 mr-3"/>
                        {option}
                    </button>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};

export default WordTreasureHunt;
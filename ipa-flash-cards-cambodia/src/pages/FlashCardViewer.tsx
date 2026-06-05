import React, { useState } from 'react';
import { IpaSymbol } from '../types';
import { FlashCard } from '../components/FlashCard';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import { ConfettiEffect } from '../components/Confetti';
import { motion, AnimatePresence } from 'motion/react';

interface FlashCardViewerProps {
  title: string;
  symbols: IpaSymbol[];
  onClose: () => void;
  isLevel?: boolean; // If true, completing marks the level as done
}

export const FlashCardViewer: React.FC<FlashCardViewerProps> = ({ title, symbols, onClose, isLevel = false }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showDone, setShowDone] = useState(false);
  const { addLearnedSymbol, completeLevel } = useStore();

  const handleNext = () => {
    if (currentIndex < symbols.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Completed
      if (isLevel) {
        completeLevel(symbols[0].level);
      }
      setShowDone(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleLearned = () => {
    addLearnedSymbol(symbols[currentIndex].symbol);
  };

  if (showDone) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-8 text-center animate-in fade-in zoom-in duration-300">
        <ConfettiEffect />
        <div className="text-8xl mb-6">🎉</div>
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Awesome Job!</h2>
        <p className="text-xl text-gray-500 mb-12">You've completed <strong className="text-blue-600">{title}</strong>.</p>
        <button
          onClick={onClose}
          className="w-full max-w-sm bg-blue-600 text-white font-bold text-xl py-4 rounded-2xl active:scale-95 transition-transform"
        >
          Continue
        </button>
      </div>
    );
  }

  const progress = ((currentIndex + 1) / symbols.length) * 100;

  return (
    <div className="fixed inset-0 bg-duo-gray z-50 flex flex-col">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center justify-between border-b-2 border-gray-200 safe-top">
        <button onClick={onClose} className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 transition-colors">
           <X size={24} />
        </button>
        <div className="flex-1 flex flex-col items-center px-4">
          <span className="font-black text-gray-400 text-xs tracking-widest uppercase">{title}</span>
          <div className="w-full bg-gray-200 h-3 mt-2 rounded-full overflow-hidden">
            <div 
              className="bg-duo-green h-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <div className="w-10 flex text-sm font-black text-gray-400 justify-end">
          {currentIndex + 1}/{symbols.length}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full flex items-center justify-center pb-20"
          >
            <FlashCard 
              symbol={symbols[currentIndex]} 
              onLearned={handleLearned}
            />
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="absolute bottom-6 left-0 right-0 flex items-center justify-between gap-4 px-6 w-full max-w-sm mx-auto">
          <button 
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="w-16 h-16 flex items-center justify-center bg-white text-duo-text font-black rounded-2xl border-b-4 border-2 border-gray-200 disabled:opacity-50 disabled:active:border-b-4 disabled:active:mt-0 active:border-b-0 active:mt-1 transition-all"
          >
            <ArrowLeft size={24} />
          </button>
          <button 
            onClick={handleNext}
            className="flex-1 h-16 bg-duo-green text-white font-black rounded-2xl border-b-4 border-duo-green-dark active:border-b-0 active:mt-1 transition-all flex items-center justify-center gap-2 uppercase tracking-wide text-lg"
          >
            {currentIndex === symbols.length - 1 ? 'Finish' : 'CONTINUE'} <ArrowRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

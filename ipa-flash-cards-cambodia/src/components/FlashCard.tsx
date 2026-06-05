import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, RefreshCw } from 'lucide-react';
import { IpaSymbol } from '../types';
import { useAudio } from '../utils/audio';
import { khmerDictionary, khmerTips } from '../data/translations';

interface FlashCardProps {
  symbol: IpaSymbol;
  onLearned?: () => void;
}

export const FlashCard: React.FC<FlashCardProps> = ({ symbol, onLearned }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const { playWord, playSound } = useAudio();

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    if (!isFlipped && onLearned) {
      onLearned(); // Mark as learned when flipped to back
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto h-[480px] perspective-1000">
      <AnimatePresence initial={false} mode="wait">
        <motion.div
          key={isFlipped ? 'back' : 'front'}
          initial={{ rotateY: isFlipped ? -180 : 180, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ rotateY: isFlipped ? 180 : -180, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="w-full h-full preserve-3d"
          onClick={handleFlip}
        >
          {/* Card Based on Flip State */}
          <div className="w-full h-full bg-white rounded-3xl shadow-sm border-2 border-gray-200 flex flex-col items-center justify-between p-8 cursor-pointer relative overflow-hidden group">
            
            {/* Flip hint */}
            <div className="absolute top-6 right-6 text-gray-300 group-hover:text-gray-500 transition-colors">
              <RefreshCw size={24} />
            </div>

            <div className="absolute top-6 left-6 text-[10px] font-black text-gray-400 bg-gray-100 px-3 py-1 rounded-full uppercase tracking-wider">{!isFlipped ? 'Front Side' : 'Back Side'}</div>

            {!isFlipped ? (
              // FRONT
              <div className="flex w-full h-full flex-col items-center justify-center gap-6 text-center pt-8">
                <div className="text-[120px] font-black text-duo-blue leading-none mb-4">{symbol.symbol}</div>
                <div className="text-6xl mb-4">{symbol.emoji}</div>
                <div>
                  <h3 className="text-2xl font-black text-duo-text mb-2 capitalize">{symbol.name}</h3>
                </div>
                
                <button 
                  onClick={(e) => { e.stopPropagation(); playSound(symbol.audioQuery); }}
                  className="mt-4 w-full py-4 bg-duo-blue border-b-4 border-duo-blue-dark rounded-xl text-white font-black text-lg active:mt-1 active:border-b-0 transition-all uppercase flex items-center justify-center gap-2"
                >
                  <Volume2 size={24} /> PLAY SOUND
                </button>
              </div>
            ) : (
              // BACK
              <div className="flex w-full h-full flex-col items-center justify-start gap-4 text-center pt-8">
                <p className="text-xl font-bold text-gray-500 mb-2 mt-4">Khmer: <span className="text-duo-green">{symbol.khmerHint}</span></p>

                <div className="w-full rounded-2xl bg-duo-yellow/10 border-2 border-duo-yellow/20 p-4 mb-2">
                   <h4 className="font-black text-duo-yellow-dark uppercase mb-1">Mouth Position</h4>
                   <p className="text-duo-text font-bold text-sm leading-tight mb-2">{symbol.tip}</p>
                   {khmerTips[symbol.tip] && (
                       <p className="text-gray-500 font-bold text-sm leading-tight border-t border-duo-yellow/20 pt-2 mt-2">{khmerTips[symbol.tip]}</p>
                   )}
                </div>

                <div className="w-full mt-2">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Examples</p>
                  <div className="grid grid-cols-3 gap-3 w-full">
                    {symbol.examples.map((word, i) => (
                      <button
                        key={i}
                        onClick={(e) => { e.stopPropagation(); playWord(word); }}
                        className="bg-gray-50 rounded-xl p-3 border-2 border-gray-200 text-center active:bg-gray-100 flex flex-col items-center justify-center transition-colors group/btn"
                      >
                        <Volume2 size={16} className="text-gray-400 group-hover/btn:text-duo-blue mb-1 transition-colors" />
                        <span className="text-md font-black text-duo-text">{word}</span>
                        {khmerDictionary[word] && (
                            <span className="text-xs font-bold text-gray-500 mt-1">{khmerDictionary[word]}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

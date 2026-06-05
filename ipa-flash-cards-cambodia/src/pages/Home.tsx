import React from 'react';
import { Play } from 'lucide-react';
import { ipaData } from '../data/ipa-data';

interface HomeProps {
  onStartLearning: () => void;
  onViewDaily: () => void;
}

export const Home: React.FC<HomeProps> = ({ onStartLearning, onViewDaily }) => {
  // Get a random daily symbol based on the date
  const today = new Date();
  const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
  const dailySymbolIndex = dayOfYear % ipaData.length;
  const dailySymbol = ipaData[dailySymbolIndex];

  return (
    <div className="flex flex-col gap-8 pb-24 px-4 pt-10">
      {/* Hero Section */}
      <section className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-duo-text p-8 rounded-3xl shadow-sm flex flex-col items-center justify-center relative transition-colors">
        <div className="w-20 h-20 bg-duo-green rounded-2xl border-b-4 border-duo-green-dark flex items-center justify-center mb-4 transition-colors">
          <span className="text-4xl text-white">🗣️</span>
        </div>
        <h1 className="text-3xl font-black text-duo-green dark:text-green-400 tracking-tight text-center mb-2 transition-colors">IPA CAMBODIA</h1>
        <p className="text-gray-500 dark:text-gray-400 font-bold text-center mb-6 transition-colors">
          Learn English pronunciation through visual flash cards.
        </p>
        <button
          onClick={onStartLearning}
          className="w-full bg-duo-blue border-b-4 border-duo-blue-dark text-white font-black text-lg py-4 rounded-2xl active:mt-1 active:border-b-0 transition-all uppercase flex items-center justify-center gap-2 hover:opacity-90"
        >
            <Play fill="currentColor" size={24} />
            START LEARNING
        </button>
      </section>

      {/* Daily Symbol */}
      <section>
        <div className="flex justify-between items-end mb-4 px-2">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight transition-colors">Daily Symbol</h2>
          <span className="text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider transition-colors">Today</span>
        </div>
        
        <div 
          onClick={onViewDaily}
          className="bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl p-4 shadow-sm flex items-center gap-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-750 active:scale-[0.98] transition-all"
        >
          <div className="w-16 h-16 bg-duo-gray dark:bg-gray-700 rounded-2xl flex items-center justify-center text-3xl font-black text-duo-red dark:text-red-400 shrink-0 transition-colors">
            {dailySymbol.symbol}
          </div>
          <div className="flex-1">
            <p className="text-xs font-black text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1 transition-colors">TODAY'S SYMBOL</p>
            <p className="text-sm font-bold text-gray-600 dark:text-gray-300 truncate transition-colors">{dailySymbol.examples.join(', ')}</p>
          </div>
          <div className="text-3xl">{dailySymbol.emoji}</div>
        </div>
      </section>
    </div>
  );
};

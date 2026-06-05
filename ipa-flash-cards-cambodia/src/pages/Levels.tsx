import React from 'react';
import { IpaSymbol } from '../types';
import { useStore } from '../store/useStore';
import { ipaData } from '../data/ipa-data';
import { Lock, CheckCircle2, ChevronRight } from 'lucide-react';

interface LevelsProps {
  onSelectLevel: (levelTitle: string, symbols: IpaSymbol[]) => void;
}

export const Levels: React.FC<LevelsProps> = ({ onSelectLevel }) => {
  const { completedLevels } = useStore();

  const levelCategories = [
    { id: 'Vowels', title: 'Vowels', description: 'Basic vowel sounds' },
    { id: 'Diphthongs', title: 'Diphthongs', description: 'Combined vowel sounds' },
    { id: 'Consonants', title: 'Consonants', description: 'Basic consonant sounds' },
  ];

  return (
    <div className="flex flex-col gap-4 pb-24 px-4 pt-10">
      <div className="bg-white rounded-2xl border-2 border-gray-200 p-4 shadow-sm flex flex-col mb-4">
        <h2 className="font-black text-lg flex items-center justify-between text-duo-text">
          LEARNING PATH
          <span className="text-sm text-gray-400 font-bold">LEVEL {Math.floor(completedLevels.length) + 1}</span>
        </h2>
      </div>

      <div className="flex flex-col items-center gap-2 py-4">
        {levelCategories.map((cat, index) => {
          const isLocked = index > 0 && !completedLevels.includes(levelCategories[index - 1].id as any);
          const isCompleted = completedLevels.includes(cat.id as any);
          const symbols = ipaData.filter(s => s.level === cat.id);

          const colorClass = isLocked ? 'bg-gray-200 border-gray-300 text-gray-400' : isCompleted ? 'bg-duo-green border-duo-green-dark text-white' : 'bg-duo-blue border-duo-blue-dark text-white ring-4 ring-duo-blue/30 ring-offset-4';
          
          return (
            <React.Fragment key={cat.id}>
              <div
                onClick={() => {
                  if (!isLocked) onSelectLevel(cat.title, symbols);
                }}
                className={`relative w-20 h-20 rounded-full border-b-4 flex items-center justify-center text-3xl font-black cursor-pointer transition-all shadow-sm ${colorClass} ${!isLocked && 'active:mt-1 active:border-b-0'}`}
              >
                {isLocked ? '🔒' : isCompleted ? '✓' : '★'}
                
                {/* Level Tag */}
                <div className={`absolute ${index % 2 === 0 ? '-right-28' : '-left-28'} bg-white px-3 py-2 rounded-xl border-2 border-gray-200 text-xs font-black shadow-sm text-duo-text z-10 whitespace-nowrap`}>
                  {cat.title.toUpperCase()}
                </div>
              </div>
              
              {/* Connection Line */}
              {index < levelCategories.length - 1 && (
                <div className="w-2 h-10 bg-gray-200 rounded-full my-1"></div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

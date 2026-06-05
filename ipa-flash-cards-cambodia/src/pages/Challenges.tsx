import React, { useState } from 'react';
import { Play, Lock, Award, Zap, Ear, BrainCircuit, Calendar, Target } from 'lucide-react';
import { useStore } from '../store/useStore';
import { ChallengeGame } from '../components/ChallengeGame';
import { ChallengeMode } from '../types/challenge';

export const Challenges: React.FC = () => {
  const [activeMode, setActiveMode] = useState<ChallengeMode | null>(null);
  const { symbolsLearned } = useStore();

  const handlePlay = (mode: ChallengeMode) => {
    setActiveMode(mode);
  };

  if (activeMode) {
    return <ChallengeGame mode={activeMode} onBack={() => setActiveMode(null)} />;
  }

  const isBossUnlocked = symbolsLearned.length >= 10;

  return (
    <div className="flex flex-col gap-4 pb-24 px-4 pt-10">
      <div className="bg-white rounded-2xl border-2 border-gray-200 p-4 shadow-sm flex flex-col mb-4">
        <h2 className="font-black text-lg flex items-center justify-between text-duo-text">
          CHALLENGES
          <span className="text-sm text-gray-400 font-bold">7 AVAILABLE</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <ChallengeCard mode="daily" title="Daily Mission" desc="Find 5 words with today's symbol" icon={<Calendar size={40} />} color="bg-duo-green border-duo-green-dark" onClick={handlePlay} />
        <ChallengeCard mode="listen" title="Listen & Choose" desc="Play audio and select correct word" icon={<Ear size={40} />} color="bg-duo-blue border-duo-blue-dark" onClick={handlePlay} />
        <ChallengeCard mode="minimal" title="Minimal Pairs" desc="Distinguish confusing English sounds" icon={<Target size={40} />} color="bg-indigo-500 border-indigo-700" onClick={handlePlay} />
        <ChallengeCard mode="sprint" title="IPA Sprint" desc="Identify symbols in 60 seconds" icon={<Zap size={40} />} color="bg-duo-yellow border-duo-yellow-dark" onClick={handlePlay} />
        <ChallengeCard mode="match" title="Symbol Match" desc="Match IPA Symbol to Correct Word" icon={<Play size={40} />} color="bg-pink-500 border-pink-700" onClick={handlePlay} />
        <ChallengeCard mode="memory" title="Memory Challenge" desc="Memorize flash cards in 5 seconds" icon={<BrainCircuit size={40} />} color="bg-teal-500 border-teal-700" onClick={handlePlay} />
        <ChallengeCard 
          mode="boss" 
          title="Boss Challenge" 
          desc={isBossUnlocked ? "20 Mixed Questions" : "Unlock by learning 10 symbols"} 
          icon={isBossUnlocked ? <Award size={40} /> : <Lock size={40} />} 
          color={isBossUnlocked ? "bg-duo-red border-duo-red-dark" : "bg-gray-300 border-gray-400"} 
          disabled={!isBossUnlocked}
          onClick={handlePlay} 
        />
      </div>
    </div>
  );
};

const ChallengeCard = ({ mode, title, desc, icon, color, disabled, onClick }: any) => (
  <div 
    onClick={() => !disabled && onClick(mode)}
    className={`${color} border-b-4 rounded-2xl p-6 shadow-sm text-white relative overflow-hidden group ${!disabled ? 'cursor-pointer active:mt-1 active:border-b-0' : 'opacity-80'} transition-all`}
  >
    <div className="absolute -right-4 -top-4 opacity-20 transform group-hover:scale-110 transition-transform flex items-center justify-center w-32 h-32">
      {icon}
    </div>
    <div className="relative z-10 w-full">
      <div className="mb-4 text-white drop-shadow-md bg-white/20 inline-block p-3 rounded-2xl">{icon}</div>
      <h2 className="text-2xl font-black mb-1">{title}</h2>
      <p className="text-white/90 font-bold mb-6 max-w-[80%]">{desc}</p>
      
      {!disabled && (
        <button 
          className="bg-white/20 hover:bg-white/30 text-white font-black py-3 px-6 rounded-xl flex items-center gap-2 uppercase tracking-wide border-b-4 border-white/10 active:border-b-0 active:translate-y-1 transition-all"
        >
          <Play size={18} fill="currentColor" /> Play
        </button>
      )}
    </div>
  </div>
);

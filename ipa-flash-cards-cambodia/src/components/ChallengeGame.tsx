import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, Volume2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { generateQuestions } from '../utils/challenge-generator';
import { Question, ChallengeMode } from '../types/challenge';
import Confetti from 'react-confetti';

interface Props {
  mode: ChallengeMode;
  onBack: () => void;
}

export const ChallengeGame: React.FC<Props> = ({ mode, onBack }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [gameOver, setGameOver] = useState(false);
  
  const [timeLeft, setTimeLeft] = useState(60); 
  const [memoryPhase, setMemoryPhase] = useState<'memorize' | 'question'>('question');
  const [memoryTime, setMemoryTime] = useState(5);
  
  const { addXp, updateSprintScore, incrementChallengesCompleted, incrementListenScore, addBadge } = useStore();

  const isSprint = mode === 'sprint';

  useEffect(() => {
    let count = 10;
    if (mode === 'daily') count = 5;
    if (mode === 'memory') count = 5;
    if (mode === 'boss') count = 20;
    if (mode === 'sprint') count = 100; 

    const q = generateQuestions(mode, count);
    setQuestions(q);
    
    if (mode === 'sprint') {
      setTimeLeft(60);
    }
  }, [mode]);

  useEffect(() => {
    if (!questions.length || gameOver) return;
    
    let timer: any;
    if (isSprint) {
        if (timeLeft <= 0) {
            handleGameOver();
        } else {
            timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
        }
    }
    return () => clearTimeout(timer);
  }, [timeLeft, gameOver, isSprint, questions.length]);

  useEffect(() => {
     if (questions.length > 0 && !gameOver && questions[currentIndex]?.type === 'memory') {
         setMemoryPhase('memorize');
         setMemoryTime(5);
     }
  }, [currentIndex, questions, gameOver]);

  useEffect(() => {
    if (memoryPhase === 'memorize' && !gameOver) {
        if (memoryTime <= 0) {
            setMemoryPhase('question');
        } else {
            const timer = setTimeout(() => setMemoryTime(t => t - 1), 1000);
            return () => clearTimeout(timer);
        }
    }
  }, [memoryTime, memoryPhase, gameOver]);

  const playTTS = (text: string) => {
    if ('speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance(text);
      msg.lang = 'en-US';
      msg.rate = 0.85;
      window.speechSynthesis.speak(msg);
    }
  };

  const playSuccessSound = () => {
    try {
      const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3');
      audio.volume = 0.5;
      audio.play().catch(() => {});
    } catch(e) {}
  };

  const handleGameOver = () => {
      setGameOver(true);
      playSuccessSound();
      
      let earnedXp = 0;
      const isBossPass = mode === 'boss' && score >= 16;
      
      if (mode === 'daily') earnedXp = score * 5 + (score === 5 ? 50 : 0);
      else if (mode === 'sprint') {
          earnedXp = score * 10;
          updateSprintScore(score);
      }
      else if (mode === 'listen' || mode === 'minimal') earnedXp = score * 10;
      else if (mode === 'memory') earnedXp = score * 15;
      else if (mode === 'boss') earnedXp = isBossPass ? 100 : score * 2;
      else earnedXp = score * 5;

      addXp(earnedXp);
      incrementChallengesCompleted();
      
      if (mode === 'listen' || mode === 'minimal') incrementListenScore();
      if (mode === 'boss' && isBossPass) addBadge('👑 IPA Champion');
      if (mode === 'minimal' && score >= 9) addBadge('🥇 Minimal Pair Master');
  };

  const handleSelect = (word: string) => {
    const isCorrect = word === questions[currentIndex].correctAnswer;
    setSelectedWord(word);
    
    if (isCorrect) setScore(s => s + 1);

    setTimeout(() => {
      setSelectedWord(null);
      if (currentIndex < questions.length - 1 && (!isSprint || timeLeft > 0)) {
        setCurrentIndex(i => i + 1);
      } else {
        handleGameOver();
      }
    }, 1000);
  };

  if (gameOver) {
    let earnedXp = score * 10;
    if (mode === 'daily' && score === 5) earnedXp += 50;
    if (mode === 'memory') earnedXp = score * 15;
    if (mode === 'boss' && score >= 16) earnedXp = 100;

    return (
      <div className="fixed inset-0 bg-duo-gray z-50 flex flex-col items-center justify-center p-8 text-center pt-24 pb-24">
        <Confetti recycle={false} numberOfPieces={300} />
        
        <div className="bg-white rounded-3xl border-2 border-gray-200 shadow-sm p-8 flex flex-col items-center justify-center w-full max-w-sm mb-8 mt-auto z-10">
           <div className="text-[120px] mb-6 leading-none">🎉</div>
           <h2 className="text-3xl font-black text-duo-text mb-4 uppercase tracking-widest">Completed!</h2>
           <p className="text-xl font-bold text-gray-500 mb-2 uppercase">You scored <span className="text-duo-green">{score}/{isSprint ? '—' : questions.length}</span></p>
           <div className="bg-duo-yellow/20 border-2 border-duo-yellow text-duo-yellow-dark px-6 py-2 rounded-2xl mt-4">
             <p className="text-lg font-black uppercase tracking-wider">Earned {earnedXp} XP!</p>
           </div>
        </div>

        <button
          onClick={onBack}
          className="w-full max-w-sm mt-auto z-10 bg-duo-blue border-b-4 border-duo-blue-dark text-white font-black text-lg py-4 rounded-2xl active:mt-1 active:border-b-0 transition-all uppercase tracking-widest"
        >
          CONTINUE
        </button>
      </div>
    );
  }

  if (questions.length === 0) return null;

  const q = questions[currentIndex];

  return (
    <div className="fixed inset-0 bg-duo-gray z-50 flex flex-col">
      <div className="bg-white px-6 py-4 flex items-center justify-between border-b-2 border-gray-200">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-400 font-black hover:text-gray-600 transition-colors uppercase tracking-widest text-xs">
           <ArrowLeft size={20} /> QUIT
        </button>
        <div className="font-black text-gray-400 text-xs tracking-widest uppercase">{mode} Challenge</div>
        {isSprint ? (
            <div className={`font-black text-sm ${timeLeft <= 10 ? 'text-duo-red' : 'text-duo-blue'}`}>⏱️ {timeLeft}s</div>
        ) : (
            <div className="font-black text-duo-blue text-sm">Q {currentIndex + 1}/{questions.length}</div>
        )}
      </div>

      {q.type === 'memory' && memoryPhase === 'memorize' ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
             <h2 className="text-4xl font-black text-duo-text mb-8">Memorize</h2>
             <div className="text-8xl font-black text-duo-red mb-8">{memoryTime}</div>
             <div className="grid grid-cols-2 gap-4">
                 {q.options.map((opt, i) => (
                     <div key={i} className="bg-white border-2 border-gray-200 p-6 rounded-2xl font-black text-2xl text-duo-text shadow-sm">
                         {opt}
                     </div>
                 ))}
             </div>
          </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center p-6 gap-8 w-full max-w-md mx-auto">
          {/* Question Display */}
          <div className="bg-white w-full rounded-3xl p-8 border-2 border-gray-200 shadow-sm flex flex-col items-center text-center">
             <h3 className="font-black text-gray-400 text-sm tracking-widest uppercase mb-4">{q.prompt}</h3>
             
             {q.targetSymbol && (
                <div className="text-[120px] font-black text-duo-blue leading-none mb-4">{q.targetSymbol}</div>
             )}

             {(q.type === 'listen' || q.type === 'minimal') && (
                 <button 
                   onClick={() => playTTS(q.audioQuery || '')}
                   className="w-24 h-24 bg-duo-blue text-white rounded-full flex items-center justify-center border-b-4 border-duo-blue-dark active:border-b-0 active:mt-1 transition-all mb-4"
                 >
                     <Volume2 size={40} />
                 </button>
             )}
          </div>

          <div className="w-full flex-1 flex flex-col gap-4">
            {q.options.map((opt) => {
              const isSelected = selectedWord === opt;
              const isCorrectOpt = opt === q.correctAnswer;
              
              let bgColor = 'bg-white text-duo-text';
              let borderColor = 'border-gray-200 border-b-gray-300';
              
              if (selectedWord) {
                if (isSelected && isCorrectOpt) {
                    bgColor = 'bg-duo-green/10 text-duo-green-dark';
                    borderColor = 'border-duo-green border-b-duo-green-dark';
                } else if (isSelected && !isCorrectOpt) {
                    bgColor = 'bg-duo-red/10 text-duo-red';
                    borderColor = 'border-duo-red';
                } else if (isCorrectOpt) {
                    bgColor = 'bg-duo-green/5 text-duo-green-dark';
                    borderColor = 'border-duo-green/50 border-b-transparent';
                } else {
                    bgColor = 'bg-white opacity-50';
                    borderColor = 'border-gray-200';
                }
              }

              return (
                <button
                  key={opt}
                  onClick={() => handleSelect(opt)}
                  disabled={selectedWord !== null}
                  className={`relative w-full p-6 ${bgColor} ${borderColor} border-2 border-b-4 rounded-2xl text-2xl font-black transition-all flex items-center justify-between ${selectedWord === null ? 'active:mt-1 active:border-b-0' : 'mt-1 border-b-0'}`}
                >
                  <span className="capitalize">{opt}</span>
                  {isSelected && isCorrectOpt && <CheckCircle2 className="text-duo-green-dark" size={32} />}
                  {isSelected && !isCorrectOpt && <XCircle className="text-duo-red" size={32} />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

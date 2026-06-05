import { useState, useEffect } from 'react';

// Using Web Speech API for TTS
export const useAudio = () => {
  const [synth, setSynth] = useState<SpeechSynthesis | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      setSynth(window.speechSynthesis);
    }
  }, []);

  const playWord = (word: string) => {
    if (!synth) return;
    synth.cancel(); // Stop playing anything else
    const utterance = new SpeechSynthesisUtterance(word);
    
    // Try to find a UK or US English voice
    const voices = synth.getVoices();
    let preferredVoice = voices.find(v => v.lang === 'en-GB' || v.name.includes('Google UK English Female'));
    if (!preferredVoice) {
      preferredVoice = voices.find(v => v.lang === 'en-US');
    }
    
    if (preferredVoice) utterance.voice = preferredVoice;
    
    utterance.rate = 0.8; // Slightly slower for learning
    synth.speak(utterance);
  };

  const playSound = (query: string) => {
    // For individual phoneme sounds, we simulate them using words that start with or heavily feature the sound
    // or just the raw letters if the engine supports it well enough.
    playWord(query);
  };

  return { playWord, playSound };
};

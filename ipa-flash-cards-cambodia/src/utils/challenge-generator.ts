import { ipaData } from '../data/ipa-data';
import { minimalPairs } from '../data/challenges-data';
import { Question } from '../types/challenge';

const shuffle = <T>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

export const generateQuestions = (mode: string, count: number): Question[] => {
  const questions: Question[] = [];

  if (mode === 'daily') {
    // Generate 5 questions for a single random daily symbol
    const today = new Date();
    const index = Math.floor((today.getTime() / 1000 / 60 / 60 / 24)) % ipaData.length;
    const symbol = ipaData[index];
    
    // Find more correct words for the daily symbol (expand examples)
    const extraWords = [symbol.examples[0], symbol.examples[1], symbol.examples[2], symbol.examples[0] + "s", symbol.examples[1] + "ing"];
    
    for (let i = 0; i < 5; i++) {
        const correctWord = extraWords[i];
        const allWrongWords = ipaData.filter(s => s.symbol !== symbol.symbol).flatMap(s => s.examples);
        const wrongWords = shuffle(allWrongWords).slice(0, 2);
        
        questions.push({
            type: 'match',
            targetSymbol: symbol.symbol,
            targetEmoji: symbol.emoji,
            prompt: `Which word contains ${symbol.symbol}?`,
            options: shuffle([correctWord, ...wrongWords]),
            correctAnswer: correctWord
        });
    }
    return questions;
  }

  if (mode === 'listen') {
    for (let i = 0; i < count; i++) {
      const symbol = ipaData[Math.floor(Math.random() * ipaData.length)];
      const correctWord = symbol.examples[Math.floor(Math.random() * symbol.examples.length)];
      const wrongSymbols = shuffle(ipaData.filter(s => s.symbol !== symbol.symbol)).slice(0, 2);
      const wrongWords = wrongSymbols.map(s => s.examples[0]);
      
      questions.push({
        type: 'listen',
        audioQuery: correctWord,
        prompt: 'Listen and choose the correct word:',
        options: shuffle([correctWord, ...wrongWords]),
        correctAnswer: correctWord
      });
    }
    return questions;
  }

  if (mode === 'minimal') {
    for (let i = 0; i < count; i++) {
        const pair = minimalPairs[Math.floor(Math.random() * minimalPairs.length)];
        questions.push({
            type: 'minimal',
            audioQuery: pair.sound,
            prompt: 'Listen and choose the word you hear:',
            options: shuffle([pair.correct, pair.wrong]),
            correctAnswer: pair.correct
        });
    }
    return questions;
  }

  if (mode === 'sprint' || mode === 'match') {
    for (let i = 0; i < count; i++) {
        const symbol = ipaData[Math.floor(Math.random() * ipaData.length)];
        const correctWord = symbol.examples[0];
        const wrongWords = shuffle(ipaData.filter(s => s.symbol !== symbol.symbol)).slice(0, 2).map(s => s.examples[0]);
        questions.push({
            type: 'match',
            targetSymbol: symbol.symbol,
            prompt: `Match the symbol to the word`,
            options: shuffle([correctWord, ...wrongWords]),
            correctAnswer: correctWord
        });
    }
    return questions;
  }

  if (mode === 'memory') {
    for (let i = 0; i < count; i++) {
        const symbols = shuffle(ipaData).slice(0, 3);
        const target = symbols[0];
        const correctWord = target.examples[0];
        const options = shuffle(symbols.map(s => s.examples[0]));
        
        questions.push({
            type: 'memory',
            targetSymbol: target.symbol,
            prompt: `Remember the cards! Which word has ${target.symbol}?`,
            options: options,
            correctAnswer: correctWord
        });
    }
    return questions;
  }

  if (mode === 'boss') {
      // mix of listen, minimal, and match
      const m1 = generateQuestions('listen', 6);
      const m2 = generateQuestions('minimal', 4);
      const m3 = generateQuestions('match', 10);
      return shuffle([...m1, ...m2, ...m3]);
  }

  return [];
};

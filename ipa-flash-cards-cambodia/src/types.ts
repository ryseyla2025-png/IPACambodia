export type Level = "Vowels" | "Diphthongs" | "Consonants" | "Minimal Pairs";

export interface IpaSymbol {
  symbol: string;
  name: string;
  level: Level;
  emoji: string;
  khmerHint: string;
  tip: string;
  examples: string[];
  audioQuery: string; // The query to send to TTS or sound file name
}

export interface UserStats {
  symbolsLearned: string[];
  xp: number;
  streak: number;
  completedLevels: Level[];
}

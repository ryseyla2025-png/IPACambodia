export type ChallengeMode = 'daily' | 'listen' | 'minimal' | 'sprint' | 'match' | 'memory' | 'boss';

export interface Question {
  type: 'listen' | 'match' | 'memory' | 'minimal';
  audioQuery?: string;
  targetSymbol?: string;
  targetEmoji?: string;
  prompt?: string;
  options: string[];
  correctAnswer: string;
}

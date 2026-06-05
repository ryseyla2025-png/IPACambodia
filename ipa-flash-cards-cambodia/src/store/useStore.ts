import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Level } from '../types';

export interface UserProfile {
  name: string;
  gender: string;
  dob: string;
  grade: string;
  school: string;
  province: string;
  avatar: string;
}

interface StoreState {
  symbolsLearned: string[];
  xp: number;
  streak: number;
  lastStudyDate: string | null;
  completedLevels: Level[];
  badges: string[];
  bestSprintScore: number;
  challengesCompleted: number;
  listenScore: number;
  isDarkMode: boolean;
  profile: UserProfile | null;

  addLearnedSymbol: (symbol: string) => void;
  addXp: (amount: number) => void;
  updateStreak: () => void;
  completeLevel: (level: Level) => void;
  addBadge: (badge: string) => void;
  updateSprintScore: (score: number) => void;
  incrementChallengesCompleted: () => void;
  incrementListenScore: () => void;
  toggleDarkMode: () => void;
  updateProfile: (profile: UserProfile) => void;
  resetProgress: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      symbolsLearned: [],
      xp: 0,
      streak: 0,
      lastStudyDate: null,
      completedLevels: [],
      badges: [],
      bestSprintScore: 0,
      challengesCompleted: 0,
      listenScore: 0,
      isDarkMode: false,
      profile: null,

      addLearnedSymbol: (symbol) => set((state) => {
        if (!state.symbolsLearned.includes(symbol)) {
          return {
            symbolsLearned: [...state.symbolsLearned, symbol],
            xp: state.xp + 5
          };
        }
        return state;
      }),

      addXp: (amount) => set((state) => ({ xp: state.xp + amount })),

      updateStreak: () => {
        const today = new Date().toDateString();
        const { lastStudyDate, streak, xp, badges } = get();
        
        if (lastStudyDate === today) return;
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        
        let newStreak = streak;
        let newXp = xp;
        const newBadges = [...badges];

        if (lastStudyDate === yesterday.toDateString()) {
          newStreak += 1;
        } else {
          newStreak = 1;
        }

        // Streak rewards
        if (newStreak === 3) newXp += 30;
        if (newStreak === 7) newXp += 70;
        if (newStreak === 14) newXp += 150;
        if (newStreak === 30 && !newBadges.includes('⚡ 30-Day Scholar')) {
          newBadges.push('⚡ 30-Day Scholar');
        }

        set({ streak: newStreak, lastStudyDate: today, xp: newXp, badges: newBadges });
      },

      completeLevel: (level) => set((state) => {
        if (!state.completedLevels.includes(level)) {
          return {
            completedLevels: [...state.completedLevels, level],
            xp: state.xp + 50
          };
        }
        return state;
      }),

      addBadge: (badge) => set((state) => {
        if (!state.badges.includes(badge)) {
          return { badges: [...state.badges, badge] };
        }
        return state;
      }),

      updateSprintScore: (score) => set((state) => ({
        bestSprintScore: Math.max(state.bestSprintScore, score)
      })),

      incrementChallengesCompleted: () => set((state) => {
        const newTotal = state.challengesCompleted + 1;
        const newBadges = [...state.badges];
        if (newTotal === 5 && !newBadges.includes('🥉 IPA Beginner')) {
          newBadges.push('🥉 IPA Beginner');
        }
        return { challengesCompleted: newTotal, badges: newBadges };
      }),

      incrementListenScore: () => set((state) => {
        const newTotal = state.listenScore + 1;
        const newBadges = [...state.badges];
        if (newTotal >= 20 && !newBadges.includes('🥈 Listening Hero')) {
          newBadges.push('🥈 Listening Hero');
        }
        return { listenScore: newTotal, badges: newBadges };
      }),

      toggleDarkMode: () => set((state) => {
        const newIsDarkMode = !state.isDarkMode;
        if (newIsDarkMode) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        return { isDarkMode: newIsDarkMode };
      }),

      updateProfile: (profile) => set({ profile }),
      
      resetProgress: () => set({ 
        symbolsLearned: [], xp: 0, streak: 0, lastStudyDate: null, 
        completedLevels: [], badges: [], bestSprintScore: 0, 
        challengesCompleted: 0, listenScore: 0, profile: null 
      }),
    }),
    {
      name: 'ipa-flash-cards-storage',
    }
  )
);

import React from 'react';
import { useStore } from '../store/useStore';
import { ipaData } from '../data/ipa-data';
import { Flame, Star, Zap, Medal, Moon, Sun, Edit2 } from 'lucide-react';

export const Dashboard: React.FC<{onEditProfile?: () => void}> = ({onEditProfile}) => {
  const { xp, streak, symbolsLearned, completedLevels, badges, bestSprintScore, challengesCompleted, isDarkMode, toggleDarkMode, profile } = useStore();
  const totalSymbols = ipaData.length;
  const progressPercent = Math.round((symbolsLearned.length / totalSymbols) * 100) || 0;

  const isImageAvatar = profile?.avatar?.startsWith('data:image');

  return (
    <div className="flex flex-col gap-6 pb-24 px-4 pt-10 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border-2 border-gray-200 dark:border-gray-700 flex flex-col items-center text-center relative mt-8 transition-colors">
        
        <div className="absolute -top-10 w-24 h-24 bg-duo-gray dark:bg-gray-700 rounded-full flex flex-col overflow-hidden items-center justify-center text-4xl border-4 border-white dark:border-gray-800 shadow-sm transition-colors">
          {isImageAvatar ? (
             <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
          ) : (
             <span className="text-4xl">{profile?.avatar || '🧑‍🎓'}</span>
          )}
        </div>
        
        <h2 className="text-2xl font-black text-duo-text dark:text-gray-100 mt-8 transition-colors">{profile?.name || 'Student'}</h2>
        <p className="text-duo-blue dark:text-blue-400 font-black mb-1 uppercase tracking-wider transition-colors">Level {Math.floor(xp / 100) + 1}</p>
        
        {profile?.grade && profile?.school && (
            <p className="text-sm font-bold text-gray-400 dark:text-gray-500 mb-6 transition-colors">{profile.grade} • {profile.school}</p>
        )}
        
        <div className="absolute top-4 right-4 flex flex-col gap-2">
            <div className="cursor-pointer p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition" onClick={toggleDarkMode}>
                {isDarkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-400" />}
            </div>
            {onEditProfile && (
                <div className="cursor-pointer p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition" onClick={onEditProfile}>
                    <Edit2 size={20} className="text-duo-blue dark:text-blue-400" />
                </div>
            )}
        </div>

        <div className="w-full flex justify-around border-t-2 border-gray-100 dark:border-gray-700 pt-6 mt-2">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-duo-yellow font-black text-2xl">
              <Flame fill="currentColor" size={24} /> {streak}
            </div>
            <span className="text-xs font-black text-gray-400 uppercase tracking-wider mt-1">Day Streak</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-duo-blue font-black text-2xl">
              <Star fill="currentColor" size={24} /> {xp}
            </div>
            <span className="text-xs font-black text-gray-400 uppercase tracking-wider mt-1">Total XP</span>
          </div>
        </div>
      </div>

      {/* Progress Card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border-2 border-gray-200 dark:border-gray-700 transition-colors">
        <div className="flex justify-between items-end mb-4">
          <h3 className="font-black text-lg text-duo-text dark:text-gray-100 uppercase tracking-widest transition-colors">Symbols Mastery</h3>
          <span className="text-duo-green dark:text-green-400 font-black text-lg transition-colors">{symbolsLearned.length} / {totalSymbols}</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 h-4 rounded-full overflow-hidden transition-colors">
          <div 
            className="bg-duo-green dark:bg-green-500 h-full rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-gray-400 text-sm font-bold mt-3 text-center uppercase tracking-wider">You know {progressPercent}% of all symbols!</p>
      </div>

      {/* Badges Section */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border-2 border-gray-200 dark:border-gray-700 transition-colors mb-4">
        <h3 className="font-black text-lg text-duo-text dark:text-gray-100 mb-4 uppercase tracking-widest transition-colors">Badges</h3>
        <div className="grid grid-cols-2 gap-4">
          <BadgeBox active={symbolsLearned.length > 0} icon="🏆" title="First Symbol" colorClass="bg-yellow-50 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-700/50 text-yellow-600 dark:text-yellow-400" />
          <BadgeBox active={completedLevels.length > 0} icon="🏅" title="Level Complete" colorClass="bg-purple-50 dark:bg-purple-900/30 border-purple-200 dark:border-purple-700/50 text-purple-600 dark:text-purple-400" />
          <BadgeBox active={badges.includes('🥉 IPA Beginner')} icon="🥉" title="IPA Beginner" colorClass="bg-orange-50 dark:bg-orange-900/30 border-orange-200 dark:border-orange-700/50 text-orange-600 dark:text-orange-400" />
          <BadgeBox active={badges.includes('🥈 Listening Hero')} icon="🎧" title="Listening Hero" colorClass="bg-blue-50 dark:bg-blue-900/30 border-blue-200 dark:border-blue-700/50 text-blue-600 dark:text-blue-400" />
          <BadgeBox active={badges.includes('🥇 Minimal Pair Master')} icon="🎯" title="Pair Master" colorClass="bg-indigo-50 dark:bg-indigo-900/30 border-indigo-200 dark:border-indigo-700/50 text-indigo-600 dark:text-indigo-400" />
          <BadgeBox active={badges.includes('👑 IPA Champion')} icon="👑" title="IPA Champion" colorClass="bg-rose-50 dark:bg-rose-900/30 border-rose-200 dark:border-rose-700/50 text-rose-600 dark:text-rose-400" />
          <BadgeBox active={badges.includes('⚡ 30-Day Scholar')} icon="🔥" title="30-Day Scholar" colorClass="bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-700/50 text-red-600 dark:text-red-400" />
        </div>
      </div>

      {/* Leaderboard & Stats */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border-2 border-gray-200 dark:border-gray-700 transition-colors mb-4">
        <h3 className="font-black text-lg text-duo-text dark:text-gray-100 mb-4 uppercase tracking-widest transition-colors">Global Stats</h3>
        <div className="flex flex-col gap-3">
            <StatRow icon={<Zap size={20} className="text-duo-yellow" />} label="Best Sprint Score" value={bestSprintScore} />
            <StatRow icon={<Medal size={20} className="text-duo-blue" />} label="Challenges Completed" value={challengesCompleted} />
        </div>
        
        <div className="mt-8 border-t-2 border-gray-100 pt-6">
            <h4 className="font-black text-sm text-gray-400 mb-4 uppercase tracking-widest">Local Leaderboard</h4>
            <div className="flex flex-col gap-3">
                <LeaderboardRow rank={1} name="Sokha" xp={1200} />
                <LeaderboardRow rank={2} name="Minea" xp={950} />
                <LeaderboardRow rank={3} name="You" xp={xp} highlight />
                <LeaderboardRow rank={4} name="Dara" xp={420} />
            </div>
        </div>
      </div>
    </div>
  );
};

const BadgeBox = ({ active, icon, title, colorClass }: any) => (
  <div className={`flex flex-col items-center justify-center p-4 border-2 rounded-2xl transition-colors ${active ? colorClass : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 text-gray-400 dark:text-gray-500 grayscale opacity-50'}`}>
    <span className="text-3xl mb-2">{icon}</span>
    <span className="font-black text-[10px] uppercase text-center leading-tight dark:text-gray-300">{title}</span>
  </div>
);

const StatRow = ({ icon, label, value }: any) => (
  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl border-2 border-gray-100 dark:border-gray-700 transition-colors">
      <div className="flex items-center gap-3 font-bold text-gray-600 dark:text-gray-300 transition-colors">
          {icon}
          {label}
      </div>
      <div className="font-black text-lg text-duo-text dark:text-white transition-colors">{value}</div>
  </div>
);

const LeaderboardRow = ({ rank, name, xp, highlight }: any) => (
  <div className={`flex items-center justify-between p-3 rounded-xl border-2 transition-colors ${highlight ? 'bg-duo-blue/10 dark:bg-blue-900/30 border-duo-blue/30 dark:border-blue-700 text-duo-blue-dark dark:text-blue-400' : 'bg-white dark:bg-gray-800 border-transparent dark:border-transparent text-gray-600 dark:text-gray-300'}`}>
      <div className="flex items-center gap-4">
          <span className={`font-black w-6 text-center transition-colors ${rank <= 3 ? 'text-duo-yellow dark:text-yellow-400' : 'text-gray-400 dark:text-gray-500'}`}>#{rank}</span>
          <span className="font-bold transition-colors">{name}</span>
      </div>
      <span className="font-black transition-colors">{xp} XP</span>
  </div>
);

import React from 'react';
import { Home, List, PlayCircle, Search, User } from 'lucide-react';

interface BottomNavProps {
  currentView: string;
  onChangeView: (view: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onChangeView }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'levels', icon: List, label: 'Learn' },
    { id: 'challenges', icon: PlayCircle, label: 'Challenges' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'dashboard', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t-2 border-gray-200 dark:border-gray-700 px-6 py-2 pb-safe z-40 transition-colors">
      <div className="max-w-md mx-auto flex justify-between items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={`flex flex-col items-center gap-1 transition-colors relative ${
                isActive ? 'text-duo-blue dark:text-blue-400' : 'text-gray-400 dark:text-gray-500 hover:text-gray-500 dark:hover:text-gray-400'
              }`}
            >
              <div className={`p-2 rounded-2xl ${isActive ? 'bg-duo-blue/10 border-2 border-duo-blue/20 dark:border-blue-400/20' : 'border-2 border-transparent'}`}>
                <Icon size={24} className={isActive ? 'fill-current opacity-20' : ''} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

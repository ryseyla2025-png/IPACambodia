import React, { useState, useEffect } from 'react';
import { BottomNav } from './components/BottomNav';
import { Home } from './pages/Home';
import { Levels } from './pages/Levels';
import { Challenges } from './pages/Challenges';
import { Search } from './pages/Search';
import { Dashboard } from './pages/Dashboard';
import { FlashCardViewer } from './pages/FlashCardViewer';
import { EditProfile } from './pages/EditProfile';
import { IpaSymbol } from './types';
import { useStore } from './store/useStore';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [activeViewer, setActiveViewer] = useState<{ title: string; symbols: IpaSymbol[]; isLevel: boolean } | null>(null);
  
  const { updateStreak, isDarkMode, profile } = useStore();

  useEffect(() => {
    updateStreak();
  }, [updateStreak]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleStartLearning = () => {
    if (!profile) {
      setCurrentView('setup_profile');
    } else {
      setCurrentView('levels');
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home onStartLearning={handleStartLearning} onViewDaily={() => setCurrentView('challenges')} />;
      case 'levels':
        return <Levels onSelectLevel={(title, symbols) => setActiveViewer({ title, symbols, isLevel: true })} />;
      case 'challenges':
        return <Challenges />;
      case 'search':
        return <Search />;
      case 'dashboard':
        return <Dashboard onEditProfile={() => setCurrentView('edit_profile')} />;
      case 'setup_profile':
        return <EditProfile onSave={() => setCurrentView('levels')} onCancel={() => setCurrentView('home')} />;
      case 'edit_profile':
        return <EditProfile onSave={() => setCurrentView('dashboard')} onCancel={() => setCurrentView('dashboard')} />;
      default:
        return <Home onStartLearning={handleStartLearning} onViewDaily={() => setCurrentView('challenges')} />;
    }
  };

  return (
    <div className="font-sans min-h-screen bg-duo-gray dark:bg-gray-900 text-duo-text transition-colors selection:bg-duo-blue/20">
      <main className="max-w-md mx-auto min-h-screen bg-duo-gray dark:bg-gray-900 relative flex flex-col transition-colors">
        {/* Render View except Search which handles its own padding */}
        <div className={currentView !== 'search' ? "" : ""}>
           {renderView()}
        </div>

        {!activeViewer && currentView !== 'setup_profile' && currentView !== 'edit_profile' && (
           <BottomNav currentView={currentView} onChangeView={setCurrentView} />
        )}

        {/* Full Screen Viewer Overlay */}
        {activeViewer && (
          <div className="absolute inset-0 z-50">
            <FlashCardViewer
              title={activeViewer.title}
              symbols={activeViewer.symbols}
              isLevel={activeViewer.isLevel}
              onClose={() => setActiveViewer(null)}
            />
          </div>
        )}
      </main>
    </div>
  );
}

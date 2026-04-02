import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import PlayerBar from './components/PlayerBar';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import { Song } from './types';
import { MOCK_SONGS } from './constants';

type View = 'landing' | 'login' | 'app';
type SubView = 'home' | 'search';

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [subView, setSubView] = useState<SubView>('home');
  const [currentSong, setCurrentSong] = useState<Song | null>(MOCK_SONGS[0]);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const handleLogout = () => {
      setView('landing');
      setSubView('home');
    };
    window.addEventListener('logout', handleLogout);
    return () => window.removeEventListener('logout', handleLogout);
  }, []);

  const handlePlaySong = (song: Song) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  if (view === 'landing') {
    return (
      <LandingPage 
        onGetStarted={() => setView('login')} 
        onLogin={() => setView('login')} 
      />
    );
  }

  if (view === 'login') {
    return (
      <LoginPage 
        onLoginSuccess={() => setView('app')} 
        onBack={() => setView('landing')} 
      />
    );
  }

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeSubView={subView} onSubViewChange={setSubView} />
        <MainContent 
          onPlaySong={handlePlaySong} 
          currentSong={currentSong} 
          activeSubView={subView}
        />
      </div>
      <PlayerBar 
        currentSong={currentSong} 
        isPlaying={isPlaying} 
        onTogglePlay={togglePlay}
      />
    </div>
  );
}

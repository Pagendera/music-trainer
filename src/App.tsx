import { useState, useEffect } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import type { Session } from '@supabase/supabase-js';
import { AuthScreen } from './components/Auth/AuthScreen';
import { PracticeRoom } from './components/PracticeRoom/PracticeRoom';
import { SongSelection } from './components/PracticeRoom/components/SongSelection';
import { Dashboard } from './components/Dashboard/Dashboard';
import { useSongs } from './components/PracticeRoom/hooks/useSongs';
import { supabase } from './lib/supabase';
import type { Song } from './types';

type View = 'songs' | 'dashboard' | 'game';

const darkTheme = createTheme({ palette: { mode: 'dark', primary: { main: '#00e5ff' } } });

function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [currentView, setCurrentView] = useState<View>('songs');
  const [selectedSong, setSelectedSong] = useState<Song | null>(null);
  const { songs, loading } = useSongs();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);

  if (!session) {
    return <ThemeProvider theme={darkTheme}><CssBaseline /><AuthScreen /></ThemeProvider>;
  }

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />

      {currentView === 'songs' && (
        <SongSelection
          songs={songs}
          loading={loading}
          onSelect={(song) => { setSelectedSong(song); setCurrentView('game'); }}
          onOpenDashboard={() => setCurrentView('dashboard')}
        />
      )}

      {currentView === 'dashboard' && (
        <Dashboard onBack={() => setCurrentView('songs')} />
      )}

      {currentView === 'game' && selectedSong && (
        <PracticeRoom
          song={selectedSong}
          onBack={() => { setSelectedSong(null); setCurrentView('songs'); }}
        />
      )}
    </ThemeProvider>
  );
}

export default App;

import React from 'react';
import { Box, Typography, Button, Card, CardContent, CircularProgress } from '@mui/material';
import { supabase } from '../../../lib/supabase';
import type { Song } from '../../../types';

interface SongSelectionProps {
  songs: Song[];
  loading: boolean;
  onSelect: (song: Song) => void;
  onOpenDashboard: () => void;
}

export const SongSelection: React.FC<SongSelectionProps> = ({ songs, loading, onSelect, onOpenDashboard }) => (
  <Box sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', bgcolor: '#121212', color: '#fff' }}>
    <Box sx={{ width: '100%', maxWidth: 900, display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
      <Typography variant="h3" sx={{ fontWeight: 'bold' }}>PitchMaster</Typography>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button variant="contained" color="secondary" onClick={onOpenDashboard}>Мій Прогрес</Button>
        <Button variant="outlined" color="error" onClick={() => supabase.auth.signOut()}>Вийти</Button>
      </Box>
    </Box>

    {loading ? <CircularProgress /> : (
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 3, width: '100%', maxWidth: 900 }}>
        {songs.map((song) => (
          <Card key={song.id} sx={{ bgcolor: '#1e1e1e', color: '#fff', border: '1px solid #333' }}>
            <CardContent>
              <Typography variant="h5">{song.title}</Typography>
              {song.composer && (
                <Typography variant="body2" sx={{ color: '#888' }}>{song.composer}</Typography>
              )}
              <Typography variant="body2" sx={{ mb: 2, color: '#aaa' }}>Складність: {song.difficulty}/3</Typography>
              <Button variant="contained" fullWidth onClick={() => onSelect(song)}>Грати</Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    )}
  </Box>
);

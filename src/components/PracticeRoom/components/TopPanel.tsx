import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import type { PlayState } from '../../../types';

interface TopPanelProps {
  playState: PlayState;
  isRecording: boolean;
  currentNote: string;
  hits: number;
  misses: number;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onBack: () => void;
}

export const TopPanel: React.FC<TopPanelProps> = ({
  playState, isRecording, currentNote, hits, misses,
  onStart, onPause, onResume, onStop, onBack,
}) => (
  <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', bgcolor: 'rgba(0,0,0,0.9)', borderBottom: '1px solid #333', position: 'relative', zIndex: 30 }}>
    <Typography variant="h6" sx={{ color: '#fff', fontWeight: 'bold' }}>PitchMaster</Typography>

    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
      <Typography sx={{ color: '#00ff00', fontWeight: 'bold' }}>Влучання: {hits}</Typography>
      <Typography sx={{ color: '#ff0000', fontWeight: 'bold' }}>Промахи: {misses}</Typography>

      <Typography sx={{ color: '#00e5ff', fontSize: '1.1rem', fontFamily: 'monospace', width: 200, textAlign: 'right' }}>
        {isRecording ? currentNote || '--' : 'ВИМКНЕНО'}
      </Typography>

      <Box sx={{ display: 'flex', gap: 1 }}>
        <Button variant="outlined" color="inherit" size="small" onClick={onBack}>Вийти</Button>
        {playState === 'idle' && <Button variant="contained" color="primary" onClick={onStart}>Почати</Button>}
        {playState === 'playing' && <Button variant="contained" color="warning" onClick={onPause}>Пауза</Button>}
        {playState === 'paused' && <Button variant="contained" color="success" onClick={onResume}>Продовжити</Button>}
        {(playState === 'playing' || playState === 'paused') && (
          <Button variant="contained" color="error" onClick={onStop}>Стоп</Button>
        )}
      </Box>
    </Box>
  </Box>
);

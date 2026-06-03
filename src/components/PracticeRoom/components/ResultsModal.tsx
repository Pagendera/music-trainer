import React from 'react';
import { Box, Paper, Typography, Button } from '@mui/material';
import type { GameResults } from '../../../types';
import { accuracyColor } from '../../../utils/format';

interface ResultsModalProps {
  results: GameResults;
  songTitle: string;
  onRetry: () => void;
  onBack: () => void;
}

export const ResultsModal: React.FC<ResultsModalProps> = ({ results, songTitle, onRetry, onBack }) => (
  <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', bgcolor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', zIndex: 40, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Paper elevation={24} sx={{ p: 5, textAlign: 'center', bgcolor: '#1a1a2e', color: '#fff', borderRadius: 4, border: '1px solid rgba(0, 229, 255, 0.3)', boxShadow: '0 0 40px rgba(0, 229, 255, 0.1)' }}>
      <Typography variant="h3" sx={{ mb: 1, fontWeight: 'bold', color: '#00e5ff' }}>Сесію завершено</Typography>
      <Typography variant="body1" sx={{ mb: 4, color: '#aaa' }}>Трек: {songTitle}</Typography>

      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 4, mb: 4 }}>
        <Box>
          <Typography variant="h3" sx={{ color: accuracyColor(results.accuracy), fontWeight: 'bold' }}>
            {results.accuracy}%
          </Typography>
          <Typography variant="body2" sx={{ color: '#888' }}>Точність</Typography>
        </Box>
        <Box>
          <Typography variant="h4" sx={{ color: '#00ff00', fontWeight: 'bold', mt: 1 }}>{results.hits}</Typography>
          <Typography variant="body2" sx={{ color: '#888' }}>Влучань</Typography>
        </Box>
        <Box>
          <Typography variant="h4" sx={{ color: '#ff0000', fontWeight: 'bold', mt: 1 }}>{results.misses}</Typography>
          <Typography variant="body2" sx={{ color: '#888' }}>Промахів</Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
        <Button variant="outlined" sx={{ color: '#fff', borderColor: '#555', '&:hover': { borderColor: '#fff' } }} onClick={onBack}>
          До списку
        </Button>
        <Button variant="contained" sx={{ bgcolor: '#00e5ff', color: '#000', fontWeight: 'bold', '&:hover': { bgcolor: '#00b8cc' } }} onClick={onRetry}>
          Ще раз
        </Button>
      </Box>
    </Paper>
  </Box>
);

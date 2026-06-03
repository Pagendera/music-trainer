import React, { useMemo } from 'react';
import { Box, Typography, Paper, CircularProgress, Button, Divider } from '@mui/material';
import { useStats } from '../../hooks/useStats';
import { accuracyColor } from '../../utils/format';

interface DashboardProps {
  onBack: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onBack }) => {
  const { sessions, loading } = useStats();

  const stats = useMemo(() => {
    if (!sessions.length) return { avgAccuracy: 0, totalHits: 0, totalSessions: 0 };
    const totalAccuracy = sessions.reduce((sum, s) => sum + s.accuracy, 0);
    const totalHits = sessions.reduce((sum, s) => sum + s.hits, 0);
    return {
      avgAccuracy: Math.round(totalAccuracy / sessions.length),
      totalHits,
      totalSessions: sessions.length,
    };
  }, [sessions]);

  return (
    <Box sx={{ p: 4, minHeight: '100vh', bgcolor: '#121212', color: '#fff' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, maxWidth: 1000, mx: 'auto' }}>
        <Typography variant="h3" sx={{ fontWeight: 'bold', color: '#00e5ff' }}>Мій Прогрес</Typography>
        <Button variant="outlined" sx={{ color: '#fff', borderColor: '#555' }} onClick={onBack}>Назад до пісень</Button>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress color="primary" /></Box>
      ) : sessions.length === 0 ? (
        <Typography variant="h6" sx={{ textAlign: 'center', color: '#888', mt: 10 }}>
          У вас ще немає зіграних сесій. Час практикуватися!
        </Typography>
      ) : (
        <Box sx={{ maxWidth: 1000, mx: 'auto' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3, mb: 5 }}>
            <Paper sx={{ p: 3, textAlign: 'center', bgcolor: '#1a1a2e', borderRadius: 3, border: '1px solid #333' }}>
              <Typography variant="h2" sx={{ color: '#00e5ff', fontWeight: 'bold' }}>{stats.totalSessions}</Typography>
              <Typography variant="body1" sx={{ color: '#aaa' }}>Зіграно треків</Typography>
            </Paper>
            <Paper sx={{ p: 3, textAlign: 'center', bgcolor: '#1a1a2e', borderRadius: 3, border: '1px solid #333' }}>
              <Typography variant="h2" sx={{ color: accuracyColor(stats.avgAccuracy), fontWeight: 'bold' }}>
                {stats.avgAccuracy}%
              </Typography>
              <Typography variant="body1" sx={{ color: '#aaa' }}>Середня точність</Typography>
            </Paper>
            <Paper sx={{ p: 3, textAlign: 'center', bgcolor: '#1a1a2e', borderRadius: 3, border: '1px solid #333' }}>
              <Typography variant="h2" sx={{ color: '#ff007f', fontWeight: 'bold' }}>{stats.totalHits}</Typography>
              <Typography variant="body1" sx={{ color: '#aaa' }}>Всього влучань</Typography>
            </Paper>
          </Box>

          <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>Останні сесії</Typography>
          <Paper sx={{ bgcolor: '#1a1a2e', borderRadius: 3, border: '1px solid #333', overflow: 'hidden' }}>
            {sessions.map((session, index) => (
              <Box key={session.id}>
                <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', '&:hover': { bgcolor: '#22223b' } }}>
                  <Box>
                    <Typography variant="h6" sx={{ color: '#fff' }}>{session.song_title}</Typography>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      {new Date(session.created_at).toLocaleString('uk-UA')}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: 'right' }}>
                    <Typography variant="h6" sx={{ color: accuracyColor(session.accuracy) }}>
                      {session.accuracy}%
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#888' }}>{session.hits} влучань</Typography>
                  </Box>
                </Box>
                {index < sessions.length - 1 && <Divider sx={{ borderColor: '#333' }} />}
              </Box>
            ))}
          </Paper>
        </Box>
      )}
    </Box>
  );
};

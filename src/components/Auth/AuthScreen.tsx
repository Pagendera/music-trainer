import React, { useState } from 'react';
import { Box, Button, TextField, Typography, Paper, Alert } from '@mui/material';
import { supabase } from '../../lib/supabase';

export const AuthScreen: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { error } = isLogin
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });
      if (error) throw error;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Сталася помилка під час авторизації');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ width: '100%', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#121212' }}>
      <Paper elevation={6} sx={{ p: 5, width: '100%', maxWidth: 400, bgcolor: '#1e1e1e', color: '#fff', borderRadius: 3 }}>
        <Typography variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: '#00e5ff', textAlign: 'center' }}>
          PitchMaster
        </Typography>
        <Typography variant="body2" sx={{ mb: 4, color: '#aaa', textAlign: 'center' }}>
          Увійдіть, щоб зберігати свій прогрес
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <form onSubmit={handleAuth}>
          <TextField
            fullWidth label="Email" type="email" variant="outlined" margin="normal"
            value={email} onChange={(e) => setEmail(e.target.value)} required
            slotProps={{ input: { style: { color: '#fff' } }, inputLabel: { style: { color: '#aaa' } } }}
            sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#333' }, '&:hover fieldset': { borderColor: '#00e5ff' } } }}
          />
          <TextField
            fullWidth label="Пароль" type="password" variant="outlined" margin="normal"
            value={password} onChange={(e) => setPassword(e.target.value)} required
            slotProps={{ input: { style: { color: '#fff' } }, inputLabel: { style: { color: '#aaa' } } }}
            sx={{ '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#333' }, '&:hover fieldset': { borderColor: '#00e5ff' } } }}
          />

          <Button fullWidth type="submit" variant="contained" disabled={loading}
            sx={{ mt: 4, py: 1.5, bgcolor: '#00e5ff', color: '#000', fontWeight: 'bold', '&:hover': { bgcolor: '#00b8cc' } }}>
            {loading ? 'Завантаження...' : (isLogin ? 'Увійти' : 'Створити акаунт')}
          </Button>
        </form>

        <Button fullWidth variant="text" onClick={() => setIsLogin(!isLogin)} sx={{ mt: 2, color: '#aaa' }}>
          {isLogin ? 'Немає акаунту? Реєстрація' : 'Вже є акаунт? Увійти'}
        </Button>
      </Paper>
    </Box>
  );
};

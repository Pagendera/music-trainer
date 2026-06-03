import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { PracticeSession } from '../types';

export const useStats = () => {
  const [sessions, setSessions] = useState<PracticeSession[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { setLoading(false); return; }

      const { data, error } = await supabase
        .from('practice_sessions')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) console.error('Не вдалося завантажити статистику:', error.message);
      else if (data) setSessions(data as PracticeSession[]);
      setLoading(false);
    })();
  }, []);

  return { sessions, loading };
};

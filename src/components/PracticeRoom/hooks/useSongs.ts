import { useState, useEffect } from 'react';
import { supabase } from '../../../lib/supabase';
import type { Song } from '../../../types';

export const useSongs = () => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('compositions')
      .select('id, title, composer, bpm, genre, difficulty, notes_json')
      .order('title', { ascending: true })
      .then(({ data, error }) => {
        if (error) console.error('Не вдалося завантажити композиції:', error.message);
        else if (data) setSongs(data as Song[]);
        setLoading(false);
      });
  }, []);

  return { songs, loading };
};

import { useEffect } from 'react';
import { supabase } from '../../../lib/supabase';
import type { GameResults, Song } from '../../../types';

export const useSaveSession = (results: GameResults | null, song: Song | null) => {
  useEffect(() => {
    if (!results || !song) return;

    (async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { error } = await supabase.from('practice_sessions').insert({
        user_id: user.id,
        composition_id: song.id,
        song_title: song.title,
        accuracy: results.accuracy,
        hits: results.hits,
        misses: results.misses,
        notes_total: results.notesTotal,
        duration_seconds: results.durationSeconds,
        started_at: results.startedAtIso,
      });

      if (error) console.error('Не вдалося зберегти сесію:', error.message);
    })();
  }, [results, song]);
};

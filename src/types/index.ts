export type NoteStatus = 'upcoming' | 'hit' | 'missed';
export type PlayState = 'idle' | 'playing' | 'paused';
export type Difficulty = 1 | 2 | 3;
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export interface MelodyNote {
  id: string;
  note: string;
  time: number;
  duration: number;
  status: NoteStatus;
}

export interface Song {
  id: string;
  title: string;
  composer: string | null;
  bpm: number | null;
  genre: string | null;
  difficulty: Difficulty;
  notes_json: MelodyNote[] | string;
}

export interface PracticeSession {
  id: string;
  user_id: string;
  composition_id: string | null;
  song_title: string;
  accuracy: number;
  hits: number;
  misses: number;
  notes_total: number | null;
  duration_seconds: number | null;
  started_at: string | null;
  created_at: string;
}

export interface GameResults {
  hits: number;
  misses: number;
  accuracy: number;
  notesTotal: number;
  durationSeconds: number;
  startedAtIso: string;
}

export interface GameState {
  startTime: number;
  startedAtEpoch: number;
  pausedTime: number;
  lastPauseTime: number;
  notes: MelodyNote[];
  hits: number;
  misses: number;
}

export interface LatestNote {
  note: string | null;
  hitSongTime: number;
}

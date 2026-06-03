import { useState, useRef, useEffect, useCallback } from 'react';
import type { GameResults, GameState, LatestNote, MelodyNote, PlayState } from '../../../types';

const INITIAL_STATE: GameState = {
  startTime: 0,
  startedAtEpoch: 0,
  pausedTime: 0,
  lastPauseTime: 0,
  notes: [],
  hits: 0,
  misses: 0,
};

export const useGameEngine = (currentNote: string, startRecording: () => Promise<void>) => {
  const [playState, setPlayState] = useState<PlayState>('idle');
  const [results, setResults] = useState<GameResults | null>(null);
  const gameState = useRef<GameState>({ ...INITIAL_STATE });
  const latestNoteRef = useRef<LatestNote>({ note: null, hitSongTime: 0 });

  useEffect(() => {
    if (currentNote && currentNote !== '-') {
      latestNoteRef.current = {
        note: currentNote,
        hitSongTime: gameState.current.pausedTime + (performance.now() - gameState.current.startTime),
      };
    } else {
      latestNoteRef.current = { note: null, hitSongTime: 0 };
    }
  }, [currentNote, playState]);

  const startGame = useCallback(async (notesData: MelodyNote[] | string) => {
    await startRecording();
    setResults(null);
    setPlayState('playing');

    const parsed: MelodyNote[] = Array.isArray(notesData)
      ? notesData
      : JSON.parse(notesData || '[]');

    gameState.current = {
      startTime: performance.now(),
      startedAtEpoch: Date.now(),
      pausedTime: 0,
      lastPauseTime: 0,
      notes: parsed.map((n) => ({ ...n, status: 'upcoming' })),
      hits: 0,
      misses: 0,
    };
  }, [startRecording]);

  const pauseGame = useCallback(() => {
    setPlayState('paused');
    gameState.current.lastPauseTime = performance.now();
  }, []);

  const resumeGame = useCallback(() => {
    setPlayState('playing');
    gameState.current.pausedTime += performance.now() - gameState.current.lastPauseTime;
  }, []);

  const stopGame = useCallback(() => setPlayState('idle'), []);

  const finishGame = useCallback(() => {
    setPlayState('idle');
    const { hits, misses, notes, startTime, pausedTime, startedAtEpoch } = gameState.current;
    const total = hits + misses;
    const accuracy = total > 0 ? Math.round((hits / total) * 100) : 0;
    const durationSeconds = Math.max(
      0,
      Math.round((performance.now() - startTime - pausedTime) / 1000),
    );

    setTimeout(() => {
      setResults({
        hits,
        misses,
        accuracy,
        notesTotal: notes.length,
        durationSeconds,
        startedAtIso: new Date(startedAtEpoch).toISOString(),
      });
    }, 100);
  }, []);

  return {
    playState,
    results,
    gameState,
    latestNoteRef,
    startGame,
    pauseGame,
    resumeGame,
    stopGame,
    finishGame,
  };
};

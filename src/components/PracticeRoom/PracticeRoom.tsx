import React, { useMemo } from 'react';
import { Box } from '@mui/material';
import { useAudioAnalyzer } from '../../hooks/useAudioAnalyzer';
import { getNoteFromPitch } from '../../utils/music';
import { useGameEngine } from './hooks/useGameEngine';
import { useSaveSession } from './hooks/useSaveSession';
import { TopPanel } from './components/TopPanel';
import { Piano } from './components/Piano';
import { ResultsModal } from './components/ResultsModal';
import { GameCanvas } from './components/GameCanvas';
import type { Song } from '../../types';

interface PracticeRoomProps {
  song: Song;
  onBack: () => void;
}

export const PracticeRoom: React.FC<PracticeRoomProps> = ({ song, onBack }) => {
  const { pitch, isRecording, startRecording, stopRecording } = useAudioAnalyzer();
  const currentNote = useMemo(() => getNoteFromPitch(pitch), [pitch]);

  const {
    playState, results, gameState, latestNoteRef,
    startGame, pauseGame, resumeGame, stopGame, finishGame,
  } = useGameEngine(currentNote, startRecording);

  useSaveSession(results, song);

  const handleStartGame = () => startGame(song.notes_json);

  return (
    <Box sx={{ width: '100%', height: '100vh', display: 'flex', flexDirection: 'column', bgcolor: '#121212', overflow: 'hidden' }}>
      <TopPanel
        playState={playState}
        isRecording={isRecording}
        currentNote={currentNote}
        hits={gameState.current.hits}
        misses={gameState.current.misses}
        onStart={handleStartGame}
        onPause={pauseGame}
        onResume={resumeGame}
        onStop={() => { stopRecording(); stopGame(); }}
        onBack={onBack}
      />

      <Box sx={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column' }}>
        <GameCanvas
          playState={playState}
          gameState={gameState}
          latestNoteRef={latestNoteRef}
          finishGame={finishGame}
        />

        {results && (
          <ResultsModal
            results={results}
            songTitle={song.title}
            onRetry={handleStartGame}
            onBack={onBack}
          />
        )}
      </Box>

      <Piano currentNote={currentNote} />
    </Box>
  );
};

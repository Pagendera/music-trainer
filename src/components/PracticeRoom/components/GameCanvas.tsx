import React, { useEffect, useRef } from 'react';
import { Box, Typography } from '@mui/material';
import { WHITE_KEYS_88 } from '../../../utils/music';
import type { GameState, LatestNote, MelodyNote, PlayState } from '../../../types';

interface GameCanvasProps {
  playState: PlayState;
  gameState: React.MutableRefObject<GameState>;
  latestNoteRef: React.MutableRefObject<LatestNote>;
  finishGame: () => void;
}

const LOOKAHEAD_TIME = 3000;
const LATENCY_OFFSET = 120;
const HIT_WINDOW = 250;

const getNoteXAndWidth = (noteName: string, canvasWidth: number) => {
  const keyWidth = canvasWidth / 52;
  const isSharp = noteName.includes('#');
  const baseNote = noteName.replace('#', '');
  const whiteKeyIndex = WHITE_KEYS_88.findIndex((k) => k.name === baseNote);
  if (whiteKeyIndex === -1) return { x: 0, width: 0, isSharp: false };
  let x = whiteKeyIndex * keyWidth;
  let width = keyWidth;
  if (isSharp) { x += keyWidth * 0.75; width = keyWidth * 0.5; }
  return { x, width, isSharp };
};

export const GameCanvas: React.FC<GameCanvasProps> = ({ playState, gameState, latestNoteRef, finishGame }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (canvasWrapperRef.current && canvasRef.current) {
        canvasRef.current.width = canvasWrapperRef.current.clientWidth;
        canvasRef.current.height = canvasWrapperRef.current.clientHeight;
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (playState !== 'playing') return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    let animationId = 0;

    const render = () => {
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#0a0a1a');
      gradient.addColorStop(1, '#121212');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const currentSongTime = gameState.current.pausedTime + (performance.now() - gameState.current.startTime);
      const hitLineY = canvas.height - 20;

      const timeSinceLastHit = currentSongTime - latestNoteRef.current.hitSongTime;
      const isCurrentlyHitting = timeSinceLastHit >= 0 && timeSinceLastHit < 150;

      ctx.shadowBlur = isCurrentlyHitting ? 25 : 10;
      ctx.shadowColor = isCurrentlyHitting ? '#00ff00' : '#00e5ff';
      ctx.beginPath();
      ctx.moveTo(0, hitLineY);
      ctx.lineTo(canvas.width, hitLineY);
      ctx.strokeStyle = isCurrentlyHitting ? 'rgba(0, 255, 0, 0.9)' : 'rgba(0, 229, 255, 0.4)';
      ctx.lineWidth = isCurrentlyHitting ? 6 : 3;
      ctx.stroke();

      gameState.current.notes.forEach((note: MelodyNote) => {
        if (currentSongTime > note.time + note.duration + 1000) return;
        if (note.time - currentSongTime > LOOKAHEAD_TIME) return;

        const pixelsPerMs = canvas.height / LOOKAHEAD_TIME;
        const noteTopY = hitLineY - ((note.time + note.duration - currentSongTime) * pixelsPerMs);
        const noteBottomY = hitLineY - ((note.time - currentSongTime) * pixelsPerMs);
        const height = noteBottomY - noteTopY;
        if (noteTopY > canvas.height) return;

        const { x, width, isSharp } = getNoteXAndWidth(note.note, canvas.width);
        const timeDiff = currentSongTime - note.time;

        if (note.status === 'upcoming') {
          if (timeDiff > HIT_WINDOW) {
            note.status = 'missed';
            gameState.current.misses++;
          } else if (timeDiff >= -HIT_WINDOW && latestNoteRef.current.note === note.note) {
            const attackDiff = (latestNoteRef.current.hitSongTime - LATENCY_OFFSET) - note.time;
            if (attackDiff >= -HIT_WINDOW && attackDiff <= HIT_WINDOW) {
              note.status = 'hit';
              gameState.current.hits++;
            }
          }
        }

        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x + 2, noteTopY, width - 4, height, 6);
        else ctx.rect(x + 2, noteTopY, width - 4, height);

        if (note.status === 'hit') {
          ctx.shadowBlur = 20; ctx.shadowColor = '#00ff00';
          ctx.fillStyle = 'rgba(0, 255, 0, 0.8)';
        } else if (note.status === 'missed') {
          ctx.shadowBlur = 10; ctx.shadowColor = '#ff0000';
          ctx.fillStyle = 'rgba(255, 0, 0, 0.4)';
        } else {
          ctx.shadowBlur = 15;
          ctx.shadowColor = isSharp ? '#ff007f' : '#00e5ff';
          ctx.fillStyle = isSharp ? '#ff007f' : '#00e5ff';
        }
        ctx.fill();

        if (note.status === 'upcoming' && height > 16) {
          ctx.shadowBlur = 0;
          ctx.fillStyle = '#121212';
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(note.note, x + width / 2, noteTopY + height / 2);
        }
      });

      const lastNote = gameState.current.notes[gameState.current.notes.length - 1];
      if (lastNote && currentSongTime > lastNote.time + lastNote.duration + 4000) {
        finishGame();
        return;
      }

      animationId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationId);
  }, [playState, finishGame, gameState, latestNoteRef]);

  return (
    <Box ref={canvasWrapperRef} sx={{ flex: 1, width: '100%', position: 'relative' }}>
      <canvas ref={canvasRef} style={{ display: 'block', width: '100%', height: '100%' }} />

      {playState === 'paused' && (
        <Box sx={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
          bgcolor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)',
          zIndex: 20, display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Typography variant="h1" sx={{ color: '#fff', fontWeight: 'bold', letterSpacing: 8 }}>
            ПАУЗА
          </Typography>
        </Box>
      )}
    </Box>
  );
};

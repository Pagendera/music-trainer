import { useState, useRef, useCallback } from 'react';
import pitchProcessorUrl from '../audio/pitchProcessor.js?url';

interface AudioState {
  pitch: number;
  volume: number;
  isRecording: boolean;
  lastDetectedTime: number;
}

const INITIAL: AudioState = { pitch: 0, volume: 0, isRecording: false, lastDetectedTime: 0 };
const NOISE_THRESHOLD = 0.015;

export const useAudioAnalyzer = () => {
  const [audioState, setAudioState] = useState<AudioState>(INITIAL);
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      mediaStreamRef.current = stream;

      const audioContext = new AudioContext();
      audioContextRef.current = audioContext;
      await audioContext.audioWorklet.addModule(pitchProcessorUrl);

      const source = audioContext.createMediaStreamSource(stream);
      const pitchNode = new AudioWorkletNode(audioContext, 'pitch-processor');

      pitchNode.port.onmessage = (event: MessageEvent<{ pitch: number; volume: number }>) => {
        const { pitch, volume } = event.data;
        const exactTime = performance.now();
        const detectedPitch = volume > NOISE_THRESHOLD ? pitch : 0;
        setAudioState({ pitch: detectedPitch, volume, isRecording: true, lastDetectedTime: exactTime });
      };

      source.connect(pitchNode);
      setAudioState((prev) => ({ ...prev, isRecording: true }));
    } catch (error) {
      console.error('Помилка доступу до мікрофона:', error);
    }
  }, []);

  const stopRecording = useCallback(() => {
    audioContextRef.current?.close();
    audioContextRef.current = null;
    mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
    mediaStreamRef.current = null;
    setAudioState(INITIAL);
  }, []);

  return { ...audioState, startRecording, stopRecording };
};

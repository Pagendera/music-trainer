const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
const WHITE_KEY_WITH_BLACK_RIGHT = new Set(['C', 'D', 'F', 'G', 'A']);

export interface PianoKey {
  note: string;
  octave: number;
  name: string;
  hasBlackRight: boolean;
}

export const getNoteFromPitch = (frequency: number): string => {
  if (frequency < 20 || frequency > 4186) return '';
  const midiNote = Math.round(12 * Math.log2(frequency / 440) + 69);
  return `${NOTE_NAMES[midiNote % 12]}${Math.floor(midiNote / 12) - 1}`;
};

const generate88Keys = (): PianoKey[] => {
  const whiteKeys: PianoKey[] = [];
  let noteIndex = 9; // start at A0
  let octave = 0;

  for (let i = 0; i < 88; i++) {
    const note = NOTE_NAMES[noteIndex];
    if (!note.includes('#')) {
      const hasBlackRight = WHITE_KEY_WITH_BLACK_RIGHT.has(note) && !(note === 'C' && octave === 8);
      whiteKeys.push({ note, octave, name: `${note}${octave}`, hasBlackRight });
    }
    noteIndex++;
    if (noteIndex === 12) { noteIndex = 0; octave++; }
  }
  return whiteKeys;
};

export const WHITE_KEYS_88: readonly PianoKey[] = generate88Keys();
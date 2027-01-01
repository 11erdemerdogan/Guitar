import type { LocalizedText, NoteNotation } from '../instruments/types';
import { formatNoteLabel } from './notes';

export type ChordCategory = 'major' | 'minor' | 'seventh' | 'power' | 'extended';

export interface ChordDefinition {
  id: string;
  symbol: string;       // e.g. 'C', 'Am', 'G7'
  root: string;         // e.g. 'C', 'A', 'G'
  quality: ChordCategory;
  name: LocalizedText;
  /** Fret per guitar string (0=open, -1=muted), length 6 (low E to high E) */
  frets: [number, number, number, number, number, number];
  /** Finger number per string (0=open/muted, 1=index..4=pinky) */
  fingers: [number, number, number, number, number, number];
  /** Recommended fret for 4-string bass (E A D G), -1=muted */
  bassFrets: [number, number, number, number];
  difficulty: 'beginner' | 'intermediate';
}

export const CHORDS: ChordDefinition[] = [
  {
    id: 'C',
    symbol: 'C',
    root: 'C',
    quality: 'major',
    name: { tr: 'Do Majör', en: 'C Major' },
    frets: [-1, 3, 2, 0, 1, 0],
    fingers: [0, 3, 2, 0, 1, 0],
    bassFrets: [-1, 3, 2, 0],
    difficulty: 'beginner',
  },
  {
    id: 'G',
    symbol: 'G',
    root: 'G',
    quality: 'major',
    name: { tr: 'Sol Majör', en: 'G Major' },
    frets: [3, 2, 0, 0, 0, 3],
    fingers: [2, 1, 0, 0, 0, 3],
    bassFrets: [3, 2, 0, 0],
    difficulty: 'beginner',
  },
  {
    id: 'D',
    symbol: 'D',
    root: 'D',
    quality: 'major',
    name: { tr: 'Re Majör', en: 'D Major' },
    frets: [-1, -1, 0, 2, 3, 2],
    fingers: [0, 0, 0, 1, 3, 2],
    bassFrets: [-1, 5, 0, 2],
    difficulty: 'beginner',
  },
  {
    id: 'A',
    symbol: 'A',
    root: 'A',
    quality: 'major',
    name: { tr: 'La Majör', en: 'A Major' },
    frets: [-1, 0, 2, 2, 2, 0],
    fingers: [0, 0, 1, 2, 3, 0],
    bassFrets: [-1, 0, 2, 2],
    difficulty: 'beginner',
  },
  {
    id: 'E',
    symbol: 'E',
    root: 'E',
    quality: 'major',
    name: { tr: 'Mi Majör', en: 'E Major' },
    frets: [0, 2, 2, 1, 0, 0],
    fingers: [0, 2, 3, 1, 0, 0],
    bassFrets: [0, 2, 2, 1],
    difficulty: 'beginner',
  },
  {
    id: 'F',
    symbol: 'F',
    root: 'F',
    quality: 'major',
    name: { tr: 'Fa Majör (Bare)', en: 'F Major (Barre)' },
    frets: [1, 3, 3, 2, 1, 1],
    fingers: [1, 3, 4, 2, 1, 1],
    bassFrets: [1, 3, 3, 2],
    difficulty: 'intermediate',
  },
  {
    id: 'Am',
    symbol: 'Am',
    root: 'A',
    quality: 'minor',
    name: { tr: 'La Minör', en: 'A Minor' },
    frets: [-1, 0, 2, 2, 1, 0],
    fingers: [0, 0, 2, 3, 1, 0],
    bassFrets: [-1, 0, 2, 2],
    difficulty: 'beginner',
  },
  {
    id: 'Em',
    symbol: 'Em',
    root: 'E',
    quality: 'minor',
    name: { tr: 'Mi Minör', en: 'E Minor' },
    frets: [0, 2, 2, 0, 0, 0],
    fingers: [0, 2, 3, 0, 0, 0],
    bassFrets: [0, 2, 2, 0],
    difficulty: 'beginner',
  },
  {
    id: 'Dm',
    symbol: 'Dm',
    root: 'D',
    quality: 'minor',
    name: { tr: 'Re Minör', en: 'D Minor' },
    frets: [-1, -1, 0, 2, 3, 1],
    fingers: [0, 0, 0, 2, 3, 1],
    bassFrets: [-1, 5, 0, 2],
    difficulty: 'beginner',
  },
  {
    id: 'Bm',
    symbol: 'Bm',
    root: 'B',
    quality: 'minor',
    name: { tr: 'Si Minör (Bare)', en: 'B Minor (Barre)' },
    frets: [-1, 2, 4, 4, 3, 2],
    fingers: [0, 1, 3, 4, 2, 1],
    bassFrets: [-1, 2, 4, 4],
    difficulty: 'intermediate',
  },
  {
    id: 'A7',
    symbol: 'A7',
    root: 'A',
    quality: 'seventh',
    name: { tr: 'La Dominant 7', en: 'A7' },
    frets: [-1, 0, 2, 0, 2, 0],
    fingers: [0, 0, 2, 0, 3, 0],
    bassFrets: [-1, 0, 2, 0],
    difficulty: 'beginner',
  },
  {
    id: 'D7',
    symbol: 'D7',
    root: 'D',
    quality: 'seventh',
    name: { tr: 'Re Dominant 7', en: 'D7' },
    frets: [-1, -1, 0, 2, 1, 2],
    fingers: [0, 0, 0, 2, 1, 3],
    bassFrets: [-1, 5, 0, 2],
    difficulty: 'beginner',
  },
  {
    id: 'E7',
    symbol: 'E7',
    root: 'E',
    quality: 'seventh',
    name: { tr: 'Mi Dominant 7', en: 'E7' },
    frets: [0, 2, 0, 1, 0, 0],
    fingers: [0, 2, 0, 1, 0, 0],
    bassFrets: [0, 2, 0, 1],
    difficulty: 'beginner',
  },
  {
    id: 'G7',
    symbol: 'G7',
    root: 'G',
    quality: 'seventh',
    name: { tr: 'Sol Dominant 7', en: 'G7' },
    frets: [3, 2, 0, 0, 0, 1],
    fingers: [3, 2, 0, 0, 0, 1],
    bassFrets: [3, 2, 0, 3],
    difficulty: 'beginner',
  },
  {
    id: 'C7',
    symbol: 'C7',
    root: 'C',
    quality: 'seventh',
    name: { tr: 'Do Dominant 7', en: 'C7' },
    frets: [-1, 3, 2, 3, 1, 0],
    fingers: [0, 3, 2, 4, 1, 0],
    bassFrets: [-1, 3, 2, 3],
    difficulty: 'intermediate',
  },
  // Power chords
  {
    id: 'E5',
    symbol: 'E5',
    root: 'E',
    quality: 'power',
    name: { tr: 'Mi Power Chord', en: 'E5 Power Chord' },
    frets: [0, 2, 2, -1, -1, -1],
    fingers: [0, 1, 2, 0, 0, 0],
    bassFrets: [0, 2, 2, -1],
    difficulty: 'beginner',
  },
  {
    id: 'A5',
    symbol: 'A5',
    root: 'A',
    quality: 'power',
    name: { tr: 'La Power Chord', en: 'A5 Power Chord' },
    frets: [-1, 0, 2, 2, -1, -1],
    fingers: [0, 0, 1, 2, 0, 0],
    bassFrets: [-1, 0, 2, 2],
    difficulty: 'beginner',
  },
  {
    id: 'G5',
    symbol: 'G5',
    root: 'G',
    quality: 'power',
    name: { tr: 'Sol Power Chord', en: 'G5 Power Chord' },
    frets: [3, 5, 5, -1, -1, -1],
    fingers: [1, 3, 4, 0, 0, 0],
    bassFrets: [3, 5, 5, -1],
    difficulty: 'intermediate',
  },
  // Extended & suspended chords
  {
    id: 'Cmaj7',
    symbol: 'Cmaj7',
    root: 'C',
    quality: 'extended',
    name: { tr: 'Do Majör 7', en: 'C Major 7' },
    frets: [-1, 3, 2, 0, 0, 0],
    fingers: [0, 3, 2, 0, 0, 0],
    bassFrets: [-1, 3, 2, 4],
    difficulty: 'intermediate',
  },
  {
    id: 'Am7',
    symbol: 'Am7',
    root: 'A',
    quality: 'extended',
    name: { tr: 'La Minör 7', en: 'A Minor 7' },
    frets: [-1, 0, 2, 0, 1, 0],
    fingers: [0, 0, 2, 0, 1, 0],
    bassFrets: [-1, 0, 2, 0],
    difficulty: 'beginner',
  },
  {
    id: 'Dm7',
    symbol: 'Dm7',
    root: 'D',
    quality: 'extended',
    name: { tr: 'Re Minör 7', en: 'D Minor 7' },
    frets: [-1, -1, 0, 2, 1, 1],
    fingers: [0, 0, 0, 2, 1, 1],
    bassFrets: [-1, 5, 3, 5],
    difficulty: 'intermediate',
  },
  {
    id: 'Gsus4',
    symbol: 'Gsus4',
    root: 'G',
    quality: 'extended',
    name: { tr: 'Sol Sus4', en: 'G Suspended 4' },
    frets: [3, 2, 0, 0, 1, 3],
    fingers: [3, 2, 0, 0, 1, 4],
    bassFrets: [3, 3, 0, 0],
    difficulty: 'intermediate',
  },
  {
    id: 'Dsus2',
    symbol: 'Dsus2',
    root: 'D',
    quality: 'extended',
    name: { tr: 'Re Sus2', en: 'D Suspended 2' },
    frets: [-1, -1, 0, 2, 3, 0],
    fingers: [0, 0, 0, 1, 3, 0],
    bassFrets: [-1, 5, 0, 4],
    difficulty: 'beginner',
  },
];

export function getChordById(id: string): ChordDefinition | undefined {
  return CHORDS.find((c) => c.id === id);
}

export function getChordFretsForStringCount(chord: ChordDefinition, stringCount: number): number[] {
  if (stringCount === 4) {
    return [...chord.bassFrets];
  }
  return [...chord.frets].slice(0, stringCount);
}

export function formatChordSymbol(chord: ChordDefinition, notation: NoteNotation): string {
  const rootLabel = formatNoteLabel(chord.root, notation);
  const suffix = chord.symbol.startsWith(chord.root)
    ? chord.symbol.slice(chord.root.length)
    : chord.quality === 'minor'
      ? 'm'
      : chord.quality === 'seventh'
        ? '7'
        : '';
  return `${rootLabel}${suffix}`;
}

import type { NoteNotation } from '../instruments/types';

export const NOTE_LETTERS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
export const NOTE_SOLFEGE = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'] as const;

export function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export function pitchClassFromMidi(midi: number): number {
  return ((midi % 12) + 12) % 12;
}

export function octaveFromMidi(midi: number): number {
  return Math.floor(midi / 12) - 1;
}

export function formatPitchClass(pitchClass: number, notation: NoteNotation): string {
  const pc = ((pitchClass % 12) + 12) % 12;
  return notation === 'solfege' ? NOTE_SOLFEGE[pc] : NOTE_LETTERS[pc];
}

export function formatNoteName(
  midi: number,
  notation: NoteNotation,
  includeOctave = false,
): string {
  const name = formatPitchClass(pitchClassFromMidi(midi), notation);
  return includeOctave ? `${name}${octaveFromMidi(midi)}` : name;
}

export function formatNoteLabel(letterName: string, notation: NoteNotation): string {
  const idx = NOTE_LETTERS.indexOf(letterName as (typeof NOTE_LETTERS)[number]);
  if (idx === -1) return letterName;
  return notation === 'solfege' ? NOTE_SOLFEGE[idx] : NOTE_LETTERS[idx];
}

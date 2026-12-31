import type { InstrumentDefinition, Language, NoteNotation } from '../instruments/types';
import { CHORDS, formatChordSymbol } from '../theory/chords';
import { formatNoteName, pitchClassFromMidi, formatPitchClass } from '../theory/notes';

export type QuizType = 'anatomy' | 'note' | 'chord' | 'ear';

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  type: QuizType;
  correctId: string;
  options: QuizOption[]; // empty for 3D anatomy click
  targetPartId?: string;
  targetPartLabel?: string;
  noteMarker?: { stringIndex: number; fret: number };
  chordId?: string;
  earChordId?: string;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function generateQuizRound(
  type: QuizType,
  instrument: InstrumentDefinition,
  lang: Language,
  notation: NoteNotation,
  count = 5,
): QuizQuestion[] {
  const questions: QuizQuestion[] = [];

  if (type === 'anatomy') {
    const pool = shuffle(instrument.parts).slice(0, Math.min(count, instrument.parts.length));
    pool.forEach((part, idx) => {
      questions.push({
        id: `anat-${idx}-${part.id}`,
        type: 'anatomy',
        correctId: part.id,
        options: [],
        targetPartId: part.id,
        targetPartLabel: part.name[lang],
      });
    });
    return questions;
  }

  if (type === 'note') {
    for (let i = 0; i < count; i++) {
      const str = pickRandom(instrument.strings);
      const fret = Math.floor(Math.random() * 8); // frets 0..7 for beginner-friendly recognition
      const midi = str.midi + fret;
      const correctPc = pitchClassFromMidi(midi);
      const distractors = new Set<number>([correctPc]);
      while (distractors.size < 4) {
        distractors.add(Math.floor(Math.random() * 12));
      }
      const options = shuffle(Array.from(distractors)).map((pc) => ({
        id: String(pc),
        label: formatPitchClass(pc, notation),
      }));

      questions.push({
        id: `note-${i}-${str.index}-${fret}`,
        type: 'note',
        correctId: String(correctPc),
        options,
        noteMarker: { stringIndex: str.index, fret },
      });
    }
    // Keep helper referenced for exact label readability if needed
    void formatNoteName;
    return questions;
  }

  if (type === 'chord') {
    const pool = shuffle(CHORDS.filter((c) => c.difficulty === 'beginner'));
    const selected = pool.slice(0, Math.min(count, pool.length));
    selected.forEach((chord, idx) => {
      const others = shuffle(CHORDS.filter((c) => c.id !== chord.id)).slice(0, 3);
      const options = shuffle([chord, ...others]).map((c) => ({
        id: c.id,
        label: `${formatChordSymbol(c, notation)} — ${c.name[lang]}`,
      }));
      questions.push({
        id: `chord-${idx}-${chord.id}`,
        type: 'chord',
        correctId: chord.id,
        options,
        chordId: chord.id,
      });
    });
    return questions;
  }

  // ear training: Major vs Minor
  const earPool = CHORDS.filter((c) => c.quality === 'major' || c.quality === 'minor');
  for (let i = 0; i < count; i++) {
    const chord = pickRandom(earPool);
    questions.push({
      id: `ear-${i}-${chord.id}`,
      type: 'ear',
      correctId: chord.quality,
      earChordId: chord.id,
      options: [
        { id: 'major', label: lang === 'tr' ? 'Majör (Parlak / Neşeli)' : 'Major (Bright / Happy)' },
        { id: 'minor', label: lang === 'tr' ? 'Minör (Duygusal / Hüzünlü)' : 'Minor (Warm / Sad)' },
      ],
    });
  }
  return questions;
}

import type { InstrumentDefinition, LocalizedText } from '../instruments/types';
import { pitchClassFromMidi } from './notes';

export type ScaleId =
  | 'major'
  | 'minor'
  | 'major-pentatonic'
  | 'minor-pentatonic'
  | 'blues'
  | 'dorian'
  | 'phrygian'
  | 'mixolydian';

export interface ScaleDefinition {
  id: ScaleId;
  name: LocalizedText;
  description: LocalizedText;
  intervals: number[]; // semitones from root
}

export interface FretboardPosition {
  stringIndex: number;
  fret: number;
  midi: number;
  isRoot: boolean;
}

export const SCALES: ScaleDefinition[] = [
  {
    id: 'major',
    name: { tr: 'Majör (Ionian)', en: 'Major (Ionian)' },
    description: {
      tr: 'Parlak, neşeli ve batı müziğinin temel referans gamıdır.',
      en: 'Bright, uplifting foundational scale of Western music.',
    },
    intervals: [0, 2, 4, 5, 7, 9, 11],
  },
  {
    id: 'minor',
    name: { tr: 'Doğal Minör (Aeolian)', en: 'Natural Minor (Aeolian)' },
    description: {
      tr: 'Daha duygusal, melankolik ve derin bir karaktere sahiptir.',
      en: 'Emotional, reflective, and expressive minor tonality.',
    },
    intervals: [0, 2, 3, 5, 7, 8, 10],
  },
  {
    id: 'major-pentatonic',
    name: { tr: 'Majör Pentatonik', en: 'Major Pentatonic' },
    description: {
      tr: '5 notalı açık ve melodik gam; pop, folk ve country sololarında sık kullanılır.',
      en: 'Five-note bright melodic scale used widely in pop, folk, and country.',
    },
    intervals: [0, 2, 4, 7, 9],
  },
  {
    id: 'minor-pentatonic',
    name: { tr: 'Minör Pentatonik', en: 'Minor Pentatonic' },
    description: {
      tr: 'Gitaristlerin ilk öğrendiği solo gamıdır; rock ve blues için vazgeçilmezdir.',
      en: 'The go-to beginner soloing scale across rock, pop, and blues.',
    },
    intervals: [0, 3, 5, 7, 10],
  },
  {
    id: 'blues',
    name: { tr: 'Blues Gamı', en: 'Blues Scale' },
    description: {
      tr: 'Minör pentatoniğe eklenen “blue note” (b5) ile karakteristik gerginlik katar.',
      en: 'Adds the expressive “blue note” (b5) to minor pentatonic for grit and feel.',
    },
    intervals: [0, 3, 5, 6, 7, 10],
  },
  {
    id: 'dorian',
    name: { tr: 'Dorian Modu', en: 'Dorian Mode' },
    description: {
      tr: 'Minöre göre daha parlak 6. dereceye sahiptir; caz, funk ve rock doğaçlamalarında favoridir.',
      en: 'Minor flavor with a bright raised 6th; a staple in jazz, funk, and rock.',
    },
    intervals: [0, 2, 3, 5, 7, 9, 10],
  },
  {
    id: 'phrygian',
    name: { tr: 'Phrygian Modu', en: 'Phrygian Mode' },
    description: {
      tr: 'Bemol 2. derecesiyle İspanyol, flamenko ve metal müziğine özgü karanlık gerilim verir.',
      en: 'Flat 2nd interval creates a dramatic Spanish, flamenco, and metal tension.',
    },
    intervals: [0, 1, 3, 5, 7, 8, 10],
  },
  {
    id: 'mixolydian',
    name: { tr: 'Mixolydian Modu', en: 'Mixolydian Mode' },
    description: {
      tr: 'Majöre eklenen bemol 7. dereceyle blues-rock ve dominant 7’li akorların doğal sesidir.',
      en: 'Major scale with a flat 7th; the classic sound over dominant 7th and blues-rock vamps.',
    },
    intervals: [0, 2, 4, 5, 7, 9, 10],
  },
];

export function getScaleById(id: ScaleId): ScaleDefinition | undefined {
  return SCALES.find((s) => s.id === id);
}

export function getScalePositions(
  instrument: InstrumentDefinition,
  rootPitchClass: number,
  scaleId: ScaleId,
  maxFret = 12,
): FretboardPosition[] {
  const scale = getScaleById(scaleId);
  if (!scale) return [];

  const rootPc = ((rootPitchClass % 12) + 12) % 12;
  const pitchSet = new Set(scale.intervals.map((i) => (rootPc + i) % 12));
  const limit = Math.min(maxFret, instrument.fretCount);
  const positions: FretboardPosition[] = [];

  for (const str of instrument.strings) {
    for (let fret = 0; fret <= limit; fret++) {
      const midi = str.midi + fret;
      const pc = pitchClassFromMidi(midi);
      if (pitchSet.has(pc)) {
        positions.push({
          stringIndex: str.index,
          fret,
          midi,
          isRoot: pc === rootPc,
        });
      }
    }
  }

  return positions;
}

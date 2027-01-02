import type { InstrumentId } from '../../instruments/types';

export type OtherInstrumentId = 'saz' | 'oud' | 'piano' | 'ney' | 'clarinet';
export type OtherLessonLevel = 'beginner' | 'intermediate' | 'advanced';

export interface OtherLessonDemoNote {
  label: string;
  midi: number;
  durationSec: number;
}

export interface OtherLessonQuiz {
  question: { tr: string; en: string };
  options: { tr: string[]; en: string[] };
  correctIndex: number;
}

export interface OtherInstrumentLesson {
  id: string;
  instrumentId: OtherInstrumentId;
  order: number;
  level: OtherLessonLevel;
  title: { tr: string; en: string };
  goal: { tr: string; en: string };
  summary: { tr: string; en: string };
  steps: { tr: string[]; en: string[] };
  tip: { tr: string; en: string };
  focusPartId?: string;
  demoLabel: { tr: string; en: string };
  demoNotes: OtherLessonDemoNote[];
  demoGapMs?: number;
  quiz?: OtherLessonQuiz;
}

export const OTHER_INSTRUMENT_IDS: OtherInstrumentId[] = [
  'saz',
  'oud',
  'piano',
  'ney',
  'clarinet',
];

export function isOtherInstrument(id: InstrumentId): id is OtherInstrumentId {
  return (OTHER_INSTRUMENT_IDS as string[]).includes(id);
}

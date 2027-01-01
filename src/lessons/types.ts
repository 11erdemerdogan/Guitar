import type { InstrumentId, LocalizedText } from '../instruments/types';
import type { ScaleId } from '../theory/scales';

export type LessonLevel = 'beginner' | 'intermediate' | 'advanced';

export interface CommonMistake {
  problem: LocalizedText;
  fix: LocalizedText;
}

export interface PracticeChallenge {
  type: 'note' | 'part';
  prompt: LocalizedText;
  hint?: LocalizedText;
  /** Required string index (0 = lowest/thickest) for 'note' challenge */
  targetStringIndex?: number;
  /** Required fret number (0 = open) for 'note' challenge */
  targetFret?: number;
  /** Required anatomy part ID for 'part' challenge */
  targetPartId?: string;
}

export interface LessonQuizQuestion {
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface LessonDrill {
  label: LocalizedText;
  targetReps: number;
  bpm: number;
}

export interface StrumBeat {
  label: string;        // e.g. '1', '&', '2'
  direction: 'down' | 'up' | 'rest';
  accent?: boolean;
}

export interface TabColumn {
  /** Fret per string index (0=low E, 5=high E); undefined/null = empty */
  frets: Array<number | null>;
  label?: string;
}

export interface LessonSource {
  label: string;
  url: string;
}

export interface PracticeScheduleItem {
  task: LocalizedText;
  minutes: number;
}

export interface LessonSection {
  heading: LocalizedText;
  content: LocalizedText;
}

export interface ComparisonTable {
  headers: LocalizedText[];
  rows: LocalizedText[][];
}

export interface LessonStep {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  /** Structured multi-paragraph handbook sections for textbook-grade depth */
  sections?: LessonSection[];
  /** Optional structured comparison table (e.g. tonewoods, pickups, modes, chord functions) */
  comparisonTable?: ComparisonTable;
  /** Checkable mastery criteria for the step */
  checklist?: LocalizedText[];
  tip?: LocalizedText;
  goal?: LocalizedText;
  /** Interval formula or harmonic explanation shown in Hatalar & Teori tab */
  theory?: {
    formula: string;
    explanation: LocalizedText;
  };
  /** Troubleshooting common mistakes shown in Hatalar & Teori tab */
  mistakes?: CommonMistake[];
  /** Instrument-specific technique guidance */
  instrumentNotes?: Partial<Record<InstrumentId, LocalizedText>>;
  /** Interactive "Sıra Sende" 3D verification task */
  challenge?: PracticeChallenge;
  /** Practice drill with rep counter */
  drill?: LessonDrill;
  /** JustinGuitar-style 60-second chord switching challenge */
  oneMinuteChange?: {
    chordA: string;
    chordB: string;
    targetChanges: number;
  };
  /** Strumming pattern shown in the bottom bar */
  strumPattern?: StrumBeat[];
  /** Interactive TAB strip columns shown in the bottom bar */
  tabColumns?: TabColumn[];
  focusPartId?: string;
  explodeAmount?: number;
  chordId?: string;
  scale?: { rootPc: number; scaleId: ScaleId };
  demoProgression?: string[];
  demoArpeggio?: { chordId: string; pattern: number[] };
  defaultBpm?: number;
}

export interface LessonDefinition {
  id: string;
  number: number;
  level: LessonLevel;
  title: LocalizedText;
  summary: LocalizedText;
  durationMinutes: number;
  sources?: LessonSource[];
  practiceSchedule?: PracticeScheduleItem[];
  steps: LessonStep[];
  quiz: LessonQuizQuestion[];
}

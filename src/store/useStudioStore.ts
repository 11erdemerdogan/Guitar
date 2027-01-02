import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  InstrumentId,
  Language,
  NoteNotation,
  StudioMode,
} from '../instruments/types';
import type { ScaleId } from '../theory/scales';
import type { QuizType } from '../quiz/quizGenerator';

export interface ActiveMarker {
  stringIndex: number;
  fret: number;
  label?: string;
  isRoot?: boolean;
  color?: string;
}

interface StudioState {
  // Core selections
  instrumentId: InstrumentId;
  mode: StudioMode;
  language: Language;
  notation: NoteNotation;
  theme: 'dark' | 'light';
  muted: boolean;
  volume: number;

  // 3D state
  explodeAmount: number;
  selectedPartId: string | null;
  hoveredPartId: string | null;
  cameraResetNonce: number;

  // Play & Theory state
  activeChordId: string | null;
  activeScale: { rootPc: number; scaleId: ScaleId } | null;
  lastPlayedNote: { stringIndex: number; fret: number; midi: number } | null;
  highlightMarkers: ActiveMarker[];

  // Progress persisted to localStorage
  completedLessons: string[];
  masteredLessons: string[];
  journeyCompletedMissions: string[];
  journeyXp: number;
  quizBestScores: Partial<Record<QuizType, number>>;

  // Actions
  setInstrumentId: (id: InstrumentId) => void;
  setMode: (mode: StudioMode) => void;
  setLanguage: (lang: Language) => void;
  setNotation: (notation: NoteNotation) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  setMuted: (muted: boolean) => void;
  setVolume: (volume: number) => void;

  setExplodeAmount: (amount: number) => void;
  setSelectedPartId: (id: string | null) => void;
  setHoveredPartId: (id: string | null) => void;
  triggerCameraReset: () => void;

  setActiveChordId: (id: string | null) => void;
  setActiveScale: (scale: { rootPc: number; scaleId: ScaleId } | null) => void;
  setLastPlayedNote: (note: { stringIndex: number; fret: number; midi: number } | null) => void;
  setHighlightMarkers: (markers: ActiveMarker[]) => void;

  markLessonCompleted: (lessonId: string) => void;
  markLessonMastered: (lessonId: string) => void;
  completeJourneyMission: (missionId: string, xp: number) => void;
  recordQuizScore: (type: QuizType, score: number) => void;
}

export const useStudioStore = create<StudioState>()(
  persist(
    (set) => ({
      instrumentId: 'classical',
      mode: 'lessons',
      language: 'tr',
      notation: 'solfege',
      theme: 'dark',
      muted: false,
      volume: 0.78,

      explodeAmount: 0,
      selectedPartId: null,
      hoveredPartId: null,
      cameraResetNonce: 0,

      activeChordId: null,
      activeScale: null,
      lastPlayedNote: null,
      highlightMarkers: [],

      completedLessons: [],
      masteredLessons: [],
      journeyCompletedMissions: [],
      journeyXp: 0,
      quizBestScores: {},

      setInstrumentId: (instrumentId) =>
        set({
          instrumentId,
          selectedPartId: null,
          hoveredPartId: null,
          lastPlayedNote: null,
          explodeAmount: 0,
          activeChordId: null,
          activeScale: null,
          highlightMarkers: [],
        }),
      setMode: (mode) =>
        set((state) => ({
          mode,
          explodeAmount: mode === 'explore' ? state.explodeAmount : 0,
          selectedPartId: mode === 'explore' ? state.selectedPartId : null,
          highlightMarkers: mode === 'quiz' ? [] : state.highlightMarkers,
        })),
      setLanguage: (language) => set({ language }),
      setNotation: (notation) => set({ notation }),
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      setMuted: (muted) => set({ muted }),
      setVolume: (volume) => set({ volume: Math.max(0, Math.min(1, volume)) }),

      setExplodeAmount: (explodeAmount) =>
        set({ explodeAmount: Math.max(0, Math.min(1, explodeAmount)) }),
      setSelectedPartId: (selectedPartId) => set({ selectedPartId }),
      setHoveredPartId: (hoveredPartId) => set({ hoveredPartId }),
      triggerCameraReset: () =>
        set((state) => ({ cameraResetNonce: state.cameraResetNonce + 1 })),

      setActiveChordId: (activeChordId) =>
        set({ activeChordId, activeScale: null }),
      setActiveScale: (activeScale) =>
        set({ activeScale, activeChordId: null }),
      setLastPlayedNote: (lastPlayedNote) => set({ lastPlayedNote }),
      setHighlightMarkers: (highlightMarkers) => set({ highlightMarkers }),

      markLessonCompleted: (lessonId) =>
        set((state) => ({
          completedLessons: state.completedLessons.includes(lessonId)
            ? state.completedLessons
            : [...state.completedLessons, lessonId],
        })),
      markLessonMastered: (lessonId) =>
        set((state) => ({
          completedLessons: state.completedLessons.includes(lessonId)
            ? state.completedLessons
            : [...state.completedLessons, lessonId],
          masteredLessons: state.masteredLessons.includes(lessonId)
            ? state.masteredLessons
            : [...state.masteredLessons, lessonId],
        })),
      completeJourneyMission: (missionId, xp) =>
        set((state) => {
          if (state.journeyCompletedMissions.includes(missionId)) {
            return state;
          }
          return {
            journeyCompletedMissions: [...state.journeyCompletedMissions, missionId],
            journeyXp: state.journeyXp + xp,
          };
        }),
      recordQuizScore: (type, score) =>
        set((state) => ({
          quizBestScores: {
            ...state.quizBestScores,
            [type]: Math.max(state.quizBestScores[type] ?? 0, score),
          },
        })),
    }),
    {
      name: 'guitar-3d-studio-v1',
      partialize: (state) => ({
        language: state.language,
        notation: state.notation,
        theme: state.theme,
        volume: state.volume,
        completedLessons: state.completedLessons,
        masteredLessons: state.masteredLessons,
        journeyCompletedMissions: state.journeyCompletedMissions,
        journeyXp: state.journeyXp,
        quizBestScores: state.quizBestScores,
      }),
    },
  ),
);

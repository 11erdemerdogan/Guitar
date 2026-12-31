import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Play,
  Square,
} from 'lucide-react';
import { LESSONS, type LessonDefinition } from '../lessons/lessons';
import { getInstrument } from '../instruments/registry';
import { useStudioStore } from '../store/useStudioStore';
import { getTranslations } from '../i18n/translations';
import { CHORDS, getChordFretsForStringCount } from '../theory/chords';
import { getScalePositions } from '../theory/scales';
import { audioEngine } from '../audio/audioEngine';

export function LessonsPanel() {
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [playingDemo, setPlayingDemo] = useState(false);
  const demoTimersRef = useRef<number[]>([]);

  const instrumentId = useStudioStore((s) => s.instrumentId);
  const language = useStudioStore((s) => s.language);
  const completedLessons = useStudioStore((s) => s.completedLessons);

  const setExplodeAmount = useStudioStore((s) => s.setExplodeAmount);
  const setSelectedPartId = useStudioStore((s) => s.setSelectedPartId);
  const setActiveChordId = useStudioStore((s) => s.setActiveChordId);
  const setActiveScale = useStudioStore((s) => s.setActiveScale);
  const markLessonCompleted = useStudioStore((s) => s.markLessonCompleted);

  const t = getTranslations(language);
  const instrument = getInstrument(instrumentId);
  const activeLesson: LessonDefinition | null =
    LESSONS.find((l) => l.id === activeLessonId) ?? null;
  const activeStep = activeLesson?.steps[stepIndex] ?? null;

  const stopDemo = () => {
    demoTimersRef.current.forEach((id) => window.clearTimeout(id));
    demoTimersRef.current = [];
    audioEngine.stopScheduled();
    setPlayingDemo(false);
  };

  useEffect(() => {
    return () => stopDemo();
  }, []);

  // Apply 3D scene cues for the current step
  useEffect(() => {
    if (!activeStep) return;
    stopDemo();
    setExplodeAmount(activeStep.explodeAmount ?? 0);
    setSelectedPartId(activeStep.focusPartId ?? null);
    if (activeStep.chordId) {
      setActiveChordId(activeStep.chordId);
    } else if (activeStep.scale) {
      setActiveScale(activeStep.scale);
    } else {
      setActiveChordId(null);
      setActiveScale(null);
    }
  }, [activeStep, setExplodeAmount, setSelectedPartId, setActiveChordId, setActiveScale]);

  const handlePlayStepDemo = () => {
    if (!activeStep) return;
    if (playingDemo) {
      stopDemo();
      return;
    }

    if (activeStep.demoProgression && activeStep.demoProgression.length > 0) {
      setPlayingDemo(true);
      activeStep.demoProgression.forEach((chordId, idx) => {
        const timer = window.setTimeout(() => {
          const chord = CHORDS.find((c) => c.id === chordId);
          if (!chord) return;
          setActiveChordId(chordId);
          const frets = getChordFretsForStringCount(chord, instrument.strings.length);
          audioEngine.strumChord(instrument, frets, 45, 0.85);
          if (idx === activeStep.demoProgression!.length - 1) {
            const doneTimer = window.setTimeout(() => setPlayingDemo(false), 1200);
            demoTimersRef.current.push(doneTimer);
          }
        }, idx * 1400);
        demoTimersRef.current.push(timer);
      });
      return;
    }

    if (activeStep.chordId) {
      const chord = CHORDS.find((c) => c.id === activeStep.chordId);
      if (chord) {
        const frets = getChordFretsForStringCount(chord, instrument.strings.length);
        audioEngine.strumChord(instrument, frets, 42, 0.85);
      }
      return;
    }

    if (activeStep.scale) {
      const positions = getScalePositions(
        instrument,
        activeStep.scale.rootPc,
        activeStep.scale.scaleId,
        7,
      );
      const seen = new Set<number>();
      const seq = positions
        .sort((a, b) => a.midi - b.midi)
        .filter((p) => {
          if (seen.has(p.midi)) return false;
          seen.add(p.midi);
          return true;
        })
        .slice(0, 8);
      audioEngine.playSequence(instrument, seq, 250);
    }
  };

  if (!activeLesson || !activeStep) {
    const pct = Math.round((completedLessons.length / LESSONS.length) * 100);
    return (
      <aside className="pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-6rem)] w-full max-w-[330px] flex-col gap-3 overflow-y-auto rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">{t.lessons.title}</h2>
          <span className="font-mono text-xs text-amber-300">
            {completedLessons.length}/{LESSONS.length}
          </span>
        </div>

        {/* Progress bar */}
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-amber-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex flex-col gap-2">
          {LESSONS.map((lesson) => {
            const done = completedLessons.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => {
                  setActiveLessonId(lesson.id);
                  setStepIndex(0);
                }}
                className="flex flex-col gap-1 rounded-xl bg-white/[0.04] p-3 text-left ring-1 ring-white/[0.06] transition hover:bg-white/[0.09] hover:ring-amber-400/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white">
                    {lesson.number}. {lesson.title[language]}
                  </span>
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <span className="flex items-center gap-1 text-[10px] text-slate-400">
                      <Clock className="h-3 w-3" />
                      {lesson.durationMinutes}m
                    </span>
                  )}
                </div>
                <p className="text-[11px] leading-relaxed text-slate-400">
                  {lesson.summary[language]}
                </p>
              </button>
            );
          })}
        </div>
      </aside>
    );
  }

  const isLastStep = stepIndex === activeLesson.steps.length - 1;
  const isCompleted = completedLessons.includes(activeLesson.id);

  return (
    <aside className="pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-6rem)] w-full max-w-[330px] flex-col gap-3.5 overflow-y-auto rounded-2xl p-4">
      <button
        type="button"
        onClick={() => {
          stopDemo();
          setActiveLessonId(null);
        }}
        className="flex w-fit items-center gap-1 text-xs text-slate-400 transition hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {t.lessons.backToList}
      </button>

      <div>
        <div className="flex items-center justify-between text-[11px] text-amber-300">
          <span>
            {t.lessons.stepOf} {stepIndex + 1} / {activeLesson.steps.length}
          </span>
          {isCompleted && (
            <span className="flex items-center gap-1 text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t.lessons.completed}
            </span>
          )}
        </div>
        <h2 className="mt-1 text-sm font-semibold text-white">{activeStep.title[language]}</h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-300">{activeStep.body[language]}</p>
      </div>

      {(activeStep.chordId || activeStep.scale || activeStep.demoProgression) && (
        <button
          type="button"
          onClick={handlePlayStepDemo}
          className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
            playingDemo
              ? 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/40 hover:bg-rose-500/30'
              : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
          }`}
        >
          {playingDemo ? (
            <>
              <Square className="h-3.5 w-3.5 fill-current" />
              {t.lessons.stopDemo}
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              {t.lessons.playDemo}
            </>
          )}
        </button>
      )}

      <div className="flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          disabled={stepIndex === 0}
          onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
          className="flex items-center gap-1 rounded-xl bg-white/[0.06] px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/15 disabled:opacity-35"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          {t.lessons.prevStep}
        </button>

        {isLastStep ? (
          <button
            type="button"
            onClick={() => {
              markLessonCompleted(activeLesson.id);
              stopDemo();
              setActiveLessonId(null);
            }}
            className="flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {t.lessons.markComplete}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setStepIndex((i) => Math.min(activeLesson.steps.length - 1, i + 1))}
            className="flex items-center gap-1 rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/25"
          >
            {t.lessons.nextStep}
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </aside>
  );
}

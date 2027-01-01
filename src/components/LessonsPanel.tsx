import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lightbulb,
  Play,
  Repeat,
  Square,
  Target,
} from 'lucide-react';
import {
  LESSONS,
  type LessonDefinition,
  type LessonLevel,
} from '../lessons/lessons';
import { getInstrument } from '../instruments/registry';
import { useStudioStore } from '../store/useStudioStore';
import { getTranslations } from '../i18n/translations';
import { CHORDS, getChordFretsForStringCount } from '../theory/chords';
import { getScalePositions } from '../theory/scales';
import { audioEngine } from '../audio/audioEngine';

type LevelFilter = 'all' | LessonLevel;

const LEVEL_STYLES: Record<LessonLevel, string> = {
  beginner: 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30',
  intermediate: 'bg-amber-500/15 text-amber-300 ring-amber-400/30',
  advanced: 'bg-violet-500/15 text-violet-300 ring-violet-400/30',
};

export function LessonsPanel() {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [playingDemo, setPlayingDemo] = useState(false);
  const [bpm, setBpm] = useState(76);
  const [loopEnabled, setLoopEnabled] = useState(false);

  const demoTimersRef = useRef<number[]>([]);
  const playingRef = useRef(false);
  const loopRef = useRef(false);
  loopRef.current = loopEnabled;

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
    playingRef.current = false;
    demoTimersRef.current.forEach((id) => window.clearTimeout(id));
    demoTimersRef.current = [];
    audioEngine.stopScheduled();
    setPlayingDemo(false);
  };

  useEffect(() => {
    return () => stopDemo();
  }, []);

  // Apply 3D scene cues & default tempo for the current step
  useEffect(() => {
    if (!activeStep) return;
    stopDemo();
    if (activeStep.defaultBpm) {
      setBpm(activeStep.defaultBpm);
    }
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

  const scheduleProgression = (progression: string[], currentBpm: number) => {
    const beatMs = Math.max(450, Math.round((60 / currentBpm) * 1000 * 2)); // 2 beats per chord
    progression.forEach((chordId, idx) => {
      const timer = window.setTimeout(() => {
        if (!playingRef.current) return;
        const chord = CHORDS.find((c) => c.id === chordId);
        if (!chord) return;
        setActiveChordId(chordId);
        const frets = getChordFretsForStringCount(chord, instrument.strings.length);
        audioEngine.strumChord(instrument, frets, 45, 0.85);
      }, idx * beatMs);
      demoTimersRef.current.push(timer);
    });

    const endTimer = window.setTimeout(() => {
      if (!playingRef.current) return;
      if (loopRef.current) {
        scheduleProgression(progression, currentBpm);
      } else {
        setPlayingDemo(false);
        playingRef.current = false;
      }
    }, progression.length * beatMs);
    demoTimersRef.current.push(endTimer);
  };

  const scheduleArpeggio = (chordId: string, pattern: number[], currentBpm: number) => {
    const chord = CHORDS.find((c) => c.id === chordId);
    if (!chord) return;
    setActiveChordId(chordId);
    const frets = getChordFretsForStringCount(chord, instrument.strings.length);
    const stepMs = Math.max(150, Math.round((60 / currentBpm) * 1000 * 0.5)); // eighth-note feel

    pattern.forEach((rawStrIdx, idx) => {
      const timer = window.setTimeout(() => {
        if (!playingRef.current) return;
        const strIdx = Math.min(rawStrIdx, instrument.strings.length - 1);
        const fret = frets[strIdx];
        if (fret >= 0) {
          audioEngine.playNote(instrument, strIdx, fret, 0.86);
        }
      }, idx * stepMs);
      demoTimersRef.current.push(timer);
    });

    const endTimer = window.setTimeout(() => {
      if (!playingRef.current) return;
      if (loopRef.current) {
        scheduleArpeggio(chordId, pattern, currentBpm);
      } else {
        setPlayingDemo(false);
        playingRef.current = false;
      }
    }, pattern.length * stepMs + 120);
    demoTimersRef.current.push(endTimer);
  };

  const handlePlayStepDemo = () => {
    if (!activeStep) return;
    if (playingDemo) {
      stopDemo();
      return;
    }

    if (activeStep.demoProgression && activeStep.demoProgression.length > 0) {
      playingRef.current = true;
      setPlayingDemo(true);
      scheduleProgression(activeStep.demoProgression, bpm);
      return;
    }

    if (activeStep.demoArpeggio) {
      playingRef.current = true;
      setPlayingDemo(true);
      scheduleArpeggio(activeStep.demoArpeggio.chordId, activeStep.demoArpeggio.pattern, bpm);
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

  const levelLabel = (lvl: LessonLevel): string => {
    if (lvl === 'beginner') return t.lessons.levelBeginner;
    if (lvl === 'intermediate') return t.lessons.levelIntermediate;
    return t.lessons.levelAdvanced;
  };

  // ── LESSON CATALOG VIEW ────────────────────────────────────────────────
  if (!activeLesson || !activeStep) {
    const pct = Math.round((completedLessons.length / LESSONS.length) * 100);
    const filteredLessons =
      levelFilter === 'all'
        ? LESSONS
        : LESSONS.filter((l) => l.level === levelFilter);

    const tabs: Array<{ id: LevelFilter; label: string }> = [
      { id: 'all', label: t.lessons.levelAll },
      { id: 'beginner', label: t.lessons.levelBeginner },
      { id: 'intermediate', label: t.lessons.levelIntermediate },
      { id: 'advanced', label: t.lessons.levelAdvanced },
    ];

    return (
      <aside className="pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-6rem)] w-full max-w-[340px] flex-col gap-3 overflow-y-auto rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">{t.lessons.title}</h2>
          <span className="font-mono text-xs text-amber-300">
            {completedLessons.length}/{LESSONS.length}
          </span>
        </div>

        {/* Overall progress bar */}
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-amber-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Level filter tabs */}
        <div className="grid grid-cols-4 gap-1 rounded-xl bg-white/[0.04] p-1">
          {tabs.map((tab) => {
            const active = levelFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLevelFilter(tab.id)}
                className={`rounded-lg py-1.5 text-[11px] font-medium transition ${
                  active
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Per-level mini counters */}
        {levelFilter !== 'all' && (
          <div className="flex items-center justify-between px-0.5 text-[11px] text-slate-400">
            <span>{levelLabel(levelFilter)}</span>
            <span className="font-mono text-amber-300">
              {filteredLessons.filter((l) => completedLessons.includes(l.id)).length}/
              {filteredLessons.length}
            </span>
          </div>
        )}

        <div className="flex flex-col gap-2">
          {filteredLessons.map((lesson) => {
            const done = completedLessons.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => {
                  setActiveLessonId(lesson.id);
                  setStepIndex(0);
                }}
                className="flex flex-col gap-1.5 rounded-xl bg-white/[0.04] p-3 text-left ring-1 ring-white/[0.06] transition hover:bg-white/[0.09] hover:ring-amber-400/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white">
                    {lesson.number}. {lesson.title[language]}
                  </span>
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <span className="flex shrink-0 items-center gap-1 text-[10px] text-slate-400">
                      <Clock className="h-3 w-3" />
                      {lesson.durationMinutes}m
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-medium ring-1 ${LEVEL_STYLES[lesson.level]}`}
                  >
                    {levelLabel(lesson.level)}
                  </span>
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

  // ── ACTIVE LESSON STEP VIEW ────────────────────────────────────────────
  const isLastStep = stepIndex === activeLesson.steps.length - 1;
  const isCompleted = completedLessons.includes(activeLesson.id);
  const hasLoopableDemo = !!(activeStep.demoProgression?.length || activeStep.demoArpeggio);
  const hasPlayableDemo = !!(
    activeStep.chordId ||
    activeStep.scale ||
    hasLoopableDemo
  );

  return (
    <aside className="pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-6rem)] w-full max-w-[340px] flex-col gap-3.5 overflow-y-auto rounded-2xl p-4">
      <div className="flex items-center justify-between gap-2">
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
        <span
          className={`rounded-md px-1.5 py-0.5 text-[10px] font-medium ring-1 ${LEVEL_STYLES[activeLesson.level]}`}
        >
          {levelLabel(activeLesson.level)}
        </span>
      </div>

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

      {/* Practice Goal */}
      {activeStep.goal && (
        <div className="flex items-start gap-2 rounded-xl bg-emerald-500/10 p-2.5 text-[11px] text-emerald-200 ring-1 ring-emerald-400/25">
          <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <span>
            <strong>{t.lessons.goal}:</strong> {activeStep.goal[language]}
          </span>
        </div>
      )}

      {/* Instructor Tip */}
      {activeStep.tip && (
        <div className="flex items-start gap-2 rounded-xl bg-amber-500/10 p-2.5 text-[11px] text-amber-200 ring-1 ring-amber-400/25">
          <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
          <span>
            <strong>{t.lessons.tip}:</strong> {activeStep.tip[language]}
          </span>
        </div>
      )}

      {/* Tempo & Loop controls for progression / arpeggio demos */}
      {hasLoopableDemo && (
        <div className="rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/[0.07]">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="text-slate-300">{t.lessons.tempoBpm}</span>
            <span className="font-mono text-[11px] font-semibold text-amber-300">
              {bpm} BPM
            </span>
          </div>
          <input
            type="range"
            min={50}
            max={130}
            step={2}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="studio-slider w-full"
            aria-label={t.lessons.tempoBpm}
          />
          <button
            type="button"
            onClick={() => setLoopEnabled((v) => !v)}
            className={`mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-medium transition ${
              loopEnabled
                ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/40'
                : 'bg-white/[0.05] text-slate-400 hover:text-white'
            }`}
          >
            <Repeat className="h-3.5 w-3.5" />
            {loopEnabled ? t.lessons.loopOn : t.lessons.loopOff}
          </button>
        </div>
      )}

      {hasPlayableDemo && (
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

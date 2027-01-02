import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crosshair,
  Lightbulb,
  Maximize2,
  Minimize2,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { LESSONS, type LessonDefinition, type LessonLevel } from '../lessons/lessons';
import { getInstrument } from '../instruments/registry';
import { useStudioStore } from '../store/useStudioStore';
import { getTranslations } from '../i18n/translations';
import { CHORDS, getChordFretsForStringCount } from '../theory/chords';
import { getScalePositions } from '../theory/scales';
import { audioEngine } from '../audio/audioEngine';
import { ChordDiagram2D } from './ChordDiagram2D';
import { LessonBottomBar } from './LessonBottomBar';
import { OneMinuteTimer } from './OneMinuteTimer';
import { Lesson1Studio } from './lesson1/Lesson1Studio';
import { FirstChapterJourney } from './journey/FirstChapterJourney';
import { OtherInstrumentLessons } from './OtherInstrumentLessons';
import { isOtherInstrument } from '../lessons/otherInstruments';

type LevelFilter = 'all' | LessonLevel;
type StepTab = 'learn' | 'theory' | 'quiz';

const LEVEL_STYLES: Record<LessonLevel, string> = {
  beginner: 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/30',
  intermediate: 'bg-amber-500/15 text-amber-300 ring-amber-400/30',
  advanced: 'bg-violet-500/15 text-violet-300 ring-violet-400/30',
};

interface LessonsPanelProps {
  onLessonPartChallengeChange: (cb: ((partId: string) => void) | null) => void;
}

export function LessonsPanel({ onLessonPartChallengeChange }: LessonsPanelProps) {
  const [showJourney, setShowJourney] = useState(true);
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [stepTab, setStepTab] = useState<StepTab>('learn');

  const [playingDemo, setPlayingDemo] = useState(false);
  const [activeBeatIndex, setActiveBeatIndex] = useState(-1);
  const [bpm, setBpm] = useState(76);
  const [loopEnabled, setLoopEnabled] = useState(false);

  // Drill rep counter per step
  const [repCount, setRepCount] = useState(0);
  // "Sıra Sende" feedback
  const [challengeStatus, setChallengeStatus] = useState<'idle' | 'passed' | 'wrong'>('idle');
  const [passedChallenges, setPassedChallenges] = useState<Record<string, boolean>>({});
  // Mini-quiz answers for active lesson
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  // Expandable textbook reader width & interactive checklist state
  const [expanded, setExpanded] = useState(false);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const demoTimersRef = useRef<number[]>([]);
  const playingRef = useRef(false);
  const loopRef = useRef(false);
  loopRef.current = loopEnabled;

  const instrumentId = useStudioStore((s) => s.instrumentId);
  const language = useStudioStore((s) => s.language);
  const completedLessons = useStudioStore((s) => s.completedLessons);
  const masteredLessons = useStudioStore((s) => s.masteredLessons);
  const lastPlayedNote = useStudioStore((s) => s.lastPlayedNote);

  const setExplodeAmount = useStudioStore((s) => s.setExplodeAmount);
  const setSelectedPartId = useStudioStore((s) => s.setSelectedPartId);
  const setActiveChordId = useStudioStore((s) => s.setActiveChordId);
  const setActiveScale = useStudioStore((s) => s.setActiveScale);
  const markLessonCompleted = useStudioStore((s) => s.markLessonCompleted);
  const markLessonMastered = useStudioStore((s) => s.markLessonMastered);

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
    setActiveBeatIndex(-1);
  };

  useEffect(() => {
    return () => {
      stopDemo();
      onLessonPartChallengeChange(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Apply 3D scene cues & reset per-step state
  useEffect(() => {
    if (showJourney || activeLessonId === 'anatomy-basics') return;
    if (!activeStep) {
      onLessonPartChallengeChange(null);
      return;
    }
    stopDemo();
    setRepCount(0);
    setChallengeStatus(passedChallenges[activeStep.id] ? 'passed' : 'idle');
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showJourney, activeLessonId, activeStep, setExplodeAmount, setSelectedPartId, setActiveChordId, setActiveScale]);

  // Register 3D part click handler for 'part' challenges
  useEffect(() => {
    if (showJourney || activeLessonId === 'anatomy-basics') return;
    if (activeStep?.challenge?.type === 'part' && activeStep.challenge.targetPartId) {
      const target = activeStep.challenge.targetPartId;
      onLessonPartChallengeChange((partId: string) => {
        if (partId === target) {
          setChallengeStatus('passed');
          setPassedChallenges((prev) => ({ ...prev, [activeStep.id]: true }));
        } else {
          setChallengeStatus('wrong');
        }
      });
    } else {
      onLessonPartChallengeChange(null);
    }
  }, [showJourney, activeLessonId, activeStep, onLessonPartChallengeChange]);

  // Listen to 3D note plucks for 'note' challenges
  const lastNoteTimestampRef = useRef<string | null>(null);
  useEffect(() => {
    if (!activeStep?.challenge || activeStep.challenge.type !== 'note' || !lastPlayedNote) {
      return;
    }
    const sig = `${activeStep.id}:${lastPlayedNote.stringIndex}:${lastPlayedNote.fret}:${lastPlayedNote.midi}`;
    if (lastNoteTimestampRef.current === sig) return;
    lastNoteTimestampRef.current = sig;

    if (
      lastPlayedNote.stringIndex === activeStep.challenge.targetStringIndex &&
      lastPlayedNote.fret === activeStep.challenge.targetFret
    ) {
      setChallengeStatus('passed');
      setPassedChallenges((prev) => ({ ...prev, [activeStep.id]: true }));
    } else {
      setChallengeStatus('wrong');
    }
  }, [lastPlayedNote, activeStep]);

  const scheduleProgression = (progression: string[], currentBpm: number) => {
    const beatMs = Math.max(450, Math.round((60 / currentBpm) * 1000 * 2));
    progression.forEach((chordId, idx) => {
      const timer = window.setTimeout(() => {
        if (!playingRef.current) return;
        setActiveBeatIndex(idx);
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
        setActiveBeatIndex(-1);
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
    const stepMs = Math.max(150, Math.round((60 / currentBpm) * 1000 * 0.5));

    pattern.forEach((rawStrIdx, idx) => {
      const timer = window.setTimeout(() => {
        if (!playingRef.current) return;
        setActiveBeatIndex(idx);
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
        setActiveBeatIndex(-1);
        playingRef.current = false;
      }
    }, pattern.length * stepMs + 120);
    demoTimersRef.current.push(endTimer);
  };

  const handleToggleDemo = () => {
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

  // ── DEDICATED LESSONS FOR SAZ, OUD, PIANO, NEY, CLARINET ───────────────
  if (isOtherInstrument(instrumentId)) {
    return <OtherInstrumentLessons instrumentId={instrumentId} />;
  }

  // ── GUIDED ZERO-TO-MASTER JOURNEY (GUITAR DEFAULT) ─────────────────────
  if (showJourney) {
    return (
      <FirstChapterJourney
        onRegisterPartClick={onLessonPartChallengeChange}
        onOpenClassicLessons={() => {
          onLessonPartChallengeChange(null);
          setShowJourney(false);
        }}
      />
    );
  }

  // ── LESSON CATALOG VIEW ────────────────────────────────────────────────
  if (!activeLesson || !activeStep) {
    const pct = Math.round((completedLessons.length / LESSONS.length) * 100);
    const filteredLessons =
      levelFilter === 'all' ? LESSONS : LESSONS.filter((l) => l.level === levelFilter);

    const tabs: Array<{ id: LevelFilter; label: string }> = [
      { id: 'all', label: t.lessons.levelAll },
      { id: 'beginner', label: t.lessons.levelBeginner },
      { id: 'intermediate', label: t.lessons.levelIntermediate },
      { id: 'advanced', label: t.lessons.levelAdvanced },
    ];

    return (
      <aside className="pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-6rem)] w-full max-w-[385px] flex-col gap-3 overflow-y-auto rounded-2xl p-4">
        <button
          type="button"
          onClick={() => {
            setActiveLessonId(null);
            setShowJourney(true);
          }}
          className="rounded-xl bg-amber-500/15 py-2 text-xs font-semibold text-amber-300 ring-1 ring-amber-400/35 transition hover:bg-amber-500/25"
        >
          ← Sıfırdan Gitar Yolculuğuna Dön (Bölüm 1)
        </button>

        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">{t.lessons.title}</h2>
          <span className="font-mono text-xs text-amber-300">
            {completedLessons.length}/{LESSONS.length}
          </span>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-amber-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="grid grid-cols-4 gap-1 rounded-xl bg-white/[0.04] p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setLevelFilter(tab.id)}
              className={`rounded-lg py-1.5 text-[11px] font-medium transition ${
                levelFilter === tab.id
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          {filteredLessons.map((lesson) => {
            const done = completedLessons.includes(lesson.id);
            const mastered = masteredLessons.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => {
                  setActiveLessonId(lesson.id);
                  setStepIndex(0);
                  setStepTab('learn');
                  setQuizAnswers({});
                }}
                className="flex flex-col gap-1.5 rounded-xl bg-white/[0.04] p-3 text-left ring-1 ring-white/[0.06] transition hover:bg-white/[0.09] hover:ring-amber-400/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white">
                    {lesson.number}. {lesson.title[language]}
                  </span>
                  {mastered ? (
                    <Award className="h-4 w-4 shrink-0 text-amber-400" />
                  ) : done ? (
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
                  <span className="text-[10px] text-slate-500">
                    {lesson.steps.length} {t.lessons.stepOf} · {lesson.quiz.length} Quiz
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

  // ── DEDICATED INTERACTIVE LESSON 1 STUDIO ──────────────────────────────
  if (activeLesson.id === 'anatomy-basics') {
    return (
      <Lesson1Studio
        onBack={() => {
          stopDemo();
          setActiveLessonId(null);
        }}
        onRegisterPartClick={onLessonPartChallengeChange}
      />
    );
  }

  // ── ACTIVE LESSON STUDY VIEW ───────────────────────────────────────────
  const isLastStep = stepIndex === activeLesson.steps.length - 1;
  const isMastered = masteredLessons.includes(activeLesson.id);
  const allQuizCorrect =
    activeLesson.quiz.length > 0 &&
    activeLesson.quiz.every((q, idx) => quizAnswers[idx] === q.correctIndex);
  const instrumentNote = activeStep.instrumentNotes?.[instrumentId];

  const handleFinishLesson = () => {
    if (allQuizCorrect) {
      markLessonMastered(activeLesson.id);
    } else {
      markLessonCompleted(activeLesson.id);
    }
    stopDemo();
    setActiveLessonId(null);
  };

  return (
    <>
      <aside
        className={`pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-9.5rem)] w-full flex-col gap-3 overflow-y-auto rounded-2xl p-4 transition-[max-width] duration-200 sm:max-h-[calc(100vh-6rem)] ${
          expanded ? 'max-w-[560px]' : 'max-w-[385px]'
        }`}
      >
        {/* Top row */}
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
          <div className="flex items-center gap-1.5">
            {isMastered && (
              <span className="flex items-center gap-1 rounded-md bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300 ring-1 ring-amber-400/40">
                <Award className="h-3 w-3" />
                {t.lessons.mastered}
              </span>
            )}
            <span
              className={`rounded-md px-1.5 py-0.5 text-[10px] font-medium ring-1 ${LEVEL_STYLES[activeLesson.level]}`}
            >
              {levelLabel(activeLesson.level)}
            </span>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="hidden rounded-md bg-white/[0.06] p-1 text-slate-300 transition hover:bg-white/15 hover:text-white sm:inline-flex"
              title={expanded ? (language === 'tr' ? 'Daralt' : 'Collapse') : (language === 'tr' ? 'Genişlet' : 'Expand')}
            >
              {expanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Title & step counter */}
        <div>
          <div className="text-[11px] font-medium text-amber-300">
            {t.lessons.stepOf} {stepIndex + 1} / {activeLesson.steps.length} — {activeLesson.title[language]}
          </div>
          <h2 className="mt-0.5 text-sm font-semibold text-white">{activeStep.title[language]}</h2>
        </div>

        {/* 3-tab selector */}
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-white/[0.04] p-1">
          {(
            [
              { id: 'learn', label: t.lessons.tabLearn, icon: BookOpen },
              { id: 'theory', label: t.lessons.tabTheory, icon: AlertTriangle },
              { id: 'quiz', label: `${t.lessons.tabQuiz} (${activeLesson.quiz.length})`, icon: Sparkles },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setStepTab(id)}
              className={`flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-medium transition ${
                stepTab === id
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="h-3 w-3" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: LEARN & PRACTICE */}
        {stepTab === 'learn' && (
          <div className="flex flex-col gap-3">
            <p className="text-xs leading-relaxed text-slate-200">{activeStep.body[language]}</p>

            {/* Detailed multi-section handbook chapters */}
            {activeStep.sections && activeStep.sections.length > 0 && (
              <div className="flex flex-col gap-2">
                {activeStep.sections.map((sec, sIdx) => (
                  <div
                    key={sIdx}
                    className="rounded-xl bg-white/[0.035] p-3 ring-1 ring-white/[0.07]"
                  >
                    <h3 className="text-[11px] font-semibold text-amber-200">
                      {sec.heading[language]}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                      {sec.content[language]}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Structured comparison table */}
            {activeStep.comparisonTable && (
              <div className="overflow-x-auto rounded-xl bg-slate-950/60 ring-1 ring-white/[0.08]">
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-white/[0.05] text-amber-200">
                    <tr>
                      {activeStep.comparisonTable.headers.map((h, i) => (
                        <th key={i} className="px-2.5 py-1.5 font-semibold">
                          {h[language]}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] text-slate-300">
                    {activeStep.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-2.5 py-1.5 align-top leading-snug">
                            {cell[language]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeStep.chordId && <ChordDiagram2D chordId={activeStep.chordId} />}

            {activeStep.checklist && activeStep.checklist.length > 0 && (
              <div className="rounded-xl bg-white/[0.035] p-3 ring-1 ring-white/[0.07]">
                <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  {language === 'tr' ? 'Kontrol Listesi' : 'Practice Checklist'}
                </div>
                <div className="space-y-1.5">
                  {activeStep.checklist.map((item, cIdx) => {
                    const key = `${activeStep.id}-chk-${cIdx}`;
                    const checked = !!checkedItems[key];
                    return (
                      <label
                        key={key}
                        className="flex cursor-pointer items-start gap-2 text-[11px] text-slate-200"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }))
                          }
                          className="mt-0.5 accent-emerald-400"
                        />
                        <span className={checked ? 'line-through opacity-60' : ''}>
                          {item[language]}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {activeStep.oneMinuteChange && (
              <OneMinuteTimer
                chordA={activeStep.oneMinuteChange.chordA}
                chordB={activeStep.oneMinuteChange.chordB}
                targetChanges={activeStep.oneMinuteChange.targetChanges}
              />
            )}

            {instrumentNote && (
              <div className="rounded-xl bg-sky-500/10 p-2.5 text-[11px] text-sky-200 ring-1 ring-sky-400/25">
                <strong>{instrument.name[language]}:</strong> {instrumentNote[language]}
              </div>
            )}

            {activeStep.challenge && (
              <div
                className={`rounded-xl p-3 text-xs ring-1 transition ${
                  challengeStatus === 'passed'
                    ? 'bg-emerald-500/15 text-emerald-200 ring-emerald-400/40'
                    : challengeStatus === 'wrong'
                      ? 'bg-rose-500/15 text-rose-200 ring-rose-400/40'
                      : 'bg-amber-500/10 text-amber-200 ring-amber-400/35'
                }`}
              >
                <div className="flex items-start gap-2">
                  {challengeStatus === 'passed' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <Crosshair className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold">{activeStep.challenge.prompt[language]}</div>
                    {challengeStatus === 'passed' && (
                      <div className="mt-1 text-[11px] text-emerald-300">{t.lessons.challengePassed}</div>
                    )}
                    {challengeStatus === 'wrong' && (
                      <div className="mt-1 text-[11px] text-rose-300">{t.lessons.challengeRetry}</div>
                    )}
                    {challengeStatus !== 'passed' && activeStep.challenge.hint && (
                      <div className="mt-1 text-[11px] opacity-80">{activeStep.challenge.hint[language]}</div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeStep.drill && (
              <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.04] p-2.5 ring-1 ring-white/[0.07]">
                <div className="text-[11px] text-slate-300">
                  <div className="font-semibold text-white">{t.lessons.drillTitle}</div>
                  <div>{activeStep.drill.label[language]}</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setRepCount((c) => Math.min(activeStep.drill!.targetReps, c + 1))
                  }
                  className={`shrink-0 rounded-lg px-2.5 py-1.5 font-mono text-xs font-bold transition ${
                    repCount >= activeStep.drill.targetReps
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/40 hover:bg-amber-500/30'
                  }`}
                >
                  {repCount}/{activeStep.drill.targetReps}
                </button>
              </div>
            )}

            {activeStep.goal && (
              <div className="flex items-start gap-2 rounded-xl bg-emerald-500/10 p-2.5 text-[11px] text-emerald-200 ring-1 ring-emerald-400/25">
                <Target className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>
                  <strong>{t.lessons.goal}:</strong> {activeStep.goal[language]}
                </span>
              </div>
            )}

            {activeStep.tip && (
              <div className="flex items-start gap-2 rounded-xl bg-amber-500/10 p-2.5 text-[11px] text-amber-200 ring-1 ring-amber-400/25">
                <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>
                  <strong>{t.lessons.tip}:</strong> {activeStep.tip[language]}
                </span>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MISTAKES & THEORY */}
        {stepTab === 'theory' && (
          <div className="flex flex-col gap-3">
            {activeStep.theory ? (
              <div className="rounded-xl bg-violet-500/10 p-3 ring-1 ring-violet-400/30">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
                  {t.lessons.theoryFormula}
                </div>
                <div className="mt-1 font-mono text-sm font-bold text-white">
                  {activeStep.theory.formula}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {activeStep.theory.explanation[language]}
                </p>
              </div>
            ) : (
              <p className="rounded-xl bg-white/[0.03] p-3 text-xs text-slate-400">
                {t.lessons.noTheoryNote}
              </p>
            )}

            {activeStep.mistakes && activeStep.mistakes.length > 0 && (
              <div className="space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-rose-300">
                  {t.lessons.commonMistakes}
                </div>
                {activeStep.mistakes.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-rose-500/10 p-2.5 text-xs ring-1 ring-rose-400/25"
                  >
                    <div className="font-semibold text-rose-200">• {m.problem[language]}</div>
                    <div className="mt-1 text-[11px] leading-relaxed text-slate-200">
                      → {m.fix[language]}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeLesson.practiceSchedule && activeLesson.practiceSchedule.length > 0 && (
              <div className="rounded-xl bg-emerald-500/[0.08] p-3 ring-1 ring-emerald-400/25">
                <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                  {language === 'tr' ? 'Önerilen Pratik Rutini' : 'Suggested Practice Routine'}
                </div>
                <ul className="space-y-1 text-[11px] text-slate-200">
                  {activeLesson.practiceSchedule.map((item, idx) => (
                    <li key={idx} className="flex items-center justify-between gap-2">
                      <span>• {item.task[language]}</span>
                      <span className="shrink-0 font-mono text-[10px] text-emerald-300">
                        {item.minutes} dk
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: MINI QUIZ */}
        {stepTab === 'quiz' && (
          <div className="flex flex-col gap-3">
            {activeLesson.quiz.map((q, qIdx) => {
              const picked = quizAnswers[qIdx];
              const answered = picked !== undefined;
              return (
                <div
                  key={qIdx}
                  className="rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/[0.07]"
                >
                  <p className="text-xs font-semibold text-white">
                    {qIdx + 1}. {q.question[language]}
                  </p>
                  <div className="mt-2 flex flex-col gap-1.5">
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === q.correctIndex;
                      const isSelected = picked === oIdx;
                      let style = 'bg-white/[0.05] text-slate-200 hover:bg-white/10';
                      if (answered) {
                        if (isCorrect) style = 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/50';
                        else if (isSelected) style = 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/50';
                        else style = 'bg-white/[0.02] text-slate-500';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={answered}
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                          className={`rounded-lg px-2.5 py-2 text-left text-[11px] transition ${style}`}
                        >
                          {opt[language]}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div
                      className={`mt-2 flex items-start gap-1.5 rounded-lg p-2 text-[11px] ${
                        picked === q.correctIndex
                          ? 'bg-emerald-500/15 text-emerald-200'
                          : 'bg-rose-500/15 text-rose-200'
                      }`}
                    >
                      {picked === q.correctIndex ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>{q.explanation[language]}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Step Navigation */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            disabled={stepIndex === 0}
            onClick={() => {
              setStepIndex((i) => Math.max(0, i - 1));
              setStepTab('learn');
            }}
            className="flex items-center gap-1 rounded-xl bg-white/[0.06] px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/15 disabled:opacity-35"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            {t.lessons.prevStep}
          </button>

          {isLastStep ? (
            <button
              type="button"
              onClick={handleFinishLesson}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              {allQuizCorrect ? (
                <Award className="h-3.5 w-3.5" />
              ) : (
                <CheckCircle2 className="h-3.5 w-3.5" />
              )}
              {allQuizCorrect ? t.lessons.markMastered : t.lessons.markComplete}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setStepIndex((i) => Math.min(activeLesson.steps.length - 1, i + 1));
                setStepTab('learn');
              }}
              className="flex items-center gap-1 rounded-xl bg-white/15 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/25"
            >
              {t.lessons.nextStep}
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </aside>

      {/* Bottom Interactive TAB / Strumming / Metronome Bar */}
      <LessonBottomBar
        step={activeStep}
        bpm={bpm}
        setBpm={setBpm}
        loopEnabled={loopEnabled}
        setLoopEnabled={setLoopEnabled}
        playingDemo={playingDemo}
        activeBeatIndex={activeBeatIndex}
        onToggleDemo={handleToggleDemo}
      />
    </>
  );
}

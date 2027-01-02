import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Crosshair,
  HelpCircle,
  Lightbulb,
  Play,
  Square,
} from 'lucide-react';
import { getInstrument } from '../instruments/registry';
import {
  getLessonsForOtherInstrument,
  type OtherInstrumentId,
  type OtherInstrumentLesson,
  type OtherLessonLevel,
} from '../lessons/otherInstruments';
import { useStudioStore } from '../store/useStudioStore';
import { audioEngine } from '../audio/audioEngine';
import { midiToFrequency } from '../theory/notes';
import { haptic } from '../utils/haptics';
import { playSuccessChime, playUiClick } from '../utils/uiSounds';

type LevelFilter = 'all' | OtherLessonLevel;

interface OtherInstrumentLessonsProps {
  instrumentId: OtherInstrumentId;
}

export function OtherInstrumentLessons({ instrumentId }: OtherInstrumentLessonsProps) {
  const language = useStudioStore((s) => s.language);
  const completedLessons = useStudioStore((s) => s.completedLessons);
  const markLessonCompleted = useStudioStore((s) => s.markLessonCompleted);
  const setSelectedPartId = useStudioStore((s) => s.setSelectedPartId);

  const instrument = useMemo(() => getInstrument(instrumentId), [instrumentId]);
  const lessons = useMemo(() => getLessonsForOtherInstrument(instrumentId), [instrumentId]);

  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [activeNoteIdx, setActiveNoteIdx] = useState(-1);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const timersRef = useRef<number[]>([]);

  const activeLesson: OtherInstrumentLesson | null =
    lessons.find((l) => l.id === activeLessonId) ?? null;

  const stopDemo = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setPlaying(false);
    setActiveNoteIdx(-1);
  };

  useEffect(() => {
    stopDemo();
    setActiveLessonId(null);
    setLevelFilter('all');
    setQuizChoice(null);
  }, [instrumentId]);

  useEffect(() => {
    setQuizChoice(null);
  }, [activeLessonId]);

  useEffect(() => {
    return () => stopDemo();
  }, []);

  const playDemo = (lesson: OtherInstrumentLesson) => {
    stopDemo();
    haptic(8);
    setPlaying(true);
    const gap = lesson.demoGapMs ?? 400;

    lesson.demoNotes.forEach((n, idx) => {
      const id = window.setTimeout(() => {
        setActiveNoteIdx(idx);
        audioEngine.playFrequency(instrument, midiToFrequency(n.midi), n.durationSec, 0.82);
        if (idx === lesson.demoNotes.length - 1) {
          const endId = window.setTimeout(() => {
            setPlaying(false);
            setActiveNoteIdx(-1);
          }, Math.max(400, n.durationSec * 650));
          timersRef.current.push(endId);
        }
      }, idx * gap);
      timersRef.current.push(id);
    });
  };

  const levelLabel = (lvl: OtherLessonLevel) => {
    if (lvl === 'beginner') return language === 'tr' ? 'Başlangıç' : 'Beginner';
    if (lvl === 'intermediate') return language === 'tr' ? 'Orta' : 'Intermediate';
    return language === 'tr' ? 'İleri' : 'Advanced';
  };

  const completedCount = lessons.filter((l) => completedLessons.includes(l.id)).length;
  const pct = Math.round((completedCount / Math.max(1, lessons.length)) * 100);
  const filteredLessons =
    levelFilter === 'all' ? lessons : lessons.filter((l) => l.level === levelFilter);

  if (activeLesson) {
    const done = completedLessons.includes(activeLesson.id);
    const nextLesson = lessons.find((l) => l.order === activeLesson.order + 1) ?? null;

    return (
      <aside className="pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-6rem)] w-full max-w-[360px] flex-col gap-3 overflow-y-auto rounded-2xl p-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              stopDemo();
              playUiClick();
              setActiveLessonId(null);
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {instrument.name[language]}
          </button>
          <span className="font-mono text-[11px] font-semibold text-amber-300">
            {activeLesson.order}/{lessons.length}
          </span>
        </div>

        <div>
          <div className="text-[11px] font-semibold text-amber-300">
            {levelLabel(activeLesson.level)}
          </div>
          <h2 className="mt-0.5 text-base font-bold text-white">
            {activeLesson.title[language]}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
            {activeLesson.summary[language]}
          </p>
        </div>

        {/* Playable Audio Demo */}
        <div className="rounded-xl bg-amber-500/10 p-3 ring-1 ring-amber-400/30">
          <div className="mb-2 flex flex-wrap gap-1">
            {activeLesson.demoNotes.map((n, i) => (
              <button
                key={`${n.label}-${i}`}
                type="button"
                onClick={() => {
                  haptic(6);
                  audioEngine.playFrequency(instrument, midiToFrequency(n.midi), n.durationSec, 0.85);
                }}
                className={`rounded-md px-2 py-1 font-mono text-[11px] font-semibold transition ${
                  activeNoteIdx === i
                    ? 'scale-105 bg-amber-500 text-slate-950'
                    : 'bg-white/[0.08] text-slate-100 hover:bg-white/15'
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => (playing ? stopDemo() : playDemo(activeLesson))}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-500 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-400"
            >
              {playing ? (
                <>
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                  {language === 'tr' ? 'Durdur' : 'Stop'}
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeLesson.demoLabel[language]}
                </>
              )}
            </button>
            {activeLesson.focusPartId && (
              <button
                type="button"
                onClick={() => {
                  haptic(6);
                  setSelectedPartId(activeLesson.focusPartId ?? null);
                }}
                data-tooltip={language === 'tr' ? '3D parçayı göster' : 'Focus 3D part'}
                aria-label={language === 'tr' ? '3D parçayı göster' : 'Focus 3D part'}
                className="rounded-xl bg-white/[0.08] p-2 text-amber-300 transition hover:bg-white/15"
              >
                <Crosshair className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Step-by-step practice checklist */}
        <ol className="flex flex-col gap-1.5 text-xs text-slate-200">
          {activeLesson.steps[language].map((s, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 rounded-xl bg-white/[0.04] px-3 py-2 ring-1 ring-white/[0.06]"
            >
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-500/20 font-mono text-[10px] font-bold text-amber-300">
                {idx + 1}
              </span>
              <span>{s}</span>
            </li>
          ))}
        </ol>

        {/* Inline Mini-Quiz */}
        {activeLesson.quiz && (
          <div className="rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/[0.08]">
            <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-amber-300">
              <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{language === 'tr' ? 'Hızlı Kontrol' : 'Quick Check'}</span>
            </div>
            <p className="mb-2 text-xs text-white">{activeLesson.quiz.question[language]}</p>
            <div className="flex flex-col gap-1">
              {activeLesson.quiz.options[language].map((opt, idx) => {
                const isSelected = quizChoice === idx;
                const isCorrect = idx === activeLesson.quiz!.correctIndex;
                const tone =
                  quizChoice === null
                    ? 'bg-white/[0.05] text-slate-200 hover:bg-white/10'
                    : isCorrect
                      ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40'
                      : isSelected
                        ? 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/40'
                        : 'bg-white/[0.03] text-slate-400';
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      haptic(6);
                      setQuizChoice(idx);
                      if (idx === activeLesson.quiz!.correctIndex) {
                        playSuccessChime();
                      } else {
                        playUiClick();
                      }
                    }}
                    className={`rounded-lg px-2.5 py-1.5 text-left text-[11px] font-medium transition ${tone}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Practice Tip */}
        <div className="flex items-start gap-2 rounded-xl bg-sky-500/10 p-2.5 text-[11px] text-sky-200 ring-1 ring-sky-400/25">
          <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
          <span>{activeLesson.tip[language]}</span>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              haptic([10, 20, 10]);
              markLessonCompleted(activeLesson.id);
            }}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold transition ${
              done
                ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40'
                : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            {done
              ? language === 'tr'
                ? 'Tamamlandı'
                : 'Completed'
              : language === 'tr'
                ? 'Tamamla'
                : 'Complete'}
          </button>
          {nextLesson && (
            <button
              type="button"
              onClick={() => {
                stopDemo();
                playUiClick();
                setActiveLessonId(nextLesson.id);
                if (nextLesson.focusPartId) setSelectedPartId(nextLesson.focusPartId);
              }}
              className="inline-flex items-center gap-1 rounded-xl bg-white/[0.08] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-white/15"
            >
              {language === 'tr' ? 'Sonraki' : 'Next'}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </aside>
    );
  }

  return (
    <aside className="pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-6rem)] w-full max-w-[360px] flex-col gap-3 overflow-y-auto rounded-2xl p-4">
      <div>
        <div className="text-[11px] font-semibold text-amber-300">
          {language === 'tr' ? '8 Bölümlük Yolculuk' : '8-Chapter Journey'}
        </div>
        <h2 className="mt-0.5 text-base font-bold text-white">
          {instrument.name[language]}
        </h2>
        <p className="mt-1 text-xs text-slate-400">{instrument.subtitle[language]}</p>
      </div>

      {/* Progress bar */}
      <div className="rounded-xl bg-white/[0.04] p-2.5 ring-1 ring-white/[0.07]">
        <div className="mb-1.5 flex items-center justify-between text-[11px]">
          <span className="text-slate-300">
            {completedCount}/{lessons.length} {language === 'tr' ? 'bölüm tamamlandı' : 'completed'}
          </span>
          <span className="font-mono font-bold text-amber-300">%{pct}</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-amber-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Level filter tabs */}
      <div className="grid grid-cols-4 gap-1 rounded-xl bg-white/[0.04] p-1">
        {(
          [
            { id: 'all', label: language === 'tr' ? 'Tümü' : 'All' },
            { id: 'beginner', label: language === 'tr' ? 'Başl.' : 'Beg.' },
            { id: 'intermediate', label: language === 'tr' ? 'Orta' : 'Int.' },
            { id: 'advanced', label: language === 'tr' ? 'İleri' : 'Adv.' },
          ] as Array<{ id: LevelFilter; label: string }>
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              playUiClick();
              setLevelFilter(t.id);
            }}
            className={`rounded-lg py-1 text-[11px] font-semibold transition ${
              levelFilter === t.id
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Lesson cards */}
      <div className="flex flex-col gap-2">
        {filteredLessons.map((lesson) => {
          const done = completedLessons.includes(lesson.id);
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => {
                haptic(6);
                playUiClick();
                setActiveLessonId(lesson.id);
                if (lesson.focusPartId) {
                  setSelectedPartId(lesson.focusPartId);
                }
              }}
              className={`flex items-start justify-between gap-2 rounded-xl p-3 text-left ring-1 transition hover:bg-white/[0.08] ${
                done
                  ? 'bg-emerald-500/10 ring-emerald-400/30'
                  : 'bg-white/[0.04] ring-white/[0.07]'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                  <span>{language === 'tr' ? `Bölüm ${lesson.order}` : `Chapter ${lesson.order}`}</span>
                  <span className="text-slate-500">·</span>
                  <span className="text-slate-400">{levelLabel(lesson.level)}</span>
                </div>
                <div className="mt-0.5 text-xs font-bold text-white">
                  {lesson.title[language]}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-400">
                  {lesson.goal[language]}
                </div>
              </div>
              {done && (
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </aside>
  );
}

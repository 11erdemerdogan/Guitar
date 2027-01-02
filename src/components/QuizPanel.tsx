import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Ear,
  Guitar,
  Music,
  RotateCcw,
  Target,
  Trophy,
  Volume2,
  XCircle,
} from 'lucide-react';
import { getInstrument } from '../instruments/registry';
import { useStudioStore } from '../store/useStudioStore';
import { getTranslations } from '../i18n/translations';
import {
  generateQuizRound,
  type QuizQuestion,
  type QuizType,
} from '../quiz/quizGenerator';
import { CHORDS, getChordFretsForStringCount } from '../theory/chords';
import { audioEngine } from '../audio/audioEngine';

interface QuizPanelProps {
  onQuizStateChange: (state: {
    waitingForAnatomyPart: boolean;
    highlightPartId: string | null;
    submitAnatomyClick: (partId: string) => void;
  }) => void;
}

export function QuizPanel({ onQuizStateChange }: QuizPanelProps) {
  const [quizType, setQuizType] = useState<QuizType | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const instrumentId = useStudioStore((s) => s.instrumentId);
  const language = useStudioStore((s) => s.language);
  const notation = useStudioStore((s) => s.notation);
  const quizBestScores = useStudioStore((s) => s.quizBestScores);

  const setHighlightMarkers = useStudioStore((s) => s.setHighlightMarkers);
  const recordQuizScore = useStudioStore((s) => s.recordQuizScore);

  const t = getTranslations(language);
  const instrument = getInstrument(instrumentId);
  const currentQuestion = questions[index] ?? null;

  const playQuestionAudio = (q: QuizQuestion) => {
    if (q.type === 'note' && q.noteMarker) {
      audioEngine.playNote(instrument, q.noteMarker.stringIndex, q.noteMarker.fret, 0.9);
    } else if (q.type === 'chord' && q.chordId) {
      const chord = CHORDS.find((c) => c.id === q.chordId);
      if (chord) {
        audioEngine.strumChord(
          instrument,
          getChordFretsForStringCount(chord, instrument.strings.length),
          45,
          0.85,
        );
      }
    } else if (q.type === 'ear' && q.earChordId) {
      const chord = CHORDS.find((c) => c.id === q.earChordId);
      if (chord) {
        audioEngine.strumChord(
          instrument,
          getChordFretsForStringCount(chord, instrument.strings.length),
          45,
          0.85,
        );
      }
    }
  };

  const startQuiz = (type: QuizType) => {
    const round = generateQuizRound(type, instrument, language, notation, 5);
    setQuizType(type);
    setQuestions(round);
    setIndex(0);
    setScore(0);
    setStreak(0);
    setSelectedAnswer(null);
    setFinished(false);
  };

  const submitAnswer = (answerId: string) => {
    if (!currentQuestion || selectedAnswer !== null) return;
    setSelectedAnswer(answerId);
    const isCorrect = answerId === currentQuestion.correctId;
    if (isCorrect) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };

  // Sync 3D markers and anatomy-click callback to GuitarScene
  useEffect(() => {
    if (!currentQuestion || finished) {
      setHighlightMarkers([]);
      onQuizStateChange({
        waitingForAnatomyPart: false,
        highlightPartId: null,
        submitAnatomyClick: () => {},
      });
      return;
    }

    if (currentQuestion.type === 'note' && currentQuestion.noteMarker) {
      setHighlightMarkers([
        {
          stringIndex: currentQuestion.noteMarker.stringIndex,
          fret: currentQuestion.noteMarker.fret,
          color: '#38bdf8',
          label: '?',
        },
      ]);
      playQuestionAudio(currentQuestion);
    } else if (currentQuestion.type === 'chord' && currentQuestion.chordId) {
      const chord = CHORDS.find((c) => c.id === currentQuestion.chordId);
      if (chord) {
        const frets = getChordFretsForStringCount(chord, instrument.strings.length);
        setHighlightMarkers(
          frets
            .map((fret, stringIndex) =>
              fret < 0
                ? null
                : {
                    stringIndex,
                    fret,
                    color: '#00e653',
                    label: '',
                  },
            )
            .filter((x): x is NonNullable<typeof x> => x !== null),
        );
      }
      playQuestionAudio(currentQuestion);
    } else {
      setHighlightMarkers([]);
      if (currentQuestion.type === 'ear') {
        playQuestionAudio(currentQuestion);
      }
    }

    onQuizStateChange({
      waitingForAnatomyPart: currentQuestion.type === 'anatomy' && selectedAnswer === null,
      highlightPartId:
        currentQuestion.type === 'anatomy' && selectedAnswer !== null
          ? currentQuestion.correctId
          : null,
      submitAnatomyClick: (partId: string) => {
        if (currentQuestion.type === 'anatomy' && selectedAnswer === null) {
          submitAnswer(partId);
        }
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestion, finished, selectedAnswer, instrument]);

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      if (quizType) {
        recordQuizScore(quizType, score);
      }
      setFinished(true);
      setHighlightMarkers([]);
    } else {
      setIndex((i) => i + 1);
      setSelectedAnswer(null);
    }
  };

  const isGuitar =
    instrument.id === 'acoustic' ||
    instrument.id === 'classical' ||
    instrument.id === 'electric' ||
    instrument.id === 'bass';

  useEffect(() => {
    setQuizType(null);
    setQuestions([]);
    setSelectedAnswer(null);
    setFinished(false);
    setHighlightMarkers([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [instrumentId]);

  if (!quizType) {
    const allCards: Array<{ id: QuizType; icon: typeof Target }> = [
      { id: 'anatomy', icon: Target },
      { id: 'note', icon: Music },
      { id: 'chord', icon: Guitar },
      { id: 'ear', icon: Ear },
    ];
    const cards = isGuitar ? allCards : allCards.filter((c) => c.id === 'anatomy');
    return (
      <aside className="pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-6rem)] w-full max-w-[330px] flex-col gap-3 overflow-y-auto rounded-2xl p-4">
        <h2 className="text-sm font-semibold text-white">{t.quiz.title}</h2>
        {!isGuitar && (
          <p className="rounded-xl bg-sky-500/10 px-3 py-2 text-[11px] leading-relaxed text-sky-200 ring-1 ring-sky-400/25">
            {language === 'tr'
              ? `${instrument.name.tr} için 3D parça bulma testi aktif. Gitar akor testleri yalnızca gitarlarda gösterilir.`
              : `3D anatomy quiz is active for ${instrument.name.en}. Guitar chord quizzes appear only on guitars.`}
          </p>
        )}
        <div className="flex flex-col gap-2">
          {cards.map(({ id, icon: Icon }) => {
            const best = quizBestScores[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => startQuiz(id)}
                className="flex items-start gap-3 rounded-xl bg-white/[0.04] p-3 text-left ring-1 ring-white/[0.06] transition hover:bg-white/[0.09] hover:ring-amber-400/40"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">
                      {t.quiz.types[id].title}
                    </span>
                    {best !== undefined && (
                      <span className="font-mono text-[10px] text-amber-300">
                        {t.quiz.bestScore}: {best}/5
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-400">
                    {t.quiz.types[id].desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </aside>
    );
  }

  if (finished) {
    return (
      <aside className="pointer-events-auto studio-panel flex w-full max-w-[330px] flex-col items-center gap-3 rounded-2xl p-5 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400">
          <Trophy className="h-6 w-6" />
        </span>
        <div>
          <h2 className="text-base font-semibold text-white">{t.quiz.finishedTitle}</h2>
          <p className="mt-1 text-xs text-slate-400">{t.quiz.finishedSub}</p>
        </div>
        <div className="my-1 font-mono text-3xl font-bold text-amber-300">
          {score} / {questions.length}
        </div>
        <div className="flex w-full gap-2">
          <button
            type="button"
            onClick={() => startQuiz(quizType)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-500 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t.quiz.restart}
          </button>
          <button
            type="button"
            onClick={() => {
              setQuizType(null);
              setHighlightMarkers([]);
            }}
            className="rounded-xl bg-white/[0.08] px-3 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/15"
          >
            {t.modes.quiz}
          </button>
        </div>
      </aside>
    );
  }

  const isCorrect = selectedAnswer === currentQuestion?.correctId;
  const correctLabel =
    currentQuestion?.type === 'anatomy'
      ? currentQuestion.targetPartLabel
      : currentQuestion?.options.find((o) => o.id === currentQuestion.correctId)?.label;

  return (
    <aside className="pointer-events-auto studio-panel flex w-full max-w-[330px] flex-col gap-3.5 rounded-2xl p-4">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-400">
          {t.quiz.question} {index + 1} / {questions.length}
        </span>
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="text-amber-300">
            {t.quiz.score}: {score}
          </span>
          <span className="text-emerald-300">
            {t.quiz.streak}: {streak}
          </span>
        </div>
      </div>

      {currentQuestion && (
        <>
          <div className="rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/[0.07]">
            <p className="text-xs text-slate-300">
              {currentQuestion.type === 'anatomy' && t.quiz.anatomyPrompt}
              {currentQuestion.type === 'note' && t.quiz.notePrompt}
              {currentQuestion.type === 'chord' && t.quiz.chordPrompt}
              {currentQuestion.type === 'ear' && t.quiz.earPrompt}
            </p>
            {currentQuestion.type === 'anatomy' && (
              <p className="mt-1.5 text-base font-semibold text-amber-300">
                {currentQuestion.targetPartLabel}
              </p>
            )}
            {currentQuestion.type !== 'anatomy' && (
              <button
                type="button"
                onClick={() => playQuestionAudio(currentQuestion)}
                className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-medium text-amber-200 transition hover:bg-white/20"
              >
                <Volume2 className="h-3.5 w-3.5" />
                {t.quiz.replayAudio}
              </button>
            )}
          </div>

          {currentQuestion.options.length > 0 && (
            <div className="flex flex-col gap-1.5">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedAnswer === opt.id;
                const isOptCorrect = opt.id === currentQuestion.correctId;
                let style =
                  'bg-white/[0.04] text-slate-200 hover:bg-white/[0.1] ring-1 ring-white/[0.06]';
                if (selectedAnswer !== null) {
                  if (isOptCorrect) {
                    style = 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/60';
                  } else if (isSelected) {
                    style = 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/60';
                  } else {
                    style = 'bg-white/[0.02] text-slate-500';
                  }
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={selectedAnswer !== null}
                    onClick={() => submitAnswer(opt.id)}
                    className={`rounded-xl px-3 py-2.5 text-left text-xs font-medium transition ${style}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          {selectedAnswer !== null && (
            <div
              className={`flex items-start gap-2 rounded-xl p-2.5 text-xs ${
                isCorrect
                  ? 'bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/30'
                  : 'bg-rose-500/15 text-rose-200 ring-1 ring-rose-400/30'
              }`}
            >
              {isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>
                {isCorrect ? t.quiz.correct : `${t.quiz.wrong} ${correctLabel ?? ''}`}
              </span>
            </div>
          )}

          {selectedAnswer !== null && (
            <button
              type="button"
              onClick={handleNext}
              className="rounded-xl bg-amber-500 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              {t.quiz.nextQuestion}
            </button>
          )}
        </>
      )}

      <button
        type="button"
        onClick={() => {
          setQuizType(null);
          setHighlightMarkers([]);
        }}
        className="text-center text-[11px] text-slate-400 transition hover:text-white"
      >
        ← {t.modes.quiz}
      </button>
    </aside>
  );
}

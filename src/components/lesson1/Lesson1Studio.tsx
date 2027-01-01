import { useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  XCircle,
} from 'lucide-react';
import { useStudioStore } from '../../store/useStudioStore';
import { AnatomyHuntLab } from './AnatomyHuntLab';
import { StringPhysicsLab } from './StringPhysicsLab';
import { TunerLab } from './TunerLab';
import { IntonationLab } from './IntonationLab';
import { GuitarCompareLab } from './GuitarCompareLab';

const STEPS = [
  { id: 'hunt', title: { tr: '1. 3D Parça Avı', en: '1. 3D Part Hunt' } },
  { id: 'physics', title: { tr: '2. Tel Fiziği (Hz)', en: '2. String Physics' } },
  { id: 'tuner', title: { tr: '3. Akort Simülatörü', en: '3. Tuner Lab' } },
  { id: 'intonation', title: { tr: '4. Entonasyon Testi', en: '4. Intonation Lab' } },
  { id: 'compare', title: { tr: '5. 4 Gitarı Karşılaştır', en: '5. Compare 4 Guitars' } },
  { id: 'troubleshoot', title: { tr: '6. Tutuş & Teşhis', en: '6. Posture & Diagnosis' } },
  { id: 'exam', title: { tr: '7. Final Sınavı', en: '7. Mastery Exam' } },
] as const;

const DIAGNOSE_CASES = [
  {
    problem: { tr: 'Basılı nota cızırdıyor (fret buzz).', en: 'A fretted note buzzes.' },
    options: [
      { tr: 'Parmağı metal perde çubuğunun hemen gerisine al', en: 'Move finger just behind the fret wire' },
      { tr: 'Daha sert pena kullan', en: 'Use a thicker pick' },
    ],
    correct: 0,
    why: {
      tr: 'Perde boşluğunun ortasından uzaklaşıp metal çubuğa yaklaşmak cızırtıyı anında keser.',
      en: 'Pressing close behind the fret wire stops buzzing with minimal pressure.',
    },
  },
  {
    problem: { tr: 'Akort çevrildiğinde tel aniden atıp kaçıyor.', en: 'Tuning slips suddenly when turning a peg.' },
    options: [
      { tr: 'Üst eşik (nut) oluğu sıkışıyor olabilir; grafit sür ve alttan yukarı akort et', en: 'Lubricate nut slot with graphite & tune up from flat' },
      { tr: 'Pickguard sökülmeli', en: 'Remove the pickguard' },
    ],
    correct: 0,
    why: {
      tr: 'Grafit sürtünmeyi azaltır, alttan yukarı sıkmak ise burgu boşluğunu kilitler.',
      en: 'Graphite removes nut friction and tuning upward removes gear slack.',
    },
  },
  {
    problem: { tr: 'İlk haftada parmak uçları çok acıyor.', en: 'Fingertips feel very sore in week one.' },
    options: [
      { tr: 'Günde 15–20 dk kısa ve düzenli çalışıp nasır oluştur', en: 'Practice short 15–20 min daily sessions' },
      { tr: 'Haftada bir 3 saat aralıksız çalış', en: 'Do one 3-hour weekend marathon' },
    ],
    correct: 0,
    why: {
      tr: 'Kısa günlük tekrarlar cildin güvenle uyum sağlamasını ve kas hafızasının hızla oluşmasını sağlar.',
      en: 'Short daily sessions build protective calluses safely and faster.',
    },
  },
];

const EXAM_QUESTIONS = [
  {
    q: { tr: '12. perdede tel uzunluğu ve frekans nasıl değişir?', en: 'At fret 12, how do string length and frequency change?' },
    opts: [
      { tr: 'Boy yarıya iner, frekans 2 katına çıkar (1 oktav)', en: 'Length halves, frequency doubles (1 octave)' },
      { tr: 'Boy değişmez', en: 'Length stays unchanged' },
      { tr: 'Frekans yarıya iner', en: 'Frequency halves' },
    ],
    correct: 0,
  },
  {
    q: { tr: '12. perde boş tele göre tiz (sharp) çıkarsa köprü eşiği ne tarafa alınır?', en: 'If fret 12 reads sharp, which way should the bridge saddle move?' },
    opts: [
      { tr: 'Saptan uzağa (tel uzatılır)', en: 'Away from the neck (lengthen string)' },
      { tr: 'Sapa doğru (tel kısaltılır)', en: 'Toward the neck (shorten string)' },
    ],
    correct: 0,
  },
  {
    q: { tr: 'Hangi akort yöntemi burgu boşluğunu önler?', en: 'Which tuning habit prevents gear slack?' },
    opts: [
      { tr: 'Alttan (pes) yukarı sıkarak gelmek', en: 'Tune up into pitch from flat' },
      { tr: 'Üstten (tiz) gevşeterek inmek', en: 'Tune down from sharp' },
    ],
    correct: 0,
  },
  {
    q: { tr: 'Klasik gitarda genellikle neden truss rod bulunmaz?', en: 'Why do most classical guitars omit a truss rod?' },
    opts: [
      { tr: 'Naylon tellerin gerginliği çelik tele göre daha düşük olduğu için', en: 'Nylon strings exert lower tension than steel strings' },
      { tr: 'Sapı plastik olduğu için', en: 'Because necks are plastic' },
    ],
    correct: 0,
  },
];

interface Lesson1StudioProps {
  onBack: () => void;
  onRegisterPartClick: (cb: ((partId: string) => void) | null) => void;
}

export function Lesson1Studio({ onBack, onRegisterPartClick }: Lesson1StudioProps) {
  const language = useStudioStore((s) => s.language);
  const masteredLessons = useStudioStore((s) => s.masteredLessons);
  const markLessonMastered = useStudioStore((s) => s.markLessonMastered);
  const setExplodeAmount = useStudioStore((s) => s.setExplodeAmount);
  const setHighlightMarkers = useStudioStore((s) => s.setHighlightMarkers);

  const [stepIdx, setStepIdx] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [diagAnswers, setDiagAnswers] = useState<Record<number, number>>({});
  const [examAnswers, setExamAnswers] = useState<Record<number, number>>({});

  const markDone = (idx: number) => {
    setCompletedSteps((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
  };

  const goToStep = (next: number) => {
    setStepIdx(next);
    if (next !== 0) {
      onRegisterPartClick(null);
      setExplodeAmount(next === 3 ? 0.25 : 0);
    }
    if (next !== 1) {
      setHighlightMarkers([]);
    }
  };

  const examScore = EXAM_QUESTIONS.filter((q, i) => examAnswers[i] === q.correct).length;
  const examAllAnswered = EXAM_QUESTIONS.every((_, i) => examAnswers[i] !== undefined);
  const isMastered = masteredLessons.includes('anatomy-basics');

  return (
    <aside className="pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-6rem)] w-full max-w-[440px] flex-col gap-3.5 overflow-y-auto rounded-2xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            onRegisterPartClick(null);
            setExplodeAmount(0);
            setHighlightMarkers([]);
            onBack();
          }}
          className="flex items-center gap-1 text-xs text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {language === 'tr' ? 'Ders Listesi' : 'All Lessons'}
        </button>

        {isMastered ? (
          <span className="flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300 ring-1 ring-amber-400/40">
            <Award className="h-3 w-3" />
            {language === 'tr' ? 'Ustalaştı' : 'Mastered'}
          </span>
        ) : (
          <span className="font-mono text-[11px] text-amber-300">
            {stepIdx + 1} / {STEPS.length}
          </span>
        )}
      </div>

      {/* Title */}
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
          {language === 'tr' ? 'Ders 1 · İnteraktif Laboratuvar' : 'Lesson 1 · Interactive Lab'}
        </div>
        <h2 className="mt-0.5 text-base font-bold text-white">{STEPS[stepIdx].title[language]}</h2>
      </div>

      {/* Stepper dots */}
      <div className="grid grid-cols-7 gap-1">
        {STEPS.map((st, idx) => {
          const active = idx === stepIdx;
          const done = !!completedSteps[idx];
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => goToStep(idx)}
              className={`h-2 rounded-full transition ${
                active
                  ? 'bg-amber-400'
                  : done
                    ? 'bg-emerald-400'
                    : 'bg-white/15 hover:bg-white/30'
              }`}
              title={st.title[language]}
            />
          );
        })}
      </div>

      {/* Active Interactive Lab */}
      <div className="min-h-[210px]">
        {stepIdx === 0 && (
          <AnatomyHuntLab
            onRegisterPartClick={onRegisterPartClick}
            onComplete={() => markDone(0)}
          />
        )}
        {stepIdx === 1 && <StringPhysicsLab onComplete={() => markDone(1)} />}
        {stepIdx === 2 && <TunerLab onComplete={() => markDone(2)} />}
        {stepIdx === 3 && <IntonationLab onComplete={() => markDone(3)} />}
        {stepIdx === 4 && <GuitarCompareLab onComplete={() => markDone(4)} />}

        {stepIdx === 5 && (
          <div className="flex flex-col gap-2.5">
            <p className="text-xs text-slate-200">
              {language === 'tr'
                ? 'Gerçek başlangıç sorunlarını teşhis edip doğru çözümü seç:'
                : 'Diagnose three classic beginner issues and pick the real fix:'}
            </p>
            {DIAGNOSE_CASES.map((c, idx) => {
              const picked = diagAnswers[idx];
              const answered = picked !== undefined;
              return (
                <div key={idx} className="rounded-xl bg-white/[0.04] p-2.5 ring-1 ring-white/[0.07]">
                  <div className="text-xs font-semibold text-white">{c.problem[language]}</div>
                  <div className="mt-2 flex flex-col gap-1">
                    {c.options.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={answered}
                        onClick={() => {
                          const next = { ...diagAnswers, [idx]: oIdx };
                          setDiagAnswers(next);
                          if (Object.keys(next).length >= DIAGNOSE_CASES.length) {
                            markDone(5);
                          }
                        }}
                        className={`rounded-lg px-2.5 py-1.5 text-left text-[11px] transition ${
                          !answered
                            ? 'bg-white/[0.06] text-slate-200 hover:bg-white/15'
                            : oIdx === c.correct
                              ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/50'
                              : picked === oIdx
                                ? 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/50'
                                : 'bg-white/[0.02] text-slate-500'
                        }`}
                      >
                        {opt[language]}
                      </button>
                    ))}
                  </div>
                  {answered && (
                    <div className="mt-1.5 text-[11px] text-emerald-200">{c.why[language]}</div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {stepIdx === 6 && (
          <div className="flex flex-col gap-2.5">
            {EXAM_QUESTIONS.map((item, idx) => {
              const picked = examAnswers[idx];
              const answered = picked !== undefined;
              return (
                <div key={idx} className="rounded-xl bg-white/[0.04] p-2.5 ring-1 ring-white/[0.07]">
                  <div className="text-xs font-semibold text-white">
                    {idx + 1}. {item.q[language]}
                  </div>
                  <div className="mt-1.5 flex flex-col gap-1">
                    {item.opts.map((opt, oIdx) => (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={answered}
                        onClick={() => setExamAnswers((p) => ({ ...p, [idx]: oIdx }))}
                        className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[11px] transition ${
                          !answered
                            ? 'bg-white/[0.06] text-slate-200 hover:bg-white/15'
                            : oIdx === item.correct
                              ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/50'
                              : picked === oIdx
                                ? 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/50'
                                : 'bg-white/[0.02] text-slate-500'
                        }`}
                      >
                        <span>{opt[language]}</span>
                        {answered && oIdx === item.correct && (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        )}
                        {answered && picked === oIdx && oIdx !== item.correct && (
                          <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}

            {examAllAnswered && (
              <div className="rounded-xl bg-amber-500/15 p-3 text-center ring-1 ring-amber-400/40">
                <div className="font-mono text-lg font-bold text-amber-300">
                  {examScore} / {EXAM_QUESTIONS.length}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    markDone(6);
                    if (examScore >= 3) {
                      markLessonMastered('anatomy-basics');
                    }
                    onBack();
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                >
                  <Award className="h-4 w-4" />
                  {language === 'tr'
                    ? 'Ders 1’i Tamamla'
                    : 'Finish Lesson 1'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sources mini footer */}
      <div className="flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-2.5 text-[10px]">
        <a
          href="https://en.wikibooks.org/wiki/Guitar/Print_Version"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded bg-white/[0.05] px-2 py-0.5 text-sky-300 hover:bg-white/15"
        >
          Wikibooks <ExternalLink className="h-2.5 w-2.5" />
        </a>
        <a
          href="https://www.justinguitar.com/classes/beginner-guitar-course-grade-one"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded bg-white/[0.05] px-2 py-0.5 text-sky-300 hover:bg-white/15"
        >
          JustinGuitar <ExternalLink className="h-2.5 w-2.5" />
        </a>
        <a
          href="https://assets.online.berklee.edu/handbooks/berklee-online-guitar-handbook.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded bg-white/[0.05] px-2 py-0.5 text-sky-300 hover:bg-white/15"
        >
          Berklee <ExternalLink className="h-2.5 w-2.5" />
        </a>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={stepIdx === 0}
          onClick={() => goToStep(stepIdx - 1)}
          className="flex items-center gap-1 rounded-xl bg-white/[0.06] px-3 py-2 text-xs font-medium text-slate-200 hover:bg-white/15 disabled:opacity-35"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          {language === 'tr' ? 'Önceki' : 'Prev'}
        </button>

        <button
          type="button"
          disabled={stepIdx === STEPS.length - 1}
          onClick={() => goToStep(stepIdx + 1)}
          className="flex items-center gap-1 rounded-xl bg-amber-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400 disabled:opacity-35"
        >
          {language === 'tr' ? 'Sonraki Adım' : 'Next Step'}
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </aside>
  );
}

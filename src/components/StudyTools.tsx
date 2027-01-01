import { useEffect, useMemo, useState } from 'react';
import { Clock, Copy, Eye, EyeOff, Pause, Play, RotateCcw, NotebookPen, Layers } from 'lucide-react';
import { FlipCard } from './ui/FlipCard';
import { showToast } from './ui/Toast';
import { haptic } from '../utils/haptics';
import { playSuccessChime, playUiClick } from '../utils/uiSounds';
import { triggerConfetti } from '../utils/confetti';
import { getDueCards, loadSrsMap, MUSIC_FLASHCARDS, rateSrsCard } from '../utils/srs';

const NOTES_STORAGE_KEY = 'syntara-notes-v1';

interface StudyToolsProps {
  language: 'tr' | 'en';
  focusMode: boolean;
  onToggleFocusMode: () => void;
}

export function StudyTools({ language, focusMode, onToggleFocusMode }: StudyToolsProps) {
  const [subTab, setSubTab] = useState<'timer' | 'notes' | 'cards'>('timer');

  // Pomodoro / Focus timer state
  const [presetMin, setPresetMin] = useState<5 | 10 | 25>(10);
  const [secondsLeft, setSecondsLeft] = useState(10 * 60);
  const [running, setRunning] = useState(false);

  // Quick Notes state
  const [notes, setNotes] = useState<string>(() => {
    try {
      return window.localStorage.getItem(NOTES_STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });

  // SRS Flashcards state
  const [srsMap, setSrsMap] = useState(() => loadSrsMap());
  const dueCards = useMemo(() => getDueCards(MUSIC_FLASHCARDS, srsMap), [srsMap]);
  const [cardIdx, setCardIdx] = useState(0);
  const currentCard = dueCards[cardIdx % Math.max(dueCards.length, 1)] ?? null;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          playSuccessChime();
          triggerConfetti(20);
          haptic([15, 30, 15]);
          showToast(
            language === 'tr' ? 'Çalışma süresi tamamlandı!' : 'Focus session complete!',
            'success',
          );
          return presetMin * 60;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, presetMin, language]);

  const handleNotesChange = (val: string) => {
    setNotes(val);
    try {
      window.localStorage.setItem(NOTES_STORAGE_KEY, val);
    } catch {
      // Ignore quota errors
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const readingMin = Math.max(1, Math.ceil(dueCards.length * 0.5));

  return (
    <div className="scroll-reveal flex flex-col gap-3">
      {/* Compact sub-tabs */}
      <div className="grid grid-cols-3 gap-1 rounded-xl bg-white/[0.04] p-1">
        <button
          type="button"
          onClick={() => {
            playUiClick();
            setSubTab('timer');
          }}
          className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold transition ${
            subTab === 'timer'
              ? 'bg-amber-500 text-slate-950'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Clock className="h-3 w-3" aria-hidden="true" />
          {language === 'tr' ? 'Odak' : 'Timer'}
        </button>
        <button
          type="button"
          onClick={() => {
            playUiClick();
            setSubTab('notes');
          }}
          className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold transition ${
            subTab === 'notes'
              ? 'bg-amber-500 text-slate-950'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <NotebookPen className="h-3 w-3" aria-hidden="true" />
          {language === 'tr' ? 'Notlar' : 'Notes'}
        </button>
        <button
          type="button"
          onClick={() => {
            playUiClick();
            setSubTab('cards');
          }}
          className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold transition ${
            subTab === 'cards'
              ? 'bg-amber-500 text-slate-950'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          <Layers className="h-3 w-3" aria-hidden="true" />
          {language === 'tr' ? `Kartlar (${dueCards.length})` : `Cards (${dueCards.length})`}
        </button>
      </div>

      {subTab === 'timer' && (
        <div className="flex flex-col gap-3 rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/[0.08]">
          <div className="flex items-center justify-center gap-1.5">
            {([5, 10, 25] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  playUiClick();
                  setRunning(false);
                  setPresetMin(m);
                  setSecondsLeft(m * 60);
                }}
                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                  presetMin === m
                    ? 'bg-white/15 text-amber-300 ring-1 ring-amber-400/40'
                    : 'text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {m} {language === 'tr' ? 'dk' : 'min'}
              </button>
            ))}
          </div>

          <div className="text-center font-mono text-4xl font-bold tracking-wider text-amber-300">
            {mins}:{secs}
          </div>

          <div className="flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                haptic(8);
                playUiClick();
                setRunning((r) => !r);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-400"
            >
              {running ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  {language === 'tr' ? 'Duraklat' : 'Pause'}
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  {language === 'tr' ? 'Başlat' : 'Start'}
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                playUiClick();
                setRunning(false);
                setSecondsLeft(presetMin * 60);
              }}
              aria-label={language === 'tr' ? 'Sayacı sıfırla' : 'Reset timer'}
              className="rounded-xl bg-white/[0.06] p-2 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              haptic(8);
              playUiClick();
              onToggleFocusMode();
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.05] py-2 text-xs font-medium text-slate-200 ring-1 ring-white/[0.08] transition hover:bg-white/10"
          >
            {focusMode ? (
              <>
                <Eye className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                {language === 'tr' ? 'Menüleri Göster (Okuma Modu Açık)' : 'Show Chrome (Focus On)'}
              </>
            ) : (
              <>
                <EyeOff className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                {language === 'tr' ? 'Odak / Okuma Modu (F)' : 'Distraction-Free Mode (F)'}
              </>
            )}
          </button>
        </div>
      )}

      {subTab === 'notes' && (
        <div className="flex flex-col gap-2">
          <textarea
            value={notes}
            onChange={(e) => handleNotesChange(e.target.value)}
            rows={5}
            placeholder={
              language === 'tr'
                ? 'Bugünkü akor geçişleri, BPM hedefin veya aklına gelen notalar...'
                : 'Chord transitions, target BPM, or practice notes...'
            }
            className="w-full resize-none rounded-xl bg-white/[0.04] p-3 text-xs leading-relaxed text-white placeholder:text-slate-400 ring-1 ring-white/[0.1] focus:outline-none focus:ring-amber-400/60"
          />
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>
              {notes.length} {language === 'tr' ? 'karakter · otomatik kaydedildi' : 'chars · auto-saved'}
            </span>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(notes);
                  showToast(language === 'tr' ? 'Not kopyalandı' : 'Notes copied', 'success');
                } catch {
                  showToast(language === 'tr' ? 'Kopyalanamadı' : 'Copy failed', 'error');
                }
              }}
              disabled={!notes}
              className="inline-flex items-center gap-1 rounded-lg bg-white/[0.06] px-2.5 py-1 font-medium text-amber-300 transition hover:bg-white/10 disabled:opacity-40"
            >
              <Copy className="h-3 w-3" aria-hidden="true" />
              {language === 'tr' ? 'Kopyala' : 'Copy'}
            </button>
          </div>
        </div>
      )}

      {subTab === 'cards' && (
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>
              {language === 'tr'
                ? `Bugün tekrar bekleyen: ${dueCards.length} kart`
                : `Due today: ${dueCards.length} cards`}
            </span>
            <span>
              {language === 'tr' ? `~${readingMin} dk` : `~${readingMin} min`}
            </span>
          </div>

          {currentCard ? (
            <>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                {currentCard.category}
              </div>
              <FlipCard
                key={currentCard.id}
                front={language === 'tr' ? currentCard.questionTr : currentCard.questionEn}
                back={language === 'tr' ? currentCard.answerTr : currentCard.answerEn}
                hintLabel={language === 'tr' ? 'Cevabı görmek için tıkla' : 'Click to reveal'}
              />
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: 'hard', labelTr: 'Zor (1g)', labelEn: 'Hard (1d)' },
                    { id: 'good', labelTr: 'İyi (3g)', labelEn: 'Good (3d)' },
                    { id: 'easy', labelTr: 'Kolay (7g)', labelEn: 'Easy (7d)' },
                  ] as const
                ).map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      haptic(8);
                      playUiClick();
                      setSrsMap((prev) => rateSrsCard(prev, currentCard.id, r.id));
                      setCardIdx((i) => i + 1);
                      showToast(
                        language === 'tr' ? 'Tekrar planlandı' : 'Review scheduled',
                        'info',
                      );
                    }}
                    className="rounded-lg bg-white/[0.06] py-1.5 text-[11px] font-semibold text-white ring-1 ring-white/[0.08] transition hover:bg-amber-500/20 hover:text-amber-300"
                  >
                    {language === 'tr' ? r.labelTr : r.labelEn}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-xl bg-amber-500/10 p-4 text-center text-xs text-amber-200 ring-1 ring-amber-400/30">
              {language === 'tr'
                ? 'Bugünkü tüm tekrar kartlarını bitirdin!'
                : 'All review cards completed for today!'}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

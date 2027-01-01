import { useEffect, useState } from 'react';
import { Play, RotateCcw, Timer } from 'lucide-react';
import { useStudioStore } from '../store/useStudioStore';

interface OneMinuteTimerProps {
  chordA: string;
  chordB: string;
  targetChanges: number;
}

export function OneMinuteTimer({ chordA, chordB, targetChanges }: OneMinuteTimerProps) {
  const language = useStudioStore((s) => s.language);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const reset = () => {
    setRunning(false);
    setSecondsLeft(60);
    setCount(0);
  };

  const passed = count >= targetChanges;

  return (
    <div className="rounded-xl bg-amber-500/[0.09] p-3 ring-1 ring-amber-400/30">
      <div className="flex items-center justify-between text-[11px]">
        <span className="flex items-center gap-1.5 font-semibold text-amber-200">
          <Timer className="h-3.5 w-3.5" />
          {language === 'tr' ? '1 Dakika Akor Geçişi' : '1-Minute Changes'} ({chordA} ↔ {chordB})
        </span>
        <span className="font-mono text-xs font-bold text-white">{secondsLeft}s</span>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            if (!running && secondsLeft === 60) setRunning(true);
            setCount((c) => c + 1);
          }}
          className={`flex-1 rounded-lg py-1.5 font-mono text-xs font-bold transition ${
            passed
              ? 'bg-emerald-500 text-slate-950'
              : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
          }`}
        >
          +1 ({count} / {targetChanges})
        </button>

        {!running && secondsLeft > 0 ? (
          <button
            type="button"
            onClick={() => setRunning(true)}
            className="rounded-lg bg-white/10 p-1.5 text-slate-200 hover:bg-white/20"
            title={language === 'tr' ? 'Başlat' : 'Start'}
          >
            <Play className="h-3.5 w-3.5 fill-current" />
          </button>
        ) : null}

        <button
          type="button"
          onClick={reset}
          className="rounded-lg bg-white/10 p-1.5 text-slate-200 hover:bg-white/20"
          title={language === 'tr' ? 'Sıfırla' : 'Reset'}
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      <p className="mt-1.5 text-[10px] text-slate-300">
        {secondsLeft === 0
          ? passed
            ? language === 'tr'
              ? `Hedef aşıldı (${count}/${targetChanges})! Bir sonraki akora hazırsınız.`
              : `Goal reached (${count}/${targetChanges})! Ready to move forward.`
            : language === 'tr'
              ? `Süre doldu (${count}/${targetChanges}). Biraz daha yavaş ve temiz deneyin.`
              : `Time's up (${count}/${targetChanges}). Aim for clean, steady switches.`
          : language === 'tr'
            ? 'Her temiz geçişte +1 butonuna basın. Hedef: 60 saniyede en az ' + targetChanges + ' geçiş.'
            : `Tap +1 after every clean switch. Goal: ${targetChanges}+ changes in 60s.`}
      </p>
    </div>
  );
}

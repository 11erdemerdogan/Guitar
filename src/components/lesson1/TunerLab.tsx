import { useMemo, useState } from 'react';
import { CheckCircle2, Minus, Plus, Volume2 } from 'lucide-react';
import { getInstrument } from '../../instruments/registry';
import { useStudioStore } from '../../store/useStudioStore';
import { audioEngine } from '../../audio/audioEngine';
import { formatNoteName, midiToFrequency } from '../../theory/notes';
import { applyCents, centsToNeedleAngle } from './lesson1Math';

interface TunerLabProps {
  onComplete: () => void;
}

const INITIAL_OFFSETS = [-25, 20, -15, 25, -20, 15];

export function TunerLab({ onComplete }: TunerLabProps) {
  const instrumentId = useStudioStore((s) => s.instrumentId);
  const language = useStudioStore((s) => s.language);
  const notation = useStudioStore((s) => s.notation);
  const instrument = useMemo(() => getInstrument(instrumentId), [instrumentId]);

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [offsets, setOffsets] = useState<number[]>(() =>
    instrument.strings.map((_, i) => INITIAL_OFFSETS[i % INITIAL_OFFSETS.length]),
  );

  const str = instrument.strings[selectedIdx] ?? instrument.strings[0];
  const baseFreq = midiToFrequency(str.midi);
  const currentCents = offsets[selectedIdx] ?? 0;
  const currentFreq = applyCents(baseFreq, currentCents);
  const inTune = Math.abs(currentCents) <= 3;

  const tunedCount = instrument.strings.filter((_, i) => Math.abs(offsets[i] ?? 0) <= 3).length;

  const playDetuned = (idx = selectedIdx, centsVal = offsets[idx] ?? 0) => {
    const s = instrument.strings[idx];
    if (!s) return;
    const f = applyCents(midiToFrequency(s.midi), centsVal);
    audioEngine.playFrequency(instrument, f, 1.9, 0.9);
  };

  const adjust = (delta: number) => {
    const nextVal = Math.max(-50, Math.min(50, currentCents + delta));
    const nextOffsets = [...offsets];
    nextOffsets[selectedIdx] = nextVal;
    setOffsets(nextOffsets);
    playDetuned(selectedIdx, nextVal);

    const newTuned = instrument.strings.filter((_, i) => Math.abs(nextOffsets[i] ?? 0) <= 3).length;
    if (newTuned >= Math.min(3, instrument.strings.length)) {
      onComplete();
    }
  };

  const needleAngle = centsToNeedleAngle(currentCents);

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs leading-relaxed text-slate-200">
        {language === 'tr'
          ? 'Teller hafif akortsuz başladı! Burguyu gevşeterek (–) veya sıkarak (+) ibreyi tam yeşil merkeze (0 cent) getir. En az 3 teli akort ettiğinde adım tamamlanır.'
          : 'Strings start slightly out of tune. Loosen (–) or tighten (+) each peg until the needle locks green at 0 cents. Tune at least 3 strings!'}
      </p>

      {/* String selector */}
      <div className="flex flex-wrap gap-1.5">
        {instrument.strings.map((s, idx) => {
          const ok = Math.abs(offsets[idx] ?? 0) <= 3;
          const active = idx === selectedIdx;
          return (
            <button
              key={s.index}
              type="button"
              onClick={() => {
                setSelectedIdx(idx);
                playDetuned(idx, offsets[idx] ?? 0);
              }}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-mono text-xs font-semibold transition ring-1 ${
                active
                  ? 'bg-amber-500 text-slate-950 ring-amber-400'
                  : ok
                    ? 'bg-emerald-500/20 text-emerald-300 ring-emerald-400/40'
                    : 'bg-white/[0.05] text-slate-200 ring-white/10 hover:bg-white/10'
              }`}
            >
              {ok && <CheckCircle2 className="h-3 w-3" />}
              <span>{formatNoteName(s.midi, notation, true)}</span>
            </button>
          );
        })}
      </div>

      {/* Analog-style SVG tuner gauge */}
      <div className="flex flex-col items-center rounded-xl bg-slate-950/75 p-3 ring-1 ring-white/[0.08]">
        <svg viewBox="0 0 220 110" className="w-full max-w-[230px]">
          <path
            d="M 25 96 A 85 85 0 0 1 195 96"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M 96 14 A 85 85 0 0 1 124 14"
            fill="none"
            stroke="#10b981"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Needle */}
          <g transform={`rotate(${needleAngle} 110 96)`}>
            <line
              x1="110"
              y1="96"
              x2="110"
              y2="24"
              stroke={inTune ? '#34d399' : '#f59e0b'}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
          <circle cx="110" cy="96" r="6" fill="#e2e8f0" />
          <text x="24" y="108" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">
            {language === 'tr' ? 'Pes (♭)' : 'Flat (♭)'}
          </text>
          <text x="166" y="108" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">
            {language === 'tr' ? 'Tiz (♯)' : 'Sharp (♯)'}
          </text>
        </svg>

        <div className="mt-1 flex items-baseline gap-2">
          <span className={`font-mono text-lg font-bold ${inTune ? 'text-emerald-400' : 'text-amber-300'}`}>
            {currentCents > 0 ? `+${currentCents}` : currentCents} cent
          </span>
          <span className="font-mono text-[11px] text-slate-400">
            ({currentFreq.toFixed(1)} / {baseFreq.toFixed(1)} Hz)
          </span>
        </div>

        <div className="mt-2.5 flex w-full items-center gap-2">
          <button
            type="button"
            onClick={() => adjust(-5)}
            className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-white/[0.08] py-2 text-xs font-semibold text-white transition hover:bg-white/15"
          >
            <Minus className="h-3.5 w-3.5" />
            {language === 'tr' ? 'Gevşet' : 'Loosen'}
          </button>
          <button
            type="button"
            onClick={() => playDetuned()}
            className="rounded-xl bg-white/10 p-2 text-amber-300 hover:bg-white/20"
            title={language === 'tr' ? 'Teli Çal' : 'Pluck'}
          >
            <Volume2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => adjust(5)}
            className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-amber-500 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-400"
          >
            <Plus className="h-3.5 w-3.5" />
            {language === 'tr' ? 'Sık' : 'Tighten'}
          </button>
        </div>
      </div>

      <div className="text-center font-mono text-[11px] text-slate-400">
        {language === 'tr'
          ? `Akortlu teller: ${tunedCount} / ${instrument.strings.length}`
          : `Strings in tune: ${tunedCount} / ${instrument.strings.length}`}
      </div>
    </div>
  );
}

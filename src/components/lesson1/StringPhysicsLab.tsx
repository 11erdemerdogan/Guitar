import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { getInstrument } from '../../instruments/registry';
import { useStudioStore } from '../../store/useStudioStore';
import { audioEngine } from '../../audio/audioEngine';
import { formatNoteName, midiToFrequency } from '../../theory/notes';
import { frequencyAtFret, stringLengthRatioAtFret } from './lesson1Math';

const FRET_STOPS = [0, 5, 7, 12] as const;

interface StringPhysicsLabProps {
  onComplete: () => void;
}

export function StringPhysicsLab({ onComplete }: StringPhysicsLabProps) {
  const instrumentId = useStudioStore((s) => s.instrumentId);
  const language = useStudioStore((s) => s.language);
  const notation = useStudioStore((s) => s.notation);
  const setHighlightMarkers = useStudioStore((s) => s.setHighlightMarkers);
  const instrument = getInstrument(instrumentId);

  const [activeFret, setActiveFret] = useState<number>(0);
  const [visited, setVisited] = useState<number[]>([0]);

  const lowString = instrument.strings[0];
  const openFreq = midiToFrequency(lowString.midi);
  const currentFreq = frequencyAtFret(openFreq, activeFret);
  const ratio = stringLengthRatioAtFret(activeFret);

  const selectFret = (fret: number) => {
    setActiveFret(fret);
    setHighlightMarkers([
      {
        stringIndex: 0,
        fret,
        color: fret === 12 ? '#10b981' : '#d4a359',
        label: String(fret),
      },
    ]);
    audioEngine.playNote(instrument, 0, fret, 0.9);
    const next = visited.includes(fret) ? visited : [...visited, fret];
    setVisited(next);
    if (next.length >= FRET_STOPS.length) {
      onComplete();
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs leading-relaxed text-slate-200">
        {language === 'tr'
          ? 'Telin titreşen boyu kısaldıkça frekans (Hz) yükselir ve ses tizleşir. Aşağıdaki 4 noktaya sırayla tıklayıp farkı hem gözünle hem kulağınla test et.'
          : 'Shortening the vibrating string raises frequency (Hz) and pitch. Click each fret stop below to hear and see the exact ratio.'}
      </p>

      {/* Fret stop buttons */}
      <div className="grid grid-cols-4 gap-1.5">
        {FRET_STOPS.map((fret) => {
          const active = activeFret === fret;
          const seen = visited.includes(fret);
          return (
            <button
              key={fret}
              type="button"
              onClick={() => selectFret(fret)}
              className={`flex flex-col items-center rounded-xl py-2 text-xs font-semibold transition ring-1 ${
                active
                  ? 'bg-amber-500 text-slate-950 ring-amber-400'
                  : seen
                    ? 'bg-emerald-500/15 text-emerald-200 ring-emerald-400/35 hover:bg-emerald-500/25'
                    : 'bg-white/[0.05] text-slate-200 ring-white/10 hover:bg-white/10'
              }`}
            >
              <span className="font-mono text-sm">
                {fret === 0 ? (language === 'tr' ? 'Boş' : 'Open') : `${fret}.`}
              </span>
              <span className="text-[10px] opacity-80">
                {formatNoteName(lowString.midi + fret, notation, true)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live vibrating string length visualizer */}
      <div className="rounded-xl bg-slate-950/70 p-3 ring-1 ring-white/[0.08]">
        <div className="mb-2 flex items-center justify-between text-[11px]">
          <span className="text-slate-400">
            {language === 'tr' ? 'Titreşen Tel Boyu' : 'Vibrating String Length'}
          </span>
          <span className="font-mono font-bold text-amber-300">
            {(ratio * 100).toFixed(0)}% ({ratio.toFixed(2)} L)
          </span>
        </div>

        {/* Full bar */}
        <div className="relative h-5 w-full overflow-hidden rounded-full bg-white/[0.07]">
          <div
            className="flex h-full items-center justify-end rounded-full bg-gradient-to-r from-amber-500/60 to-amber-400 pr-2 transition-all duration-300"
            style={{ width: `${ratio * 100}%` }}
          >
            <span className="font-mono text-[9px] font-bold text-slate-950">
              {currentFreq.toFixed(1)} Hz
            </span>
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between text-xs">
          <div>
            <div className="text-[10px] text-slate-400">
              {language === 'tr' ? 'Frekans' : 'Frequency'}
            </div>
            <div className="font-mono text-base font-bold text-white">
              {currentFreq.toFixed(1)} Hz
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-slate-400">
              {language === 'tr' ? 'Boş Tele Oran' : 'Ratio vs Open'}
            </div>
            <div className="font-mono text-base font-bold text-emerald-300">
              ×{(currentFreq / openFreq).toFixed(2)}
              {activeFret === 12 ? (language === 'tr' ? ' (Oktav!)' : ' (Octave!)') : ''}
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => audioEngine.playNote(instrument, 0, activeFret, 0.9)}
        className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 py-2 text-xs font-medium text-amber-200 transition hover:bg-white/20"
      >
        <Volume2 className="h-3.5 w-3.5" />
        {language === 'tr' ? 'Sesi Tekrar Çal' : 'Play Again'}
      </button>
    </div>
  );
}

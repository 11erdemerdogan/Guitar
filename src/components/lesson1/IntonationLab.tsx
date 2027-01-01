import { useState } from 'react';
import { CheckCircle2, Volume2 } from 'lucide-react';
import { getInstrument } from '../../instruments/registry';
import { useStudioStore } from '../../store/useStudioStore';
import { audioEngine } from '../../audio/audioEngine';
import { midiToFrequency } from '../../theory/notes';
import { applyCents, computeIntonationCents } from './lesson1Math';

interface IntonationLabProps {
  onComplete: () => void;
}

const INITIAL_SHARP_CENTS = 16;

export function IntonationLab({ onComplete }: IntonationLabProps) {
  const instrumentId = useStudioStore((s) => s.instrumentId);
  const language = useStudioStore((s) => s.language);
  const instrument = getInstrument(instrumentId);

  const [saddleMm, setSaddleMm] = useState(0); // -6..+8 mm
  const lowString = instrument.strings[0];
  const openFreq = midiToFrequency(lowString.midi);
  const perfectOctave = openFreq * 2;
  const remainingCents = computeIntonationCents(INITIAL_SHARP_CENTS, saddleMm);
  const fixed = Math.abs(remainingCents) <= 2;

  const playOpen = () => {
    audioEngine.playFrequency(instrument, openFreq, 1.5, 0.9);
  };

  const playFret12 = (mm = saddleMm) => {
    const cents = computeIntonationCents(INITIAL_SHARP_CENTS, mm);
    const freq = applyCents(perfectOctave, cents);
    audioEngine.playFrequency(instrument, freq, 1.5, 0.9);
  };

  const handleSlider = (val: number) => {
    setSaddleMm(val);
    if (Math.abs(computeIntonationCents(INITIAL_SHARP_CENTS, val)) <= 2) {
      onComplete();
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs leading-relaxed text-slate-200">
        {language === 'tr'
          ? 'Gitarın boş teli tam akortlu, ama 12. perde +16 cent tiz (sharp) çalıyor! Köprü eşiğini (saddle) kaydırarak 12. perdeyi tam 0 cent oktava hizala.'
          : 'The open string is perfectly in tune, yet fret 12 reads +16 cents sharp! Slide the bridge saddle to lock fret 12 into a true octave (0 cents).'}
      </p>

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={playOpen}
          className="flex flex-col items-center gap-1 rounded-xl bg-white/[0.06] p-3 text-xs font-medium text-white ring-1 ring-white/10 transition hover:bg-white/15"
        >
          <Volume2 className="h-4 w-4 text-emerald-400" />
          <span>{language === 'tr' ? 'Boş Teli Çal (0)' : 'Play Open (0)'}</span>
          <span className="font-mono text-[10px] text-emerald-300">
            {openFreq.toFixed(1)} Hz (0 cent)
          </span>
        </button>

        <button
          type="button"
          onClick={() => playFret12()}
          className={`flex flex-col items-center gap-1 rounded-xl p-3 text-xs font-medium ring-1 transition ${
            fixed
              ? 'bg-emerald-500/20 text-emerald-200 ring-emerald-400/40'
              : 'bg-amber-500/15 text-amber-200 ring-amber-400/35 hover:bg-amber-500/25'
          }`}
        >
          <Volume2 className="h-4 w-4" />
          <span>{language === 'tr' ? '12. Perdeyi Çal' : 'Play Fret 12'}</span>
          <span className="font-mono text-[10px]">
            {remainingCents > 0 ? `+${remainingCents}` : remainingCents} cent
          </span>
        </button>
      </div>

      {/* Saddle adjustment control */}
      <div className="rounded-xl bg-slate-950/70 p-3 ring-1 ring-white/[0.08]">
        <div className="mb-2 flex items-center justify-between text-[11px]">
          <span className="text-slate-300">
            {language === 'tr' ? 'Köprü Eşiği (Saddle) Konumu' : 'Bridge Saddle Offset'}
          </span>
          <span className="font-mono font-bold text-amber-300">
            {saddleMm > 0 ? `+${saddleMm.toFixed(1)}` : saddleMm.toFixed(1)} mm
          </span>
        </div>
        <input
          type="range"
          min={-4}
          max={8}
          step={0.5}
          value={saddleMm}
          onChange={(e) => handleSlider(Number(e.target.value))}
          className="studio-slider w-full"
        />
        <div className="mt-1 flex justify-between text-[10px] text-slate-400">
          <span>{language === 'tr' ? '← Sapa yaklaştır (Tizleşir)' : '← Closer to neck (Sharp)'}</span>
          <span>{language === 'tr' ? 'Uzaklaştır (Pesleşir) →' : 'Away from neck (Flat) →'}</span>
        </div>
      </div>

      {fixed && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-500/15 p-2.5 text-xs font-medium text-emerald-200 ring-1 ring-emerald-400/40">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>
            {language === 'tr'
              ? 'Mükemmel! Teli uzatarak 12. perdedeki tizliği sıfırladın.'
              : 'Nailed it! Lengthening the string flattened fret 12 into a pure octave.'}
          </span>
        </div>
      )}
    </div>
  );
}

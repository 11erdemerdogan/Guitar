import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { listInstruments } from '../../instruments/registry';
import type { InstrumentId } from '../../instruments/types';
import { useStudioStore } from '../../store/useStudioStore';
import { audioEngine } from '../../audio/audioEngine';
import { CHORDS, getChordFretsForStringCount } from '../../theory/chords';

interface GuitarCompareLabProps {
  onComplete: () => void;
}

export function GuitarCompareLab({ onComplete }: GuitarCompareLabProps) {
  const instrumentId = useStudioStore((s) => s.instrumentId);
  const language = useStudioStore((s) => s.language);
  const setInstrumentId = useStudioStore((s) => s.setInstrumentId);
  const instruments = listInstruments();
  const [heard, setHeard] = useState<string[]>([instrumentId]);

  const handleSelectAndPlay = (id: InstrumentId) => {
    setInstrumentId(id);
    const inst = instruments.find((i) => i.id === id);
    if (!inst) return;
    const em = CHORDS.find((c) => c.id === 'Em');
    if (em) {
      const frets = getChordFretsForStringCount(em, inst.strings.length);
      audioEngine.strumChord(inst, frets, inst.id === 'bass' ? 140 : 45, 0.88);
    }
    const next = heard.includes(id) ? heard : [...heard, id];
    setHeard(next);
    if (next.length >= 3) {
      onComplete();
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs leading-relaxed text-slate-200">
        {language === 'tr'
          ? 'Her kartta aynı Em akorunu farklı gitar tiplerinde çal ve hem 3D gövde farkını hem ton karakterini karşılaştır.'
          : 'Click each card to switch the 3D model and hear the exact same Em chord across all four guitar types.'}
      </p>

      <div className="grid grid-cols-2 gap-2">
        {instruments.map((inst) => {
          const active = inst.id === instrumentId;
          const visited = heard.includes(inst.id);
          return (
            <button
              key={inst.id}
              type="button"
              onClick={() => handleSelectAndPlay(inst.id)}
              className={`flex flex-col items-start gap-1 rounded-xl p-2.5 text-left ring-1 transition ${
                active
                  ? 'bg-amber-500/20 text-amber-100 ring-amber-400/60'
                  : visited
                    ? 'bg-emerald-500/10 text-emerald-100 ring-emerald-400/30 hover:bg-emerald-500/20'
                    : 'bg-white/[0.05] text-slate-200 ring-white/10 hover:bg-white/10'
              }`}
            >
              <div className="flex w-full items-center justify-between">
                <span className="text-xs font-semibold">{inst.name[language]}</span>
                <Volume2 className="h-3.5 w-3.5 text-amber-300" />
              </div>
              <span className="text-[10px] text-slate-300">{inst.subtitle[language]}</span>
            </button>
          );
        })}
      </div>

      {/* Compact Wikibooks tonewood summary */}
      <div className="overflow-x-auto rounded-xl bg-slate-950/60 ring-1 ring-white/[0.08]">
        <table className="w-full text-left text-[11px]">
          <thead className="bg-white/[0.05] text-amber-200">
            <tr>
              <th className="px-2.5 py-1.5 font-semibold">{language === 'tr' ? 'Ağaç' : 'Tonewood'}</th>
              <th className="px-2.5 py-1.5 font-semibold">{language === 'tr' ? 'Karakter' : 'Tone'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06] text-slate-300">
            <tr>
              <td className="px-2.5 py-1.5 font-medium text-white">Ladin (Spruce)</td>
              <td className="px-2.5 py-1.5">{language === 'tr' ? 'Parlak, yüksek projeksiyon' : 'Bright, bold projection'}</td>
            </tr>
            <tr>
              <td className="px-2.5 py-1.5 font-medium text-white">Sedir (Cedar)</td>
              <td className="px-2.5 py-1.5">{language === 'tr' ? 'Sıcak, yumuşak atak' : 'Warm, mellow attack'}</td>
            </tr>
            <tr>
              <td className="px-2.5 py-1.5 font-medium text-white">Maun (Mahogany)</td>
              <td className="px-2.5 py-1.5">{language === 'tr' ? 'Dolgun mid, uzun sustain' : 'Thick mids, strong sustain'}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

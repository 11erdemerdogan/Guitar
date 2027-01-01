import { CHORDS, formatChordSymbol, getChordFretsForStringCount } from '../theory/chords';
import { getInstrument } from '../instruments/registry';
import { useStudioStore } from '../store/useStudioStore';
import { formatPitchClass, pitchClassFromMidi } from '../theory/notes';

interface ChordDiagram2DProps {
  chordId: string;
}

export function ChordDiagram2D({ chordId }: ChordDiagram2DProps) {
  const instrumentId = useStudioStore((s) => s.instrumentId);
  const notation = useStudioStore((s) => s.notation);
  const instrument = getInstrument(instrumentId);
  const chord = CHORDS.find((c) => c.id === chordId);

  if (!chord) return null;

  const frets = getChordFretsForStringCount(chord, instrument.strings.length);
  const stringCount = instrument.strings.length;
  const pressedFrets = frets.filter((f) => f > 0);
  const minFret = pressedFrets.length > 0 ? Math.min(...pressedFrets) : 1;
  const maxFret = pressedFrets.length > 0 ? Math.max(...pressedFrets) : 4;
  const startFret = maxFret <= 4 ? 1 : minFret;
  const visibleFrets = 4;

  const padX = 24;
  const padTop = 28;
  const width = stringCount === 4 ? 148 : 176;
  const height = 148;
  const gridW = width - padX * 2;
  const gridH = 92;
  const stringGap = gridW / (stringCount - 1);
  const fretGap = gridH / visibleFrets;

  return (
    <div className="flex items-center gap-3 rounded-xl bg-slate-950/60 p-3 ring-1 ring-white/[0.08]">
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="shrink-0 select-none"
        aria-label={`${chord.symbol} chord diagram`}
      >
        {/* Nut or start fret label */}
        {startFret === 1 ? (
          <rect
            x={padX - 1}
            y={padTop - 3}
            width={gridW + 2}
            height={4.5}
            rx={1.5}
            fill="#e2e8f0"
          />
        ) : (
          <text
            x={padX - 10}
            y={padTop + fretGap * 0.65}
            textAnchor="end"
            fill="#fbbf24"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
          >
            {startFret}fr
          </text>
        )}

        {/* Fret lines */}
        {Array.from({ length: visibleFrets + 1 }, (_, i) => (
          <line
            key={`f-${i}`}
            x1={padX}
            y1={padTop + i * fretGap}
            x2={padX + gridW}
            y2={padTop + i * fretGap}
            stroke="rgba(255,255,255,0.2)"
            strokeWidth={i === 0 ? 1.5 : 1}
          />
        ))}

        {/* String lines */}
        {Array.from({ length: stringCount }, (_, i) => (
          <line
            key={`s-${i}`}
            x1={padX + i * stringGap}
            y1={padTop}
            x2={padX + i * stringGap}
            y2={padTop + gridH}
            stroke="rgba(255,255,255,0.34)"
            strokeWidth={1 + (stringCount - 1 - i) * 0.18}
          />
        ))}

        {/* Open / muted / fretted markers */}
        {frets.map((fret, strIdx) => {
          const x = padX + strIdx * stringGap;
          if (fret < 0) {
            return (
              <text
                key={`m-${strIdx}`}
                x={x}
                y={padTop - 10}
                textAnchor="middle"
                fill="#f87171"
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                ×
              </text>
            );
          }
          if (fret === 0) {
            return (
              <circle
                key={`o-${strIdx}`}
                cx={x}
                cy={padTop - 14}
                r={4.2}
                fill="none"
                stroke="#34d399"
                strokeWidth={1.8}
              />
            );
          }
          const relFret = fret - startFret + 1;
          if (relFret < 1 || relFret > visibleFrets) return null;
          const y = padTop + (relFret - 0.5) * fretGap;
          const finger = stringCount === 4 ? undefined : chord.fingers[strIdx];

          return (
            <g key={`p-${strIdx}`}>
              <circle cx={x} cy={y} r={8.5} fill="#d4a359" stroke="#0b0d12" strokeWidth={1.5} />
              <text
                x={x}
                y={y + 3.5}
                textAnchor="middle"
                fill="#0b0d12"
                fontSize="10"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {finger || fret}
              </text>
            </g>
          );
        })}

        {/* String names at bottom */}
        {instrument.strings.map((s, idx) => (
          <text
            key={`lbl-${idx}`}
            x={padX + idx * stringGap}
            y={padTop + gridH + 15}
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
          >
            {formatPitchClass(pitchClassFromMidi(s.midi), notation)}
          </text>
        ))}
      </svg>

      <div className="min-w-0 flex-1 text-xs">
        <div className="font-mono text-base font-bold text-amber-300">
          {formatChordSymbol(chord, notation)}
        </div>
        <div className="mt-1 space-y-1 text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#d4a359]" />
            <span>1–4: Parmak / Finger</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full border border-emerald-400" />
            <span>O: Boş / Open</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-mono font-bold text-rose-400">×</span>
            <span>Sustur / Mute</span>
          </div>
        </div>
      </div>
    </div>
  );
}

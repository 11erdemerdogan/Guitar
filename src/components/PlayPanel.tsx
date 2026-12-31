import { useState } from 'react';
import { Play, Trash2 } from 'lucide-react';
import { getInstrument } from '../instruments/registry';
import { useStudioStore } from '../store/useStudioStore';
import { getTranslations } from '../i18n/translations';
import {
  CHORDS,
  formatChordSymbol,
  getChordFretsForStringCount,
} from '../theory/chords';
import { SCALES, getScalePositions } from '../theory/scales';
import { NOTE_LETTERS, formatNoteName, formatPitchClass } from '../theory/notes';
import { audioEngine } from '../audio/audioEngine';

export function PlayPanel() {
  const [tab, setTab] = useState<'chords' | 'scales'>('chords');

  const instrumentId = useStudioStore((s) => s.instrumentId);
  const language = useStudioStore((s) => s.language);
  const notation = useStudioStore((s) => s.notation);
  const activeChordId = useStudioStore((s) => s.activeChordId);
  const activeScale = useStudioStore((s) => s.activeScale);
  const lastPlayedNote = useStudioStore((s) => s.lastPlayedNote);

  const setActiveChordId = useStudioStore((s) => s.setActiveChordId);
  const setActiveScale = useStudioStore((s) => s.setActiveScale);

  const t = getTranslations(language);
  const instrument = getInstrument(instrumentId);
  const activeChord = CHORDS.find((c) => c.id === activeChordId) ?? null;

  const selectedRootPc = activeScale?.rootPc ?? 9; // A
  const selectedScaleId = activeScale?.scaleId ?? 'minor-pentatonic';

  const handleStrumChord = (chordId: string) => {
    const chord = CHORDS.find((c) => c.id === chordId);
    if (!chord) return;
    const frets = getChordFretsForStringCount(chord, instrument.strings.length);
    audioEngine.strumChord(instrument, frets, instrument.id === 'bass' ? 140 : 42, 0.85);
  };

  const handlePlayScale = () => {
    const positions = getScalePositions(instrument, selectedRootPc, selectedScaleId, 7);
    const seen = new Set<number>();
    const ascending = positions
      .sort((a, b) => a.midi - b.midi)
      .filter((p) => {
        if (seen.has(p.midi)) return false;
        seen.add(p.midi);
        return true;
      })
      .slice(0, 8);
    audioEngine.playSequence(instrument, ascending, 240);
  };

  return (
    <aside className="pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-6rem)] w-full max-w-[330px] flex-col gap-3.5 overflow-y-auto rounded-2xl p-4">
      <div>
        <h2 className="text-sm font-semibold text-white">{t.play.title}</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">{t.play.hint}</p>
      </div>

      {/* Last played readout */}
      {lastPlayedNote && (
        <div className="flex items-center justify-between rounded-xl bg-amber-500/10 px-3 py-2 ring-1 ring-amber-400/25">
          <span className="text-xs text-slate-300">{t.play.lastNote}</span>
          <span className="font-mono text-sm font-semibold text-amber-300">
            {formatNoteName(lastPlayedNote.midi, notation, true)}{' '}
            <span className="text-xs text-slate-400">
              (T{lastPlayedNote.stringIndex + 1} · P{lastPlayedNote.fret})
            </span>
          </span>
        </div>
      )}

      {/* Sub-tabs */}
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-white/[0.04] p-1">
        <button
          type="button"
          onClick={() => setTab('chords')}
          className={`rounded-lg py-1.5 text-xs font-medium transition ${
            tab === 'chords' ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'
          }`}
        >
          {t.play.tabChords}
        </button>
        <button
          type="button"
          onClick={() => {
            setTab('scales');
            if (!activeScale) {
              setActiveScale({ rootPc: selectedRootPc, scaleId: selectedScaleId });
            }
          }}
          className={`rounded-lg py-1.5 text-xs font-medium transition ${
            tab === 'scales' ? 'bg-amber-500 text-slate-950' : 'text-slate-300 hover:text-white'
          }`}
        >
          {t.play.tabScales}
        </button>
      </div>

      {tab === 'chords' ? (
        <>
          {instrument.id === 'bass' && (
            <p className="rounded-lg bg-sky-500/10 px-2.5 py-1.5 text-[11px] text-sky-200 ring-1 ring-sky-400/20">
              {t.play.bassNote}
            </p>
          )}

          <div className="grid grid-cols-3 gap-1.5">
            {CHORDS.map((chord) => {
              const active = activeChordId === chord.id && !activeScale;
              return (
                <button
                  key={chord.id}
                  type="button"
                  onClick={() => {
                    setActiveChordId(chord.id);
                    handleStrumChord(chord.id);
                  }}
                  className={`flex flex-col items-center rounded-xl px-2 py-2 transition ${
                    active
                      ? 'bg-amber-500/25 text-amber-200 ring-1 ring-amber-400/60'
                      : 'bg-white/[0.04] text-slate-200 hover:bg-white/[0.09]'
                  }`}
                >
                  <span className="font-mono text-sm font-semibold">
                    {formatChordSymbol(chord, notation)}
                  </span>
                  <span className="mt-0.5 text-[10px] text-slate-400">
                    {chord.difficulty === 'beginner'
                      ? t.play.difficultyBeginner
                      : t.play.difficultyIntermediate}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={!activeChord}
              onClick={() => activeChord && handleStrumChord(activeChord.id)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-400 disabled:opacity-40"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              {t.play.strumChord}
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveChordId(null);
                setActiveScale(null);
              }}
              className="rounded-xl bg-white/[0.06] px-3 py-2 text-slate-300 transition hover:bg-white/15 hover:text-white"
              title={t.play.clearOverlay}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-3">
          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {t.play.rootNote}
            </label>
            <div className="grid grid-cols-6 gap-1">
              {NOTE_LETTERS.map((_, pc) => {
                const active = selectedRootPc === pc && !!activeScale;
                return (
                  <button
                    key={pc}
                    type="button"
                    onClick={() => setActiveScale({ rootPc: pc, scaleId: selectedScaleId })}
                    className={`rounded-lg py-1.5 font-mono text-[11px] font-semibold transition ${
                      active
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.1]'
                    }`}
                  >
                    {formatPitchClass(pc, notation)}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {t.play.scaleType}
            </label>
            <div className="flex flex-col gap-1.5">
              {SCALES.map((scale) => {
                const active = selectedScaleId === scale.id && !!activeScale;
                return (
                  <button
                    key={scale.id}
                    type="button"
                    onClick={() => setActiveScale({ rootPc: selectedRootPc, scaleId: scale.id })}
                    className={`rounded-xl p-2.5 text-left transition ${
                      active
                        ? 'bg-sky-500/20 text-sky-100 ring-1 ring-sky-400/50'
                        : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]'
                    }`}
                  >
                    <div className="text-xs font-semibold">{scale.name[language]}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">{scale.description[language]}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              {t.play.legendRoot}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
              {t.play.legendTone}
            </span>
          </div>

          <button
            type="button"
            onClick={handlePlayScale}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-sky-500 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-400"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            {t.play.playScale}
          </button>
        </div>
      )}
    </aside>
  );
}

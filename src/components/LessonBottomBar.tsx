import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Minus, Play, Repeat, Square } from 'lucide-react';
import type { LessonStep } from '../lessons/types';
import { getInstrument } from '../instruments/registry';
import { useStudioStore } from '../store/useStudioStore';
import { getTranslations } from '../i18n/translations';
import { audioEngine } from '../audio/audioEngine';
import { CHORDS, getChordFretsForStringCount } from '../theory/chords';
import { formatPitchClass, pitchClassFromMidi } from '../theory/notes';

interface LessonBottomBarProps {
  step: LessonStep | null;
  bpm: number;
  setBpm: (bpm: number) => void;
  loopEnabled: boolean;
  setLoopEnabled: (enabled: boolean) => void;
  playingDemo: boolean;
  activeBeatIndex: number;
  onToggleDemo: () => void;
}

export function LessonBottomBar({
  step,
  bpm,
  setBpm,
  loopEnabled,
  setLoopEnabled,
  playingDemo,
  activeBeatIndex,
  onToggleDemo,
}: LessonBottomBarProps) {
  const [metronomeOn, setMetronomeOn] = useState(false);
  const [metronomeBeat, setMetronomeBeat] = useState(-1);
  const beatRef = useRef(0);

  const instrumentId = useStudioStore((s) => s.instrumentId);
  const language = useStudioStore((s) => s.language);
  const notation = useStudioStore((s) => s.notation);
  const t = getTranslations(language);
  const instrument = getInstrument(instrumentId);

  useEffect(() => {
    if (!metronomeOn) {
      setMetronomeBeat(-1);
      return;
    }
    beatRef.current = 0;
    const ms = Math.round((60 / bpm) * 1000);
    const tick = () => {
      const b = beatRef.current % 4;
      setMetronomeBeat(b);
      audioEngine.playMetronomeClick(b === 0);
      beatRef.current += 1;
    };
    tick();
    const id = window.setInterval(tick, ms);
    return () => window.clearInterval(id);
  }, [metronomeOn, bpm]);

  if (!step) return null;

  const hasStrum = !!step.strumPattern?.length;
  const hasTab = !!step.tabColumns?.length;
  const hasDemo = !!(step.demoProgression?.length || step.demoArpeggio || step.chordId || step.scale);

  // Auto-generate a simple TAB preview from the step's chord if none explicitly defined
  const fallbackTab = (() => {
    if (hasTab || !step.chordId) return null;
    const chord = CHORDS.find((c) => c.id === step.chordId);
    if (!chord) return null;
    const frets = getChordFretsForStringCount(chord, instrument.strings.length);
    return [{ frets: frets.map((f) => (f < 0 ? null : f)), label: chord.symbol }];
  })();

  const tabCols = hasTab ? step.tabColumns! : fallbackTab;
  const displayStrings = [...instrument.strings].reverse(); // high string on top like real TAB

  return (
    <div className="pointer-events-auto studio-panel fixed bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 sm:left-[404px] sm:right-4">
      {/* Play / Metronome / Tempo / Loop controls */}
      <div className="flex flex-wrap items-center gap-2">
        {hasDemo && (
          <button
            type="button"
            onClick={onToggleDemo}
            className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              playingDemo
                ? 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-400/40 hover:bg-rose-500/30'
                : 'bg-amber-500 text-slate-950 hover:bg-amber-400'
            }`}
          >
            {playingDemo ? (
              <>
                <Square className="h-3.5 w-3.5 fill-current" />
                {t.lessons.stopDemo}
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                {t.lessons.playDemo}
              </>
            )}
          </button>
        )}

        <button
          type="button"
          onClick={() => setMetronomeOn((v) => !v)}
          className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition ${
            metronomeOn
              ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-emerald-400/40'
              : 'bg-white/[0.06] text-slate-300 hover:bg-white/15'
          }`}
        >
          <span className="flex items-center gap-1">
            {[0, 1, 2, 3].map((b) => (
              <span
                key={b}
                className={`h-2 w-2 rounded-full transition ${
                  metronomeBeat === b
                    ? b === 0
                      ? 'bg-amber-400 scale-125'
                      : 'bg-emerald-400 scale-110'
                    : 'bg-white/20'
                }`}
              />
            ))}
          </span>
          <span>{t.lessons.metronome}</span>
        </button>

        <div className="flex items-center gap-2 rounded-xl bg-white/[0.04] px-2.5 py-1 ring-1 ring-white/[0.07]">
          <input
            type="range"
            min={50}
            max={130}
            step={2}
            value={bpm}
            onChange={(e) => setBpm(Number(e.target.value))}
            className="studio-slider w-20"
            aria-label={t.lessons.tempoBpm}
          />
          <span className="w-14 font-mono text-[11px] font-semibold text-amber-300">
            {bpm} BPM
          </span>
        </div>

        {(step.demoProgression?.length || step.demoArpeggio) && (
          <button
            type="button"
            onClick={() => setLoopEnabled(!loopEnabled)}
            className={`flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium transition ${
              loopEnabled
                ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/40'
                : 'bg-white/[0.06] text-slate-400 hover:text-white'
            }`}
            title={loopEnabled ? t.lessons.loopOn : t.lessons.loopOff}
          >
            <Repeat className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Strumming pattern arrows */}
      {hasStrum && (
        <div className="flex items-center gap-1 rounded-xl bg-slate-950/60 px-2.5 py-1.5 ring-1 ring-white/[0.07]">
          {step.strumPattern!.map((beat, idx) => {
            const active = activeBeatIndex >= 0 && activeBeatIndex % step.strumPattern!.length === idx;
            return (
              <div
                key={idx}
                className={`flex w-7 flex-col items-center rounded-lg py-0.5 transition ${
                  active
                    ? 'bg-amber-500/25 text-amber-300 ring-1 ring-amber-400/50'
                    : 'text-slate-400'
                }`}
              >
                {beat.direction === 'down' ? (
                  <ArrowDown className={`h-3.5 w-3.5 ${beat.accent ? 'stroke-[2.5]' : ''}`} />
                ) : beat.direction === 'up' ? (
                  <ArrowUp className="h-3.5 w-3.5" />
                ) : (
                  <Minus className="h-3.5 w-3.5 opacity-40" />
                )}
                <span className="font-mono text-[9px]">{beat.label}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Compact interactive TAB strip */}
      {tabCols && (
        <div className="flex items-center gap-2 overflow-x-auto rounded-xl bg-slate-950/70 px-2.5 py-1.5 font-mono text-[10px] ring-1 ring-white/[0.08]">
          <div className="flex flex-col leading-[13px] text-slate-500">
            {displayStrings.map((s) => (
              <span key={s.index} className="w-5 text-right">
                {formatPitchClass(pitchClassFromMidi(s.midi), notation)}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            {tabCols.map((col, cIdx) => {
              const isActive = activeBeatIndex >= 0 && activeBeatIndex % tabCols.length === cIdx;
              return (
                <div
                  key={cIdx}
                  className={`flex flex-col items-center rounded px-1 leading-[13px] transition ${
                    isActive
                      ? 'bg-amber-500/25 text-amber-200 ring-1 ring-amber-400/50'
                      : 'text-slate-300'
                  }`}
                >
                  {displayStrings.map((s) => {
                    const fret = col.frets[s.index];
                    return (
                      <span key={s.index} className="min-w-[14px] text-center">
                        {fret !== null && fret !== undefined ? fret : '—'}
                      </span>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

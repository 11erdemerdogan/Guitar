import { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Repeat, Square, Trash2 } from 'lucide-react';
import type { InstrumentDefinition } from '../instruments/types';
import { audioEngine } from '../audio/audioEngine';
import { midiToFrequency } from '../theory/notes';
import { parseNoteText, SAMPLE_NOTE_PRESETS } from '../theory/noteParser';
import { haptic } from '../utils/haptics';
import { playUiClick } from '../utils/uiSounds';

interface NotePlayerPanelProps {
  instrument: InstrumentDefinition;
  language: 'tr' | 'en';
}

/**
 * 100% free, zero-AI, offline note-text parser & player.
 * Works on every selected SYNTARA instrument (Saz, Oud, Piano, Ney, Clarinet, Guitars).
 */
export function NotePlayerPanel({ instrument, language }: NotePlayerPanelProps) {
  const [text, setText] = useState('La Si Do Re~ Do Si La~');
  const [bpm, setBpm] = useState(110);
  const [loop, setLoop] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);

  const timersRef = useRef<number[]>([]);
  const loopRef = useRef(loop);
  loopRef.current = loop;
  const playingRef = useRef(false);

  const defaultOctave = instrument.id === 'bass' ? 2 : instrument.id === 'oud' ? 3 : 4;
  const tokens = useMemo(() => parseNoteText(text, defaultOctave), [text, defaultOctave]);

  const stop = () => {
    playingRef.current = false;
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setPlaying(false);
    setActiveIdx(-1);
  };

  useEffect(() => {
    return () => stop();
  }, []);

  const runSequence = () => {
    if (tokens.length === 0) return;
    playingRef.current = true;
    setPlaying(true);

    const beatMs = 60000 / Math.max(40, Math.min(200, bpm));
    let elapsed = 0;

    tokens.forEach((tok, idx) => {
      const durMs = tok.beats * beatMs;
      const tId = window.setTimeout(() => {
        if (!playingRef.current) return;
        setActiveIdx(idx);
        if (!tok.isRest && tok.midi !== null) {
          audioEngine.playFrequency(
            instrument,
            midiToFrequency(tok.midi),
            Math.max(0.35, (durMs / 1000) * 1.15),
            0.84,
          );
        }
      }, elapsed);
      timersRef.current.push(tId);
      elapsed += durMs;
    });

    const endId = window.setTimeout(() => {
      if (!playingRef.current) return;
      if (loopRef.current) {
        timersRef.current = [];
        runSequence();
      } else {
        stop();
      }
    }, elapsed + 120);
    timersRef.current.push(endId);
  };

  const handleTogglePlay = () => {
    haptic(8);
    if (playing) {
      stop();
    } else {
      playUiClick();
      runSequence();
    }
  };

  return (
    <div className="flex flex-col gap-2.5 rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/[0.08]">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold text-amber-300">
          {language === 'tr' ? 'Nota Gir & Çal (Ücretsiz · AI Yok)' : 'Note Reader & Player'}
        </span>
        {text && (
          <button
            type="button"
            onClick={() => {
              stop();
              setText('');
            }}
            aria-label={language === 'tr' ? 'Temizle' : 'Clear'}
            className="rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Quick presets */}
      <div className="flex flex-wrap gap-1">
        {SAMPLE_NOTE_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              stop();
              playUiClick();
              setText(p.text);
            }}
            className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[10px] font-medium text-slate-200 transition hover:bg-white/15 hover:text-amber-300"
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Freeform note input */}
      <textarea
        value={text}
        onChange={(e) => {
          stop();
          setText(e.target.value);
        }}
        rows={2}
        placeholder={
          language === 'tr'
            ? 'Örn: Do Re Mi Fa Sol~ - La Si Do5'
            : 'Ex: C4 D4 E4 G4~ - A4'
        }
        className="w-full resize-none rounded-lg bg-slate-950/60 p-2 font-mono text-xs text-white placeholder:text-slate-400 ring-1 ring-white/[0.1] focus:outline-none focus:ring-amber-400/60"
      />

      <p className="text-[10px] leading-snug text-slate-400">
        {language === 'tr'
          ? 'Do–Si veya C–B · # / b diyez-bemol · ~ uzun · - es · 2–6 oktav'
          : 'Do–Si or C–B · # / b accidentals · ~ hold · - rest · 2–6 octave'}
      </p>

      {/* Parsed note pills with live playback highlight */}
      {tokens.length > 0 && (
        <div className="flex max-h-20 flex-wrap gap-1 overflow-y-auto">
          {tokens.map((tok, i) => (
            <button
              key={`${tok.raw}-${i}`}
              type="button"
              onClick={() => {
                if (!tok.isRest && tok.midi !== null) {
                  audioEngine.playFrequency(instrument, midiToFrequency(tok.midi), 1.1, 0.85);
                }
              }}
              className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold transition ${
                activeIdx === i
                  ? 'scale-105 bg-amber-500 text-slate-950'
                  : tok.isRest
                    ? 'bg-white/[0.03] text-slate-500'
                    : 'bg-white/[0.08] text-slate-100 hover:bg-white/15'
              }`}
            >
              {tok.label}
            </button>
          ))}
        </div>
      )}

      {/* BPM slider + Play / Loop controls */}
      <div className="flex items-center gap-2">
        <span className="w-12 shrink-0 font-mono text-[10px] font-semibold text-slate-300">
          {bpm} BPM
        </span>
        <input
          type="range"
          min={50}
          max={180}
          value={bpm}
          onChange={(e) => setBpm(Number(e.target.value))}
          aria-label="BPM"
          className="studio-slider flex-1"
        />
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleTogglePlay}
          disabled={tokens.length === 0}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-amber-500 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-400 disabled:opacity-40"
        >
          {playing ? (
            <>
              <Square className="h-3.5 w-3.5" aria-hidden="true" />
              {language === 'tr' ? 'Durdur' : 'Stop'}
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              {language === 'tr'
                ? `Çal (${tokens.length})`
                : `Play (${tokens.length})`}
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => {
            playUiClick();
            setLoop((l) => !l);
          }}
          aria-pressed={loop}
          aria-label={language === 'tr' ? 'Döngü' : 'Loop'}
          className={`rounded-xl p-2 transition ${
            loop
              ? 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/40'
              : 'bg-white/[0.06] text-slate-400 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Repeat className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

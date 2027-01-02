import type { InstrumentId } from '../instruments/types';

/**
 * Step 1: Real per-note multi-sampled instrument recordings (1 sample per MIDI note,
 * zero pitch-shifting when available), sourced from open-source FluidR3_GM via jsDelivr.
 * Falls back transparently to physical modeling while loading or offline.
 */
const CDN_BASE = 'https://cdn.jsdelivr.net/gh/gleitz/midi-js-soundfonts@gh-pages/FluidR3_GM';

const FLUID_SOUND_MAP: Record<InstrumentId, string> = {
  classical: 'acoustic_guitar_nylon',
  acoustic: 'acoustic_guitar_steel',
  electric: 'electric_guitar_clean',
  bass: 'electric_bass_finger',
  piano: 'bright_acoustic_piano',
  clarinet: 'clarinet',
  ney: 'shakuhachi',
  saz: 'acoustic_guitar_steel',
  oud: 'acoustic_guitar_nylon',
};

const FLAT_NOTE_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'] as const;

export function midiToSampleNoteName(midi: number): string {
  const clamped = Math.max(21, Math.min(108, Math.round(midi)));
  const name = FLAT_NOTE_NAMES[clamped % 12];
  const octave = Math.floor(clamped / 12) - 1;
  return `${name}${octave}`;
}

export function getSampleUrl(instrumentId: InstrumentId, midi: number): string {
  const soundfont = FLUID_SOUND_MAP[instrumentId] ?? 'acoustic_guitar_nylon';
  const noteName = midiToSampleNoteName(midi);
  return `${CDN_BASE}/${soundfont}-mp3/${noteName}.mp3`;
}

export class MultiSampleLibrary {
  private buffers = new Map<string, AudioBuffer | null>();
  private inflight = new Map<string, Promise<AudioBuffer | null>>();

  private key(instrumentId: InstrumentId, midi: number): string {
    return `${instrumentId}:${Math.round(midi)}`;
  }

  public getCached(instrumentId: InstrumentId, midi: number): AudioBuffer | null {
    return this.buffers.get(this.key(instrumentId, midi)) ?? null;
  }

  public loadNote(
    ctx: AudioContext,
    instrumentId: InstrumentId,
    midi: number,
  ): Promise<AudioBuffer | null> {
    const k = this.key(instrumentId, midi);
    if (this.buffers.has(k)) {
      return Promise.resolve(this.buffers.get(k) ?? null);
    }
    const existing = this.inflight.get(k);
    if (existing) return existing;

    const url = getSampleUrl(instrumentId, midi);
    const task = (async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) {
          this.buffers.set(k, null);
          return null;
        }
        const arrayBuf = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arrayBuf);
        this.buffers.set(k, decoded);
        return decoded;
      } catch {
        this.buffers.set(k, null);
        return null;
      } finally {
        this.inflight.delete(k);
      }
    })();

    this.inflight.set(k, task);
    return task;
  }

  /**
   * Gently preloads the core playable note range for an instrument in small batches
   * so mobile bandwidth & CPU stay light while keeping latency near zero.
   */
  public preloadRange(
    ctx: AudioContext,
    instrumentId: InstrumentId,
    midiNotes: number[],
  ): void {
    const unique = Array.from(new Set(midiNotes.map((m) => Math.round(m))));
    const queue = unique.filter((m) => !this.buffers.has(this.key(instrumentId, m)));
    if (queue.length === 0) return;

    const batchSize = 4;
    let idx = 0;

    const nextBatch = () => {
      const slice = queue.slice(idx, idx + batchSize);
      idx += batchSize;
      if (slice.length === 0) return;
      Promise.allSettled(slice.map((m) => this.loadNote(ctx, instrumentId, m))).then(() => {
        if (idx < queue.length) {
          window.setTimeout(nextBatch, 60);
        }
      });
    };

    nextBatch();
  }
}

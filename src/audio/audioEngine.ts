import type { InstrumentDefinition, InstrumentId } from '../instruments/types';
import { midiToFrequency } from '../theory/notes';
import { createEffectChain, type EffectChain } from './effects';
import { synthesizeKarplusStrongBuffer } from './karplusStrong';

type StringPluckListener = (instrumentId: InstrumentId, stringIndex: number, fret: number) => void;

class HybridAudioEngine {
  private ctx: AudioContext | null = null;
  private sampleCache = new Map<string, AudioBuffer | null>();
  private chains = new Map<InstrumentId, EffectChain>();
  private masterVolume = 0.72;
  private muted = false;
  private listeners = new Set<StringPluckListener>();
  private activeTimers: number[] = [];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setMasterVolume(volume: number): void {
    this.masterVolume = Math.max(0, Math.min(1, volume));
    this.resetChains();
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.resetChains();
  }

  public subscribePluck(listener: StringPluckListener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emitPluck(instrumentId: InstrumentId, stringIndex: number, fret: number): void {
    for (const listener of this.listeners) {
      listener(instrumentId, stringIndex, fret);
    }
  }

  private resetChains(): void {
    for (const chain of this.chains.values()) {
      chain.dispose();
    }
    this.chains.clear();
  }

  private getChain(ctx: AudioContext, instrument: InstrumentDefinition): EffectChain {
    let chain = this.chains.get(instrument.id);
    if (!chain) {
      const effectiveGain = this.muted ? 0 : this.masterVolume;
      chain = createEffectChain(ctx, instrument.audio, effectiveGain);
      chain.output.connect(ctx.destination);
      this.chains.set(instrument.id, chain);
    }
    return chain;
  }

  /** Optional sample mode (enable once real WAV files are placed in /public/samples/). */
  public samplesEnabled = false;

  private async tryGetSampleBuffer(
    ctx: AudioContext,
    instrument: InstrumentDefinition,
    stringIndex: number,
  ): Promise<AudioBuffer | null> {
    if (!this.samplesEnabled || !instrument.audio.sampleBasePath) return null;
    const key = `${instrument.id}:${stringIndex}`;
    if (this.sampleCache.has(key)) {
      return this.sampleCache.get(key) ?? null;
    }

    const url = `${instrument.audio.sampleBasePath}/string_${stringIndex}.wav`;
    try {
      const res = await fetch(url, { method: 'GET' });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || contentType.includes('text/html')) {
        this.sampleCache.set(key, null);
        return null;
      }
      const arrayBuf = await res.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arrayBuf);
      this.sampleCache.set(key, decoded);
      return decoded;
    } catch {
      this.sampleCache.set(key, null);
      return null;
    }
  }

  public playNote(
    instrument: InstrumentDefinition,
    stringIndex: number,
    fret: number,
    velocity = 0.85,
  ): void {
    const str = instrument.strings[stringIndex];
    if (!str || fret < 0) return;

    this.emitPluck(instrument.id, stringIndex, fret);

    if (this.muted || this.masterVolume <= 0.001) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const midi = str.midi + fret;
    const freq = midiToFrequency(midi);
    const chain = this.getChain(ctx, instrument);

    const cachedSample = this.sampleCache.get(`${instrument.id}:${stringIndex}`);
    if (cachedSample) {
      const source = ctx.createBufferSource();
      source.buffer = cachedSample;
      source.playbackRate.value = Math.pow(2, fret / 12);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(velocity, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + instrument.audio.decay);
      source.connect(gain);
      gain.connect(chain.input);
      source.start();
      source.stop(ctx.currentTime + instrument.audio.decay + 0.05);
      return;
    }

    if (this.samplesEnabled && !this.sampleCache.has(`${instrument.id}:${stringIndex}`)) {
      void this.tryGetSampleBuffer(ctx, instrument, stringIndex);
    }

    const buffer = synthesizeKarplusStrongBuffer(
      ctx,
      freq,
      instrument.audio.decay,
      instrument.audio.damping,
      velocity,
    );
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const env = ctx.createGain();
    const now = ctx.currentTime;
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(velocity, now + instrument.audio.attack);
    env.gain.exponentialRampToValueAtTime(0.001, now + instrument.audio.decay);

    source.connect(env);
    env.connect(chain.input);
    source.start(now);
    source.stop(now + instrument.audio.decay + 0.05);
  }

  /** Plays an arbitrary frequency in Hz through the instrument's effect chain (for Tuner & Intonation labs). */
  public playFrequency(
    instrument: InstrumentDefinition,
    freqHz: number,
    durationSec = 1.8,
    velocity = 0.85,
  ): void {
    if (this.muted || this.masterVolume <= 0.001) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const chain = this.getChain(ctx, instrument);
    const buffer = synthesizeKarplusStrongBuffer(
      ctx,
      Math.max(35, freqHz),
      durationSec,
      instrument.audio.damping,
      velocity,
    );
    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const env = ctx.createGain();
    const now = ctx.currentTime;
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(velocity, now + instrument.audio.attack);
    env.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    source.connect(env);
    env.connect(chain.input);
    source.start(now);
    source.stop(now + durationSec + 0.05);
  }

  public playMetronomeClick(accent = false): void {
    if (this.muted || this.masterVolume <= 0.001) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(accent ? 1180 : 780, now);
    osc.frequency.exponentialRampToValueAtTime(accent ? 520 : 380, now + 0.045);

    const peak = Math.min(0.45, this.masterVolume * (accent ? 0.42 : 0.24));
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  public stopScheduled(): void {
    for (const id of this.activeTimers) {
      window.clearTimeout(id);
    }
    this.activeTimers = [];
  }

  public strumChord(
    instrument: InstrumentDefinition,
    frets: number[],
    delayMs = 42,
    velocity = 0.8,
  ): void {
    this.stopScheduled();
    let step = 0;
    frets.forEach((fret, stringIndex) => {
      if (fret < 0 || !instrument.strings[stringIndex]) return;
      const delay = step * delayMs;
      step += 1;
      const timer = window.setTimeout(() => {
        this.playNote(instrument, stringIndex, fret, velocity);
      }, delay);
      this.activeTimers.push(timer);
    });
  }

  public playSequence(
    instrument: InstrumentDefinition,
    notes: Array<{ stringIndex: number; fret: number }>,
    stepMs = 260,
  ): void {
    this.stopScheduled();
    notes.forEach((item, idx) => {
      const timer = window.setTimeout(() => {
        this.playNote(instrument, item.stringIndex, item.fret, 0.82);
      }, idx * stepMs);
      this.activeTimers.push(timer);
    });
  }
}

export const audioEngine = new HybridAudioEngine();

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

  private playSynthesizedVoice(
    ctx: AudioContext,
    instrument: InstrumentDefinition,
    freqHz: number,
    durationSec: number,
    velocity: number,
  ): boolean {
    const mode = instrument.audio.synthesis;
    if (!mode || mode === 'karplus') return false;

    const chain = this.getChain(ctx, instrument);
    const now = ctx.currentTime;
    const freq = Math.max(40, freqHz);
    const out = ctx.createGain();
    out.connect(chain.input);

    if (mode === 'piano') {
      // Rich harmonic piano: fundamental + 2nd + 3rd + subtle detuned unison + hammer click
      const ratios = [1, 1.0012, 2, 3];
      const weights = [0.62, 0.36, 0.28, 0.14];
      const types: OscillatorType[] = ['triangle', 'sine', 'sine', 'sine'];
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(Math.min(6200, freq * 8), now);
      lp.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 2.2), now + durationSec * 0.75);
      lp.connect(out);

      ratios.forEach((ratio, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = types[i];
        osc.frequency.setValueAtTime(freq * ratio, now);
        g.gain.setValueAtTime(velocity * weights[i], now);
        g.gain.exponentialRampToValueAtTime(0.0008, now + durationSec / (1 + i * 0.45));
        osc.connect(g);
        g.connect(lp);
        osc.start(now);
        osc.stop(now + durationSec + 0.05);
      });

      out.gain.setValueAtTime(0.001, now);
      out.gain.linearRampToValueAtTime(0.85, now + 0.006);
      out.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);
      return true;
    }

    if (mode === 'ney') {
      // Breathy Turkish ney: warm flute sine + soft 2nd harmonic + gentle vibrato + bandpassed breath noise
      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();
      vib.frequency.setValueAtTime(4.8, now);
      vibGain.gain.setValueAtTime(freq * 0.0085, now);
      vib.connect(vibGain);

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      vibGain.connect(osc1.frequency);

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);
      const o2g = ctx.createGain();
      o2g.gain.setValueAtTime(0.11, now);

      // Soft breath turbulence noise
      const nLen = Math.floor(ctx.sampleRate * Math.min(2.2, durationSec));
      const nBuf = ctx.createBuffer(1, nLen, ctx.sampleRate);
      const nd = nBuf.getChannelData(0);
      for (let i = 0; i < nLen; i++) nd[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = nBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(freq * 1.4, now);
      bp.Q.setValueAtTime(3.2, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.18, now);

      osc1.connect(out);
      osc2.connect(o2g);
      o2g.connect(out);
      noise.connect(bp);
      bp.connect(ng);
      ng.connect(out);

      out.gain.setValueAtTime(0.001, now);
      out.gain.linearRampToValueAtTime(velocity * 0.72, now + instrument.audio.attack);
      out.gain.setValueAtTime(velocity * 0.65, now + Math.max(instrument.audio.attack + 0.05, durationSec * 0.6));
      out.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

      vib.start(now);
      osc1.start(now);
      osc2.start(now);
      noise.start(now);
      vib.stop(now + durationSec + 0.05);
      osc1.stop(now + durationSec + 0.05);
      osc2.stop(now + durationSec + 0.05);
      noise.stop(now + durationSec + 0.05);
      return true;
    }

    // Clarinet: warm odd-harmonic square/triangle reed filtered through wood body resonance + vibrato
    const vib = ctx.createOscillator();
    const vibGain = ctx.createGain();
    vib.frequency.setValueAtTime(5.4, now);
    vibGain.gain.setValueAtTime(freq * 0.006, now);
    vib.connect(vibGain);

    const osc = ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, now);
    vibGain.connect(osc.frequency);

    const sub = ctx.createOscillator();
    sub.type = 'triangle';
    sub.frequency.setValueAtTime(freq, now);
    const subG = ctx.createGain();
    subG.gain.setValueAtTime(0.35, now);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(2800, freq * 3.4), now);
    lp.Q.setValueAtTime(1.4, now);

    osc.connect(lp);
    sub.connect(subG);
    subG.connect(lp);
    lp.connect(out);

    out.gain.setValueAtTime(0.001, now);
    out.gain.linearRampToValueAtTime(velocity * 0.42, now + instrument.audio.attack);
    out.gain.setValueAtTime(velocity * 0.36, now + Math.max(instrument.audio.attack + 0.05, durationSec * 0.65));
    out.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    vib.start(now);
    osc.start(now);
    sub.start(now);
    vib.stop(now + durationSec + 0.05);
    osc.stop(now + durationSec + 0.05);
    sub.stop(now + durationSec + 0.05);
    return true;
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
    if (this.playSynthesizedVoice(ctx, instrument, freq, instrument.audio.decay, velocity)) {
      return;
    }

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

  /** Plays an arbitrary frequency in Hz through the instrument's effect chain (for Tuner, Piano, Ney, Clarinet). */
  public playFrequency(
    instrument: InstrumentDefinition,
    freqHz: number,
    durationSec = 1.8,
    velocity = 0.85,
  ): void {
    if (this.muted || this.masterVolume <= 0.001) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (this.playSynthesizedVoice(ctx, instrument, freqHz, durationSec, velocity)) {
      return;
    }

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

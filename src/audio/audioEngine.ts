import type { InstrumentDefinition, InstrumentId } from '../instruments/types';
import { midiToFrequency } from '../theory/notes';
import { createEffectChain, type EffectChain } from './effects';
import { synthesizeKarplusStrongBuffer } from './karplusStrong';
import { MultiSampleLibrary } from './sampleLibrary';
import { NaturalNoiseLayer } from './naturalNoises';

type StringPluckListener = (instrumentId: InstrumentId, stringIndex: number, fret: number) => void;

class HybridAudioEngine {
  private ctx: AudioContext | null = null;
  private sampleCache = new Map<string, AudioBuffer | null>();
  private multiSamples = new MultiSampleLibrary();
  private naturalNoises = new NaturalNoiseLayer();
  private lastFretByString = new Map<string, number>();
  private chains = new Map<InstrumentId, EffectChain>();
  private roundRobinCounters = new Map<string, number>();
  private masterVolume = 0.72;
  private muted = false;
  private listeners = new Set<StringPluckListener>();
  private activeTimers: number[] = [];

  /**
   * Step 3: Cycles through 4 subtle round-robin alternate takes per note so
   * repeated taps never produce the robotic "machine-gun" effect.
   */
  private getNextRoundRobinVariant(instrumentId: InstrumentId, midi: number) {
    const key = `${instrumentId}:${Math.round(midi)}`;
    const idx = this.roundRobinCounters.get(key) ?? 0;
    this.roundRobinCounters.set(key, (idx + 1) % 4);
    const variants = [
      { detuneCents: 0, filterMul: 1.0, startOffsetSec: 0, gainMul: 1.0 },
      { detuneCents: -2.4, filterMul: 0.9, startOffsetSec: 0.0018, gainMul: 0.95 },
      { detuneCents: 2.1, filterMul: 1.12, startOffsetSec: 0, gainMul: 1.03 },
      { detuneCents: -1.2, filterMul: 0.84, startOffsetSec: 0.0026, gainMul: 0.92 },
    ];
    return variants[idx];
  }

  /** Step 4: Natural human velocity variance (±10%). */
  private humanizeVelocity(velocity: number): number {
    const jitter = 0.9 + Math.random() * 0.2;
    return Math.max(0.1, Math.min(1, velocity * jitter));
  }

  /** Step 4: Natural human timing jitter (ms). */
  private humanizeDelayMs(spreadMs = 18): number {
    return Math.round(Math.random() * spreadMs);
  }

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

  /** Step 1: Real per-note multi-sampled recordings (1 recording per MIDI note). */
  public multiSamplesEnabled = true;

  /** Optional local WAV sample override (/public/samples/). */
  public samplesEnabled = false;

  /** Gently preloads the core playable note range for an instrument in background batches. */
  public preloadInstrument(instrument: InstrumentDefinition): void {
    if (!this.multiSamplesEnabled || this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    let notes: number[] = [];
    if (instrument.bodyStyle === 'piano') {
      notes = Array.from({ length: 25 }, (_, i) => 48 + i); // C3..C5
    } else if (instrument.bodyStyle === 'ney' || instrument.bodyStyle === 'clarinet') {
      notes = instrument.strings.map((s) => s.midi);
    } else {
      const maxFret = Math.min(12, instrument.fretCount);
      for (const s of instrument.strings) {
        for (let f = 0; f <= maxFret; f++) notes.push(s.midi + f);
      }
    }
    this.multiSamples.preloadRange(ctx, instrument.id, notes);
  }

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

  private getKarplusOptions(instrument: InstrumentDefinition) {
    if (instrument.id === 'saz') {
      return { pickPosition: 0.18, courseDetuneCents: 4.8, sympatheticOctaveGain: 0.14 };
    }
    if (instrument.id === 'oud') {
      return { pickPosition: 0.26, courseDetuneCents: 3.4, sympatheticOctaveGain: 0 };
    }
    if (instrument.id === 'classical') {
      return { pickPosition: 0.27, courseDetuneCents: 0, sympatheticOctaveGain: 0 };
    }
    if (instrument.id === 'acoustic') {
      return { pickPosition: 0.22, courseDetuneCents: 0, sympatheticOctaveGain: 0 };
    }
    return { pickPosition: 0.2, courseDetuneCents: 0, sympatheticOctaveGain: 0 };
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
      // Real piano string inharmonicity: f_n = n * f * sqrt(1 + B * n^2)
      const B = freq < 200 ? 0.00018 : 0.00038;
      const partials = [
        { n: 1, amp: 0.56, detune: -0.9, decayMul: 1.0 },
        { n: 1, amp: 0.42, detune: 0.9, decayMul: 0.96 },
        { n: 2, amp: 0.28, detune: 0.4, decayMul: 0.72 },
        { n: 3, amp: 0.16, detune: -0.3, decayMul: 0.52 },
        { n: 4, amp: 0.09, detune: 0, decayMul: 0.36 },
        { n: 5, amp: 0.05, detune: 0, decayMul: 0.26 },
        { n: 6, amp: 0.028, detune: 0, decayMul: 0.2 },
      ];

      const bodyLP = ctx.createBiquadFilter();
      bodyLP.type = 'lowpass';
      bodyLP.frequency.setValueAtTime(Math.min(7200, freq * (4.5 + velocity * 5)), now);
      bodyLP.frequency.exponentialRampToValueAtTime(
        Math.max(380, freq * 2.1),
        now + durationSec * 0.65,
      );
      bodyLP.Q.setValueAtTime(0.7, now);
      bodyLP.connect(out);

      // Soft felt hammer strike transient (18ms)
      const hLen = Math.floor(ctx.sampleRate * 0.028);
      const hBuf = ctx.createBuffer(1, hLen, ctx.sampleRate);
      const hd = hBuf.getChannelData(0);
      for (let i = 0; i < hLen; i++) {
        hd[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.005));
      }
      const hammer = ctx.createBufferSource();
      hammer.buffer = hBuf;
      const hFilter = ctx.createBiquadFilter();
      hFilter.type = 'bandpass';
      hFilter.frequency.setValueAtTime(Math.min(2600, 420 + freq * 2.2), now);
      hFilter.Q.setValueAtTime(1.1, now);
      const hGain = ctx.createGain();
      hGain.gain.setValueAtTime(velocity * 0.22, now);
      hammer.connect(hFilter);
      hFilter.connect(hGain);
      hGain.connect(out);
      hammer.start(now);

      // Natural frequency-dependent sustain
      const baseDecay = Math.max(1.2, Math.min(3.8, durationSec * (260 / Math.max(120, freq)) * 0.85));

      for (const p of partials) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const stretched = p.n * freq * Math.sqrt(1 + B * p.n * p.n);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(stretched, now);
        osc.detune.setValueAtTime(p.detune, now);
        const pd = baseDecay * p.decayMul;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(velocity * p.amp * 0.65, now + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0005, now + pd);
        osc.connect(g);
        g.connect(bodyLP);
        osc.start(now);
        osc.stop(now + pd + 0.06);
      }

      out.gain.setValueAtTime(0.88, now);
      return true;
    }

    if (mode === 'ney') {
      // Expressive Turkish ney: gentle pitch scoop + delayed human vibrato + airy breath chiff
      const vib = ctx.createOscillator();
      const vibDepth = ctx.createGain();
      vib.frequency.setValueAtTime(4.9, now);
      // Human vibrato enters smoothly AFTER attack (never robotic from t=0!)
      vibDepth.gain.setValueAtTime(0, now);
      vibDepth.gain.linearRampToValueAtTime(0, now + 0.18);
      vibDepth.gain.linearRampToValueAtTime(freq * 0.0075, now + 0.58);
      vib.connect(vibDepth);

      const core = ctx.createOscillator();
      core.type = 'sine';
      // Soft upward lip-breath scoop on attack
      core.frequency.setValueAtTime(freq * 0.986, now);
      core.frequency.exponentialRampToValueAtTime(freq, now + 0.12);
      vibDepth.connect(core.frequency);

      const h2 = ctx.createOscillator();
      h2.type = 'sine';
      h2.frequency.setValueAtTime(freq * 2 * 0.99, now);
      h2.frequency.exponentialRampToValueAtTime(freq * 2, now + 0.12);
      const h2g = ctx.createGain();
      h2g.gain.setValueAtTime(0.14, now);

      const h3 = ctx.createOscillator();
      h3.type = 'sine';
      h3.frequency.setValueAtTime(freq * 3, now);
      const h3g = ctx.createGain();
      h3g.gain.setValueAtTime(0.035, now);

      // Warm filtered pink-ish breath air stream (louder on initial chiff, softer during sustain)
      const nLen = Math.floor(ctx.sampleRate * durationSec);
      const nBuf = ctx.createBuffer(1, nLen, ctx.sampleRate);
      const nd = nBuf.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      for (let i = 0; i < nLen; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.97 * b0 + w * 0.04;
        b1 = 0.85 * b1 + w * 0.12;
        nd[i] = (b0 + b1 + w * 0.08) * 1.4;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = nBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(freq * 1.65, now);
      bp.Q.setValueAtTime(2.6, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.28 * velocity, now + 0.06);
      nGain.gain.exponentialRampToValueAtTime(0.09 * velocity, now + 0.28);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

      core.connect(out);
      h2.connect(h2g);
      h2g.connect(out);
      h3.connect(h3g);
      h3g.connect(out);
      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(out);

      out.gain.setValueAtTime(0.001, now);
      out.gain.linearRampToValueAtTime(velocity * 0.62, now + 0.14);
      out.gain.setValueAtTime(velocity * 0.56, now + Math.max(0.2, durationSec * 0.58));
      out.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);

      vib.start(now);
      core.start(now);
      h2.start(now);
      h3.start(now);
      noise.start(now);
      const stopAt = now + durationSec + 0.05;
      vib.stop(stopAt);
      core.stop(stopAt);
      h2.stop(stopAt);
      h3.stop(stopAt);
      noise.stop(stopAt);
      return true;
    }

    // Clarinet: warm rounded odd-harmonic additive synthesis (zero harsh square wave!)
    const vib = ctx.createOscillator();
    const vibDepth = ctx.createGain();
    vib.frequency.setValueAtTime(5.2, now);
    vibDepth.gain.setValueAtTime(0, now);
    vibDepth.gain.linearRampToValueAtTime(0, now + 0.16);
    vibDepth.gain.linearRampToValueAtTime(freq * 0.0055, now + 0.45);
    vib.connect(vibDepth);

    const toneFilter = ctx.createBiquadFilter();
    toneFilter.type = 'lowpass';
    toneFilter.frequency.setValueAtTime(Math.min(3100, freq * 4.2), now);
    toneFilter.frequency.exponentialRampToValueAtTime(Math.min(2400, freq * 2.9), now + durationSec);
    toneFilter.Q.setValueAtTime(0.9, now);
    toneFilter.connect(out);

    const harmonics = [
      { n: 1, amp: 0.62 },
      { n: 2, amp: 0.09 }, // subtle warm wooden body coloration
      { n: 3, amp: 0.29 },
      { n: 5, amp: 0.13 },
      { n: 7, amp: 0.055 },
      { n: 9, amp: 0.022 },
    ];

    harmonics.forEach((h) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * h.n * 0.993, now);
      osc.frequency.exponentialRampToValueAtTime(freq * h.n, now + 0.06);
      if (h.n === 1) vibDepth.connect(osc.frequency);
      g.gain.setValueAtTime(velocity * h.amp * 0.72, now);
      osc.connect(g);
      g.connect(toneFilter);
      osc.start(now);
      osc.stop(now + durationSec + 0.05);
    });

    // Subtle soft reed chiff on attack (35ms)
    const rLen = Math.floor(ctx.sampleRate * 0.045);
    const rBuf = ctx.createBuffer(1, rLen, ctx.sampleRate);
    const rd = rBuf.getChannelData(0);
    for (let i = 0; i < rLen; i++) {
      rd[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.012));
    }
    const reed = ctx.createBufferSource();
    reed.buffer = rBuf;
    const rbp = ctx.createBiquadFilter();
    rbp.type = 'bandpass';
    rbp.frequency.setValueAtTime(Math.min(2800, freq * 2.5), now);
    rbp.Q.setValueAtTime(1.8, now);
    const rg = ctx.createGain();
    rg.gain.setValueAtTime(velocity * 0.12, now);
    reed.connect(rbp);
    rbp.connect(rg);
    rg.connect(out);
    reed.start(now);

    out.gain.setValueAtTime(0.001, now);
    out.gain.linearRampToValueAtTime(velocity * 0.68, now + 0.075);
    out.gain.setValueAtTime(velocity * 0.58, now + Math.max(0.12, durationSec * 0.62));
    out.gain.exponentialRampToValueAtTime(0.0008, now + durationSec);

    vib.start(now);
    vib.stop(now + durationSec + 0.05);
    return true;
  }

  /**
   * Plays a single phase-clean multi-sampled AudioBuffer per note.
   * Preserves the real recording's own natural sustain/decay (no double-exponential
   * choking!) while letting note length breathe naturally — shorter & snappier
   * on soft/high/fast plucks, fuller & longer on strong/bass/sustained notes.
   */
  private playDecodedSample(
    ctx: AudioContext,
    instrument: InstrumentDefinition,
    buffer: AudioBuffer,
    midi: number,
    durationSec: number,
    velocity: number,
  ): void {
    const chain = this.getChain(ctx, instrument);
    const rr = this.getNextRoundRobinVariant(instrument.id, midi);
    const v = Math.max(0.08, Math.min(0.95, this.humanizeVelocity(velocity) * rr.gainMul));
    const now = ctx.currentTime;

    const maxBufDur = Math.max(0.35, buffer.duration);
    const startOffset = Math.min(rr.startOffsetSec, Math.max(0, maxBufDur - 0.2));
    const availableDur = Math.max(0.25, maxBufDur - startOffset);

    // Pitch-scaled natural length: low notes ring longer, high notes release sooner
    const pitchScale = Math.max(0.55, Math.min(1.45, Math.pow(2, (58 - midi) / 26)));
    // Velocity & subtle human articulation: soft notes breathe shorter, strong notes ring longer
    const isLongVoice =
      instrument.id === 'bass' ||
      instrument.id === 'electric' ||
      instrument.id === 'acoustic' ||
      instrument.id === 'piano' ||
      instrument.id === 'ney';
    const articulation = (isLongVoice ? 0.92 : 0.72) + v * 0.45 + (Math.random() - 0.35) * 0.28;
    const desiredDur = Math.max(
      0.38,
      Math.min(availableDur, durationSec * pitchScale * articulation),
    );

    // Smooth release tail only at the end — NEVER choke the real recording's natural decay early
    const releaseSec = Math.min(0.45, Math.max(0.14, desiredDur * 0.24));
    const holdEnd = Math.max(0.04, desiredDur - releaseSec);
    const totalDur = Math.min(availableDur, desiredDur);

    const isOud = instrument.id === 'oud';

    if (isOud) {
      // Authentic double-course (çift tel) Turkish/Arabic Oud:
      // Two micro-detuned strings swept ~7ms apart by the risha create a lush
      // woody chorus bloom without phase cancellation.
      const courses = [
        { delaySec: 0, detune: -3.8, amp: 0.48 },
        { delaySec: 0.007, detune: 3.8, amp: 0.38 },
      ];
      for (const c of courses) {
        const t0 = now + c.delaySec;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.playbackRate.value = 1.0;
        src.detune.setValueAtTime(rr.detuneCents * 0.4 + c.detune, t0);

        // Flexible risha attack -> warm cedar/pear-bowl wooden decay sweep
        const lpf = ctx.createBiquadFilter();
        lpf.type = 'lowpass';
        lpf.frequency.setValueAtTime(2400 + v * 1900, t0);
        lpf.frequency.exponentialRampToValueAtTime(1150 + v * 650, t0 + Math.max(0.35, totalDur * 0.85));
        lpf.Q.setValueAtTime(1.1, t0);

        // Hollow wooden bowl body bump (~235 Hz)
        const bowl = ctx.createBiquadFilter();
        bowl.type = 'peaking';
        bowl.frequency.setValueAtTime(235, t0);
        bowl.Q.setValueAtTime(1.8, t0);
        bowl.gain.setValueAtTime(3.2, t0);

        const g = ctx.createGain();
        const atk = 0.008 + (1 - v) * 0.008;
        const peak = Math.max(0.001, v * c.amp);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(peak, t0 + atk);
        g.gain.setValueAtTime(peak, t0 + Math.max(atk + 0.02, holdEnd));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + totalDur);

        src.connect(bowl);
        bowl.connect(lpf);
        lpf.connect(g);
        g.connect(chain.input);
        src.start(t0, startOffset);
        src.stop(t0 + totalDur + 0.05);
      }
      return;
    }

    const isSaz = instrument.id === 'saz';

    if (isSaz) {
      // Authentic double-course Turkish Bağlama (Saz):
      // Bright steel-string acoustic foundation swept 4.5ms apart with warm mulberry-bowl body.
      const courses = [
        { delaySec: 0, detune: -4.0, amp: 0.45 },
        { delaySec: 0.0045, detune: 4.0, amp: 0.37 },
      ];
      for (const c of courses) {
        const t0 = now + c.delaySec;
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.playbackRate.value = 1.0;
        src.detune.setValueAtTime(rr.detuneCents * 0.4 + c.detune, t0);

        const bowl = ctx.createBiquadFilter();
        bowl.type = 'peaking';
        bowl.frequency.setValueAtTime(330, t0);
        bowl.Q.setValueAtTime(1.7, t0);
        bowl.gain.setValueAtTime(2.0, t0);

        const presence = ctx.createBiquadFilter();
        presence.type = 'peaking';
        presence.frequency.setValueAtTime(2750, t0);
        presence.Q.setValueAtTime(1.3, t0);
        presence.gain.setValueAtTime(1.2, t0);

        const lpf = ctx.createBiquadFilter();
        lpf.type = 'lowpass';
        lpf.frequency.setValueAtTime(Math.min(7600, 3600 + v * 3600), t0);
        lpf.Q.setValueAtTime(0.6, t0);

        const g = ctx.createGain();
        const atk = 0.003 + (1 - v) * 0.005;
        const peak = Math.max(0.001, v * c.amp);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(peak, t0 + atk);
        g.gain.setValueAtTime(peak, t0 + Math.max(atk + 0.02, holdEnd));
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + totalDur);

        src.connect(bowl);
        bowl.connect(presence);
        presence.connect(lpf);
        lpf.connect(g);
        g.connect(chain.input);
        src.start(t0, startOffset);
        src.stop(t0 + totalDur + 0.05);
      }
      return;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    // Exact per-note recording -> playbackRate strictly 1.0 (zero pitch-shifting!)
    source.playbackRate.value = 1.0;
    // Very subtle round-robin micro-variation so repeated notes sound organic yet in tune
    source.detune.setValueAtTime(rr.detuneCents * 0.45, now);

    // Single gentle velocity-sensitive lowpass filter (zero parallel phase cancellation!)
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const baseCutoff = 2200 + v * 6800;
    filter.frequency.setValueAtTime(Math.min(11000, baseCutoff * rr.filterMul), now);
    filter.Q.setValueAtTime(0.55, now);

    // Click-free attack -> FULL natural hold (preserves real sample decay) -> smooth tail fade
    const gain = ctx.createGain();
    const attackSec = 0.004 + (1 - v) * 0.01;
    const peak = Math.max(0.001, v * 0.8);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + attackSec);
    gain.gain.setValueAtTime(peak, now + Math.max(attackSec + 0.01, holdEnd));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + totalDur);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(chain.input);
    source.start(now, startOffset);
    source.stop(now + totalDur + 0.04);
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

    // Step 6: Quiet natural noises (~-18 dB under the note)
    this.naturalNoises.triggerAttack(ctx, chain.input, instrument, velocity);
    const stringKey = `${instrument.id}:${stringIndex}`;
    const prevFret = this.lastFretByString.get(stringKey);
    if (
      instrument.family === 'string' &&
      str.wound &&
      prevFret !== undefined &&
      Math.abs(fret - prevFret) >= 3
    ) {
      this.naturalNoises.triggerPositionSqueak(ctx, chain.input, velocity, fret > prevFret);
    }
    this.lastFretByString.set(stringKey, fret);
    this.naturalNoises.triggerRelease(
      ctx,
      chain.input,
      ctx.currentTime + Math.max(0.35, instrument.audio.decay - 0.1),
      velocity,
    );

    // Step 1: Use exact per-note real recording if loaded (zero pitch shifting)
    if (this.multiSamplesEnabled) {
      const realBuf = this.multiSamples.getCached(instrument.id, midi);
      if (realBuf) {
        this.playDecodedSample(ctx, instrument, realBuf, midi, instrument.audio.decay, velocity);
        return;
      }
      // Queue exact note download immediately so the very next pluck uses the real recording
      void this.multiSamples.loadNote(ctx, instrument.id, midi);
    }

    if (this.playSynthesizedVoice(ctx, instrument, freq, instrument.audio.decay, velocity)) {
      return;
    }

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
      this.getKarplusOptions(instrument),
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

    // Step 1: Use exact per-note real recording when playing an exact equal-temperament note
    if (this.multiSamplesEnabled && freqHz >= 32) {
      const midi = Math.round(69 + 12 * Math.log2(freqHz / 440));
      const exactFreq = midiToFrequency(midi);
      if (Math.abs(freqHz - exactFreq) <= 0.35) {
        const realBuf = this.multiSamples.getCached(instrument.id, midi);
        if (realBuf) {
          this.playDecodedSample(ctx, instrument, realBuf, midi, durationSec, velocity);
          return;
        }
        void this.multiSamples.loadNote(ctx, instrument.id, midi);
      }
    }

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
      this.getKarplusOptions(instrument),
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
    // Ensure simultaneous notes are still slightly staggered (min 12ms feel)
    const baseStepMs = Math.max(12, delayMs);
    let step = 0;
    let cumulativeMs = 0;
    frets.forEach((fret, stringIndex) => {
      if (fret < 0 || !instrument.strings[stringIndex]) return;
      const jitter = step === 0 ? 0 : this.humanizeDelayMs(16);
      // Natural wrist acceleration: slight stagger per string + subtle jitter
      const delay = step === 0 ? 0 : cumulativeMs + jitter;
      cumulativeMs += baseStepMs * (0.92 + Math.random() * 0.16);
      // Real hands hit bass strings slightly warmer/stronger on downstrokes
      const accentMul = step === 0 ? 1.04 : Math.max(0.82, 1 - step * 0.025);
      const noteVel = this.humanizeVelocity(velocity * accentMul);
      step += 1;
      const timer = window.setTimeout(() => {
        this.playNote(instrument, stringIndex, fret, noteVel);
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
      const jitter = idx === 0 ? 0 : this.humanizeDelayMs(20) - 10;
      const delay = Math.max(0, idx * stepMs + jitter);
      const noteVel = this.humanizeVelocity(idx % 4 === 0 ? 0.88 : 0.78);
      const timer = window.setTimeout(() => {
        this.playNote(instrument, item.stringIndex, item.fret, noteVel);
      }, delay);
      this.activeTimers.push(timer);
    });
  }
}

export const audioEngine = new HybridAudioEngine();

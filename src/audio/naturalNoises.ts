import type { InstrumentDefinition } from '../instruments/types';

/** Linear amplitude corresponding to approximately -18 dB under the main note. */
export const NATURAL_NOISE_GAIN = 0.126;

/**
 * Step 6: Procedural micro-noises layered ~18 dB beneath the main note to add
 * tactile realism (pick/nail attack, wound-string position squeaks, release brush).
 * Generated once as tiny cached buffers -> negligible CPU/memory on mobile.
 */
export class NaturalNoiseLayer {
  private attackBuf: AudioBuffer | null = null;
  private squeakBuf: AudioBuffer | null = null;
  private releaseBuf: AudioBuffer | null = null;

  private ensureBuffers(ctx: AudioContext): void {
    const sr = ctx.sampleRate;
    if (!this.attackBuf) {
      const len = Math.floor(sr * 0.03);
      const buf = ctx.createBuffer(1, len, sr);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const fadeIn = Math.min(1, i / 18);
        d[i] = (Math.random() * 2 - 1) * fadeIn * Math.exp(-t * 6.5);
      }
      this.attackBuf = buf;
    }

    if (!this.squeakBuf) {
      const len = Math.floor(sr * 0.095);
      const buf = ctx.createBuffer(1, len, sr);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        // Soft bell-shaped finger slide over wound string ridges
        const env = Math.sin(Math.PI * t);
        const ridge = 0.6 + 0.4 * Math.sin(2 * Math.PI * t * 18);
        d[i] = (Math.random() * 2 - 1) * env * ridge;
      }
      this.squeakBuf = buf;
    }

    if (!this.releaseBuf) {
      const len = Math.floor(sr * 0.045);
      const buf = ctx.createBuffer(1, len, sr);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t) * 0.8;
      }
      this.releaseBuf = buf;
    }
  }

  public triggerAttack(
    ctx: AudioContext,
    destination: AudioNode,
    instrument: InstrumentDefinition,
    velocity: number,
  ): void {
    this.ensureBuffers(ctx);
    if (!this.attackBuf) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.attackBuf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    const isSoft =
      instrument.id === 'classical' || instrument.id === 'oud' || instrument.id === 'ney';
    bp.frequency.setValueAtTime(
      instrument.family === 'keyboard'
        ? 480
        : isSoft
          ? 1450
          : instrument.id === 'saz'
            ? 2750
            : 2150,
      now,
    );
    bp.Q.setValueAtTime(1.6, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(velocity * NATURAL_NOISE_GAIN * 0.42, now);

    src.connect(bp);
    bp.connect(g);
    g.connect(destination);
    src.start(now);
    src.stop(now + 0.035);
  }

  public triggerPositionSqueak(
    ctx: AudioContext,
    destination: AudioNode,
    velocity: number,
    upward: boolean,
  ): void {
    this.ensureBuffers(ctx);
    if (!this.squeakBuf) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.squeakBuf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    const startFreq = upward ? 1900 : 3200;
    const endFreq = upward ? 3400 : 1750;
    bp.frequency.setValueAtTime(startFreq, now);
    bp.frequency.exponentialRampToValueAtTime(endFreq, now + 0.088);
    bp.Q.setValueAtTime(6.2, now);

    const g = ctx.createGain();
    // Subtle wound-string slide squeak just under -18 dB
    g.gain.setValueAtTime(velocity * NATURAL_NOISE_GAIN * 0.72, now);

    src.connect(bp);
    bp.connect(g);
    g.connect(destination);
    src.start(now);
    src.stop(now + 0.1);
  }

  public triggerRelease(
    ctx: AudioContext,
    destination: AudioNode,
    releaseTimeSec: number,
    velocity: number,
  ): void {
    this.ensureBuffers(ctx);
    if (!this.releaseBuf) return;

    const start = Math.max(ctx.currentTime + 0.05, releaseTimeSec);
    const src = ctx.createBufferSource();
    src.buffer = this.releaseBuf;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(920, start);

    const g = ctx.createGain();
    g.gain.setValueAtTime(velocity * NATURAL_NOISE_GAIN * 0.55, start);

    src.connect(lp);
    lp.connect(g);
    g.connect(destination);
    src.start(start);
    src.stop(start + 0.05);
  }
}

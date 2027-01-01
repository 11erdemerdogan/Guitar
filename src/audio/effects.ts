import type { AudioProfile } from '../instruments/types';

export interface EffectChain {
  input: AudioNode;
  output: AudioNode;
  dispose: () => void;
}

function makeDriveCurve(amount: number): Float32Array<ArrayBuffer> {
  const samples = 512;
  const curve = new Float32Array(samples) as Float32Array<ArrayBuffer>;
  const k = Math.max(0.05, amount * 8);
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    // Gentle warm tube-style soft saturation without harsh fizz
    curve[i] = Math.tanh(x * (1 + k * 0.28)) / Math.tanh(1 + k * 0.28);
  }
  return curve;
}

/**
 * Generates a smooth, dark wooden room impulse response with zero metallic ringing.
 */
function createWarmHallImpulse(ctx: AudioContext, seconds = 1.35, decay = 2.9): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * seconds);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  const earlyDelaysMs = [12, 21, 31, 43];
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let e = 0; e < earlyDelaysMs.length; e++) {
      const delaySamples = Math.floor(((earlyDelaysMs[e] + ch * 2.5) / 1000) * sampleRate);
      if (delaySamples < length) {
        data[delaySamples] += (0.18 / (e + 1)) * (e % 2 === 0 ? 1 : -1);
      }
    }

    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const env = Math.pow(1 - t, decay) * Math.min(1, i / (sampleRate * 0.02));
      const raw = (Math.random() * 2 - 1) * env * 0.28;
      const cutoffAlpha = 0.07 + (1 - t) * 0.18;
      lp += cutoffAlpha * (raw - lp);
      data[i] += lp;
    }
  }
  return impulse;
}

/**
 * Compact 34ms guitar cabinet speaker IR (warm low-mid, smooth high roll-off).
 */
function createCabinetImpulse(ctx: AudioContext): AudioBuffer {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * 0.034);
  const buf = ctx.createBuffer(1, len, sr);
  const d = buf.getChannelData(0);

  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const env = Math.exp(-t * 115) * Math.min(1, i / 12);
    const cabBody = Math.sin(2 * Math.PI * 110 * t) * 0.35;
    const noise = (Math.random() * 2 - 1) * 0.45;
    const raw = (cabBody + noise) * env;
    lp += 0.28 * (raw - lp);
    hp = 0.95 * (hp + lp - prev);
    prev = lp;
    d[i] = hp;
  }
  return buf;
}

export function createEffectChain(
  ctx: AudioContext,
  profile: AudioProfile,
  masterGainValue: number,
): EffectChain {
  const input = ctx.createGain();
  // Safe input headroom so full 6-string chords never overload EQ/reverb
  input.gain.value = 0.68;

  const isElectric = profile.drive > 0.1;

  // Subtle, balanced acoustic body voicing (prevents stacked EQ clipping)
  const bodyFilter = ctx.createBiquadFilter();
  bodyFilter.type = 'peaking';
  bodyFilter.frequency.value = profile.bodyFreq;
  bodyFilter.Q.value = Math.min(2.0, Math.max(0.8, profile.bodyQ));
  bodyFilter.gain.value = isElectric ? 1.4 : 1.8;

  const plateFilter = ctx.createBiquadFilter();
  plateFilter.type = 'peaking';
  plateFilter.frequency.value = Math.min(950, profile.bodyFreq * 2.1);
  plateFilter.Q.value = 1.4;
  plateFilter.gain.value = isElectric ? 0.8 : 1.0;

  const warmthShelf = ctx.createBiquadFilter();
  warmthShelf.type = 'lowshelf';
  warmthShelf.frequency.value = 160;
  warmthShelf.gain.value = profile.bodyFreq < 150 ? 1.8 : 1.0;

  const presenceDip = ctx.createBiquadFilter();
  presenceDip.type = 'highshelf';
  presenceDip.frequency.value = isElectric ? 3800 : 3400;
  presenceDip.gain.value = isElectric ? -2.0 : -1.8;

  const toneLPF = ctx.createBiquadFilter();
  toneLPF.type = 'lowpass';
  toneLPF.frequency.value = profile.bodyFreq < 150 ? 2200 : isElectric ? 4800 : 6200;
  toneLPF.Q.value = 0.6;

  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = Math.min(-14, profile.compressorThreshold);
  compressor.knee.value = 24;
  compressor.ratio.value = isElectric ? 3.0 : 2.4;
  compressor.attack.value = 0.01;
  compressor.release.value = 0.22;

  // Transparent safety brickwall limiter right before destination so audio never clips
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -2.5;
  limiter.knee.value = 4;
  limiter.ratio.value = 16;
  limiter.attack.value = 0.002;
  limiter.release.value = 0.08;

  // Clean room reverb (15–22% wet)
  const clampedWet = Math.max(0.15, Math.min(0.22, profile.reverbMix));
  const dryGain = ctx.createGain();
  dryGain.gain.value = 1 - clampedWet * 0.4;

  const wetGain = ctx.createGain();
  wetGain.gain.value = clampedWet * 0.85;

  const convolver = ctx.createConvolver();
  convolver.buffer = createWarmHallImpulse(ctx, 1.35, 2.9);

  const output = ctx.createGain();
  output.gain.value = Math.max(0, Math.min(0.9, masterGainValue * profile.gain));

  const disposables: AudioNode[] = [
    input,
    warmthShelf,
    bodyFilter,
    plateFilter,
    presenceDip,
    toneLPF,
    compressor,
    limiter,
    dryGain,
    wetGain,
    convolver,
    output,
  ];

  if (isElectric) {
    const shaper = ctx.createWaveShaper();
    shaper.curve = makeDriveCurve(profile.drive);
    shaper.oversample = '2x';

    const cabConvolver = ctx.createConvolver();
    cabConvolver.buffer = createCabinetImpulse(ctx);

    const delay = ctx.createDelay(0.6);
    delay.delayTime.value = 0.26;
    const delayLPF = ctx.createBiquadFilter();
    delayLPF.type = 'lowpass';
    delayLPF.frequency.value = 2300;
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.2;
    const delayWet = ctx.createGain();
    delayWet.gain.value = 0.1;

    disposables.push(shaper, cabConvolver, delay, delayLPF, delayFeedback, delayWet);

    input.connect(compressor);
    compressor.connect(warmthShelf);
    warmthShelf.connect(bodyFilter);
    bodyFilter.connect(plateFilter);
    plateFilter.connect(shaper);
    shaper.connect(cabConvolver);
    cabConvolver.connect(presenceDip);
    presenceDip.connect(toneLPF);

    toneLPF.connect(dryGain);
    dryGain.connect(limiter);

    toneLPF.connect(delay);
    delay.connect(delayLPF);
    delayLPF.connect(delayFeedback);
    delayFeedback.connect(delay);
    delayLPF.connect(delayWet);
    delayWet.connect(limiter);

    toneLPF.connect(convolver);
    convolver.connect(wetGain);
    wetGain.connect(limiter);
  } else {
    // Pure undistorted acoustic signal path (no WaveShaper!)
    input.connect(warmthShelf);
    warmthShelf.connect(bodyFilter);
    bodyFilter.connect(plateFilter);
    plateFilter.connect(presenceDip);
    presenceDip.connect(toneLPF);
    toneLPF.connect(compressor);

    compressor.connect(dryGain);
    dryGain.connect(limiter);

    compressor.connect(convolver);
    convolver.connect(wetGain);
    wetGain.connect(limiter);
  }

  limiter.connect(output);

  return {
    input,
    output,
    dispose: () => {
      for (const node of disposables) {
        node.disconnect();
      }
    },
  };
}

import type { AudioProfile } from '../instruments/types';

export interface EffectChain {
  input: AudioNode;
  output: AudioNode;
  dispose: () => void;
}

function makeDriveCurve(amount: number): Float32Array<ArrayBuffer> {
  const samples = 512;
  const curve = new Float32Array(samples) as Float32Array<ArrayBuffer>;
  const k = Math.max(0.08, amount * 16);
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    // Soft warm tube-style waveshaping (smooth even at very low drive)
    curve[i] = Math.tanh(x * (1 + k * 0.45)) / Math.tanh(1 + k * 0.45);
  }
  return curve;
}

/**
 * Generates a warm, silky wooden concert-hall impulse response with early
 * reflections and exponentially low-passed diffuse tail (no metallic hiss).
 */
function createWarmHallImpulse(ctx: AudioContext, seconds = 1.8, decay = 2.6): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * seconds);
  const impulse = ctx.createBuffer(2, length, sampleRate);

  const earlyDelaysMs = [11, 19, 27, 38, 49, 63];
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    // Subtle early wooden room reflections
    for (let e = 0; e < earlyDelaysMs.length; e++) {
      const delaySamples = Math.floor(((earlyDelaysMs[e] + ch * 2.5) / 1000) * sampleRate);
      if (delaySamples < length) {
        data[delaySamples] += (0.28 / (e + 1)) * (e % 2 === 0 ? 1 : -1);
      }
    }

    // Progressively darkened diffuse tail
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const env = Math.pow(1 - t, decay) * Math.min(1, i / (sampleRate * 0.015));
      const raw = (Math.random() * 2 - 1) * env * 0.36;
      // Air absorption: reverb gets warmer & darker as tail decays
      const cutoffAlpha = 0.08 + (1 - t) * 0.24;
      lp += cutoffAlpha * (raw - lp);
      data[i] += lp;
    }
  }
  return impulse;
}

/**
 * Step 9: Compact 38ms 4x12 guitar speaker cabinet impulse response.
 * Models warm cabinet thump (~105 Hz), midrange speaker bark (~1.8 kHz),
 * and natural speaker cone roll-off above ~4.2 kHz so electric overdrive
 * never sounds like raw digital buzz. Ultra-light on mobile CPU.
 */
function createCabinetImpulse(ctx: AudioContext): AudioBuffer {
  const sr = ctx.sampleRate;
  const len = Math.floor(sr * 0.038);
  const buf = ctx.createBuffer(1, len, sr);
  const d = buf.getChannelData(0);

  let lp = 0;
  let hp = 0;
  let prev = 0;
  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const env = Math.exp(-t * 105) * Math.min(1, i / 12);
    // Layered resonant modes approximating a miked 4x12 wooden cab
    const cabBody = Math.sin(2 * Math.PI * 108 * t) * 0.42;
    const coneMid = Math.sin(2 * Math.PI * 1780 * t) * 0.16 * Math.exp(-t * 180);
    const noise = (Math.random() * 2 - 1) * 0.65;
    const raw = (cabBody + coneMid + noise) * env;
    // Gentle speaker bandpass shaping (~90Hz–4.2kHz)
    lp += 0.34 * (raw - lp);
    hp = 0.96 * (hp + lp - prev);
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
  const isElectric = profile.drive > 0.1;

  // Primary hollow-body / air-cavity resonance (or amp mid voicing on electric)
  const bodyFilter = ctx.createBiquadFilter();
  bodyFilter.type = 'peaking';
  bodyFilter.frequency.value = profile.bodyFreq;
  bodyFilter.Q.value = Math.min(2.6, Math.max(0.9, profile.bodyQ));
  bodyFilter.gain.value = isElectric ? 2.6 : 4.2;

  // Secondary wooden top-plate resonance (~2.1x fundamental cavity mode)
  const plateFilter = ctx.createBiquadFilter();
  plateFilter.type = 'peaking';
  plateFilter.frequency.value = Math.min(950, profile.bodyFreq * 2.1);
  plateFilter.Q.value = 1.6;
  plateFilter.gain.value = isElectric ? 1.4 : 2.3;

  // Warm low-mid fullness
  const warmthShelf = ctx.createBiquadFilter();
  warmthShelf.type = 'lowshelf';
  warmthShelf.frequency.value = 180;
  warmthShelf.gain.value = profile.bodyFreq < 150 ? 4.5 : 2.2;

  // Gentle presence control to eliminate harsh digital fizz
  const presenceDip = ctx.createBiquadFilter();
  presenceDip.type = 'highshelf';
  presenceDip.frequency.value = isElectric ? 3900 : 3200;
  presenceDip.gain.value = isElectric ? -2.2 : -3.0;

  const shaper = ctx.createWaveShaper();
  shaper.curve = makeDriveCurve(profile.drive);
  shaper.oversample = '2x';

  const toneLPF = ctx.createBiquadFilter();
  toneLPF.type = 'lowpass';
  toneLPF.frequency.value = profile.bodyFreq < 150 ? 1900 : isElectric ? 4600 : 5400;
  toneLPF.Q.value = 0.65;

  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = profile.compressorThreshold;
  compressor.knee.value = 22;
  compressor.ratio.value = isElectric ? 3.2 : 2.6;
  compressor.attack.value = isElectric ? 0.008 : 0.012;
  compressor.release.value = 0.22;

  // Step 5: Balanced real-room convolution reverb strictly in the 15-25% wet window
  const clampedWet = Math.max(0.15, Math.min(0.25, profile.reverbMix));
  const dryGain = ctx.createGain();
  dryGain.gain.value = 1 - clampedWet * 0.45;

  const wetGain = ctx.createGain();
  wetGain.gain.value = clampedWet;

  const convolver = ctx.createConvolver();
  // Compact 1.45s wooden room impulse response keeps mobile convolution CPU light
  convolver.buffer = createWarmHallImpulse(ctx, 1.45, 2.75);

  const output = ctx.createGain();
  output.gain.value = Math.max(0, Math.min(1, masterGainValue * profile.gain));

  const disposables: AudioNode[] = [
    input,
    warmthShelf,
    bodyFilter,
    plateFilter,
    shaper,
    presenceDip,
    toneLPF,
    compressor,
    dryGain,
    wetGain,
    convolver,
    output,
  ];

  if (isElectric) {
    // Step 9: compressor -> amp preamp -> 4x12 cabinet IR -> saturation -> delay + reverb
    const cabConvolver = ctx.createConvolver();
    cabConvolver.buffer = createCabinetImpulse(ctx);

    const delay = ctx.createDelay(0.6);
    delay.delayTime.value = 0.26;
    const delayLPF = ctx.createBiquadFilter();
    delayLPF.type = 'lowpass';
    delayLPF.frequency.value = 2400;
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.24;
    const delayWet = ctx.createGain();
    delayWet.gain.value = 0.14;

    disposables.push(cabConvolver, delay, delayLPF, delayFeedback, delayWet);

    input.connect(compressor);
    compressor.connect(warmthShelf);
    warmthShelf.connect(bodyFilter);
    bodyFilter.connect(plateFilter);
    plateFilter.connect(cabConvolver);
    cabConvolver.connect(shaper);
    shaper.connect(presenceDip);
    presenceDip.connect(toneLPF);

    // Dry + subtle ambient slapback delay + room reverb
    toneLPF.connect(dryGain);
    dryGain.connect(output);

    toneLPF.connect(delay);
    delay.connect(delayLPF);
    delayLPF.connect(delayFeedback);
    delayFeedback.connect(delay);
    delayLPF.connect(delayWet);
    delayWet.connect(output);

    toneLPF.connect(convolver);
    convolver.connect(wetGain);
    wetGain.connect(output);
  } else {
    input.connect(warmthShelf);
    warmthShelf.connect(bodyFilter);
    bodyFilter.connect(plateFilter);
    plateFilter.connect(shaper);
    shaper.connect(presenceDip);
    presenceDip.connect(toneLPF);
    toneLPF.connect(compressor);

    compressor.connect(dryGain);
    dryGain.connect(output);

    compressor.connect(convolver);
    convolver.connect(wetGain);
    wetGain.connect(output);
  }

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

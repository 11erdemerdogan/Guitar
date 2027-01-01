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

export function createEffectChain(
  ctx: AudioContext,
  profile: AudioProfile,
  masterGainValue: number,
): EffectChain {
  const input = ctx.createGain();

  // Primary hollow-body / air-cavity resonance
  const bodyFilter = ctx.createBiquadFilter();
  bodyFilter.type = 'peaking';
  bodyFilter.frequency.value = profile.bodyFreq;
  bodyFilter.Q.value = Math.min(2.4, Math.max(0.8, profile.bodyQ));
  bodyFilter.gain.value = profile.drive > 0.1 ? 2.5 : 3.8;

  // Secondary warm wooden top-plate low-mid fullness
  const warmthShelf = ctx.createBiquadFilter();
  warmthShelf.type = 'lowshelf';
  warmthShelf.frequency.value = 180;
  warmthShelf.gain.value = profile.bodyFreq < 150 ? 4.5 : 2.2;

  // Gentle presence control to eliminate harsh digital fizz
  const presenceDip = ctx.createBiquadFilter();
  presenceDip.type = 'highshelf';
  presenceDip.frequency.value = profile.drive > 0.1 ? 3800 : 3200;
  presenceDip.gain.value = profile.drive > 0.1 ? -2.0 : -3.2;

  const shaper = ctx.createWaveShaper();
  shaper.curve = makeDriveCurve(profile.drive);
  shaper.oversample = '2x';

  const toneLPF = ctx.createBiquadFilter();
  toneLPF.type = 'lowpass';
  toneLPF.frequency.value = profile.bodyFreq < 150 ? 1900 : profile.drive > 0.1 ? 4800 : 5400;
  toneLPF.Q.value = 0.6;

  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = profile.compressorThreshold;
  compressor.knee.value = 22;
  compressor.ratio.value = 2.6;
  compressor.attack.value = 0.012;
  compressor.release.value = 0.22;

  const dryGain = ctx.createGain();
  dryGain.gain.value = 1 - profile.reverbMix * 0.35;

  const wetGain = ctx.createGain();
  wetGain.gain.value = profile.reverbMix * 0.92;

  const convolver = ctx.createConvolver();
  convolver.buffer = createWarmHallImpulse(ctx, 1.75, 2.55);

  const output = ctx.createGain();
  output.gain.value = Math.max(0, Math.min(1, masterGainValue * profile.gain));

  input.connect(warmthShelf);
  warmthShelf.connect(bodyFilter);
  bodyFilter.connect(shaper);
  shaper.connect(presenceDip);
  presenceDip.connect(toneLPF);
  toneLPF.connect(compressor);

  compressor.connect(dryGain);
  dryGain.connect(output);

  compressor.connect(convolver);
  convolver.connect(wetGain);
  wetGain.connect(output);

  return {
    input,
    output,
    dispose: () => {
      input.disconnect();
      warmthShelf.disconnect();
      bodyFilter.disconnect();
      shaper.disconnect();
      presenceDip.disconnect();
      toneLPF.disconnect();
      compressor.disconnect();
      dryGain.disconnect();
      wetGain.disconnect();
      convolver.disconnect();
      output.disconnect();
    },
  };
}

import type { AudioProfile } from '../instruments/types';

export interface EffectChain {
  input: AudioNode;
  output: AudioNode;
  dispose: () => void;
}

function makeDriveCurve(amount: number): Float32Array<ArrayBuffer> {
  const samples = 256;
  const curve = new Float32Array(samples) as Float32Array<ArrayBuffer>;
  const k = Math.max(0, amount) * 18;
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    curve[i] = k === 0 ? x : ((1 + k) * x) / (1 + k * Math.abs(x));
  }
  return curve;
}

function createImpulseResponse(ctx: AudioContext, seconds = 1.4, decay = 2.8): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * seconds);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      data[i] = (Math.random() * 2 - 1) * env * 0.45;
    }
  }
  return impulse;
}

export function createEffectChain(ctx: AudioContext, profile: AudioProfile, masterGainValue: number): EffectChain {
  const input = ctx.createGain();
  const bodyFilter = ctx.createBiquadFilter();
  bodyFilter.type = 'peaking';
  bodyFilter.frequency.value = profile.bodyFreq;
  bodyFilter.Q.value = profile.bodyQ;
  bodyFilter.gain.value = profile.drive > 0.1 ? 3.5 : 4.5;

  const shaper = ctx.createWaveShaper();
  shaper.curve = makeDriveCurve(profile.drive);
  shaper.oversample = '2x';

  const toneLPF = ctx.createBiquadFilter();
  toneLPF.type = 'lowpass';
  toneLPF.frequency.value = profile.bodyFreq < 150 ? 1800 : profile.drive > 0.1 ? 4600 : 5800;

  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = profile.compressorThreshold;
  compressor.knee.value = 18;
  compressor.ratio.value = 3.2;
  compressor.attack.value = 0.008;
  compressor.release.value = 0.18;

  const dryGain = ctx.createGain();
  dryGain.gain.value = 1 - profile.reverbMix * 0.4;

  const wetGain = ctx.createGain();
  wetGain.gain.value = profile.reverbMix;

  const convolver = ctx.createConvolver();
  convolver.buffer = createImpulseResponse(ctx, 1.35, 3.0);

  const output = ctx.createGain();
  output.gain.value = Math.max(0, Math.min(1, masterGainValue * profile.gain));

  input.connect(bodyFilter);
  bodyFilter.connect(shaper);
  shaper.connect(toneLPF);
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
      bodyFilter.disconnect();
      shaper.disconnect();
      toneLPF.disconnect();
      compressor.disconnect();
      dryGain.disconnect();
      wetGain.disconnect();
      convolver.disconnect();
      output.disconnect();
    },
  };
}

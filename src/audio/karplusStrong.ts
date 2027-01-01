/**
 * Extended Karplus-Strong physical-modeling string synthesis:
 * - Fractional-delay linear interpolation (accurate tuning across every fret)
 * - Pick-position comb filtering & softened pluck transient (removes harsh buzz)
 * - Frequency-calibrated natural decay & DC blocker
 * - Optional double-course sympathetic detuned string (for authentic Saz & Oud chorus)
 */
/**
 * Step 10: Computes frequency-dependent loop damping (0.14..0.52) so bass
 * strings sustain richly while high treble strings damp harsh harmonics faster.
 */
export function computeFrequencyDependentDamping(frequency: number, baseDamping: number): number {
  const f = Math.max(32, frequency);
  // Higher pitches increase loop-filter smoothing slightly to prevent metallic buzz
  const pitchBoost = Math.max(0, Math.log2(f / 110)) * 0.045;
  return Math.max(0.14, Math.min(0.52, 0.24 + baseDamping * 0.2 + pitchBoost));
}

function renderSingleString(
  output: Float32Array,
  sampleRate: number,
  frequency: number,
  damping: number,
  velocity: number,
  pickPos: number,
  gainScale: number,
): void {
  const totalSamples = output.length;
  const f = Math.max(32, frequency);
  const exactPeriod = sampleRate / f;
  // Slightly reserve 0.5 sample for the averaging filter's group delay
  const delayLen = Math.max(2, exactPeriod - 0.5);
  const bufSize = Math.ceil(delayLen) + 4;
  const delayLine = new Float32Array(bufSize);

  // Softened shaped excitation (warm triangular pluck noise, low-passed)
  const exciteLen = Math.min(bufSize - 2, Math.floor(exactPeriod));
  const rawExcite = new Float32Array(exciteLen);
  let lp = 0;
  const lpAlpha = Math.max(0.14, Math.min(0.68, 0.72 - damping * 0.56));
  for (let i = 0; i < exciteLen; i++) {
    // Soft bell envelope removes harsh click at loop seam
    const env = Math.sin((Math.PI * i) / Math.max(1, exciteLen - 1));
    const noise = (Math.random() * 2 - 1) * (0.35 + 0.65 * env);
    lp = lp + lpAlpha * (noise - lp);
    rawExcite[i] = lp * velocity;
  }

  // Pick-position comb filter removes the harsh harmonic at the pluck point
  const combOffset = Math.max(1, Math.min(exciteLen - 1, Math.round(exciteLen * pickPos)));
  for (let i = 0; i < exciteLen; i++) {
    const delayed = i >= combOffset ? rawExcite[i - combOffset] : 0;
    delayLine[i] = (rawExcite[i] - delayed * 0.62) * 1.15;
  }

  // Frequency-calibrated loop decay so low notes sustain richly & high notes never buzz
  const desiredT60 = Math.max(0.8, 3.6 - damping * 1.6 - Math.log2(f / 82) * 0.28);
  const perSampleDecay = Math.pow(0.001, 1 / (desiredT60 * sampleRate));
  const periodDecay = Math.min(0.9992, Math.pow(perSampleDecay, exactPeriod));

  // Frequency-dependent loop damping (higher notes damp upper harmonics faster)
  const dampAlpha = computeFrequencyDependentDamping(f, damping);

  let writeIdx = exciteLen;
  let prevFiltered = 0;
  let dcX = 0;
  let dcY = 0;

  for (let i = 0; i < totalSamples; i++) {
    let readPos = writeIdx - delayLen;
    if (readPos < 0) readPos += bufSize;
    const r0 = Math.floor(readPos) % bufSize;
    const r1 = (r0 + 1) % bufSize;
    const frac = readPos - Math.floor(readPos);

    const sample = delayLine[r0] * (1 - frac) + delayLine[r1] * frac;
    const smoothed = (sample * (1 - dampAlpha) + prevFiltered * dampAlpha) * periodDecay;
    prevFiltered = smoothed;

    delayLine[writeIdx] = smoothed;
    writeIdx = (writeIdx + 1) % bufSize;

    // Gentle DC blocker keeps waveform centered
    const y = sample - dcX + 0.995 * dcY;
    dcX = sample;
    dcY = y;

    // Gentle finger/pick body onset fade (1.8ms) removes digital pop
    const onset = i < 84 ? i / 84 : 1;
    output[i] += y * onset * gainScale;
  }
}

export interface KarplusOptions {
  /** 0.08..0.45 pluck position along string (0.22 = natural warm soundhole) */
  pickPosition?: number;
  /** Optional double-course detune in cents (e.g. 4.5 for authentic Saz & Oud courses) */
  courseDetuneCents?: number;
  /** Optional subtle octave sympathetic string gain (e.g. 0.16 for Saz alt/üst Bam) */
  sympatheticOctaveGain?: number;
}

export function synthesizeKarplusStrongBuffer(
  ctx: AudioContext,
  frequency: number,
  durationSeconds: number,
  damping: number,
  velocity = 0.85,
  options: KarplusOptions = {},
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const totalSamples = Math.max(1, Math.floor(sampleRate * durationSeconds));
  const buffer = ctx.createBuffer(1, totalSamples, sampleRate);
  const output = buffer.getChannelData(0);

  const pickPos = options.pickPosition ?? 0.24;
  const courseDetune = options.courseDetuneCents ?? 0;

  if (courseDetune > 0) {
    renderSingleString(output, sampleRate, frequency, damping, velocity, pickPos, 0.56);
    const detunedFreq = frequency * Math.pow(2, courseDetune / 1200);
    renderSingleString(
      output,
      sampleRate,
      detunedFreq,
      Math.min(0.95, damping + 0.05),
      velocity * 0.9,
      Math.min(0.45, pickPos + 0.04),
      0.46,
    );
  } else {
    renderSingleString(output, sampleRate, frequency, damping, velocity, pickPos, 0.92);
  }

  if (options.sympatheticOctaveGain && options.sympatheticOctaveGain > 0 && frequency < 320) {
    renderSingleString(
      output,
      sampleRate,
      frequency * 2,
      Math.min(0.95, damping + 0.08),
      velocity * 0.72,
      0.28,
      options.sympatheticOctaveGain,
    );
  }

  // Soft limiter to prevent clipping on loud double courses
  for (let i = 0; i < totalSamples; i++) {
    const s = output[i];
    if (Math.abs(s) > 0.75) {
      output[i] = Math.tanh(s * 0.9);
    }
  }

  return buffer;
}

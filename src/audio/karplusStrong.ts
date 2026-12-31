/**
 * Karplus-Strong plucked string synthesis using an AudioBuffer.
 * Produces warm, organic acoustic/classical/electric/bass tones with zero external files.
 */
export function synthesizeKarplusStrongBuffer(
  ctx: AudioContext,
  frequency: number,
  durationSeconds: number,
  damping: number,
  velocity = 0.85,
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const totalSamples = Math.max(1, Math.floor(sampleRate * durationSeconds));
  const buffer = ctx.createBuffer(1, totalSamples, sampleRate);
  const output = buffer.getChannelData(0);

  const period = Math.max(2, Math.round(sampleRate / Math.max(30, frequency)));
  const delayLine = new Float32Array(period);

  // Softened noise burst shaped slightly to simulate finger/pick pluck
  let prevNoise = 0;
  const brightness = Math.max(0.1, Math.min(0.95, 1 - damping * 0.55));
  for (let i = 0; i < period; i++) {
    const raw = (Math.random() * 2 - 1) * velocity;
    delayLine[i] = raw * brightness + prevNoise * (1 - brightness);
    prevNoise = delayLine[i];
  }

  // Slight decay factor based on damping & frequency so bass rings naturally
  const decayFactor = 0.9965 - damping * 0.0045;
  const filterWeight = 0.5;

  let idx = 0;
  let last = delayLine[period - 1];
  for (let i = 0; i < totalSamples; i++) {
    const current = delayLine[idx];
    const next = (current * filterWeight + last * (1 - filterWeight)) * decayFactor;
    delayLine[idx] = next;
    output[i] = current;
    last = current;
    idx = (idx + 1) % period;
  }

  return buffer;
}

/** Pure physics helpers for Lesson 1 interactive labs */

export function applyCents(baseFreqHz: number, cents: number): number {
  return baseFreqHz * Math.pow(2, cents / 1200);
}

/** Fraction of vibrating string length remaining at given fret (1.0 at open, 0.5 at fret 12) */
export function stringLengthRatioAtFret(fret: number): number {
  return Math.pow(2, -fret / 12);
}

/** Frequency at given fret relative to open string */
export function frequencyAtFret(openFreqHz: number, fret: number): number {
  return openFreqHz * Math.pow(2, fret / 12);
}

/** Map a cent offset (-50..+50) to SVG needle rotation angle in degrees (-48..+48) */
export function centsToNeedleAngle(cents: number): number {
  const clamped = Math.max(-50, Math.min(50, cents));
  return (clamped / 50) * 48;
}

/** Computes remaining 12th-fret intonation error in cents given saddle offset (-10..+10 mm) */
export function computeIntonationCents(initialCents: number, saddleOffsetMm: number): number {
  // Moving saddle back (+mm) flattens fret 12 pitch (~3.2 cents per mm)
  return Math.round((initialCents - saddleOffsetMm * 3.2) * 10) / 10;
}

/**
 * Lightweight, safe haptic feedback helper for supported mobile devices.
 * No-ops gracefully on desktop browsers and iOS Safari without Vibration API.
 */
export function haptic(pattern: number | number[] = 10): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore vibration errors (e.g. blocked before user gesture)
  }
}

const COLORS = ['#00e653', '#00d9ff', '#ff2a3c', '#f0fdf4'];

/**
 * Lightweight, zero-dependency celebratory confetti burst in SYNTARA logo colors.
 * Automatically disabled when prefers-reduced-motion: reduce is active.
 */
export function triggerConfetti(count = 26): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

  const container = document.createElement('div');
  container.className = 'print-hide';
  container.setAttribute('aria-hidden', 'true');
  container.style.cssText =
    'position:fixed;inset:0;pointer-events:none;z-index:80;overflow:hidden;';

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    const size = 6 + Math.random() * 5;
    const left = 18 + Math.random() * 64;
    const delay = Math.random() * 160;
    const duration = 900 + Math.random() * 700;
    const drift = (Math.random() - 0.5) * 180;
    const rot = Math.random() * 540 - 270;
    piece.style.cssText = [
      'position:absolute',
      `top:-12px`,
      `left:${left}%`,
      `width:${size}px`,
      `height:${size * 0.55}px`,
      `border-radius:2px`,
      `background:${COLORS[i % COLORS.length]}`,
      `opacity:0.95`,
      `--drift:${drift}px`,
      `--rot:${rot}deg`,
      `animation:confetti-fall ${duration}ms cubic-bezier(0.22,1,0.36,1) ${delay}ms forwards`,
    ].join(';');
    container.appendChild(piece);
  }

  document.body.appendChild(container);
  window.setTimeout(() => container.remove(), 1900);
}

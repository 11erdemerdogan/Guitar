interface ProgressRingProps {
  /** Completion percentage between 0 and 100 */
  percent: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}

/** Clean, smooth circular progress ring using SYNTARA neon green accent. */
export function ProgressRing({
  percent,
  size = 64,
  strokeWidth = 6,
  label,
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? `${clamped}%`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--accent-primary)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 480ms var(--ease-spring)' }}
        />
      </svg>
      <span className="absolute font-mono text-xs font-bold text-amber-300">
        {clamped}%
      </span>
    </div>
  );
}

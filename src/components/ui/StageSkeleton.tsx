interface StageSkeletonProps {
  visible: boolean;
}

/**
 * Non-jumping shimmer loading skeleton shown cleanly while the 3D stage
 * initializes on first load.
 */
export function StageSkeleton({ visible }: StageSkeletonProps) {
  if (!visible) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center transition-opacity duration-300"
      style={{ backgroundColor: 'var(--surface-base)' }}
      aria-label="Sahne yükleniyor"
    >
      <div className="flex w-full max-w-md flex-col items-center gap-4 px-6">
        <div className="studio-skeleton h-12 w-12 rounded-full" />
        <div className="studio-skeleton h-3 w-44" />
        <div className="studio-skeleton h-2 w-28 opacity-70" />
      </div>
    </div>
  );
}

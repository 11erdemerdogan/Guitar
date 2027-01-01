import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

/**
 * Clean, minimal, guiding empty state shown when no item is selected or a
 * list has no results yet.
 */
export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-4 py-6 text-center">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <p className="max-w-[240px] text-xs leading-relaxed text-slate-400">{description}</p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-1 rounded-xl bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-400"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

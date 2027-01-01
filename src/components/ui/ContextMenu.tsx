import { useEffect } from 'react';

export interface ContextMenuItem {
  id: string;
  label: string;
  onSelect: () => void;
}

interface ContextMenuProps {
  x: number;
  y: number;
  items: ContextMenuItem[];
  onClose: () => void;
}

/** Lightweight accessible right-click context menu for quick studio actions. */
export function ContextMenu({ x, y, items, onClose }: ContextMenuProps) {
  useEffect(() => {
    const close = () => onClose();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('click', close);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('click', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  // Clamp softly inside viewport
  const left = Math.min(x, window.innerWidth - 196);
  const top = Math.min(y, window.innerHeight - items.length * 36 - 24);

  return (
    <div
      role="menu"
      style={{ left: Math.max(8, left), top: Math.max(8, top) }}
      className="print-hide studio-panel fixed z-50 flex w-44 flex-col gap-0.5 rounded-xl p-1 shadow-xl"
      onClick={(e) => e.stopPropagation()}
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="menuitem"
          onClick={() => {
            item.onSelect();
            onClose();
          }}
          className="rounded-lg px-2.5 py-2 text-left text-xs font-medium text-slate-100 transition hover:bg-white/10"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

import { create } from 'zustand';
import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';

export type ToastTone = 'success' | 'info' | 'error';

export interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
}

interface ToastState {
  toasts: ToastItem[];
  push: (message: string, tone?: ToastTone, durationMs?: number) => void;
  dismiss: (id: number) => void;
}

let nextId = 1;

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (message, tone = 'info', durationMs = 2400) => {
    const id = nextId++;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { id, message, tone }] }));
    window.setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, durationMs);
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

export function showToast(message: string, tone: ToastTone = 'info', durationMs = 2400) {
  useToastStore.getState().push(message, tone, durationMs);
}

export function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts);
  const dismiss = useToastStore((s) => s.dismiss);

  if (toasts.length === 0) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="print-hide pointer-events-none fixed right-3 top-24 z-50 flex flex-col gap-2 md:bottom-16 md:right-4 md:top-auto"
    >
      {toasts.map((t) => {
        const Icon =
          t.tone === 'success' ? CheckCircle2 : t.tone === 'error' ? AlertCircle : Info;
        const accent =
          t.tone === 'success'
            ? 'text-amber-300'
            : t.tone === 'error'
              ? 'text-rose-400'
              : 'text-sky-300';
        return (
          <div
            key={t.id}
            className="studio-panel pointer-events-auto flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium shadow-lg"
          >
            <Icon className={`h-4 w-4 shrink-0 ${accent}`} aria-hidden="true" />
            <span>{t.message}</span>
            <button
              type="button"
              onClick={() => dismiss(t.id)}
              aria-label="Kapat"
              className="ml-1 rounded-md p-0.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

import { useState, type ReactNode } from 'react';
import { RotateCw } from 'lucide-react';
import { haptic } from '../../utils/haptics';
import { playUiClick } from '../../utils/uiSounds';

interface FlipCardProps {
  front: ReactNode;
  back: ReactNode;
  hintLabel?: string;
}

/** Accessible 3D flip flashcard for Q&A or front/back music-theory hints. */
export function FlipCard({ front, back, hintLabel = 'Çevirmek için tıkla' }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => {
    haptic(6);
    playUiClick();
    setFlipped((f) => !f);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={flipped}
      className="flip-card group w-full text-left"
    >
      <div className={`flip-card-inner ${flipped ? 'is-flipped' : ''}`}>
        <div className="flip-card-face flex flex-col justify-between rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/[0.08]">
          <div className="text-xs font-semibold text-white">{front}</div>
          <div className="mt-2 inline-flex items-center gap-1 text-[10px] text-amber-300">
            <RotateCw className="h-3 w-3" aria-hidden="true" />
            {hintLabel}
          </div>
        </div>
        <div className="flip-card-face flip-card-back flex flex-col justify-between rounded-xl bg-amber-500/10 p-3 ring-1 ring-amber-400/35">
          <div className="text-xs leading-relaxed text-slate-100">{back}</div>
          <div className="mt-2 inline-flex items-center gap-1 text-[10px] text-amber-300">
            <RotateCw className="h-3 w-3" aria-hidden="true" />
            {hintLabel}
          </div>
        </div>
      </div>
    </button>
  );
}

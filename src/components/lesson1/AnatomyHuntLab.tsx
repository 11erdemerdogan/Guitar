import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Crosshair, RotateCcw } from 'lucide-react';
import { getInstrument } from '../../instruments/registry';
import { useStudioStore } from '../../store/useStudioStore';

const HUNT_IDS = ['body', 'bridge', 'frets', 'nut', 'headstock'] as const;

interface AnatomyHuntLabProps {
  onRegisterPartClick: (cb: ((partId: string) => void) | null) => void;
  onComplete: () => void;
}

export function AnatomyHuntLab({ onRegisterPartClick, onComplete }: AnatomyHuntLabProps) {
  const instrumentId = useStudioStore((s) => s.instrumentId);
  const language = useStudioStore((s) => s.language);
  const setExplodeAmount = useStudioStore((s) => s.setExplodeAmount);
  const setSelectedPartId = useStudioStore((s) => s.setSelectedPartId);
  const instrument = useMemo(() => getInstrument(instrumentId), [instrumentId]);

  const targets = useMemo(() => {
    return HUNT_IDS.map((id) => instrument.parts.find((p) => p.id === id)).filter(
      (p): p is NonNullable<typeof p> => !!p,
    );
  }, [instrument]);

  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const currentTarget = targets.find((t) => !foundIds.includes(t.id)) ?? null;
  const done = targets.length > 0 && foundIds.length >= targets.length;

  useEffect(() => {
    setExplodeAmount(0.52);
  }, [setExplodeAmount]);

  useEffect(() => {
    if (!currentTarget) {
      onRegisterPartClick(null);
      if (done) onComplete();
      return;
    }
    onRegisterPartClick((partId: string) => {
      if (partId === currentTarget.id) {
        setSelectedPartId(partId);
        setFoundIds((prev) => (prev.includes(partId) ? prev : [...prev, partId]));
        setFeedback({
          ok: true,
          text:
            language === 'tr'
              ? `Doğru! ${currentTarget.name.tr}: ${currentTarget.description.tr}`
              : `Spot on! ${currentTarget.name.en}: ${currentTarget.description.en}`,
        });
      } else {
        const clicked = instrument.parts.find((p) => p.id === partId);
        setFeedback({
          ok: false,
          text:
            language === 'tr'
              ? `Burası ${clicked?.name.tr ?? partId}. Aradığımız parça: ${currentTarget.name.tr}.`
              : `That’s the ${clicked?.name.en ?? partId}. Look for: ${currentTarget.name.en}.`,
        });
      }
    });
    return () => onRegisterPartClick(null);
  }, [currentTarget, done, instrument, language, onComplete, onRegisterPartClick, setSelectedPartId]);

  const reset = () => {
    setFoundIds([]);
    setFeedback(null);
    setSelectedPartId(null);
  };

  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs leading-relaxed text-slate-200">
        {language === 'tr'
          ? '3D gitar patlatılmış görünüme açıldı. Aşağıdaki parçaları doğrudan 3D modelin üzerinde tıklayarak bulun ve görevlerini keşfedin.'
          : 'The 3D guitar is expanded so you can see every piece clearly. Click each target part directly on the 3D model.'}
      </p>

      {/* Progress pills */}
      <div className="flex flex-wrap gap-1.5">
        {targets.map((t) => {
          const found = foundIds.includes(t.id);
          const isActive = currentTarget?.id === t.id;
          return (
            <span
              key={t.id}
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium ring-1 ${
                found
                  ? 'bg-emerald-500/20 text-emerald-300 ring-emerald-400/40'
                  : isActive
                    ? 'bg-amber-500/20 text-amber-200 ring-amber-400/60'
                    : 'bg-white/[0.04] text-slate-400 ring-white/[0.07]'
              }`}
            >
              {found ? <CheckCircle2 className="h-3 w-3" /> : <Crosshair className="h-3 w-3" />}
              {t.name[language]}
            </span>
          );
        })}
      </div>

      {currentTarget ? (
        <div className="rounded-xl bg-amber-500/10 p-3 ring-1 ring-amber-400/35">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">
            {language === 'tr'
              ? `Hedef ${foundIds.length + 1} / ${targets.length}`
              : `Target ${foundIds.length + 1} / ${targets.length}`}
          </div>
          <div className="mt-1 text-sm font-bold text-white">
            {language === 'tr'
              ? `3D modelde “${currentTarget.name.tr}” parçasına tıkla`
              : `Click the “${currentTarget.name.en}” on the 3D guitar`}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-xl bg-emerald-500/15 p-3 ring-1 ring-emerald-400/40">
          <span className="flex items-center gap-2 text-xs font-semibold text-emerald-200">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            {language === 'tr'
              ? 'Tebrikler! 5 temel parçanın tamamını buldun.'
              : 'Awesome! You found all 5 core parts.'}
          </span>
          <button
            type="button"
            onClick={reset}
            className="rounded-lg bg-white/10 p-1.5 text-slate-200 hover:bg-white/20"
            title={language === 'tr' ? 'Tekrar Dene' : 'Restart'}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {feedback && (
        <div
          className={`rounded-xl p-2.5 text-[11px] leading-relaxed ring-1 ${
            feedback.ok
              ? 'bg-emerald-500/10 text-emerald-200 ring-emerald-400/30'
              : 'bg-rose-500/10 text-rose-200 ring-rose-400/30'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  );
}

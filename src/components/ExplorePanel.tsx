import { Layers, MousePointerClick, Sparkles, X } from 'lucide-react';
import { getInstrument } from '../instruments/registry';
import { useStudioStore } from '../store/useStudioStore';
import { getTranslations } from '../i18n/translations';
import { EmptyState } from './ui/EmptyState';

export function ExplorePanel() {
  const instrumentId = useStudioStore((s) => s.instrumentId);
  const language = useStudioStore((s) => s.language);
  const explodeAmount = useStudioStore((s) => s.explodeAmount);
  const selectedPartId = useStudioStore((s) => s.selectedPartId);

  const setExplodeAmount = useStudioStore((s) => s.setExplodeAmount);
  const setSelectedPartId = useStudioStore((s) => s.setSelectedPartId);

  const t = getTranslations(language);
  const instrument = getInstrument(instrumentId);
  const selectedPart = instrument.parts.find((p) => p.id === selectedPartId) ?? null;

  return (
    <aside className="pointer-events-auto studio-panel custom-scrollbar flex max-h-[calc(100vh-6rem)] w-full max-w-[330px] flex-col gap-4 overflow-y-auto rounded-2xl p-4">
      <div>
        <h2 className="text-sm font-semibold text-white">{instrument.name[language]}</h2>
        <p className="text-xs font-medium text-amber-400/90">{instrument.subtitle[language]}</p>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{instrument.description[language]}</p>
      </div>

      {/* Exploded view slider */}
      <div className="rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/[0.07]">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 font-medium text-slate-200">
            <Layers className="h-3.5 w-3.5 text-amber-400" />
            {t.explore.explodedView}
          </span>
          <span className="font-mono text-[11px] text-amber-300">
            {Math.round(explodeAmount * 100)}%
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={explodeAmount}
          onChange={(e) => setExplodeAmount(Number(e.target.value))}
          className="studio-slider w-full"
          aria-label={t.explore.explodedView}
        />
        <div className="mt-1 flex justify-between text-[10px] text-slate-400">
          <span>{t.explore.assembled}</span>
          <span>{t.explore.exploded}</span>
        </div>
      </div>

      {/* Selected part info card or guiding empty state */}
      {selectedPart ? (
        <div className="rounded-xl border border-amber-400/30 bg-amber-500/[0.08] p-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-amber-300">{selectedPart.name[language]}</h3>
            <button
              type="button"
              onClick={() => setSelectedPartId(null)}
              className="rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
              title={t.explore.clearSelection}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
            {selectedPart.description[language]}
          </p>
          {selectedPart.funFact && (
            <div className="mt-2.5 flex items-start gap-1.5 rounded-lg bg-slate-950/50 p-2 text-[11px] text-amber-200/90">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span>
                <strong>{t.explore.funFact}:</strong> {selectedPart.funFact[language]}
              </span>
            </div>
          )}
        </div>
      ) : (
        <EmptyState
          icon={MousePointerClick}
          title={language === 'tr' ? 'Bir parça seç' : 'Select a part'}
          description={t.explore.hint}
          actionLabel={
            instrument.parts[0]
              ? language === 'tr'
                ? `${instrument.parts[0].name.tr}’yi Göster`
                : `Inspect ${instrument.parts[0].name.en}`
              : undefined
          }
          onAction={
            instrument.parts[0] ? () => setSelectedPartId(instrument.parts[0].id) : undefined
          }
        />
      )}

      {/* Parts quick list */}
      <div>
        <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {t.explore.partsList}
        </h4>
        <div className="grid grid-cols-2 gap-1.5">
          {instrument.parts.map((part) => {
            const active = part.id === selectedPartId;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() => setSelectedPartId(part.id)}
                className={`rounded-lg px-2 py-1.5 text-left text-[11px] leading-tight transition ${
                  active
                    ? 'bg-amber-500/25 font-medium text-amber-200 ring-1 ring-amber-400/50'
                    : 'bg-white/[0.04] text-slate-300 hover:bg-white/[0.09] hover:text-white'
                }`}
              >
                {part.name[language]}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}

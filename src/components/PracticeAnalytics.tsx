import { useMemo, useRef } from 'react';
import { Download } from 'lucide-react';
import { showToast } from './ui/Toast';
import type { EngagementData } from '../utils/engagement';

interface PracticeAnalyticsProps {
  language: 'tr' | 'en';
  engagement: EngagementData;
  completedLessonsCount: number;
}

const STRING_IDS = new Set(['acoustic', 'classical', 'electric', 'bass', 'saz', 'oud']);
const WIND_IDS = new Set(['ney', 'clarinet']);

function getLastNDays(n: number): string[] {
  const days: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

/**
 * Clutter-free SVG practice analytics:
 * KPI strip, 7-day sparkline, 28-day heatmap, family donut & compare bar, timeline & SVG export.
 */
export function PracticeAnalytics({
  language,
  engagement,
  completedLessonsCount,
}: PracticeAnalyticsProps) {
  const donutRef = useRef<SVGSVGElement | null>(null);

  const last28 = useMemo(() => getLastNDays(28), []);
  const last7 = useMemo(() => last28.slice(-7), [last28]);

  const counts7 = useMemo(
    () => last7.map((d) => engagement.dailyCounts[d] ?? 0),
    [last7, engagement.dailyCounts],
  );
  const max7 = Math.max(1, ...counts7);

  const sparkPath = useMemo(() => {
    const w = 120;
    const h = 28;
    const pad = 3;
    return counts7
      .map((v, i) => {
        const x = (i / Math.max(1, counts7.length - 1)) * w;
        const y = h - pad - (v / max7) * (h - pad * 2);
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [counts7, max7]);

  const familyStats = useMemo(() => {
    let stringCount = 0;
    let keyboardCount = 0;
    let windCount = 0;
    for (const id of engagement.visitedInstruments) {
      if (STRING_IDS.has(id)) stringCount++;
      else if (WIND_IDS.has(id)) windCount++;
      else if (id === 'piano') keyboardCount++;
    }
    return { stringCount, keyboardCount, windCount };
  }, [engagement.visitedInstruments]);

  const totalVisited = engagement.visitedInstruments.length;
  const r = 22;
  const circ = 2 * Math.PI * r;
  const stringArc = (familyStats.stringCount / 9) * circ;
  const windArc = (familyStats.windCount / 9) * circ;
  const keyArc = (familyStats.keyboardCount / 9) * circ;

  const handleExportSvg = () => {
    const svg = donutRef.current;
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'syntara-analytics.svg';
    a.click();
    URL.revokeObjectURL(url);
    showToast(language === 'tr' ? 'Grafik SVG olarak indirildi' : 'Chart exported as SVG', 'success');
  };

  return (
    <div className="scroll-reveal flex flex-col gap-2.5">
      {/* Compact KPI Cards strip */}
      <div className="grid grid-cols-3 gap-1.5">
        <div className="rounded-xl bg-white/[0.04] p-2 text-center ring-1 ring-white/[0.07]">
          <div className="font-mono text-base font-bold text-amber-300">
            {completedLessonsCount}/8
          </div>
          <div className="text-[10px] text-slate-400">
            {language === 'tr' ? 'Bölüm' : 'Chapters'}
          </div>
        </div>
        <div className="rounded-xl bg-white/[0.04] p-2 text-center ring-1 ring-white/[0.07]">
          <div className="font-mono text-base font-bold text-sky-300">
            {totalVisited}/9
          </div>
          <div className="text-[10px] text-slate-400">
            {language === 'tr' ? 'Enstrüman' : 'Instruments'}
          </div>
        </div>
        <div className="rounded-xl bg-white/[0.04] p-2 text-center ring-1 ring-white/[0.07]">
          <div className="font-mono text-base font-bold text-white">
            {engagement.bestStreak}g
          </div>
          <div className="text-[10px] text-slate-400">
            {language === 'tr' ? 'En İyi Seri' : 'Best Streak'}
          </div>
        </div>
      </div>

      {/* 7-day minimal Sparkline + 28-day Activity Heatmap */}
      <div className="rounded-xl bg-white/[0.04] p-2.5 ring-1 ring-white/[0.07]">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-white">
            {language === 'tr' ? '28 Günlük Aktivite' : '28-Day Activity'}
          </span>
          <svg
            width="120"
            height="28"
            viewBox="0 0 120 28"
            aria-label={language === 'tr' ? '7 günlük trend' : '7-day trend'}
            className="overflow-visible"
          >
            <path
              d={sparkPath}
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="grid grid-cols-14 gap-1" style={{ gridTemplateColumns: 'repeat(14, minmax(0, 1fr))' }}>
          {last28.map((day) => {
            const c = engagement.dailyCounts[day] ?? 0;
            const bg =
              c === 0
                ? 'rgba(255,255,255,0.06)'
                : c < 3
                  ? 'rgba(0,230,83,0.35)'
                  : c < 6
                    ? 'rgba(0,230,83,0.68)'
                    : '#00e653';
            return (
              <span
                key={day}
                title={`${day}: ${c}`}
                className="h-2.5 rounded-[3px]"
                style={{ backgroundColor: bg }}
              />
            );
          })}
        </div>
      </div>

      {/* Donut Breakdown + Family Compare Bar + Export */}
      <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-2.5 ring-1 ring-white/[0.07]">
        <svg
          ref={donutRef}
          width="58"
          height="58"
          viewBox="0 0 58 58"
          className="shrink-0 -rotate-90"
          role="img"
          aria-label={language === 'tr' ? 'Enstrüman ailesi dağılımı' : 'Instrument family breakdown'}
        >
          <circle cx="29" cy="29" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
          <circle
            cx="29"
            cy="29"
            r={r}
            fill="none"
            stroke="#00e653"
            strokeWidth="6"
            strokeDasharray={`${stringArc} ${circ}`}
          />
          <circle
            cx="29"
            cy="29"
            r={r}
            fill="none"
            stroke="#00d9ff"
            strokeWidth="6"
            strokeDasharray={`${windArc} ${circ}`}
            strokeDashoffset={-stringArc}
          />
          <circle
            cx="29"
            cy="29"
            r={r}
            fill="none"
            stroke="#ff2a3c"
            strokeWidth="6"
            strokeDasharray={`${keyArc} ${circ}`}
            strokeDashoffset={-(stringArc + windArc)}
          />
          <text
            x="29"
            y="33"
            textAnchor="middle"
            transform="rotate(90 29 29)"
            fill="var(--text-primary)"
            fontSize="11"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            {totalVisited}
          </text>
        </svg>

        <div className="min-w-0 flex-1 space-y-1 text-[10px]">
          <div className="flex items-center justify-between">
            <span className="text-slate-300">{language === 'tr' ? 'Telli (6)' : 'String (6)'}</span>
            <span className="font-mono font-bold text-[#00e653]">{familyStats.stringCount}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-300">{language === 'tr' ? 'Üflemeli (2)' : 'Wind (2)'}</span>
            <span className="font-mono font-bold text-[#00d9ff]">{familyStats.windCount}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-300">{language === 'tr' ? 'Tuşlu (1)' : 'Keys (1)'}</span>
            <span className="font-mono font-bold text-[#ff2a3c]">{familyStats.keyboardCount}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleExportSvg}
          data-tooltip={language === 'tr' ? 'SVG indir' : 'Export SVG'}
          aria-label={language === 'tr' ? 'Grafiği SVG olarak indir' : 'Export chart as SVG'}
          className="rounded-lg bg-white/[0.06] p-2 text-amber-300 transition hover:bg-white/15"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

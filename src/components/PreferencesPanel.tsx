import { useState } from 'react';
import { Maximize2, Minimize2, Monitor, Moon, Sun } from 'lucide-react';
import {
  ACCENT_PRESETS,
  type DensityPreference,
  type FontScalePreference,
  type StudioPreferences,
  type ThemePreference,
} from '../utils/preferences';
import { haptic } from '../utils/haptics';
import { playUiClick } from '../utils/uiSounds';
import { showToast } from './ui/Toast';

interface PreferencesPanelProps {
  language: 'tr' | 'en';
  prefs: StudioPreferences;
  onChange: (next: StudioPreferences) => void;
}

export function PreferencesPanel({ language, prefs, onChange }: PreferencesPanelProps) {
  const [isFullscreen, setIsFullscreen] = useState(
    () => typeof document !== 'undefined' && Boolean(document.fullscreenElement),
  );

  const update = <K extends keyof StudioPreferences>(key: K, value: StudioPreferences[K]) => {
    haptic(6);
    playUiClick();
    onChange({ ...prefs, [key]: value });
  };

  const toggleFullscreen = async () => {
    haptic(8);
    playUiClick();
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      showToast(
        language === 'tr' ? 'Tam ekran desteklenmiyor' : 'Fullscreen unavailable',
        'error',
      );
    }
  };

  return (
    <div className="scroll-reveal flex flex-col gap-3">
      {/* Theme switcher: Dark / Light / System */}
      <div>
        <div className="mb-1.5 text-[11px] font-semibold text-slate-300">
          {language === 'tr' ? 'Tema' : 'Theme'}
        </div>
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-white/[0.04] p-1">
          {(
            [
              { id: 'dark', labelTr: 'Koyu', labelEn: 'Dark', icon: Moon },
              { id: 'light', labelTr: 'Açık', labelEn: 'Light', icon: Sun },
              { id: 'system', labelTr: 'Sistem', labelEn: 'System', icon: Monitor },
            ] as Array<{ id: ThemePreference; labelTr: string; labelEn: string; icon: typeof Moon }>
          ).map(({ id, labelTr, labelEn, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={prefs.themePref === id}
              onClick={() => update('themePref', id)}
              className={`inline-flex items-center justify-center gap-1 rounded-lg py-1.5 text-[11px] font-semibold transition ${
                prefs.themePref === id
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {language === 'tr' ? labelTr : labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Accent Color */}
      <div>
        <div className="mb-1.5 text-[11px] font-semibold text-slate-300">
          {language === 'tr' ? 'Vurgu Rengi' : 'Accent Color'}
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {ACCENT_PRESETS.map((a) => {
            const active = prefs.accent === a.id;
            return (
              <button
                key={a.id}
                type="button"
                aria-pressed={active}
                onClick={() => update('accent', a.id)}
                className={`flex flex-col items-center gap-1 rounded-xl p-2 text-[10px] font-medium ring-1 transition ${
                  active
                    ? 'bg-white/[0.1] text-white ring-white/40'
                    : 'bg-white/[0.03] text-slate-400 ring-white/[0.07] hover:text-white'
                }`}
              >
                <span
                  className="h-4 w-4 rounded-full"
                  style={{ backgroundColor: a.primary }}
                  aria-hidden="true"
                />
                <span>{language === 'tr' ? a.labelTr : a.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* UI Density */}
      <div>
        <div className="mb-1.5 text-[11px] font-semibold text-slate-300">
          {language === 'tr' ? 'Arayüz Sıklığı' : 'Density'}
        </div>
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-white/[0.04] p-1">
          {(
            [
              { id: 'compact', labelTr: 'Kompakt', labelEn: 'Compact' },
              { id: 'normal', labelTr: 'Normal', labelEn: 'Normal' },
              { id: 'comfortable', labelTr: 'Ferah', labelEn: 'Roomy' },
            ] as Array<{ id: DensityPreference; labelTr: string; labelEn: string }>
          ).map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={prefs.density === d.id}
              onClick={() => update('density', d.id)}
              className={`rounded-lg py-1.5 text-[11px] font-semibold transition ${
                prefs.density === d.id
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {language === 'tr' ? d.labelTr : d.labelEn}
            </button>
          ))}
        </div>
      </div>

      {/* Font Scaler */}
      <div>
        <div className="mb-1.5 text-[11px] font-semibold text-slate-300">
          {language === 'tr' ? 'Yazı Boyutu' : 'Font Size'}
        </div>
        <div className="grid grid-cols-3 gap-1 rounded-xl bg-white/[0.04] p-1">
          {(
            [
              { id: 'sm', label: 'A-' },
              { id: 'md', label: 'A' },
              { id: 'lg', label: 'A+' },
            ] as Array<{ id: FontScalePreference; label: string }>
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={prefs.fontScale === f.id}
              onClick={() => update('fontScale', f.id)}
              className={`rounded-lg py-1.5 font-mono text-xs font-bold transition ${
                prefs.fontScale === f.id
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen toggle */}
      <button
        type="button"
        onClick={toggleFullscreen}
        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/[0.05] py-2 text-xs font-semibold text-slate-200 ring-1 ring-white/[0.09] transition hover:bg-white/10"
      >
        {isFullscreen ? (
          <>
            <Minimize2 className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            {language === 'tr' ? 'Tam Ekrandan Çık' : 'Exit Fullscreen'}
          </>
        ) : (
          <>
            <Maximize2 className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            {language === 'tr' ? 'Tam Ekran Modu' : 'Enter Fullscreen'}
          </>
        )}
      </button>
    </div>
  );
}

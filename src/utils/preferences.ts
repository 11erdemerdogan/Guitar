export type ThemePreference = 'dark' | 'light' | 'system';
export type DensityPreference = 'compact' | 'normal' | 'comfortable';
export type FontScalePreference = 'sm' | 'md' | 'lg';
export type AccentId = 'green' | 'cyan' | 'red' | 'amber';

export interface AccentPreset {
  id: AccentId;
  labelTr: string;
  labelEn: string;
  primary: string;
  soft: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { id: 'green', labelTr: 'Neon Yeşil', labelEn: 'Neon Green', primary: '#00e653', soft: '#22f572' },
  { id: 'cyan', labelTr: 'Cyan', labelEn: 'Cyan', primary: '#00d9ff', soft: '#38e4ff' },
  { id: 'red', labelTr: 'Kırmızı', labelEn: 'Red', primary: '#ff2a3c', soft: '#ff5261' },
  { id: 'amber', labelTr: 'Amber', labelEn: 'Amber', primary: '#f59e0b', soft: '#fbbf24' },
];

export interface StudioPreferences {
  themePref: ThemePreference;
  density: DensityPreference;
  fontScale: FontScalePreference;
  accent: AccentId;
}

const PREFS_KEY = 'syntara-prefs-v1';

export const DEFAULT_PREFS: StudioPreferences = {
  themePref: 'dark',
  density: 'normal',
  fontScale: 'md',
  accent: 'green',
};

export function loadPreferences(): StudioPreferences {
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const p = JSON.parse(raw) as Partial<StudioPreferences>;
    return {
      themePref: p.themePref === 'light' || p.themePref === 'system' ? p.themePref : 'dark',
      density:
        p.density === 'compact' || p.density === 'comfortable' ? p.density : 'normal',
      fontScale: p.fontScale === 'sm' || p.fontScale === 'lg' ? p.fontScale : 'md',
      accent:
        p.accent === 'cyan' || p.accent === 'red' || p.accent === 'amber' ? p.accent : 'green',
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePreferences(prefs: StudioPreferences): void {
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

export function resolveEffectiveTheme(themePref: ThemePreference): 'dark' | 'light' {
  if (themePref === 'system') {
    return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return themePref;
}

export function applyPreferences(prefs: StudioPreferences): void {
  const root = document.documentElement;
  root.dataset.density = prefs.density;

  const fontPx = prefs.fontScale === 'sm' ? '14.75px' : prefs.fontScale === 'lg' ? '17.25px' : '16px';
  root.style.fontSize = fontPx;

  const preset = ACCENT_PRESETS.find((a) => a.id === prefs.accent) ?? ACCENT_PRESETS[0];
  root.style.setProperty('--accent-primary', preset.primary);
  root.style.setProperty('--accent-primary-soft', preset.soft);
}

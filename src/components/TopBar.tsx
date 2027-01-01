import { Volume2, VolumeX, RotateCcw, Compass, Music, BookOpen, Trophy, Sun, Moon } from 'lucide-react';
import { listInstruments } from '../instruments/registry';
import type { StudioMode } from '../instruments/types';
import { useStudioStore } from '../store/useStudioStore';
import { getTranslations } from '../i18n/translations';
import { audioEngine } from '../audio/audioEngine';

export function TopBar() {
  const instrumentId = useStudioStore((s) => s.instrumentId);
  const mode = useStudioStore((s) => s.mode);
  const language = useStudioStore((s) => s.language);
  const notation = useStudioStore((s) => s.notation);
  const theme = useStudioStore((s) => s.theme);
  const muted = useStudioStore((s) => s.muted);

  const setInstrumentId = useStudioStore((s) => s.setInstrumentId);
  const setMode = useStudioStore((s) => s.setMode);
  const setLanguage = useStudioStore((s) => s.setLanguage);
  const setNotation = useStudioStore((s) => s.setNotation);
  const toggleTheme = useStudioStore((s) => s.toggleTheme);
  const setMuted = useStudioStore((s) => s.setMuted);
  const triggerCameraReset = useStudioStore((s) => s.triggerCameraReset);

  const t = getTranslations(language);
  const instruments = listInstruments();

  const modes: Array<{ id: StudioMode; label: string; icon: typeof Compass }> = [
    { id: 'explore', label: t.modes.explore, icon: Compass },
    { id: 'play', label: t.modes.play, icon: Music },
    { id: 'lessons', label: t.modes.lessons, icon: BookOpen },
    { id: 'quiz', label: t.modes.quiz, icon: Trophy },
  ];

  return (
    <header className="safe-top print-hide pointer-events-none fixed inset-x-0 top-0 z-20 flex flex-col gap-1.5 p-2 md:flex-row md:items-center md:justify-between md:gap-2 md:p-4">
      {/* Mobile Row 1 / Desktop Left: Brand + Instruments (+ mobile utilities) */}
      <div className="pointer-events-auto flex w-full items-center justify-between gap-1.5 md:w-auto md:justify-start md:gap-2">
        <div className="flex min-w-0 items-center gap-1.5 md:gap-2">
          <div className="studio-panel relative flex shrink-0 items-center gap-2 overflow-hidden rounded-xl px-1.5 py-1 md:gap-2.5 md:rounded-2xl md:px-2.5 md:py-1.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white ring-2 ring-[#00e653]/70 shadow-[0_0_12px_rgba(0,230,83,0.35)] md:h-9 md:w-9">
              <picture className="h-full w-full">
                <source srcSet="./syntara-logo.webp" type="image/webp" />
                <img
                  src="./syntara-logo.png"
                  alt="SYNTARA"
                  width={36}
                  height={36}
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </picture>
            </span>
            <div className="hidden leading-tight lg:block">
              <h1 className="text-sm font-bold tracking-wider text-white">{t.appTitle}</h1>
              <p className="hidden text-[11px] text-slate-400 xl:block">{t.appSubtitle}</p>
            </div>
            <span className="syntara-accent-line pointer-events-none absolute inset-x-0 bottom-0 h-[2px] opacity-90" />
          </div>

          <nav
            className="studio-panel no-scrollbar flex min-w-0 max-w-full items-center gap-0.5 overflow-x-auto rounded-xl p-0.5 md:max-w-[40vw] md:gap-0.5 md:rounded-2xl md:p-1 xl:max-w-none"
            aria-label={language === 'tr' ? 'Enstrümanlar' : 'Instruments'}
          >
            {instruments.map((inst) => {
              const active = inst.id === instrumentId;
              const shortName = inst.name[language]
                .replace(' Guitar', '')
                .replace(' Gitar', '')
                .replace(' (Bağlama)', '')
                .replace(' (Baglama)', '');
              return (
                <button
                  key={inst.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    audioEngine.stopScheduled();
                    setInstrumentId(inst.id);
                  }}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-2 py-1 text-[11px] font-medium transition md:rounded-xl md:px-2 md:py-1.5 md:text-xs ${
                    active
                      ? 'bg-amber-500 text-slate-950 shadow-sm shadow-amber-500/30'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {shortName}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Mobile-only compact utility cluster */}
        <div className="studio-panel flex shrink-0 items-center gap-0.5 rounded-xl p-0.5 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg p-1 text-amber-300 transition hover:bg-white/10"
            title={theme === 'dark' ? 'Açık Tema' : 'Koyu Tema'}
            aria-label={theme === 'dark' ? 'Açık Tema' : 'Koyu Tema'}
            aria-pressed={theme === 'light'}
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>
          <button
            type="button"
            onClick={() => setNotation(notation === 'letters' ? 'solfege' : 'letters')}
            className="flex min-h-[34px] items-center justify-center rounded-lg px-1.5 py-1 font-mono text-[10px] font-medium text-slate-200 transition hover:bg-white/10"
            title={t.controls.notation}
            aria-label={t.controls.notation}
          >
            {notation === 'letters' ? 'C-D' : 'Do'}
          </button>
          <button
            type="button"
            onClick={triggerCameraReset}
            className="flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg p-1 text-slate-300 transition hover:bg-white/10 hover:text-white"
            title={t.controls.resetView}
            aria-label={t.controls.resetView}
          >
            <RotateCcw className="rtl-flip h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              const next = !muted;
              setMuted(next);
              audioEngine.setMuted(next);
            }}
            aria-pressed={muted}
            aria-label={muted ? t.controls.soundOff : t.controls.soundOn}
            className={`flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg p-1 transition ${
              muted
                ? 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30'
                : 'text-emerald-300 hover:bg-white/10'
            }`}
            title={muted ? t.controls.soundOff : t.controls.soundOn}
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" aria-hidden="true" /> : <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mode Switcher (full width evenly spaced on mobile, centered pill on desktop) */}
      <nav
        className="pointer-events-auto studio-panel grid w-full grid-cols-4 gap-0.5 rounded-xl p-0.5 md:flex md:w-auto md:items-center md:gap-1 md:rounded-2xl md:p-1"
        aria-label={language === 'tr' ? 'Modlar' : 'Modes'}
      >
        {modes.map(({ id, label, icon: Icon }) => {
          const active = mode === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => {
                audioEngine.stopScheduled();
                setMode(id);
              }}
              className={`flex min-h-[36px] items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-medium transition md:min-h-0 md:gap-1.5 md:rounded-xl md:px-3 md:text-xs ${
                active
                  ? 'bg-white/15 text-amber-300 ring-1 ring-amber-400/40'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Desktop Right utilities */}
      <div className="pointer-events-auto studio-panel hidden items-center gap-1 rounded-2xl p-1 md:flex">
        <button
          type="button"
          onClick={() => setNotation(notation === 'letters' ? 'solfege' : 'letters')}
          className="shrink-0 whitespace-nowrap rounded-xl px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-200 transition hover:bg-white/10"
          title={t.controls.notation}
          aria-label={t.controls.notation}
        >
          {notation === 'letters' ? t.controls.notationLetters : t.controls.notationSolfege}
        </button>
        <button
          type="button"
          onClick={() => setLanguage(language === 'tr' ? 'en' : 'tr')}
          className="rounded-xl px-2.5 py-1.5 text-xs font-semibold text-amber-300 transition hover:bg-white/10"
          title={language === 'tr' ? 'Dili değiştir (İngilizce)' : 'Switch language (Turkish)'}
          aria-label={language === 'tr' ? 'Dili değiştir (İngilizce)' : 'Switch language (Turkish)'}
        >
          {language.toUpperCase()}
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-xl p-1.5 text-amber-300 transition hover:bg-white/10"
          title={theme === 'dark' ? 'Açık Tema' : 'Koyu Tema'}
          aria-label={theme === 'dark' ? 'Açık Tema' : 'Koyu Tema'}
          aria-pressed={theme === 'light'}
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
        </button>
        <button
          type="button"
          onClick={triggerCameraReset}
          className="rounded-xl p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
          title={t.controls.resetView}
          aria-label={t.controls.resetView}
        >
          <RotateCcw className="rtl-flip h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => {
            const next = !muted;
            setMuted(next);
            audioEngine.setMuted(next);
          }}
          aria-pressed={muted}
          aria-label={muted ? t.controls.soundOff : t.controls.soundOn}
          className={`rounded-xl p-1.5 transition ${
            muted
              ? 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30'
              : 'text-emerald-300 hover:bg-white/10'
          }`}
          title={muted ? t.controls.soundOff : t.controls.soundOn}
        >
          {muted ? <VolumeX className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

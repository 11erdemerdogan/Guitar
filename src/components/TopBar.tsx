import { Volume2, VolumeX, RotateCcw, Compass, Music, BookOpen, Trophy, Guitar } from 'lucide-react';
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
  const muted = useStudioStore((s) => s.muted);

  const setInstrumentId = useStudioStore((s) => s.setInstrumentId);
  const setMode = useStudioStore((s) => s.setMode);
  const setLanguage = useStudioStore((s) => s.setLanguage);
  const setNotation = useStudioStore((s) => s.setNotation);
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
    <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-2 p-3 sm:p-4">
      {/* Brand + Instrument Switcher */}
      <div className="pointer-events-auto flex flex-wrap items-center gap-2">
        <div className="studio-panel flex items-center gap-2.5 rounded-2xl px-3.5 py-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 ring-1 ring-amber-400/30">
            <Guitar className="h-4.5 w-4.5" />
          </span>
          <div className="hidden leading-tight sm:block">
            <h1 className="text-sm font-semibold tracking-tight text-white">{t.appTitle}</h1>
            <p className="text-[11px] text-slate-400">{t.appSubtitle}</p>
          </div>
        </div>

        <nav className="studio-panel flex items-center gap-1 rounded-2xl p-1" aria-label="Instruments">
          {instruments.map((inst) => {
            const active = inst.id === instrumentId;
            return (
              <button
                key={inst.id}
                type="button"
                onClick={() => {
                  audioEngine.stopScheduled();
                  setInstrumentId(inst.id);
                }}
                className={`rounded-xl px-2.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-amber-500 text-slate-950 shadow-sm shadow-amber-500/30'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {inst.name[language].replace(' Guitar', '').replace(' Gitar', '')}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mode Switcher */}
      <nav className="pointer-events-auto studio-panel flex items-center gap-1 rounded-2xl p-1" aria-label="Modes">
        {modes.map(({ id, label, icon: Icon }) => {
          const active = mode === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                audioEngine.stopScheduled();
                setMode(id);
              }}
              className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                active
                  ? 'bg-white/15 text-amber-300 ring-1 ring-amber-400/40'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right utilities */}
      <div className="pointer-events-auto studio-panel flex items-center gap-1 rounded-2xl p-1">
        <button
          type="button"
          onClick={() => setNotation(notation === 'letters' ? 'solfege' : 'letters')}
          className="rounded-xl px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-200 transition hover:bg-white/10"
          title={t.controls.notation}
        >
          {notation === 'letters' ? t.controls.notationLetters : t.controls.notationSolfege}
        </button>
        <button
          type="button"
          onClick={() => setLanguage(language === 'tr' ? 'en' : 'tr')}
          className="rounded-xl px-2.5 py-1.5 text-xs font-semibold text-amber-300 transition hover:bg-white/10"
          title="Language"
        >
          {language.toUpperCase()}
        </button>
        <button
          type="button"
          onClick={triggerCameraReset}
          className="rounded-xl p-1.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
          title={t.controls.resetView}
        >
          <RotateCcw className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            const next = !muted;
            setMuted(next);
            audioEngine.setMuted(next);
          }}
          className={`rounded-xl p-1.5 transition ${
            muted
              ? 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30'
              : 'text-emerald-300 hover:bg-white/10'
          }`}
          title={muted ? t.controls.soundOff : t.controls.soundOn}
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}

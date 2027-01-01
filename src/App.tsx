import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Flame, HelpCircle, Award, Sparkles } from 'lucide-react';
import { TopBar } from './components/TopBar';
import { StageSkeleton } from './components/ui/StageSkeleton';
import { Modal } from './components/ui/Modal';
import { Accordion } from './components/ui/Accordion';
import { ProgressRing } from './components/ui/ProgressRing';
import { FlipCard } from './components/ui/FlipCard';
import { ToastContainer, showToast } from './components/ui/Toast';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { GuitarScene } from './scene/GuitarScene';
import { useStudioStore } from './store/useStudioStore';
import { audioEngine } from './audio/audioEngine';
import { haptic } from './utils/haptics';
import { playSuccessChime, playUiClick } from './utils/uiSounds';
import { triggerConfetti } from './utils/confetti';
import { computeBadges, loadEngagement, recordActivity } from './utils/engagement';
import { ContextMenu } from './components/ui/ContextMenu';
import {
  applyPreferences,
  loadPreferences,
  resolveEffectiveTheme,
  savePreferences,
  type StudioPreferences,
} from './utils/preferences';

const ExplorePanel = lazy(() =>
  import('./components/ExplorePanel').then((m) => ({ default: m.ExplorePanel })),
);
const PlayPanel = lazy(() =>
  import('./components/PlayPanel').then((m) => ({ default: m.PlayPanel })),
);
const LessonsPanel = lazy(() =>
  import('./components/LessonsPanel').then((m) => ({ default: m.LessonsPanel })),
);
const QuizPanel = lazy(() =>
  import('./components/QuizPanel').then((m) => ({ default: m.QuizPanel })),
);
const StudyTools = lazy(() =>
  import('./components/StudyTools').then((m) => ({ default: m.StudyTools })),
);
const PracticeAnalytics = lazy(() =>
  import('./components/PracticeAnalytics').then((m) => ({ default: m.PracticeAnalytics })),
);
const PreferencesPanel = lazy(() =>
  import('./components/PreferencesPanel').then((m) => ({ default: m.PreferencesPanel })),
);

export function App() {
  const instrumentId = useStudioStore((s) => s.instrumentId);
  const completedLessons = useStudioStore((s) => s.completedLessons);
  const mode = useStudioStore((s) => s.mode);
  const language = useStudioStore((s) => s.language);
  const theme = useStudioStore((s) => s.theme);
  const setTheme = useStudioStore((s) => s.setTheme);
  const muted = useStudioStore((s) => s.muted);
  const setMode = useStudioStore((s) => s.setMode);
  const setMuted = useStudioStore((s) => s.setMuted);
  const setSelectedPartId = useStudioStore((s) => s.setSelectedPartId);
  const triggerCameraReset = useStudioStore((s) => s.triggerCameraReset);

  const [mobilePanelOpen, setMobilePanelOpen] = useState(true);
  const [focusMode, setFocusMode] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [modalTab, setModalTab] = useState<'study' | 'progress' | 'prefs' | 'help'>('study');
  const [prefs, setPrefs] = useState<StudioPreferences>(() => loadPreferences());
  const [ctxMenu, setCtxMenu] = useState<{ x: number; y: number } | null>(null);
  const [engagement, setEngagement] = useState(() => loadEngagement());
  const [stageLoading, setStageLoading] = useState(true);
  const [quizHighlightPartId, setQuizHighlightPartId] = useState<string | null>(null);
  const anatomyCallbackRef = useRef<((partId: string) => void) | null>(null);
  const waitingForAnatomyRef = useRef(false);
  const lessonPartCallbackRef = useRef<((partId: string) => void) | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const prevLessonCountRef = useRef(completedLessons.length);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    applyPreferences(prefs);
    savePreferences(prefs);
    if (prefs.themePref === 'system') {
      setTheme(resolveEffectiveTheme('system'));
    } else if (prefs.themePref !== theme) {
      setTheme(prefs.themePref);
    }
  }, [prefs, setTheme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const id = window.setTimeout(() => setStageLoading(false), 320);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    setEngagement(recordActivity(instrumentId));
  }, [instrumentId]);

  useEffect(() => {
    if (completedLessons.length > prevLessonCountRef.current) {
      triggerConfetti();
      playSuccessChime();
      haptic([12, 30, 12]);
      showToast(
        language === 'tr' ? 'Harika! Yeni bir ders tamamlandı.' : 'Great! Lesson completed.',
        'success',
      );
    }
    prevLessonCountRef.current = completedLessons.length;
  }, [completedLessons.length, language]);

  // Global keyboard shortcuts (Escape, ?, 1-4 mode switching, M mute, R reset camera)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isEditable || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === '?' || e.key === 'p' || e.key === 'P') {
        setHelpOpen((o) => !o);
      } else if (e.key === 'Escape') {
        if (helpOpen) {
          setHelpOpen(false);
          return;
        }
        if (mode === 'explore') {
          setSelectedPartId(null);
        }
        if (window.innerWidth < 768) {
          setMobilePanelOpen(false);
        }
      } else if (e.key === '1') {
        audioEngine.stopScheduled();
        setMode('explore');
        haptic(8);
      } else if (e.key === '2') {
        audioEngine.stopScheduled();
        setMode('play');
        haptic(8);
      } else if (e.key === '3') {
        audioEngine.stopScheduled();
        setMode('lessons');
        haptic(8);
      } else if (e.key === '4') {
        audioEngine.stopScheduled();
        setMode('quiz');
        haptic(8);
      } else if (e.key === 'm' || e.key === 'M') {
        const next = !muted;
        setMuted(next);
        audioEngine.setMuted(next);
        haptic(8);
        showToast(
          language === 'tr'
            ? next
              ? 'Ses kapatıldı'
              : 'Ses açıldı'
            : next
              ? 'Sound muted'
              : 'Sound enabled',
          'info',
        );
      } else if (e.key === 'f' || e.key === 'F') {
        setFocusMode((v) => !v);
        haptic(8);
        playUiClick();
      } else if (e.key === 'r' || e.key === 'R') {
        triggerCameraReset();
        haptic(8);
        showToast(language === 'tr' ? 'Kamera sıfırlandı' : 'Camera reset', 'success');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [helpOpen, language, mode, muted, setMode, setMuted, setSelectedPartId, triggerCameraReset]);

  const handleQuizStateChange = useCallback(
    (state: {
      waitingForAnatomyPart: boolean;
      highlightPartId: string | null;
      submitAnatomyClick: (partId: string) => void;
    }) => {
      waitingForAnatomyRef.current = state.waitingForAnatomyPart;
      anatomyCallbackRef.current = state.submitAnatomyClick;
      setQuizHighlightPartId(state.highlightPartId);
    },
    [],
  );

  const handleLessonPartChallengeChange = useCallback(
    (cb: ((partId: string) => void) | null) => {
      lessonPartCallbackRef.current = cb;
    },
    [],
  );

  const handleDrawerTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  };

  const handleDrawerTouchEnd = (e: React.TouchEvent) => {
    if (touchStartYRef.current === null) return;
    const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
    const deltaY = endY - touchStartYRef.current;
    touchStartYRef.current = null;
    if (deltaY > 44 && mobilePanelOpen) {
      setMobilePanelOpen(false);
      haptic(8);
    } else if (deltaY < -44 && !mobilePanelOpen) {
      setMobilePanelOpen(true);
      haptic(8);
    }
  };

  const helpItems =
    language === 'tr'
      ? [
          {
            id: 'keys',
            title: 'Klavye Kısayolları',
            content:
              '1–4 tuşları Keşfet / Çal / Dersler / Quiz modları arasında geçer. M sesi açıp kapatır, R 3D kamerayı sıfırlar, Esc açık pencereyi veya seçimi kapatır, ? bu yardım penceresini açar.',
          },
          {
            id: 'gestures',
            title: 'Mobil Dokunma Hareketleri',
            content:
              'Alttaki panel tutamacını aşağı kaydırarak paneli gizleyebilir, yukarı kaydırarak açabilirsiniz. 3D sahnede tek parmakla döndürme ve iki parmakla yakınlaştırma desteklenir.',
          },
          {
            id: 'offline',
            title: 'Çevrimdışı Kullanım & Önbellek',
            content:
              'SYNTARA uygulama kabuğu ve bir kez çalınan ses örnekleri tarayıcınızda önbelleğe alınır. İnternet kesildiğinde temel ekranlar ve çalınmış notalar çalışmaya devam eder.',
          },
        ]
      : [
          {
            id: 'keys',
            title: 'Keyboard Shortcuts',
            content:
              'Keys 1–4 switch between Explore / Play / Lessons / Quiz. M toggles sound, R resets the 3D camera, Esc closes modals or deselects, and ? toggles this help dialog.',
          },
          {
            id: 'gestures',
            title: 'Mobile Touch Gestures',
            content:
              'Swipe down on the bottom sheet handle to collapse the panel or swipe up to expand it. Use one finger to orbit and pinch to zoom on the 3D stage.',
          },
          {
            id: 'offline',
            title: 'Offline Mode & Caching',
            content:
              'The SYNTARA app shell and audio samples you have already played are cached locally so core screens keep working offline.',
          },
        ];

  return (
    <div
      className="relative h-[100dvh] w-screen overflow-hidden font-sans"
      style={{ backgroundColor: 'var(--surface-base)', color: 'var(--text-primary)' }}
      onContextMenu={(e) => {
        e.preventDefault();
        setCtxMenu({ x: e.clientX, y: e.clientY });
      }}
    >
      <a href="#learning-panel" className="skip-link">
        {language === 'tr' ? 'İçeriğe geç' : 'Skip to content'}
      </a>

      <StageSkeleton visible={stageLoading} />

      {/* Full-viewport 3D canvas with graceful degradation if WebGL fails */}
      <div className="print-hide h-full w-full" aria-hidden="true">
        <ErrorBoundary
          fallbackTitle={language === 'tr' ? '3D Sahne Yüklenemedi' : '3D Stage Unavailable'}
          fallbackMessage={
            language === 'tr'
              ? 'Cihazınız veya tarayıcınız WebGL desteklemiyor olabilir. Dersler, akor diyagramları ve sesler normal şekilde çalışmaya devam eder.'
              : 'Your device or browser may not support WebGL. Lessons, chord diagrams, and audio continue to work normally.'
          }
        >
          <GuitarScene
            quizHighlightPartId={mode === 'quiz' ? quizHighlightPartId : null}
            onAnatomyPartClick={
              mode === 'quiz'
                ? (partId) => {
                    if (waitingForAnatomyRef.current && anatomyCallbackRef.current) {
                      anatomyCallbackRef.current(partId);
                    }
                  }
                : mode === 'lessons'
                  ? (partId) => {
                      if (lessonPartCallbackRef.current) {
                        lessonPartCallbackRef.current(partId);
                      }
                    }
                  : undefined
            }
          />
        </ErrorBoundary>
      </div>

      {/* Top navigation HUD (hidden in distraction-free focus mode) */}
      {!focusMode && <TopBar />}

      {/* Mobile collapsible bottom sheet / Desktop left floating learning panel */}
      <main
        id="main-panel"
        aria-label={language === 'tr' ? 'Öğrenme paneli' : 'Learning panel'}
        className="safe-bottom pointer-events-none fixed inset-x-0 bottom-0 top-[5.75rem] z-10 flex flex-col items-center justify-end gap-1.5 p-2 md:top-[4.5rem] md:flex-row md:items-start md:justify-start md:p-4"
      >
        <button
          type="button"
          onTouchStart={handleDrawerTouchStart}
          onTouchEnd={handleDrawerTouchEnd}
          onClick={() => {
            haptic(8);
            setMobilePanelOpen((o) => !o);
          }}
          aria-expanded={mobilePanelOpen}
          aria-controls="learning-panel"
          className="print-hide pointer-events-auto studio-panel inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-amber-200 transition active:scale-95 md:hidden"
        >
          {mobilePanelOpen ? (
            <>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
              {language === 'tr' ? 'Paneli Gizle' : 'Hide Panel'}
            </>
          ) : (
            <>
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
              {language === 'tr' ? 'Paneli Göster' : 'Show Panel'}
            </>
          )}
        </button>

        <div
          id="learning-panel"
          className={`w-full justify-center md:flex md:w-auto md:justify-start ${
            mobilePanelOpen ? 'flex' : 'hidden md:flex'
          }`}
        >
          <Suspense
            fallback={
              <aside
                aria-busy="true"
                className="studio-panel flex w-full max-w-[360px] flex-col gap-3 rounded-2xl p-4"
              >
                <div className="studio-skeleton h-5 w-28" />
                <div className="studio-skeleton h-4 w-full" />
                <div className="studio-skeleton h-20 w-full" />
              </aside>
            }
          >
            {mode === 'explore' && <ExplorePanel />}
            {mode === 'play' && <PlayPanel />}
            {mode === 'lessons' && (
              <LessonsPanel onLessonPartChallengeChange={handleLessonPartChallengeChange} />
            )}
            {mode === 'quiz' && <QuizPanel onQuizStateChange={handleQuizStateChange} />}
          </Suspense>
        </div>
      </main>

      {/* Subtle floating Progress / Badges / Help trigger (desktop & mobile) */}
      <button
        type="button"
        onClick={() => {
          haptic(8);
          playUiClick();
          setHelpOpen(true);
        }}
        data-tooltip={
          language === 'tr' ? 'İlerleme, Rozetler & Yardım (?)' : 'Progress, Badges & Help (?)'
        }
        aria-label={
          language === 'tr' ? 'İlerleme, rozetler ve yardım' : 'Progress, badges and help'
        }
        className="print-hide studio-panel fixed bottom-3 right-3 z-20 flex h-9 items-center gap-1.5 rounded-full px-2.5 text-amber-300 transition hover:scale-105 md:bottom-4 md:right-4"
      >
        <Flame className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-mono text-[11px] font-bold">{engagement.currentStreak}</span>
        <HelpCircle className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
      </button>

      <Modal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        title={language === 'tr' ? 'SYNTARA — Çalışma & Yardım' : 'SYNTARA — Study & Help'}
      >
        <div
          role="tablist"
          className="mb-3 grid grid-cols-4 gap-1 rounded-xl bg-white/[0.05] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={modalTab === 'study'}
            onClick={() => {
              haptic(6);
              playUiClick();
              setModalTab('study');
            }}
            className={`rounded-lg py-1.5 text-[11px] font-semibold transition ${
              modalTab === 'study'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {language === 'tr' ? 'Çalışma' : 'Study'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={modalTab === 'progress'}
            onClick={() => {
              haptic(6);
              playUiClick();
              setModalTab('progress');
            }}
            className={`rounded-lg py-1.5 text-[11px] font-semibold transition ${
              modalTab === 'progress'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {language === 'tr' ? 'Rozetler' : 'Badges'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={modalTab === 'prefs'}
            onClick={() => {
              haptic(6);
              playUiClick();
              setModalTab('prefs');
            }}
            className={`rounded-lg py-1.5 text-[11px] font-semibold transition ${
              modalTab === 'prefs'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {language === 'tr' ? 'Ayarlar' : 'Prefs'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={modalTab === 'help'}
            onClick={() => {
              haptic(6);
              playUiClick();
              setModalTab('help');
            }}
            className={`rounded-lg py-1.5 text-[11px] font-semibold transition ${
              modalTab === 'help'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            {language === 'tr' ? 'Yardım' : 'Help'}
          </button>
        </div>

        {modalTab === 'prefs' ? (
          <Suspense fallback={<div className="studio-skeleton h-40 w-full" />}>
            <PreferencesPanel language={language} prefs={prefs} onChange={setPrefs} />
          </Suspense>
        ) : modalTab === 'study' ? (
          <Suspense
            fallback={
              <div className="flex flex-col gap-2">
                <div className="studio-skeleton h-9 w-full" />
                <div className="studio-skeleton h-32 w-full" />
              </div>
            }
          >
            <StudyTools
              language={language}
              focusMode={focusMode}
              onToggleFocusMode={() => {
                setFocusMode((v) => !v);
                setHelpOpen(false);
              }}
            />
          </Suspense>
        ) : modalTab === 'progress' ? (
          <div className="scroll-reveal flex flex-col gap-3">
            <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/[0.08]">
              <ProgressRing
                percent={Math.round((completedLessons.length / 8) * 100)}
                size={60}
                strokeWidth={6}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-sm font-bold text-white">
                  <Flame className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  <span>
                    {engagement.currentStreak}{' '}
                    {language === 'tr' ? 'günlük seri' : 'day streak'}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {language === 'tr'
                    ? `En iyi seri: ${engagement.bestStreak} gün · Keşfedilen: ${engagement.visitedInstruments.length}/9 enstrüman`
                    : `Best streak: ${engagement.bestStreak} days · Explored: ${engagement.visitedInstruments.length}/9 instruments`}
                </p>
              </div>
            </div>

            <Suspense fallback={<div className="studio-skeleton h-28 w-full" />}>
              <PracticeAnalytics
                language={language}
                engagement={engagement}
                completedLessonsCount={completedLessons.length}
              />
            </Suspense>

            <div className="grid grid-cols-1 gap-1.5">
              {computeBadges(engagement, completedLessons.length).map((b) => (
                <div
                  key={b.id}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2 ring-1 ${
                    b.unlocked
                      ? 'bg-amber-500/10 ring-amber-400/35'
                      : 'bg-white/[0.03] opacity-60 ring-white/[0.06]'
                  }`}
                >
                  <Award
                    className={`h-4 w-4 shrink-0 ${
                      b.unlocked ? 'text-amber-300' : 'text-slate-500'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-white">
                      {language === 'tr' ? b.labelTr : b.labelEn}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {language === 'tr' ? b.descTr : b.descEn}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <FlipCard
              front={
                language === 'tr'
                  ? 'Günün İpucu: Daha gerçekçi akorlar nasıl çalınır?'
                  : 'Daily Tip: How to make chords sound more natural?'
              }
              back={
                language === 'tr'
                  ? 'Her gün 5 dakika bile olsa ritmi yavaşlatıp tellere eşit ve temiz baskı uygula. Süreklilik hızdan her zaman daha kalıcıdır.'
                  : 'Even 5 minutes a day at a slow tempo with clean, even pressure builds far better muscle memory than rushing.'
              }
              hintLabel={language === 'tr' ? 'Kartı çevirmek için tıkla' : 'Click to flip card'}
            />

            <button
              type="button"
              onClick={() => {
                triggerConfetti();
                playSuccessChime();
                haptic([10, 24, 10]);
                showToast(
                  language === 'tr' ? 'Böyle devam et!' : 'Keep up the great work!',
                  'success',
                );
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-400"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {language === 'tr' ? 'Kutlama Efekti Test Et' : 'Test Celebration'}
            </button>
          </div>
        ) : (
          <div className="scroll-reveal">
            <Accordion items={helpItems} defaultOpenId="keys" />
          </div>
        )}
      </Modal>

      {ctxMenu && (
        <ContextMenu
          x={ctxMenu.x}
          y={ctxMenu.y}
          onClose={() => setCtxMenu(null)}
          items={[
            {
              id: 'reset-cam',
              label: language === 'tr' ? 'Kamerayı Sıfırla (R)' : 'Reset Camera (R)',
              onSelect: () => {
                triggerCameraReset();
                showToast(language === 'tr' ? 'Kamera sıfırlandı' : 'Camera reset', 'success');
              },
            },
            {
              id: 'focus',
              label: language === 'tr' ? 'Odak Modu (F)' : 'Focus Mode (F)',
              onSelect: () => setFocusMode((v) => !v),
            },
            {
              id: 'mute',
              label:
                language === 'tr'
                  ? muted
                    ? 'Sesi Aç (M)'
                    : 'Sesi Kapat (M)'
                  : muted
                    ? 'Unmute (M)'
                    : 'Mute (M)',
              onSelect: () => {
                const next = !muted;
                setMuted(next);
                audioEngine.setMuted(next);
              },
            },
            {
              id: 'prefs',
              label: language === 'tr' ? 'Görünüm & Ayarlar' : 'Appearance & Prefs',
              onSelect: () => {
                setModalTab('prefs');
                setHelpOpen(true);
              },
            },
          ]}
        />
      )}

      <ToastContainer />
    </div>
  );
}

export default App;

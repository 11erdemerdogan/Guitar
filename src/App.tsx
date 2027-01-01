import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { TopBar } from './components/TopBar';
import { StageSkeleton } from './components/ui/StageSkeleton';
import { Modal } from './components/ui/Modal';
import { Accordion } from './components/ui/Accordion';
import { ToastContainer, showToast } from './components/ui/Toast';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { GuitarScene } from './scene/GuitarScene';
import { useStudioStore } from './store/useStudioStore';
import { audioEngine } from './audio/audioEngine';
import { haptic } from './utils/haptics';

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

export function App() {
  const mode = useStudioStore((s) => s.mode);
  const language = useStudioStore((s) => s.language);
  const theme = useStudioStore((s) => s.theme);
  const muted = useStudioStore((s) => s.muted);
  const setMode = useStudioStore((s) => s.setMode);
  const setMuted = useStudioStore((s) => s.setMuted);
  const setSelectedPartId = useStudioStore((s) => s.setSelectedPartId);
  const triggerCameraReset = useStudioStore((s) => s.triggerCameraReset);

  const [mobilePanelOpen, setMobilePanelOpen] = useState(true);
  const [helpOpen, setHelpOpen] = useState(false);
  const [stageLoading, setStageLoading] = useState(true);
  const [quizHighlightPartId, setQuizHighlightPartId] = useState<string | null>(null);
  const anatomyCallbackRef = useRef<((partId: string) => void) | null>(null);
  const waitingForAnatomyRef = useRef(false);
  const lessonPartCallbackRef = useRef<((partId: string) => void) | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const id = window.setTimeout(() => setStageLoading(false), 320);
    return () => window.clearTimeout(id);
  }, []);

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

      if (e.key === '?') {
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

      {/* Top navigation HUD */}
      <TopBar />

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

      {/* Subtle floating Help / Shortcuts trigger (desktop & mobile) */}
      <button
        type="button"
        onClick={() => {
          haptic(8);
          setHelpOpen(true);
        }}
        data-tooltip={language === 'tr' ? 'Kısayollar & Yardım (?)' : 'Shortcuts & Help (?)'}
        aria-label={language === 'tr' ? 'Kısayollar ve yardım' : 'Shortcuts and help'}
        className="print-hide studio-panel fixed bottom-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full text-amber-300 transition hover:scale-105 md:bottom-4 md:right-4"
      >
        <HelpCircle className="h-4 w-4" aria-hidden="true" />
      </button>

      <Modal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        title={language === 'tr' ? 'SYNTARA — Kısayollar & Yardım' : 'SYNTARA — Shortcuts & Help'}
      >
        <Accordion items={helpItems} defaultOpenId="keys" />
      </Modal>

      <ToastContainer />
    </div>
  );
}

export default App;

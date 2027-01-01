import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { TopBar } from './components/TopBar';
import { StageSkeleton } from './components/ui/StageSkeleton';
import { GuitarScene } from './scene/GuitarScene';
import { useStudioStore } from './store/useStudioStore';
import { audioEngine } from './audio/audioEngine';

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
  const [stageLoading, setStageLoading] = useState(true);
  const [quizHighlightPartId, setQuizHighlightPartId] = useState<string | null>(null);
  const anatomyCallbackRef = useRef<((partId: string) => void) | null>(null);
  const waitingForAnatomyRef = useRef(false);
  const lessonPartCallbackRef = useRef<((partId: string) => void) | null>(null);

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

  // Global keyboard shortcuts (Escape, 1-4 mode switching, M mute, R reset camera)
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

      if (e.key === 'Escape') {
        if (mode === 'explore') {
          setSelectedPartId(null);
        }
        if (window.innerWidth < 768) {
          setMobilePanelOpen(false);
        }
      } else if (e.key === '1') {
        audioEngine.stopScheduled();
        setMode('explore');
      } else if (e.key === '2') {
        audioEngine.stopScheduled();
        setMode('play');
      } else if (e.key === '3') {
        audioEngine.stopScheduled();
        setMode('lessons');
      } else if (e.key === '4') {
        audioEngine.stopScheduled();
        setMode('quiz');
      } else if (e.key === 'm' || e.key === 'M') {
        const next = !muted;
        setMuted(next);
        audioEngine.setMuted(next);
      } else if (e.key === 'r' || e.key === 'R') {
        triggerCameraReset();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, muted, setMode, setMuted, setSelectedPartId, triggerCameraReset]);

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

  return (
    <div
      className="relative h-[100dvh] w-screen overflow-hidden font-sans"
      style={{ backgroundColor: 'var(--surface-base)', color: 'var(--text-primary)' }}
    >
      <a href="#learning-panel" className="skip-link">
        {language === 'tr' ? 'İçeriğe geç' : 'Skip to content'}
      </a>

      <StageSkeleton visible={stageLoading} />

      {/* Full-viewport 3D canvas */}
      <div className="print-hide h-full w-full" aria-hidden="true">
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
          onClick={() => setMobilePanelOpen((o) => !o)}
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
    </div>
  );
}

export default App;

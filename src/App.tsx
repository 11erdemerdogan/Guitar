import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { TopBar } from './components/TopBar';
import { ExplorePanel } from './components/ExplorePanel';
import { PlayPanel } from './components/PlayPanel';
import { LessonsPanel } from './components/LessonsPanel';
import { QuizPanel } from './components/QuizPanel';
import { StageSkeleton } from './components/ui/StageSkeleton';
import { GuitarScene } from './scene/GuitarScene';
import { useStudioStore } from './store/useStudioStore';

export function App() {
  const mode = useStudioStore((s) => s.mode);
  const language = useStudioStore((s) => s.language);
  const theme = useStudioStore((s) => s.theme);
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
    const id = window.setTimeout(() => setStageLoading(false), 320);
    return () => window.clearTimeout(id);
  }, []);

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
      <StageSkeleton visible={stageLoading} />

      {/* Full-viewport 3D canvas */}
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

      {/* Top navigation HUD */}
      <TopBar />

      {/* Mobile collapsible bottom sheet / Desktop left floating learning panel */}
      <main className="pointer-events-none fixed inset-x-0 bottom-0 top-[5.75rem] z-10 flex flex-col items-center justify-end gap-1.5 p-2 md:top-[4.5rem] md:flex-row md:items-start md:justify-start md:p-4">
        <button
          type="button"
          onClick={() => setMobilePanelOpen((o) => !o)}
          className="pointer-events-auto studio-panel inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-amber-200 transition active:scale-95 md:hidden"
        >
          {mobilePanelOpen ? (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              {language === 'tr' ? 'Paneli Gizle' : 'Hide Panel'}
            </>
          ) : (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              {language === 'tr' ? 'Paneli Göster' : 'Show Panel'}
            </>
          )}
        </button>

        <div
          className={`w-full justify-center md:flex md:w-auto md:justify-start ${
            mobilePanelOpen ? 'flex' : 'hidden md:flex'
          }`}
        >
          {mode === 'explore' && <ExplorePanel />}
          {mode === 'play' && <PlayPanel />}
          {mode === 'lessons' && (
            <LessonsPanel onLessonPartChallengeChange={handleLessonPartChallengeChange} />
          )}
          {mode === 'quiz' && <QuizPanel onQuizStateChange={handleQuizStateChange} />}
        </div>
      </main>
    </div>
  );
}

export default App;

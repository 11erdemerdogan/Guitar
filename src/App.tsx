import { useCallback, useRef, useState } from 'react';
import { TopBar } from './components/TopBar';
import { ExplorePanel } from './components/ExplorePanel';
import { PlayPanel } from './components/PlayPanel';
import { LessonsPanel } from './components/LessonsPanel';
import { QuizPanel } from './components/QuizPanel';
import { GuitarScene } from './scene/GuitarScene';
import { useStudioStore } from './store/useStudioStore';

export function App() {
  const mode = useStudioStore((s) => s.mode);
  const [quizHighlightPartId, setQuizHighlightPartId] = useState<string | null>(null);
  const anatomyCallbackRef = useRef<((partId: string) => void) | null>(null);
  const waitingForAnatomyRef = useRef(false);
  const lessonPartCallbackRef = useRef<((partId: string) => void) | null>(null);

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
    <div className="relative h-screen w-screen overflow-hidden bg-[#0b0d12] font-sans text-slate-100">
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

      {/* Left floating learning panel */}
      <main className="pointer-events-none fixed inset-x-0 bottom-0 top-[4.5rem] z-10 flex items-start justify-start p-3 sm:p-4">
        {mode === 'explore' && <ExplorePanel />}
        {mode === 'play' && <PlayPanel />}
        {mode === 'lessons' && (
          <LessonsPanel onLessonPartChallengeChange={handleLessonPartChallengeChange} />
        )}
        {mode === 'quiz' && <QuizPanel onQuizStateChange={handleQuizStateChange} />}
      </main>
    </div>
  );
}

export default App;

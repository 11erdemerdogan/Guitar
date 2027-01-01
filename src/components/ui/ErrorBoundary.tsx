import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
  fallbackMessage?: string;
}

interface State {
  hasError: boolean;
}

/**
 * Graceful degradation boundary for WebGL / 3D scene failures.
 * Keeps the 2D lessons, chord diagrams, and audio engine usable if 3D crashes
 * or is unsupported on the user's device.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[SYNTARA ErrorBoundary]', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex h-full w-full items-center justify-center p-6"
          style={{ backgroundColor: 'var(--surface-base)', color: 'var(--text-primary)' }}
        >
          <div className="studio-panel flex max-w-sm flex-col items-center gap-3 rounded-2xl p-6 text-center">
            <AlertTriangle className="h-7 w-7 text-amber-300" aria-hidden="true" />
            <h2 className="text-sm font-bold text-white">
              {this.props.fallbackTitle ?? '3D Sahne Yüklenemedi'}
            </h2>
            <p className="text-xs leading-relaxed text-slate-300">
              {this.props.fallbackMessage ??
                'Cihazınız veya tarayıcınız WebGL desteklemiyor olabilir. Dersler, akor diyagramları ve sesler normal şekilde çalışmaya devam eder.'}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="mt-1 inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Tekrar Dene
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

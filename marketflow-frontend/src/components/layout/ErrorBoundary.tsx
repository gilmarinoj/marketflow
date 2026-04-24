import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertOctagon, RefreshCcw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 font-sans p-4">
          <div className="w-full max-w-md space-y-6 rounded-2xl bg-white p-8 shadow-xl shadow-slate-200/60 border border-slate-100 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-rose-500 shadow-sm border border-rose-100">
              <AlertOctagon className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 font-sans">Algo salió mal</h2>
              <p className="mt-2 text-sm text-slate-500 font-sans">
                Hemos encontrado un error inesperado. Por favor, intenta recargar la página.
              </p>
              {this.state.error && (
                <div className="mt-4 rounded-xl bg-slate-50 p-4 text-left border border-slate-100 overflow-hidden font-sans">
                  <p className="text-xs font-mono text-slate-600 truncate">{this.state.error.message}</p>
                </div>
              )}
            </div>
            <button
              onClick={() => window.location.reload()}
              className="group relative flex w-full justify-center items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition-all hover:bg-slate-800 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 font-sans"
            >
              <RefreshCcw className="h-4 w-4" />
              Recargar aplicación
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

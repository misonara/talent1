import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';

interface Props {
  children: ReactNode;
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
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
          <div className="max-w-xl w-full bg-white rounded-[48px] shadow-2xl p-16 text-center border border-slate-100">
            <div className="w-24 h-24 bg-rose-50 rounded-[32px] flex items-center justify-center text-rose-500 mx-auto mb-10 shadow-xl shadow-rose-100">
              <AlertTriangle className="w-12 h-12" />
            </div>
            <h1 className="text-4xl font-black text-slate-900 mb-6 tracking-tighter uppercase leading-[0.9]">
              문제가 발생했습니다
            </h1>
            <p className="text-slate-500 font-medium mb-12 leading-relaxed">
              예기치 못한 오류가 발생했습니다. <br />
              잠시 후 다시 시도하거나 홈으로 돌아가주세요.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="px-10 py-5 bg-indigo-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 active:scale-95"
              >
                <RefreshCcw className="w-5 h-5" />
                다시 시도하기
              </button>
              <button
                onClick={() => window.location.href = '/'}
                className="px-10 py-5 bg-slate-50 text-slate-500 text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-slate-900 hover:text-white transition-all border border-slate-100 flex items-center justify-center gap-3 active:scale-95"
              >
                <Home className="w-5 h-5" />
                홈으로 이동
              </button>
            </div>

            {process.env.NODE_ENV === 'development' && (
              <div className="mt-12 p-8 bg-slate-50 rounded-[32px] text-left overflow-auto max-h-48 border border-slate-100">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Error Details</p>
                <code className="text-xs font-mono text-rose-500 break-all">{this.state.error?.toString()}</code>
              </div>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

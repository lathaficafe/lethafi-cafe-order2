"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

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
    console.error("Uncaught error in Lethafi Cafe App:", error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0D0D0D] flex flex-col items-center justify-center p-6 text-center select-none">
          <div className="max-w-md w-full p-8 rounded-card bg-[#181818] border border-white/5 shadow-2xl space-y-6">
            <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 mx-auto shadow-premium animate-pulse">
              <AlertCircle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-2xl font-bold text-white tracking-wide">
                Something went wrong
              </h2>
              <p className="font-body text-xs text-gray-500 leading-relaxed">
                An unexpected error occurred while processing your food menu. Try refreshing the page.
              </p>
            </div>

            {this.state.error && (
              <pre className="text-[10px] text-left bg-black/40 border border-white/5 p-4 rounded-xl text-gray-600 font-mono overflow-auto max-h-32">
                {this.state.error.toString()}
              </pre>
            )}

            <button
              onClick={this.handleReset}
              className="w-full py-3.5 btn-glow-gradient rounded-btn flex items-center justify-center space-x-2 text-sm font-bold shadow-premium cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retry and Reload</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
export default ErrorBoundary;

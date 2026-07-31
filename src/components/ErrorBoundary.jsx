// src/components/ErrorBoundary.jsx

import { Component } from "react";
import { TbAlertTriangle } from "react-icons/tb";

/**
 * Production Error Boundary.
 * Catches React rendering errors and displays a fallback UI.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error Boundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050816] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-xl border border-red-500/40 bg-slate-900/90 p-8 text-center shadow-xl">
            <TbAlertTriangle className="mx-auto mb-4 text-6xl text-red-400" />
            <h1 className="mb-2 text-2xl font-bold text-red-400">
              Something Went Wrong
            </h1>
            <p className="mb-6 text-slate-300">
              The application encountered an unexpected error. Please refresh the page to continue.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-700"
            >
              Refresh Page
            </button>
            {this.state.error && (
              <details className="mt-6 text-left">
                <summary className="cursor-pointer text-sm text-slate-400 hover:text-slate-300">
                  Error Details
                </summary>
                <pre className="mt-2 overflow-auto rounded bg-slate-950 p-3 text-xs text-red-300">
                  {this.state.error.toString()}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

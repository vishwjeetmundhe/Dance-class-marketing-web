import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  section?: boolean;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Isolates unexpected runtime errors so one failing section never crashes the entire site.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Intentionally suppressed in production UI; keep failure isolated cleanly.
  }

  private handleRetry = () => {
    this.setState({ hasError: false });
  };

  private handleReload = () => {
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    if (this.props.section) {
      return (
        <section className="relative z-10 mx-auto my-8 max-w-4xl px-5 sm:px-8">
          <div className="studio-card rounded-2xl p-8 text-center">
            <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
              {this.props.fallbackTitle || 'Section Temporarily Unavailable'}
            </h3>
            <p className="mt-2 text-sm text-[#C8BFDC]">
              The rest of STEP-N-RISE STUDIO is working normally.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleRetry}
                className="btn-primary-purple inline-flex cursor-pointer items-center justify-center rounded-lg px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em]"
              >
                Try Again
              </button>
              <button
                type="button"
                onClick={this.handleReload}
                className="btn-secondary-purple inline-flex cursor-pointer items-center justify-center rounded-lg px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em]"
              >
                Refresh Page
              </button>
            </div>
          </div>
        </section>
      );
    }

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#130726] px-6 text-center text-white">
        <h1 className="font-display text-3xl font-bold uppercase tracking-[0.08em] text-white sm:text-4xl">
          STEP-N-RISE STUDIO
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C8BFDC]">
          Something interrupted loading this view. Please refresh to continue exploring our dance and fitness classes.
        </p>
        <button
          type="button"
          onClick={this.handleReload}
          className="btn-primary-purple mt-6 inline-flex cursor-pointer items-center justify-center rounded-lg px-7 py-3 text-sm font-semibold uppercase tracking-[0.08em]"
        >
          Reload Website
        </button>
      </div>
    );
  }
}

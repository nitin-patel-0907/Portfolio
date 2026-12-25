import React, { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  sectionName?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error(
      `[ErrorBoundary] Error caught${this.props.sectionName ? ` in ${this.props.sectionName}` : ''}:`,
      error,
      errorInfo
    );
  }

  private handleReset = (): void => {
    this.setState({ hasError: false, error: null });
  };

  private handleReload = (): void => {
    window.location.reload();
  };

  public override render(): ReactNode {
    if (this.state.hasError) {
      const sectionLabel = this.props.sectionName || 'This section';

      return (
        <section className="w-full py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="border-2 border-[#111111] bg-[#f5f5f7] p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-4 text-[#111111]">
              <div className="p-2 border border-[#111111] bg-[#dcdcdc]">
                <AlertTriangle className="w-5 h-5 text-[#111111]" />
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#55555c] block">
                  Notice // Section Error
                </span>
                <h3 className="font-heading text-base sm:text-lg font-bold uppercase tracking-wide text-[#111111]">
                  {sectionLabel} encountered an issue
                </h3>
              </div>
            </div>

            <p className="font-sans text-sm text-[#55555c] mb-6 max-w-xl">
              An unexpected error occurred while rendering this section. You can try refreshing the
              section or reloading the entire page.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 px-4 py-2 border-2 border-[#111111] bg-[#111111] text-white font-heading text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Try Again</span>
              </button>

              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center gap-2 px-4 py-2 border-2 border-[#111111] bg-transparent text-[#111111] font-heading text-xs font-bold uppercase tracking-wider hover:bg-black/5 transition-colors cursor-pointer"
              >
                <span>Reload Page</span>
              </button>
            </div>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}

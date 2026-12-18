import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Portfolio rendering error:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.hash = '#home';
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#F7F7F4] dark:bg-[#17191D] text-[#17191D] dark:text-[#F3F4F6]">
          <div className="max-w-md w-full border border-[#E6E7E9] dark:border-[#2C3039] bg-white dark:bg-[#1E2127] p-8 rounded-lg">
            <h1 className="text-2xl font-bold tracking-tight mb-3">
              Something went wrong
            </h1>
            <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed mb-6">
              An unexpected display issue occurred while loading this page. You can reload to return safely to the portfolio.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="px-5 py-2.5 text-sm font-medium rounded-md bg-[#315EFB] text-white hover:bg-[#244CE0] transition-colors cursor-pointer"
            >
              Reload Portfolio
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

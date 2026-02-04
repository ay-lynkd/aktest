import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';
import { Button } from './ui/Button';
import { Link } from 'react-router-dom';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

/**
 * Error Boundary Component
 * Catches JavaScript errors anywhere in child component tree
 * and displays a fallback UI instead of crashing
 */
export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
    this.setState({ error, errorInfo });
    
    // In production, you would send this to an error reporting service
    if (import.meta.env.PROD) {
      // Example: Sentry.captureException(error, { extra: errorInfo });
    }
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      // Custom fallback UI
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] p-4">
          <div className="max-w-md w-full text-center">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-error-100 flex items-center justify-center">
              <AlertCircle className="w-8 h-8 text-error-600" />
            </div>
            
            <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
              Something went wrong
            </h1>
            <p className="text-[var(--text-secondary)] mb-6">
              We apologize for the inconvenience. An error occurred while rendering this page.
            </p>

            {import.meta.env.DEV && this.state.error && (
              <div className="mb-6 text-left bg-[var(--bg-secondary)] rounded-lg border border-[var(--border-primary)] overflow-hidden">
                <div className="px-4 py-2 bg-[var(--bg-tertiary)] border-b border-[var(--border-primary)]">
                  <span className="text-xs font-medium text-[var(--text-secondary)] uppercase">
                    Error Details
                  </span>
                </div>
                <pre className="p-4 text-xs text-error-600 overflow-auto max-h-40">
                  {this.state.error.toString()}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={this.handleReload} variant="primary">
                <RefreshCw className="w-4 h-4 mr-2" />
                Reload Page
              </Button>
              
              <Link to="/">
                <Button variant="secondary" fullWidth>
                  <Home className="w-4 h-4 mr-2" />
                  Go Home
                </Button>
              </Link>
            </div>

            {this.props.fallback && this.props.fallback}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * Query Error Fallback Component
 * Used with React Query's error boundary features
 */
export function QueryErrorFallback({ 
  error, 
  resetErrorBoundary 
}: { 
  error: Error; 
  resetErrorBoundary: () => void;
}) {
  return (
    <div className="p-6 text-center">
      <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-error-100 flex items-center justify-center">
        <AlertCircle className="w-6 h-6 text-error-600" />
      </div>
      <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
        Failed to load data
      </h3>
      <p className="text-sm text-[var(--text-secondary)] mb-4">
        {error.message || 'An error occurred while fetching data.'}
      </p>
      <Button onClick={resetErrorBoundary} variant="secondary" size="sm">
        <RefreshCw className="w-4 h-4 mr-2" />
        Try Again
      </Button>
    </div>
  );
}

export default ErrorBoundary;

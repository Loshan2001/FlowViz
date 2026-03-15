import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertCircle, RefreshCw, Home } from 'lucide-react'
import { Button } from '@/components/ui'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback

      return (
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="max-w-md w-full text-center">
            <div className="w-14 h-14 rounded-full bg-accent-red/15 border border-accent-red/30 flex items-center justify-center mx-auto mb-6">
              <AlertCircle size={24} className="text-accent-red" />
            </div>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">
              Something went wrong
            </h2>
            <p className="font-mono text-sm text-text-tertiary mb-2">
              An unexpected error occurred. Please try again.
            </p>
            {this.state.error && (
              <pre className="font-mono text-xs text-accent-red/80 bg-accent-red/5 border border-accent-red/20 rounded-lg p-3 mb-6 text-left overflow-x-auto max-h-32">
                {this.state.error.message}
              </pre>
            )}
            <div className="flex items-center justify-center gap-3">
              <Button variant="primary" onClick={this.handleReset}>
                <RefreshCw size={14} />
                Try again
              </Button>
              <Button variant="secondary" onClick={() => (window.location.href = '/')}>
                <Home size={14} />
                Go home
              </Button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

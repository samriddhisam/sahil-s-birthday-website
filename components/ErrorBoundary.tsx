'use client'

import React, { Component, ErrorInfo, ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
  errorInfo: ErrorInfo | null
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)

    // Define the initial state
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    }
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    // Update state so the next render will show the fallback UI
    return {
      hasError: true,
      error
    }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log the error to console and error reporting service
    console.error('ErrorBoundary caught an error:', error, errorInfo)
    
    // Update state with error details
    this.setState({
      error,
      errorInfo
    })

    // You can also log the error to an error reporting service here
    try {
      // Optional: Send to error reporting service
      // reportErrorToService(error, errorInfo)
    } catch (reportingError) {
      console.error('Failed to report error:', reportingError)
    }
  }

  handleRetry = () => {
    try {
      this.setState({
        hasError: false,
        error: null,
        errorInfo: null
      })
    } catch (retryError) {
      console.error('Error during retry:', retryError)
    }
  }

  render() {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full text-center">
            <div className="mb-6">
              <div className="text-6xl mb-4">😅</div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Oops! Something went wrong
              </h1>
              <p className="text-gray-600 text-lg mb-6">
                Don't worry! Even the best birthday surprises sometimes have little hiccups.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
              <h3 className="font-semibold text-gray-800 mb-2">Technical Details:</h3>
              <div className="text-sm text-gray-600 space-y-2">
                {this.state.error && (
                  <div>
                    <strong>Error:</strong> {this.state.error.message}
                  </div>
                )}
                {this.state.errorInfo && this.state.errorInfo.componentStack && (
                  <div>
                    <strong>Component:</strong> {this.state.errorInfo.componentStack.split('\n')[1]?.trim() || 'Unknown'}
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={this.handleRetry}
                className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-600 transition-all"
              >
                🔄 Try Again
              </button>
              <button
                onClick={() => {
                  try {
                    window.location.reload()
                  } catch (reloadError) {
                    console.error('Error reloading page:', reloadError)
                  }
                }}
                className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-all"
              >
                🔃 Reload Page
              </button>
            </div>

            <div className="mt-6 text-sm text-gray-500">
              <p>If this keeps happening, please refresh the page or try again later.</p>
              <p className="mt-2">💝 The birthday celebration continues!</p>
            </div>
          </div>
        </div>
      )
    }

    // Normally, just render children
    return this.props.children
  }
}

export default ErrorBoundary

// Hook version for functional components
export function useErrorHandler() {
  const handleError = (error: Error, errorInfo?: string) => {
    try {
      console.error('Handled error:', error, errorInfo)
      // You can also report to error service here
    } catch (handlingError) {
      console.error('Error handling error:', handlingError)
    }
  }

  return { handleError }
}

// Higher-order component for wrapping components with error boundary
export function withErrorBoundary<P extends object>(
  Component: React.ComponentType<P>,
  fallback?: ReactNode
) {
  const WrappedComponent = (props: P) => (
    <ErrorBoundary fallback={fallback}>
      <Component {...props} />
    </ErrorBoundary>
  )

  WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name})`
  
  return WrappedComponent
}




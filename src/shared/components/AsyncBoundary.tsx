import { Suspense, type ReactNode } from 'react'
import { ErrorBoundary, type FallbackProps } from 'react-error-boundary'
import { ApiError } from '../api/client'
import { retryFailedRequests } from '../api/requestCache'
import StatusMessage from './StatusMessage'

interface AsyncBoundaryProps {
  loadingTitle: string
  errorTitle: string
  // Shown instead of an error (and without "Try again") when the API answers 404.
  notFoundTitle?: string
  // When one of these values changes, a shown error is cleared (e.g. the URL).
  resetKeys?: unknown[]
  children: ReactNode
}

// Wraps one part of a page that loads data (or code). While it loads, only
// this part shows a loading message; if it fails, only this part shows the
// error with a "Try again" button. The rest of the page keeps working.
function AsyncBoundary({
  loadingTitle,
  errorTitle,
  notFoundTitle,
  resetKeys,
  children,
}: AsyncBoundaryProps) {
  function renderFallback({ error, resetErrorBoundary }: FallbackProps) {
    if (
      notFoundTitle !== undefined &&
      error instanceof ApiError &&
      error.status === 404
    ) {
      return <StatusMessage tone="info" title={notFoundTitle} />
    }

    const reason = error instanceof Error ? ` ${error.message}.` : ''
    return (
      <StatusMessage tone="error" title={`${errorTitle}${reason}`}>
        <button className="button" type="button" onClick={resetErrorBoundary}>
          Try again
        </button>
      </StatusMessage>
    )
  }

  return (
    // The Error Boundary is outside Suspense, so it also catches a request
    // that fails while Suspense is waiting for it.
    <ErrorBoundary
      fallbackRender={renderFallback}
      onReset={retryFailedRequests}
      resetKeys={resetKeys}
    >
      <Suspense fallback={<StatusMessage tone="info" title={loadingTitle} />}>
        {children}
      </Suspense>
    </ErrorBoundary>
  )
}

export default AsyncBoundary

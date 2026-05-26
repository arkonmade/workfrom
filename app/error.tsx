'use client';

// app/error.tsx
// App-level error boundary. Catches runtime errors in any page.
// No functional changes from original — just TypeScript and cleaner copy.

import { useEffect } from 'react';
import Link from 'next/link';
import { TbAlertTriangle, TbRefresh } from 'react-icons/tb';

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    // Log to error monitoring service in Phase 2 (e.g. Sentry)
    console.error('[app error]', error);
  }, [error]);

  return (
    <div className="error-page" role="alert" aria-live="assertive">
      <div className="container">
        <div className="error-page__content">
          <div className="error-page__icon" aria-hidden="true">
            <TbAlertTriangle />
          </div>
          <h1 className="error-page__title">Something went wrong</h1>
          <p className="error-page__message">
            We hit an unexpected error. Our team has been notified.
          </p>
          {error.digest && (
            <p className="error-page__digest">
              Error ID: <code>{error.digest}</code>
            </p>
          )}
          <div className="error-page__actions">
            <button
              type="button"
              onClick={reset}
              className="btn btn--primary"
            >
              <TbRefresh aria-hidden="true" />
              Try again
            </button>
            <Link href="/" className="btn btn--ghost">
              Go home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

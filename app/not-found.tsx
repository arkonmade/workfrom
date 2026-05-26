// app/not-found.tsx
// 404 page — shown when notFound() is called or a route doesn't match.

import Link from 'next/link';
import { TbMapOff } from 'react-icons/tb';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 — Page Not Found',
  robots: { index: false },
};

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-page__content">
          <div className="not-found-page__icon" aria-hidden="true">
            <TbMapOff />
          </div>
          <h1 className="not-found-page__title">404 — Not found</h1>
          <p className="not-found-page__message">
            This spot doesn&apos;t exist (yet). It may have been removed or the URL is wrong.
          </p>
          <div className="not-found-page__actions">
            <Link href="/spots" className="btn btn--primary">
              Browse all spots
            </Link>
            <Link href="/" className="btn btn--ghost">
              Go home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

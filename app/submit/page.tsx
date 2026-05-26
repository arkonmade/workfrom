// app/submit/page.tsx
// Spot submission / recommendation page.
// BUG-FIX BUG-06: The homepage "Recommend place" button linked to /spots.
// This page now receives that traffic.
//
// Phase 1: Static form that submits to /api/submit (stub in Phase 1, real in Phase 2).
// Phase 2: Wire to POST /api/submit with Zod validation + rate limiting.

import type { Metadata } from 'next';
import { SubmitForm } from './SubmitForm';

export const metadata: Metadata = {
  title: 'Recommend a Work Spot',
  description:
    'Know a great café, library, or coworking space in Kigali that remote workers should know about? Tell us about it.',
  robots: { index: true, follow: true },
};

export default function SubmitPage() {
  return (
    <div className="submit-page">
      <div className="container">
        <div className="submit-page__content">
          <header className="submit-page__header">
            <p className="submit-page__eyebrow">Community contribution</p>
            <h1 className="submit-page__title">Recommend a Work Spot</h1>
            <p className="submit-page__subtitle">
              Know a great café, coworking space, library, or restaurant in Kigali
              where remote workers can get things done? Tell us about it — we review
              every submission and add verified spots to the directory.
            </p>
          </header>

          <SubmitForm />
        </div>
      </div>
    </div>
  );
}

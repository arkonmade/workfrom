'use client';

// app/submit/SubmitForm.tsx
// Client-side submission form.
// Phase 1: Submits to /api/submit (stub returns success).
// Phase 2: Real API route with DB write, rate limiting, and email notification.

import { useState, FormEvent } from 'react';
import { TbSend, TbLoader2, TbCheck } from 'react-icons/tb';

type FormState = 'idle' | 'submitting' | 'success' | 'error';

const SPOT_TYPES = [
  { value: '', label: 'Select a type…' },
  { value: 'cafe', label: 'Café / Coffee Shop' },
  { value: 'coworking', label: 'Coworking Space' },
  { value: 'library', label: 'Library' },
  { value: 'restaurant', label: 'Restaurant' },
  { value: 'hotel', label: 'Hotel (lobby / lounge)' },
  { value: 'bar', label: 'Bar' },
  { value: 'public_space', label: 'Public Space' },
  { value: 'other', label: 'Other' },
] as const;

export function SubmitForm() {
  const [state, setState] = useState<FormState>('idle');
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('submitting');
    setError(null);

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value.trim(),
      address: (form.elements.namedItem('address') as HTMLInputElement).value.trim(),
      type: (form.elements.namedItem('type') as HTMLSelectElement).value || undefined,
      notes: (form.elements.namedItem('notes') as HTMLTextAreaElement).value.trim() || undefined,
      submitterEmail: (form.elements.namedItem('email') as HTMLInputElement).value.trim() || undefined,
    };

    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error ?? `Server error (${res.status})`);
      }

      setState('success');
      form.reset();
    } catch (err: unknown) {
      setState('error');
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  if (state === 'success') {
    return (
      <div className="submit-success" role="alert">
        <div className="submit-success__icon" aria-hidden="true">
          <TbCheck />
        </div>
        <h2>Submission received!</h2>
        <p>
          Thanks for contributing. We&apos;ll review your suggestion and get back to you
          if we need more information. Verified spots are added within 1–3 business days.
        </p>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => setState('idle')}
        >
          Submit another spot
        </button>
      </div>
    );
  }

  return (
    <form
      className="submit-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Spot submission form"
    >
      {/* Spot name */}
      <div className="submit-form__field">
        <label htmlFor="submit-name" className="submit-form__label">
          Spot name <span aria-hidden="true">*</span>
        </label>
        <input
          id="submit-name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={100}
          placeholder="e.g. Fab Cafe Kigali"
          className="submit-form__input"
          aria-required="true"
          disabled={state === 'submitting'}
        />
      </div>

      {/* Address */}
      <div className="submit-form__field">
        <label htmlFor="submit-address" className="submit-form__label">
          Address <span aria-hidden="true">*</span>
        </label>
        <input
          id="submit-address"
          name="address"
          type="text"
          required
          minLength={5}
          maxLength={200}
          placeholder="e.g. 44 KG 548 St, Kacyiru, Kigali"
          className="submit-form__input"
          aria-required="true"
          disabled={state === 'submitting'}
        />
      </div>

      {/* Type */}
      <div className="submit-form__field">
        <label htmlFor="submit-type" className="submit-form__label">
          Type of place
        </label>
        <select
          id="submit-type"
          name="type"
          className="submit-form__select"
          disabled={state === 'submitting'}
        >
          {SPOT_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      {/* Notes */}
      <div className="submit-form__field">
        <label htmlFor="submit-notes" className="submit-form__label">
          What makes it good for remote work?
        </label>
        <textarea
          id="submit-notes"
          name="notes"
          rows={4}
          maxLength={1000}
          placeholder="Tell us about the WiFi, power, noise level, best times to go…"
          className="submit-form__textarea"
          disabled={state === 'submitting'}
        />
      </div>

      {/* Email */}
      <div className="submit-form__field">
        <label htmlFor="submit-email" className="submit-form__label">
          Your email <span className="submit-form__optional">(optional, for follow-up)</span>
        </label>
        <input
          id="submit-email"
          name="email"
          type="email"
          maxLength={200}
          placeholder="you@example.com"
          className="submit-form__input"
          disabled={state === 'submitting'}
          autoComplete="email"
        />
      </div>

      {/* Error message */}
      {state === 'error' && error && (
        <div className="submit-form__error" role="alert" aria-live="polite">
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="btn btn--primary submit-form__submit"
        disabled={state === 'submitting'}
        aria-busy={state === 'submitting'}
      >
        {state === 'submitting' ? (
          <>
            <TbLoader2 className="spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <TbSend aria-hidden="true" />
            Submit spot
          </>
        )}
      </button>

      <p className="submit-form__note">
        All submissions are reviewed before publication. We don&apos;t publish spam,
        duplicate listings, or places that are not actually work-friendly.
      </p>
    </form>
  );
}

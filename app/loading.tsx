// app/loading.tsx
// Root-level loading UI — shown during navigation before a page is ready.

export default function RootLoading() {
  return (
    <div
      className="root-loading"
      role="status"
      aria-label="Loading page…"
      aria-live="polite"
    >
      <div className="root-loading__spinner" aria-hidden="true" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

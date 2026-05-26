// app/spots/loading.tsx
// Spots page loading state — spatially accurate skeleton.
// Replaces the spinner that gave no spatial preview of content.

import { SpotsListSkeleton } from '@/components/ui/Skeleton';

export default function SpotsLoading() {
  return (
    <div className="spots-page">
      <div className="spots-page__hero">
        <div className="container">
          <div className="spots-page__hero-text">
            <p>Curated list of all</p>
            <h1>Work Spots in Kigali</h1>
          </div>
        </div>
      </div>

      <div className="spots-page__layout">
        <div className="spots-page__list">
          <div className="spots-page__list-inner">
            <SpotsListSkeleton count={6} />
          </div>
        </div>
        <div className="spots-page__map spots-page__map--loading" aria-hidden="true">
          <div className="map-loading">
            <span>Loading map…</span>
          </div>
        </div>
      </div>
    </div>
  );
}

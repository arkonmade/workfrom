// app/spot/[slug]/loading.tsx
// Spot detail loading skeleton.

import { Skeleton } from '@/components/ui/Skeleton';

export default function SpotDetailLoading() {
  return (
    <div className="spot-page" aria-hidden="true">
      {/* Hero skeleton */}
      <div className="spot-hero spot-hero--skeleton">
        <Skeleton height="50vh" borderRadius="0" />
      </div>

      {/* Detail skeleton */}
      <div className="spot-details">
        <div className="container">
          <div className="spot-details__layout">
            <div className="spot-details__left">
              <Skeleton height="400px" borderRadius="var(--radius-xl)" />
              <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <Skeleton height="14px" width="60%" />
                <Skeleton height="14px" width="80%" />
              </div>
            </div>

            <div className="spot-details__right">
              <Skeleton height="32px" width="70%" />
              <Skeleton height="16px" width="50%" />
              <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {Array.from({ length: 5 }, (_, i) => (
                  <Skeleton key={i} height="14px" width={`${60 + i * 5}%`} />
                ))}
              </div>
              <Skeleton height="380px" borderRadius="var(--radius-lg)" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

// components/ui/Skeleton.tsx
// Replaces all spinner-based loading states with spatially accurate skeletons.

interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
  borderRadius?: string;
}

export function Skeleton({
  className = '',
  width = '100%',
  height = '1rem',
  borderRadius = 'var(--radius-md)',
}: SkeletonProps) {
  return (
    <div
      className={`skeleton ${className}`}
      style={{ width, height, borderRadius }}
      aria-hidden="true"
    />
  );
}

// ── Card skeleton (homepage scroller)
export function SpotCardSkeleton() {
  return (
    <div className="spot-card-skeleton" aria-hidden="true">
      <Skeleton height="200px" borderRadius="var(--radius-lg) var(--radius-lg) 0 0" />
      <div className="spot-card-skeleton__body">
        <Skeleton height="18px" width="70%" />
        <Skeleton height="13px" width="50%" />
        <Skeleton height="13px" width="35%" />
      </div>
    </div>
  );
}

// ── List card skeleton (spots page)
export function SpotListCardSkeleton() {
  return (
    <div className="spot-list-skeleton" aria-hidden="true">
      <Skeleton width="130px" height="100%" borderRadius="var(--radius-lg) 0 0 var(--radius-lg)" />
      <div className="spot-list-skeleton__body">
        <Skeleton height="16px" width="60%" />
        <Skeleton height="13px" width="80%" />
        <Skeleton height="13px" width="40%" />
      </div>
    </div>
  );
}

// ── Full spots-list page skeleton
export function SpotsListSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="spots-list-skeleton" role="status" aria-label="Loading spots…">
      {Array.from({ length: count }, (_, i) => (
        <SpotListCardSkeleton key={i} />
      ))}
    </div>
  );
}

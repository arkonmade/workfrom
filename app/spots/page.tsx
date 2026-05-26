// app/spots/page.tsx
// Spots list page (split layout: list + map).
//
// ARCHITECTURE FIX: The original was 100% "use client" because it needed useState
// for hoveredId and visibleCount. We keep it client-side for now (data is still
// static), but the component boundary is clean and ready for Phase 2 where the
// outer shell becomes a Server Component fetching from the DB.
//
// FIXES:
// - BUG-07: hoveredId now fed to DiscoveryMap which actually changes marker icons
// - BUG: visibleCount started at 6 but only 4 spots exist — now starts at 20
//   (cursor-based pagination in Phase 2, for now all spots shown)
// - Map imported with correct path (DiscoveryMap, not MapView)
// - List cards use SpotListCard with isHovered prop (cleaner than wrapper div class)
// - TypeScript

'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import { spots } from '@/lib/data';
import { ASSETS } from '@/lib/constants/assets';
import { SpotListCard } from '@/components/spot/SpotListCard';
import '@/styles/map.scss';

// SSR: false — Leaflet requires DOM APIs, cannot run on server
const DiscoveryMap = dynamic(
  () => import('@/components/discovery/DiscoveryMap').then((m) => m.DiscoveryMap),
  {
    ssr: false,
    loading: () => (
      <div className="map-loading" role="status" aria-label="Loading map…">
        <div className="map-loading__spinner" aria-hidden="true" />
        <span>Loading map…</span>
      </div>
    ),
  }
);

// Kigali city center — fallback if no spots
const DEFAULT_CENTER: [number, number] = [-1.9441, 30.0619];

export default function SpotsPage() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  // Phase 1: show all spots (only 4 exist). Phase 2: cursor pagination.
  const [visibleCount, setVisibleCount] = useState(20);

  const visibleSpots = useMemo(
    () => spots.slice(0, visibleCount),
    [visibleCount]
  );

  const mapCenter: [number, number] = spots[0]
    ? [spots[0].location.latitude, spots[0].location.longitude]
    : DEFAULT_CENTER;

  return (
    <div className="spots-page">
      {/* ── Compact hero banner ── */}
      <div className="spots-page__hero" aria-hidden="true">
        <div className="spots-page__hero-bg">
          <Image
            src={ASSETS.bg.hero}
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: 'cover', opacity: 0.02 }}
          />
        </div>
        <div className="container">
          <div className="spots-page__hero-text">
            <p>Curated list of all</p>
            <h1>Work Spots in Kigali</h1>
          </div>
        </div>
      </div>

      {/* ── Split layout: list + map ── */}
      <div className="spots-page__layout">
        {/* List column */}
        <div
          className="spots-page__list"
          role="region"
          aria-label={`${visibleSpots.length} work spots in Kigali`}
        >
          <div className="spots-page__list-inner">
            {visibleSpots.map((spot) => (
              <div
                key={spot.id}
                onMouseEnter={() => setHoveredId(spot.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <SpotListCard
                  spot={spot}
                  isHovered={hoveredId === spot.id}
                />
              </div>
            ))}

            {/* Load more — only appears when there are more than visibleCount spots */}
            {visibleCount < spots.length && (
              <div className="spots-page__load-more">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 10)}
                  className="btn btn--outline"
                >
                  Load more spots
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Map column */}
        <div
          className="spots-page__map"
          role="complementary"
          aria-label="Map view"
        >
          <DiscoveryMap
            spots={visibleSpots}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            center={mapCenter}
          />
        </div>
      </div>
    </div>
  );
}

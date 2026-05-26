'use client';

// components/spot/SpotListCard.tsx
// Replaces: components/ListCard.jsx
//
// FIXES:
// - BUG AC-08: Wraps entire card in <Link> not <div onClick>
// - BUG AC-22: Uses shared GeolocationContext (no per-card geolocation call)
// - Removed import of getDistanceInKm from Card.jsx — uses lib/utils/geo.ts
// - Removed unused `error` state (error was set but never displayed to user)
// - slug fallback removed — all spots have explicit slugs
// - TypeScript props
// - "Calculating distance..." only shown if coords loading, not permanently

import Link from 'next/link';
import Image from 'next/image';
import {
  TbCategory2,
  TbCurrentLocation,
  TbMapPin,
  TbRosetteDiscountCheckFilled,
} from 'react-icons/tb';
import { useGeolocation } from '@/lib/hooks/useGeolocation';
import { getDistanceKm, formatDistance } from '@/lib/utils/geo';
import { SPOT_TYPE_LABELS, workScoreClass } from '@/lib/utils/format';
import { ASSETS } from '@/lib/constants/assets';
import type { Spot } from '@/types/spot';

interface SpotListCardProps {
  spot: Spot;
  isHovered?: boolean;
}

export function SpotListCard({ spot, isHovered = false }: SpotListCardProps) {
  const { coords, loading: geoLoading } = useGeolocation();

  const distance =
    coords !== null
      ? getDistanceKm(
          coords.latitude,
          coords.longitude,
          spot.location.latitude,
          spot.location.longitude
        )
      : null;

  const coverImage = spot.gallery[0] ?? ASSETS.bg.placeholder;
  const scoreClass = workScoreClass(spot.work_score);

  return (
    <article className={`list-card ${isHovered ? 'list-card--hovered' : ''}`}>
      <Link
        href={`/spot/${spot.slug}`}
        className="list-card__link"
        aria-label={`View ${spot.name}`}
        prefetch={true}
      >
        {/* Thumbnail */}
        <div className="list-card__image">
          <Image
            src={coverImage}
            alt={`${spot.name} — ${spot.type} in ${spot.location.area}, Kigali`}
            fill
            sizes="(max-width: 600px) 100vw, 150px"
            style={{ objectFit: 'cover' }}
          />
        </div>

        {/* Info */}
        <div className="list-card__info">
          <div className="list-card__header">
            <h3 className="list-card__name">
              {spot.name}
              {spot.isVerified && (
                <span className="list-card__verified" aria-label="Verified">
                  <TbRosetteDiscountCheckFilled aria-hidden="true" />
                </span>
              )}
            </h3>
            <div
              className={`list-card__score list-card__score--${scoreClass}`}
              aria-label={`Work score ${spot.work_score}`}
            >
              {spot.work_score}
            </div>
          </div>

          <div className="list-card__location">
            <TbMapPin aria-hidden="true" />
            <span>{spot.location.address}, {spot.location.city}</span>
          </div>

          <div className="list-card__meta">
            <span className="list-card__type">
              <TbCategory2 aria-hidden="true" />
              {SPOT_TYPE_LABELS[spot.type]}
            </span>

            {distance !== null ? (
              <span className="list-card__distance">
                <TbCurrentLocation aria-hidden="true" />
                {formatDistance(distance)} away
              </span>
            ) : geoLoading ? (
              <span className="list-card__distance list-card__distance--loading" aria-live="polite">
                Calculating distance…
              </span>
            ) : null}
          </div>
        </div>
      </Link>
    </article>
  );
}

export default SpotListCard;

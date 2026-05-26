'use client';

// components/spot/SpotCard.tsx
// Replaces: components/Card.jsx
//
// FIXES:
// - BUG AC-08: Wraps in <Link> not <div onClick> — enables prefetch, right-click, screen readers
// - BUG AC-22: Uses shared GeolocationContext instead of per-card navigator.geolocation call
// - Semantic <article> element
// - Work score badge displayed
// - TypeScript props interface
// - Imports geo util from lib/utils, not from Card.jsx
// - slug fallback removed — all spots have explicit slugs in Phase 1+

import Link from 'next/link';
import Image from 'next/image';
import {
  TbMapPin,
  TbActivityHeartbeat,
  TbRosetteDiscountCheckFilled,
} from 'react-icons/tb';
import { useGeolocation } from '@/lib/hooks/useGeolocation';
import { getDistanceKm, formatDistance } from '@/lib/utils/geo';
import { SPOT_TYPE_LABELS, workScoreClass } from '@/lib/utils/format';
import { ASSETS } from '@/lib/constants/assets';
import type { Spot } from '@/types/spot';

interface SpotCardProps {
  spot: Spot;
  className?: string;
}

export function SpotCard({ spot, className = '' }: SpotCardProps) {
  const { coords } = useGeolocation();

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
    <article className={`spotcard ${className}`}>
      <Link
        href={`/spot/${spot.slug}`}
        className="spotcard__link"
        aria-label={`View ${spot.name} — work-friendly ${spot.type} in ${spot.location.area}`}
        prefetch={true}
      >
        <div className="spotcard__image">
          <Image
            src={coverImage}
            alt={`${spot.name} interior — work-friendly spot in ${spot.location.area}, Kigali`}
            fill
            sizes="(max-width: 600px) 90vw, 320px"
            style={{ objectFit: 'cover' }}
          />

          {/* Cost badge */}
          <span className={`spotcard__cost-badge ${spot.isVerified ? 'spotcard__cost-badge--verified' : ''}`}>
            {spot.cost.entry === 'Free' || !spot.cost.min_spend
              ? 'Free entry'
              : `${spot.cost.min_spend.toLocaleString()} RWF min`}
          </span>

          {/* Verified badge */}
          {spot.isVerified && (
            <span className="spotcard__verified" aria-label="Verified by Workfrom">
              <TbRosetteDiscountCheckFilled aria-hidden="true" />
            </span>
          )}

          {/* Work score */}
          <div
            className={`spotcard__score spotcard__score--${scoreClass}`}
            aria-label={`Work score: ${spot.work_score} out of 100`}
          >
            <span>{spot.work_score}</span>
          </div>
        </div>

        <div className="spotcard__info">
          <h3 className="spotcard__name">{spot.name}</h3>

          <div className="spotcard__meta">
            <span className="spotcard__location">
              <TbMapPin aria-hidden="true" />
              {spot.location.area}, Kigali
            </span>
            <span className="spotcard__type">
              <TbActivityHeartbeat aria-hidden="true" />
              {SPOT_TYPE_LABELS[spot.type]}
            </span>
          </div>

          {distance !== null && (
            <p className="spotcard__distance" aria-live="polite">
              {formatDistance(distance)} away
            </p>
          )}
        </div>
      </Link>
    </article>
  );
}

export default SpotCard;

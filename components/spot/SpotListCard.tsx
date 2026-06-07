'use client';

// components/spot/SpotListCard.tsx
// List card for /spots page. Shows thumbnail, score, name, area, teaser,
// amenity chips (WiFi / power / noise / cost), star rating, and distance.

import Link from 'next/link';
import Image from 'next/image';
import {
  TbMapPin,
  TbRosetteDiscountCheckFilled,
  // TbWifi,
  // TbBolt,
  // TbVolume,
  TbStar,
  TbCurrentLocation,
} from 'react-icons/tb';
import { useGeolocation } from '@/lib/hooks/useGeolocation';
import { getDistanceKm, formatDistance } from '@/lib/utils/geo';
import { SPOT_TYPE_LABELS, workScoreClass } from '@/lib/utils/format';
import { ASSETS } from '@/lib/constants/assets';
import type { Spot } from '@/types/spot';

// const WIFI_CHIP: Record<string, { label: string; cls: string }> = {
//   excellent: { label: 'WiFi ••••', cls: 'lcard__chip--wifi-excellent' },
//   good: { label: 'WiFi •••', cls: 'lcard__chip--wifi-good' },
//   fair: { label: 'WiFi ••', cls: 'lcard__chip--wifi-fair' },
//   poor: { label: 'WiFi •', cls: 'lcard__chip--wifi-poor' },
//   none: { label: 'No WiFi', cls: 'lcard__chip--wifi-none' },
// };
// const POWER_CHIP: Record<string, { label: string; cls: string }> = {
//   always: { label: 'Power ✓', cls: 'lcard__chip--power-always' },
//   mostly: { label: 'Power ~', cls: 'lcard__chip--power-mostly' },
//   limited: { label: 'Few plugs', cls: 'lcard__chip--power-limited' },
//   unreliable: { label: 'No power', cls: 'lcard__chip--power-none' },
// };
// const NOISE_CHIP: Record<string, { label: string; cls: string }> = {
//   quiet: { label: 'Quiet', cls: 'lcard__chip--noise-quiet' },
//   moderate: { label: 'Moderate', cls: 'lcard__chip--noise-moderate' },
//   loud: { label: 'Loud', cls: 'lcard__chip--noise-loud' },
// };
// const PRICE_CHIP: Record<string, { label: string; cls: string }> = {
// free: { label: 'Free entry', cls: 'lcard__chip--price-free' },
// $: { label: 'Budget', cls: 'lcard__chip--price-low' },
// $$: { label: 'Moderate', cls: 'lcard__chip--price-mid' },
// $$$: { label: 'Pricey', cls: 'lcard__chip--price-high' },
// };

interface Props {
  spot: Spot;
  isHovered?: boolean;
}

export function SpotListCard({ spot, isHovered = false }: Props) {
  const { coords, loading: geoLoading } = useGeolocation();

  const distance = coords
    ? getDistanceKm(
        coords.latitude,
        coords.longitude,
        spot.location.latitude,
        spot.location.longitude
      )
    : null;

  const coverImage = spot.gallery[0] ?? ASSETS.bg.placeholder;
  const scoreClass = workScoreClass(spot.work_score);
  // const wifi = WIFI_CHIP[spot.workEnvironment.wifi_quality] ?? WIFI_CHIP.none;
  // const power =
  //   POWER_CHIP[spot.workEnvironment.power_reliability] ?? POWER_CHIP.unreliable;
  // const noise = NOISE_CHIP[spot.workEnvironment.noise_level] ?? NOISE_CHIP.moderate;
  // const price = PRICE_CHIP[spot.cost.price_range] ?? PRICE_CHIP['$$'];

  return (
    <article className={`lcard${isHovered ? ' lcard--hovered' : ''}`}>
      <Link
        href={`/spot/${spot.slug}`}
        className="lcard__link"
        aria-label={`View ${spot.name}`}
        prefetch
      >
        {/* Thumbnail */}
        <div className="lcard__thumb">
          <Image
            src={coverImage}
            alt={`${spot.name} — ${spot.type} in ${spot.location.area}`}
            fill
            sizes="160px"
            style={{ objectFit: 'cover' }}
          />
          <div
            className={`lcard__score lcard__score--${scoreClass}`}
            aria-label={`Work score ${spot.work_score}`}
          >
            {spot.work_score}
          </div>
        </div>

        {/* Body */}
        <div className="lcard__body">
          {/* Row 1: name + distance */}
          <div className="lcard__top">
            <h3 className="lcard__name">
              {spot.name}
              {spot.isVerified && (
                <TbRosetteDiscountCheckFilled
                  className="lcard__verified"
                  aria-label="Verified by Workfrom"
                />
              )}
            </h3>
            {distance !== null ? (
              <span className="lcard__distance">
                <TbCurrentLocation />
                {formatDistance(distance)}
              </span>
            ) : geoLoading ? (
              <span className="lcard__distance lcard__distance--loading">locating…</span>
            ) : null}
          </div>

          {/* Row 2: area · type */}
          <div className="lcard__location">
            <TbMapPin />
            <span>{spot.location.area}, Kigali</span>
            <span className="lcard__sep">·</span>
            <span className="lcard__type">{SPOT_TYPE_LABELS[spot.type]}</span>
          </div>

          {/* Row 3: teaser */}
          <p className="lcard__teaser">{spot.teaser}</p>

          {/* Row 4: amenity chips */}
          {/* <div className="lcard__chips">
            <span className={`lcard__chip ${wifi.cls}`}>
              <TbWifi />
              {wifi.label}
            </span>
            <span className={`lcard__chip ${power.cls}`}>
              <TbBolt />
              {power.label}
            </span>
            <span className={`lcard__chip ${noise.cls}`}>
              <TbVolume />
              {noise.label}
            </span>
            <span className={`lcard__chip ${price.cls}`}>{price.label}</span>
          </div> */}

          {/* Row 5: star rating */}
          {spot.reviews.total > 0 && (
            <div
              className="lcard__rating"
              aria-label={`${spot.reviews.avg_rating} stars, ${spot.reviews.total} reviews`}
            >
              <TbStar className="lcard__star" />
              <span className="lcard__rating-score">
                {spot.reviews.avg_rating.toFixed(1)}
              </span>
              <span className="lcard__rating-count">({spot.reviews.total})</span>
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}

export default SpotListCard;

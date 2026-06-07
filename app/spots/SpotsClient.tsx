'use client';

// app/spots/SpotsClient.tsx
// Full interactive spots page: filter sidebar, sort, search, Near Me, map sync.

import { useState, useMemo, useCallback } from 'react';
import dynamic from 'next/dynamic';
import {
  TbFilter,
  TbSortDescending,
  TbSearch,
  TbX,
  TbCurrentLocation,
  TbLoader2,
} from 'react-icons/tb';
import { SpotListCard } from '@/components/spot/SpotListCard';
import { useGeolocation } from '@/lib/hooks/useGeolocation';
import { getDistanceKm } from '@/lib/utils/geo';
import type {
  Spot,
  SpotType,
  WifiQuality,
  PowerReliability,
  NoiseLevel,
  PriceRange,
} from '@/types/spot';
import '@/styles/spots-page.scss';

const DiscoveryMap = dynamic(
  () => import('@/components/discovery/DiscoveryMap').then((m) => m.DiscoveryMap),
  {
    ssr: false,
    loading: () => (
      <div className="sp-map__loading" role="status">
        <div className="sp-map__loading-spinner" />
        <span>Loading map…</span>
      </div>
    ),
  }
);

const DEFAULT_CENTER: [number, number] = [-1.9441, 30.0619];
const PER_PAGE = 10;

interface Filters {
  type: SpotType | '';
  wifi: WifiQuality | '';
  power: PowerReliability | '';
  noise: NoiseLevel | '';
  price: string;
}
const EMPTY_FILTERS: Filters = { type: '', wifi: '', power: '', noise: '', price: '' };

const TYPE_OPTS: { value: SpotType | ''; label: string }[] = [
  { value: '', label: 'All types' },
  { value: 'cafe', label: 'Café' },
  { value: 'coworking', label: 'Coworking' },
  { value: 'library', label: 'Library' },
  { value: 'restaurant', label: 'Restaurant' },
  { value: 'hotel', label: 'Hotel' },
  { value: 'bar', label: 'Bar' },
  { value: 'public_space', label: 'Public space' },
];
const WIFI_OPTS = [
  { value: '', label: 'Any WiFi' },
  { value: 'excellent', label: 'Excellent (50+ Mbps)' },
  { value: 'good', label: 'Good (20–50 Mbps)' },
  { value: 'fair', label: 'Fair (5–20 Mbps)' },
  { value: 'poor', label: 'Poor / Slow' },
];
const POWER_OPTS = [
  { value: '', label: 'Any power' },
  { value: 'always', label: 'Generator backup' },
  { value: 'mostly', label: 'Mostly reliable' },
  { value: 'limited', label: 'Limited outlets' },
  { value: 'unreliable', label: 'Unreliable' },
];
const NOISE_OPTS: { value: NoiseLevel | ''; label: string }[] = [
  { value: '', label: 'Any noise' },
  { value: 'quiet', label: 'Quiet' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'loud', label: 'Loud' },
];
const PRICE_OPTS = [
  { value: '', label: 'Any price' },
  { value: 'free', label: 'Free entry' },
  { value: '$', label: '$ Budget' },
  { value: '$$', label: '$$ Moderate' },
  { value: '$$$', label: '$$$ Pricey' },
];
const SORT_OPTS = [
  { value: 'work_score', label: 'Work score' },
  { value: 'rating', label: 'Rating' },
  { value: 'reviews', label: 'Most reviewed' },
  { value: 'distance', label: 'Distance (Near Me)' },
];

interface Props {
  initialSpots: Spot[];
}

export function SpotsClient({ initialSpots }: Props) {
  const { coords, loading: geoLoading, requestLocation } = useGeolocation();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [sort, setSort] = useState('work_score');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(PER_PAGE);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeCount = Object.values(filters).filter(Boolean).length;

  const processed = useMemo(() => {
    let r = [...initialSpots];
    const q = search.trim().toLowerCase();
    if (q)
      r = r.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.location.area.toLowerCase().includes(q) ||
          s.teaser.toLowerCase().includes(q)
      );
    if (filters.type) r = r.filter((s) => s.type === filters.type);
    if (filters.wifi)
      r = r.filter((s) => s.workEnvironment.wifi_quality === filters.wifi);
    if (filters.power)
      r = r.filter((s) => s.workEnvironment.power_reliability === filters.power);
    if (filters.noise)
      r = r.filter((s) => s.workEnvironment.noise_level === filters.noise);
    if (filters.price) r = r.filter((s) => s.cost.price_range === filters.price);
    r.sort((a, b) => {
      if (sort === 'rating') return b.reviews.avg_rating - a.reviews.avg_rating;
      if (sort === 'reviews') return b.reviews.total - a.reviews.total;
      if (sort === 'distance' && coords)
        return (
          getDistanceKm(
            coords.latitude,
            coords.longitude,
            a.location.latitude,
            a.location.longitude
          ) -
          getDistanceKm(
            coords.latitude,
            coords.longitude,
            b.location.latitude,
            b.location.longitude
          )
        );
      return b.work_score - a.work_score;
    });
    return r;
  }, [initialSpots, search, filters, sort, coords]);

  const visible = processed.slice(0, visibleCount);
  const mapCenter: [number, number] = visible[0]
    ? [visible[0].location.latitude, visible[0].location.longitude]
    : DEFAULT_CENTER;

  const setFilter = useCallback(<K extends keyof Filters>(k: K, v: Filters[K]) => {
    setFilters((prev) => ({ ...prev, [k]: v }));
    setVisibleCount(PER_PAGE);
  }, []);

  const clearAll = () => {
    setFilters(EMPTY_FILTERS);
    setSearch('');
    setVisibleCount(PER_PAGE);
  };

  const handleNearMe = () => {
    requestLocation();
    setSort('distance');
  };

  function Sidebar() {
    return (
      <div className="sp-filters">
        <div className="sp-filters__header">
          {/* <span className="sp-filters__title">
            <TbAdjustmentsHorizontal />
            Filters
          </span> */}
          {/* {activeCount > 0 && (
            <button className="sp-filters__clear" onClick={clearAll}>
              Clear all
            </button>
          )} */}
        </div>

        {/* Near Me */}
        <div className="sp-filters__group">
          <button
            className={`sp-filters__near-me${coords ? ' sp-filters__near-me--active' : ''}`}
            onClick={handleNearMe}
            disabled={geoLoading}
          >
            {geoLoading ? (
              <TbLoader2 className="sp-filters__near-me-icon spin" />
            ) : (
              <TbCurrentLocation className="sp-filters__near-me-icon" />
            )}
            {geoLoading ? 'Locating…' : coords ? 'Near Me ✓' : 'Near Me'}
          </button>
        </div>

        {/* Type pills */}
        {/* <div className="sp-filters__group">
          <label className="sp-filters__label">Type</label> 
          <div className="sp-filters__pills">
            
            {TYPE_OPTS.map((o) => (
              <button
                key={o.value}
                className={`sp-filters__pill${filters.type === o.value ? ' sp-filters__pill--active' : ''}`}
                onClick={() => setFilter('type', o.value as SpotType | '')}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>  */}

        {/* WiFi */}
        <div className="sp-filters__group">
          {/* <label className="sp-filters__label">WiFi Speed</label> */}
          <select
            className="sp-filters__select"
            value={filters.wifi}
            onChange={(e) => setFilter('wifi', e.target.value as WifiQuality | '')}
          >
            {WIFI_OPTS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="sp-filters__group">
          {/* <label className="sp-filters__label">WiFi Speed</label> */}
          <select
            className="sp-filters__select"
            value={filters.type}
            onChange={(e) => setFilter('type', e.target.value as SpotType | '')}
          >
            {TYPE_OPTS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Power */}
        <div className="sp-filters__group">
          {/* <label className="sp-filters__label">Power Reliability</label> */}
          <select
            className="sp-filters__select"
            value={filters.power}
            onChange={(e) => setFilter('power', e.target.value as PowerReliability | '')}
          >
            {POWER_OPTS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Noise pills */}
        <div className="sp-filters__group">
          {/* <label className="sp-filters__label">Noise Level</label> */}
          {/* <div className="sp-filters__pills">
            {NOISE_OPTS.map((o) => (
              <button
                key={o.value}
                className={`sp-filters__pill${filters.noise === o.value ? ' sp-filters__pill--active' : ''}`}
                onClick={() => setFilter('noise', o.value as NoiseLevel | '')}
              >
                {o.label}
              </button>
            ))}
          </div> */}
          <select
            className="sp-filters__select"
            value={filters.power}
            onChange={(e) => setFilter('noise', e.target.value as NoiseLevel | '')}
          >
            {NOISE_OPTS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        {/* Price pills */}
        <div className="sp-filters__group">
          {/* <label className="sp-filters__label">Cost</label> */}
          {/* <div className="sp-filters__pills">
            {PRICE_OPTS.map((o) => (
              <button
                key={o.value}
                className={`sp-filters__pill${filters.price === o.value ? ' sp-filters__pill--active' : ''}`}
                onClick={() => setFilter('price', o.value)}
              >
                {o.label}
              </button>
            ))}
          </div> */}
          <select
            className="sp-filters__select"
            value={filters.power}
            onChange={(e) => setFilter('price', e.target.value as PriceRange | '')}
          >
            {PRICE_OPTS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    );
  }

  return (
    <div className="sp">
      {/* Hero */}
      <header className="sp-hero">
        <div className="container">
          <p className="sp-hero__eyebrow">Curated · Verified · Kigali</p>
          <h1 className="sp-hero__title">Work Spots in Kigali</h1>
        </div>
      </header>

      {/* Toolbar */}
      <div className="sp-toolbar">
        <div className="container">
          <div className="sp-toolbar__inner">
            <div className="sp-toolbar__search">
              <TbSearch className="sp-toolbar__search-icon" />
              <input
                type="search"
                className="sp-toolbar__search-input"
                placeholder="Search by name, area…"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(PER_PAGE);
                }}
              />
              {search && (
                <button
                  className="sp-toolbar__search-clear"
                  onClick={() => setSearch('')}
                >
                  <TbX />
                </button>
              )}
            </div>
            <div className="sp-toolbar__sort">
              <TbSortDescending />
              <select
                className="sp-toolbar__sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                {SORT_OPTS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <button
              className="sp-toolbar__filter-btn"
              onClick={() => setDrawerOpen(true)}
            >
              <TbFilter />
              Filters
              {activeCount > 0 && (
                <span className="sp-toolbar__filter-badge">{activeCount}</span>
              )}
            </button>
            <span className="sp-toolbar__count" aria-live="polite">
              {processed.length} spot{processed.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </div>

      {/* Layout */}
      <div className="sp-layout__sidebar">
        <Sidebar />
      </div>
      <div className="sp-layout">
        <div className="sp-layout__list" role="region" aria-label="Work spots list">
          {/* Active filter chips */}
          {activeCount > 0 && (
            <div className="sp-active-filters">
              {filters.type && (
                <Chip
                  label={`Type: ${filters.type}`}
                  onRemove={() => setFilter('type', '')}
                />
              )}
              {filters.wifi && (
                <Chip
                  label={`WiFi: ${filters.wifi}`}
                  onRemove={() => setFilter('wifi', '')}
                />
              )}
              {filters.power && (
                <Chip
                  label={`Power: ${filters.power}`}
                  onRemove={() => setFilter('power', '')}
                />
              )}
              {filters.noise && (
                <Chip
                  label={`Noise: ${filters.noise}`}
                  onRemove={() => setFilter('noise', '')}
                />
              )}
              {filters.price && (
                <Chip
                  label={`Cost: ${filters.price}`}
                  onRemove={() => setFilter('price', '')}
                />
              )}
              <button className="sp-active-filters__clear" onClick={clearAll}>
                Clear all
              </button>
            </div>
          )}

          <div className="sp-list">
            {visible.length === 0 ? (
              <div className="sp-empty">
                <p className="sp-empty__title">No spots match your filters.</p>
                <button className="sp-empty__reset" onClick={clearAll}>
                  Clear filters
                </button>
              </div>
            ) : (
              visible.map((spot) => (
                <div
                  key={spot.id}
                  onMouseEnter={() => setHoveredId(spot.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <SpotListCard spot={spot} isHovered={hoveredId === spot.id} />
                </div>
              ))
            )}
          </div>

          {visibleCount < processed.length && (
            <div className="sp-load-more">
              <button
                className="sp-load-more__btn"
                onClick={() => setVisibleCount((v) => v + PER_PAGE)}
              >
                Show more ({processed.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>

        <div
          className="sp-layout__map"
          role="complementary"
          aria-label="Map of work spots"
        >
          <DiscoveryMap
            spots={visible}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            center={mapCenter}
          />
        </div>
      </div>

      {/* Mobile drawer */}
      {drawerOpen && (
        <>
          <div className="sp-drawer-overlay" onClick={() => setDrawerOpen(false)} />
          <div className="sp-drawer" role="dialog" aria-modal="true" aria-label="Filters">
            <div className="sp-drawer__header">
              <span className="sp-drawer__title">Filters</span>
              <button className="sp-drawer__close" onClick={() => setDrawerOpen(false)}>
                <TbX />
              </button>
            </div>
            <div className="sp-drawer__body">
              <Sidebar />
            </div>
            <div className="sp-drawer__footer">
              <button className="sp-drawer__apply" onClick={() => setDrawerOpen(false)}>
                Show {processed.length} spot{processed.length !== 1 ? 's' : ''}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="sp-active-filters__chip">
      {label}
      <button
        className="sp-active-filters__chip-remove"
        onClick={onRemove}
        aria-label={`Remove ${label}`}
      >
        <TbX />
      </button>
    </span>
  );
}

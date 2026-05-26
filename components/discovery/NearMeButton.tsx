'use client';

// components/discovery/NearMeButton.tsx
// BUG-FIX BUG-05: The original "Near Me" <li> had no onClick handler.
// This is a real component that triggers geolocation from the shared context.

import { TbCurrentLocation, TbLoader2 } from 'react-icons/tb';
import { useGeolocation } from '@/lib/hooks/useGeolocation';

interface NearMeButtonProps {
  /** Optional callback — called once coords are available (e.g. to sort the list) */
  onLocation?: (lat: number, lon: number) => void;
  className?: string;
}

export function NearMeButton({ onLocation, className = '' }: NearMeButtonProps) {
  const { coords, loading, error, requestLocation } = useGeolocation();

  const handleClick = () => {
    if (coords) {
      // Already have coords — call callback immediately
      onLocation?.(coords.latitude, coords.longitude);
      return;
    }
    requestLocation();
    // Callback will be triggered on the next render when coords arrive
  };

  // When coords land, fire the callback
  if (coords && onLocation) {
    onLocation(coords.latitude, coords.longitude);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      aria-label={loading ? 'Getting your location…' : 'Sort spots by distance from me'}
      aria-busy={loading}
      title={error ?? undefined}
      className={`near-me-btn ${coords ? 'near-me-btn--active' : ''} ${className}`}
    >
      {loading ? (
        <span className="near-me-btn__icon near-me-btn__icon--spinning" aria-hidden="true">
          <TbLoader2 />
        </span>
      ) : (
        <span className="near-me-btn__icon" aria-hidden="true">
          <TbCurrentLocation />
        </span>
      )}
      <span className="near-me-btn__label">
        {loading ? 'Locating…' : coords ? 'Near Me ✓' : 'Near Me'}
      </span>
    </button>
  );
}

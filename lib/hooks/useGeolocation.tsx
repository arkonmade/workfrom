'use client';

// lib/hooks/useGeolocation.tsx
// BUG-FIX AC-22: Previously every Card and ListCard fired its own
// navigator.geolocation.getCurrentPosition() call independently.
// This context fires it once per page load and shares the result.
//
// BEHAVIOUR CHANGE: Geolocation is NOT fired automatically.
// It fires only when the user clicks "Near Me". This respects user intent
// and avoids the browser permission prompt appearing unbidden.

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from 'react';

export interface GeoCoords {
  latitude: number;
  longitude: number;
}

interface GeolocationContextValue {
  coords: GeoCoords | null;
  error: string | null;
  loading: boolean;
  /** Call this to trigger the geolocation prompt. Safe to call multiple times. */
  requestLocation: () => void;
}

const GeolocationContext = createContext<GeolocationContextValue>({
  coords: null,
  error: null,
  loading: false,
  requestLocation: () => {},
});

export function GeolocationProvider({ children }: { children: ReactNode }) {
  const [coords, setCoords] = useState<GeoCoords | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const requestLocation = useCallback(() => {
    // Already have coords — don't re-request
    if (coords) return;

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        const messages: Record<number, string> = {
          1: 'Location permission denied.',
          2: 'Your location could not be determined.',
          3: 'Location request timed out.',
        };
        setError(messages[err.code] ?? 'Unknown geolocation error.');
        setLoading(false);
      },
      {
        timeout: 10_000,
        maximumAge: 5 * 60 * 1000, // Accept cached position up to 5 min old
        enableHighAccuracy: false,   // Faster, lower battery on mobile
      }
    );
  }, [coords]);

  return (
    <GeolocationContext.Provider value={{ coords, error, loading, requestLocation }}>
      {children}
    </GeolocationContext.Provider>
  );
}

export function useGeolocation(): GeolocationContextValue {
  return useContext(GeolocationContext);
}

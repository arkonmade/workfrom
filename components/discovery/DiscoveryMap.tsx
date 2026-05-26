'use client';

// components/discovery/DiscoveryMap.tsx
// Replaces: components/MapView.jsx
//
// FIXES:
// - BUG-07: hoveredId now changes marker icon (both directions work)
// - BUG SEC-04: Leaflet icons loaded from /images/map/ (self-hosted), not unpkg CDN
// - Added aria-label on map container
// - Added scrollWheelZoom: false (prevents accidental scroll-to-zoom on desktop)
// - Popup includes link to spot detail page
// - useEffect on mounted tracks open popups and icon changes correctly
// - Proper loading state with spatial placeholder (not just text)

import { useEffect, useRef, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Link from 'next/link';
import type { Spot } from '@/types/spot';
import { ASSETS } from '@/lib/constants/assets';

// ── Icon factories (called after mount, so window/document are available)
function makeDefaultIcon() {
  return L.icon({
    iconUrl: ASSETS.map.markerIcon,
    iconRetinaUrl: ASSETS.map.markerIcon2x,
    shadowUrl: ASSETS.map.markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
}

function makeActiveIcon() {
  // Falls back to default icon if active icon not yet created.
  // To create: copy marker-icon.png, tint with ImageMagick or Figma.
  const activeUrl = ASSETS.map.markerIconActive;
  // If the active icon file doesn't exist yet, use a DivIcon as fallback
  if (!activeUrl) {
    return L.divIcon({
      className: 'map-marker--active',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      html: `<div class="map-marker__pulse"></div>`,
    });
  }
  return L.icon({
    iconUrl: activeUrl,
    shadowUrl: ASSETS.map.markerShadow,
    iconSize: [30, 46],    // slightly larger for visual distinction
    iconAnchor: [15, 46],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
}

interface DiscoveryMapProps {
  spots: Spot[];
  hoveredId: string | null;
  setHoveredId: (id: string | null) => void;
  center: [number, number];
}

export function DiscoveryMap({
  spots,
  hoveredId,
  setHoveredId,
  center,
}: DiscoveryMapProps) {
  const [mounted, setMounted] = useState(false);
  // Map from spot.id → Leaflet Marker instance
  const markerRefs = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => {
    setMounted(true);
  }, []);

  // ── BUG-07 FIX: When hoveredId changes, update ALL marker icons
  useEffect(() => {
    if (!mounted) return;
    markerRefs.current.forEach((marker, id) => {
      const isHovered = id === hoveredId;
      marker.setIcon(isHovered ? makeActiveIcon() : makeDefaultIcon());
      // Open popup for hovered marker, close for all others
      if (isHovered) {
        marker.openPopup();
      } else {
        marker.closePopup();
      }
    });
  }, [hoveredId, mounted]);

  if (!mounted) {
    return (
      <div
        className="discovery-map__placeholder"
        role="img"
        aria-label="Map of work-friendly spots in Kigali — loading"
      >
        <div className="discovery-map__placeholder-spinner" aria-hidden="true" />
        <span>Loading map…</span>
      </div>
    );
  }

  return (
    <div
      className="discovery-map"
      role="region"
      aria-label="Interactive map of work-friendly spots in Kigali"
    >
      <MapContainer
        center={center}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
        zoomControl={true}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {spots.map((spot) => (
          <Marker
            key={spot.id}
            position={[spot.location.latitude, spot.location.longitude]}
            icon={makeDefaultIcon()}
            ref={(ref) => {
              if (ref) {
                markerRefs.current.set(spot.id, ref);
              } else {
                markerRefs.current.delete(spot.id);
              }
            }}
            eventHandlers={{
              mouseover: () => setHoveredId(spot.id),
              mouseout: () => setHoveredId(null),
            }}
            title={spot.name}
          >
            <Popup>
              <div className="map-popup">
                <strong className="map-popup__name">{spot.name}</strong>
                <span className="map-popup__area">{spot.location.area}, Kigali</span>
                <span className="map-popup__score">Work score: {spot.work_score}/100</span>
                <Link
                  href={`/spot/${spot.slug}`}
                  className="map-popup__link"
                  aria-label={`View full details for ${spot.name}`}
                >
                  View details →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default DiscoveryMap;

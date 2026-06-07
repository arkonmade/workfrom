'use client';

// components/discovery/DiscoveryMap.tsx
// Leaflet map — self-hosted icons, both-direction hover sync fixed.
// list → map: hoveredId changes marker to teal DivIcon + opens popup
// map → list: mouseover fires setHoveredId so list card highlights

import { useEffect, useRef, useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import Link from 'next/link';
import type { Spot } from '@/types/spot';

function defaultIcon() {
  return L.icon({
    iconUrl:       '/images/map/marker-icon.png',
    iconRetinaUrl: '/images/map/marker-icon-2x.png',
    shadowUrl:     '/images/map/marker-shadow.png',
    iconSize:  [25, 41], iconAnchor: [12, 41],
    popupAnchor: [1, -34], shadowSize: [41, 41],
  });
}

function activeIcon() {
  return L.divIcon({
    className: '',
    html: `<div style="width:22px;height:22px;border-radius:50% 50% 50% 0;background:#3faf95;border:2.5px solid #fff;transform:rotate(-45deg);box-shadow:0 0 0 5px rgba(63,175,149,0.22),0 2px 8px rgba(0,0,0,0.4)"></div>`,
    iconSize: [22, 22], iconAnchor: [11, 22], popupAnchor: [0, -24],
  });
}

interface Props {
  spots:        Spot[];
  hoveredId:    string | null;
  setHoveredId: (id: string | null) => void;
  center:       [number, number];
}

export function DiscoveryMap({ spots, hoveredId, setHoveredId, center }: Props) {
  const [mounted, setMounted] = useState(false);
  const refs = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => { setMounted(true); }, []);

  // list → map: swap icon + open popup when hoveredId changes
  useEffect(() => {
    if (!mounted) return;
    refs.current.forEach((marker, id) => {
      const active = id === hoveredId;
      marker.setIcon(active ? activeIcon() : defaultIcon());
      if (active) marker.openPopup();
      else marker.closePopup();
    });
  }, [hoveredId, mounted]);

  if (!mounted) {
    return (
      <div className="sp-map__loading" role="img" aria-label="Map loading…">
        <div className="sp-map__loading-spinner" aria-hidden="true" />
        <span>Loading map…</span>
      </div>
    );
  }

  return (
    <div className="sp-map" role="region" aria-label="Interactive map of work-friendly spots in Kigali"
      style={{ width: '100%', height: '100%' }}>
      <MapContainer center={center} zoom={13}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false} zoomControl>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {spots.map(spot => (
          <Marker
            key={spot.id}
            position={[spot.location.latitude, spot.location.longitude]}
            icon={defaultIcon()}
            ref={ref => { if (ref) refs.current.set(spot.id, ref); else refs.current.delete(spot.id); }}
            eventHandlers={{
              mouseover: () => setHoveredId(spot.id),  // map → list
              mouseout:  () => setHoveredId(null),
              click:     () => setHoveredId(spot.id),
            }}
            title={spot.name}
          >
            <Popup>
              <div style={{ fontFamily: 'system-ui,sans-serif', minWidth: 160, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <strong style={{ fontSize: 13, color: '#101211' }}>{spot.name}</strong>
                <span style={{ fontSize: 11, color: '#555' }}>{spot.location.area}, Kigali</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#3faf95' }}>Score {spot.work_score}/100</span>
                  {spot.reviews.total > 0 && <span style={{ fontSize: 11, color: '#888' }}>⭐ {spot.reviews.avg_rating.toFixed(1)}</span>}
                </div>
                <Link href={`/spot/${spot.slug}`} style={{ marginTop: 4, fontSize: 11, fontWeight: 600, color: '#3faf95', textDecoration: 'none', display: 'inline-flex' }}>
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

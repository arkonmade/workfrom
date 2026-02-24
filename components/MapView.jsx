"use client";

import { useEffect, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

export default function MapView({ spots, hoveredId, setHoveredId, position }) {
  const [mounted, setMounted] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });
      setMounted(true);
    } catch (err) {
      setError("Failed to load map icons");
    }
  }, []);

  if (error) {
    return (
      <div
        style={{
          height: "100vh",
          width: "100%",
          background: "#101211",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#8c8c8c",
          fontSize: "0.9rem",
        }}
      >
        {error}
      </div>
    );
  }

  if (!mounted) {
    return (
      <div
        style={{
          height: "100vh",
          width: "100%",
          background: "#101211",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#8c8c8c",
          fontSize: "0.9rem",
        }}
      >
        Initializing map...
      </div>
    );
  }

  return (
    <MapContainer
      center={position}
      zoom={13}
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {spots.map((spot) => (
        <Marker
          key={spot.id}
          position={[spot.location.latitude, spot.location.longitude]}
          eventHandlers={{
            mouseover: () => setHoveredId(spot.id),
            mouseout: () => setHoveredId(null),
          }}
        >
          <Popup>
            <strong>{spot.name}</strong>
            <br />
            <span style={{ fontSize: "0.8em", color: "#666" }}>
              {spot.location.area}, {spot.location.city}
            </span>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

import React, { useMemo, useState } from "react";

import "./../style/map.scss";

import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { assets, spots } from "../assets/assets";
import ListSpotCard from "../components/ListCard";

import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const Placeslist = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);

  const visibleSpots = useMemo(() => {
    return spots.slice(0, visibleCount);
  }, [visibleCount]);

  const position = [
    spots[0]?.location.latitude || -1.9441,
    spots[0]?.location.longitude || 30.092,
  ];

  return (
    <>
      <div className="placeslist">
        <div className="navbar_space"></div>
        <div className="hero">
          <div className="bg_image">
            <img src={assets.other.bg2} alt="" />
          </div>
          <div className="container">
            <div className="content">
              <div className="text">
                <p>Curated list of all</p>
                <h1>Spots List</h1>
              </div>
            </div>
          </div>
        </div>
        <div className="places_sec">
          <div className="list_view">
            <div className="content">
              {visibleSpots.map((spot, i) => (
                <div
                  key={i}
                  onMouseEnter={() => setHoveredId(spot.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`card_wrapper ${
                    hoveredId === spot.id ? "hovered" : "F"
                  }`}
                >
                  <ListSpotCard
                    verified={spot.isVerified}
                    location={spot.location}
                    gallery={spot.gallery}
                    title={spot.name}
                    slug={spot.slug}
                    cost={spot.cost}
                    type={spot.type}
                    lat={spot.location.latitude}
                    lon={spot.location.longitude}
                  />
                </div>
              ))}
              {visibleCount < spots.length && (
                <div className="load_more">
                  <button onClick={() => setVisibleCount((prev) => prev + 5)}>
                    <span>Load More</span>
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="map_view">
            <MapContainer
              center={position}
              zoom={13}
              style={{ height: "100vh", width: "100%" }}
            >
              {/* <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
              /> */}
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {visibleSpots.map((spot) => (
                <Marker
                  key={spot.id}
                  position={[spot.location.latitude, spot.location.longitude]}
                  eventHandlers={{
                    mouseover: () => setHoveredId(spot.id),
                    mouseout: () => setHoveredId(null),
                  }}
                >
                  <Popup>{spot.name}</Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </div>
    </>
  );
};

export default Placeslist;

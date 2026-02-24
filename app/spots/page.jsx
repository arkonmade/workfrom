"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { assets, spots } from "@/lib/data";
import ListSpotCard from "@/components/ListCard";
import "@/styles/map.scss";

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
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
      Loading map...
    </div>
  ),
});

export default function Placeslist() {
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
    <div className="placeslist">
      <div className="navbar_space"></div>
      <div className="hero">
        <div className="bg_image" aria-hidden="true">
          <Image
            src={assets.other.bg2}
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: "cover", opacity: 0.02 }}
          />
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
            {visibleSpots.map((spot) => (
              <div
                key={spot.id}
                onMouseEnter={() => setHoveredId(spot.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`card_wrapper ${
                  hoveredId === spot.id ? "hovered" : ""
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
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 5)}
                >
                  <span>Load More</span>
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="map_view">
          <MapView
            spots={visibleSpots}
            hoveredId={hoveredId}
            setHoveredId={setHoveredId}
            position={position}
          />
        </div>
      </div>
    </div>
  );
}

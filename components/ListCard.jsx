"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { assets, slugify } from "@/lib/data";
import {
  TbCategory2,
  TbCurrentLocation,
  TbMapPin,
  TbRosetteDiscountCheckFilled,
} from "react-icons/tb";
import { getDistanceInKm } from "@/components/Card";
import "@/styles/component.scss";

export default function ListSpotCard({
  gallery,
  lat,
  lon,
  title,
  slug: slugProp,
  location,
  cost,
  type,
  verified,
}) {
  const [distance, setDistance] = useState(null);
  const [error, setError] = useState(null);
  const router = useRouter();
  const slug = slugProp || slugify(title);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLat = position.coords.latitude;
        const userLon = position.coords.longitude;
        const km = getDistanceInKm(userLat, userLon, lat, lon);
        setDistance(km);
      },
      () => {
        setError("Location permission denied");
      }
    );
  }, [lat, lon]);

  return (
    <div className="list_card">
      <div className="spot_image" onClick={() => router.push(`/spot/${slug}`)}>
        <img
          src={gallery?.[0] || assets.other.placeholder}
          alt={`WorkFrom_${slug}`}
        />
      </div>
      <div className="spot_info">
        <h3 onClick={() => router.push(`/spot/${slug}`)}>
          <span className="spot_title">{title || "Unnamed Spot"}</span>
          {verified && (
            <span className="Verified_badge">
              <TbRosetteDiscountCheckFilled />
            </span>
          )}
        </h3>
        <div className="spot_loc">
          <span className="icon">
            <TbMapPin />
          </span>
          <span>
            {location.address}. {location.city}
          </span>
        </div>
        <div className="spot_others">
          <div className="spot_category">
            <span className="icon">
              <TbCategory2 />
            </span>
            <span>{type}</span>
          </div>
          {distance && (
            <div className="spot_distance">
              <span className="icon">
                <TbCurrentLocation />
              </span>
              <span>{distance.toFixed(1)} km away</span>
            </div>
          )}
          {!distance && !error && (
            <div className="spot_distance">
              <span className="dist_loading">Calculating distance...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

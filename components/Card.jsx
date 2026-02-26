"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { assets, slugify } from "@/lib/data";
import {
  TbActivityHeartbeat,
  TbMapPin,
  TbRosetteDiscountCheckFilled,
} from "react-icons/tb";

export function getDistanceInKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (value) => (value * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export default function SpotCard({
  lat,
  lon,
  gallery,
  title,
  slug: slugProp,
  location,
  cost,
  type,
  verified,
}) {
  const [distance, setDistance] = useState(null);
  const slug = slugProp || slugify(title);
  const router = useRouter();

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const km = getDistanceInKm(
          position.coords.latitude,
          position.coords.longitude,
          lat,
          lon,
        );
        setDistance(km);
      },
      () => {},
    );
  }, [lat, lon]);

  const imageSrc = gallery?.[0] || assets.other.placeholder;
  const isExternal = imageSrc.startsWith("http");

  return (
    <div className="spotcard" role="article">
      <div className="card_image" onClick={() => router.push(`/spot/${slug}`)}>
        <Image
          src={imageSrc}
          alt={title}
          fill
          sizes="(max-width: 600px) 100vw, 350px"
          style={{ objectFit: "cover" }}
        />
        <span className={`badge ${verified ? "active" : ""}`} >
          {cost?.entry || (cost?.min_spend > 0 ? "Paid" : "Free")}
        </span>
      </div>
      <div className="card_info">
        <h2 onClick={() => router.push(`/spot/${slug}`)}>
          <span>{title}</span>
          
        </h2>
        <div className="card_info_loc">
          <div className="item">
            <span>
              <TbMapPin />
            </span>
            <span>
              {location.area}, {location.city}
            </span>
          </div>
          <div className="item type">
            <span>
              <TbActivityHeartbeat />
            </span>
            <span>{type}</span>
          </div>
        </div>
        <span className="distance">
          {distance && <p>{distance.toFixed(1)} km away</p>}
        </span>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import { assets, slugify } from "../assets/assets";
import { TbActivityHeartbeat, TbMapPin } from "react-icons/tb";
import { useNavigate } from "react-router-dom";

export function getDistanceInKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km

  const toRad = (value) => (value * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(lon1 / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

const SpotCard = ({
  lat,
  lon,
  gallery,
  title,
  location,
  cost,
  type,
  verified,
}) => {
  const [distance, setDistance] = useState(null);
  const [error, setError] = useState(null);

  const slug = slugify(title);
  const navigate = useNavigate();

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
      },
    );
  }, [lat, lon]);

  return (
    <>
      {/*     
      {distance && (
        <p>{distance.toFixed(1)} km away</p>
      )}

      {error && (
        <p style={{ color: "red" }}>{error}</p>
      )}

      {!distance && !error && (
        <p>Calculating distance...</p>
      )} */}

      <div className="spotcard">
        <div className="card_image" onClick={() => navigate(`/spot/${slug}`)}>
          <img src={gallery?.[0] || assets.other.placeholder} alt="" />
          <span className="badge">
            {cost?.entry || (cost.min_spend > 0 ? "Paid" : "Free")}
          </span>
        </div>
        <div className="card_info">
          <h2 onClick={() => navigate(`/spot/${slug}`)}>{title}</h2>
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

            {/* {error && <p style={{ color: "red" }}>{error}</p>}

            {!distance && !error && <p>Calculating distance...</p>} */}
          </span>
        </div>
      </div>
    </>
  );
};

export default SpotCard;

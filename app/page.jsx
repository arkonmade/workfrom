import Link from "next/link";
import { assets, spots } from "@/lib/data";
import {
  TbChevronLeft,
  TbChevronRight,
  TbCurrentLocation,
  TbListSearch,
  TbMap2,
} from "react-icons/tb";
import SpotCard from "@/components/Card";
import "@/styles/home.scss";

export default function Homepage() {
  return (
    <div className="homepage">
      <div className="hero">
        <div className="bg_img">
          <img src={assets.other.bg2} alt="" />
        </div>
        <div className="container">
          <div className="content">
            <div className="hero_text">
              <p>Where can you work from today in Kigali?</p>
              <h2>
                Discover work-friendly spaces in Kigali. Fast WiFi, Reliable
                Power, and Quiet vibes.
              </h2>
              <div className="hero_btns">
                <Link href="/spots" className="btn">
                  <span>
                    <TbMap2 />
                  </span>
                  <span>View Spots</span>
                  <span className="glow-animation"></span>
                </Link>
                <Link href="#" className="recommend">
                  <span>Recommend place</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="home_list">
        <div className="container">
          <div className="content">
            <div className="sec_actions">
              <ul>
                <li className="all">
                  <Link href="/spots" style={{ gap: "0.4rem", color: "inherit" }}>
                    <span>
                      <TbListSearch />
                    </span>
                    <span>View all</span>
                  </Link>
                </li>
                <li className="near">
                  <span>
                    <TbCurrentLocation />
                  </span>
                  <span>Near Me</span>
                </li>
              </ul>
              <div className="view">
                <li>
                  <span>
                    <TbChevronLeft />
                  </span>
                </li>
                <li className="active">
                  <span>
                    <TbChevronRight />
                  </span>
                </li>
              </div>
            </div>
            <div className="cards_list">
              {spots
                .filter((n) => n.featured)
                .map((place, i) => (
                  <SpotCard
                    key={i}
                    lon={place.location.longitude}
                    lat={place.location.latitude}
                    verified={place.isVerified}
                    location={place.location}
                    gallery={place.gallery}
                    title={place.name}
                    slug={place.slug}
                    cost={place.cost}
                    type={place.type}
                  />
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

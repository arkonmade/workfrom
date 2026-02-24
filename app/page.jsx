import Link from "next/link";
import Image from "next/image";
import { assets, spots } from "@/lib/data";
import {
  TbCurrentLocation,
  TbListSearch,
  TbMap2,
} from "react-icons/tb";
import SpotCard from "@/components/Card";
import { ScrollProvider, ScrollButtons, ScrollContainer } from "@/components/CardScroller";
import "@/styles/home.scss";

export default function Homepage() {
  const featuredSpots = spots.filter((n) => n.featured);

  return (
    <div className="homepage">
      <section className="hero">
        <div className="bg_img" aria-hidden="true">
          <Image
            src={assets.other.bg2}
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
        <div className="container">
          <div className="content">
            <div className="hero_text">
              <p>Where can you work from today in Kigali?</p>
              <h2 className="text-balance">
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
                <Link href="/spots" className="recommend">
                  <span>Recommend place</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="home_list" aria-label="Featured spots">
        <div className="container">
          <ScrollProvider>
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
                <ScrollButtons />
              </div>
              <ScrollContainer>
                {featuredSpots.map((place) => (
                  <SpotCard
                    key={place.id}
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
              </ScrollContainer>
            </div>
          </ScrollProvider>
        </div>
      </section>
    </div>
  );
}

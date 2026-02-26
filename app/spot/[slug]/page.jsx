import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { assets, spots } from "@/lib/data";
import {
  TbBrandFacebook,
  TbBrandInstagram,
  TbBrandTiktok,
  TbMail,
  TbMapPinPin,
  TbPhone,
  TbRosetteDiscountCheckFilled,
  TbWorldWww,
} from "react-icons/tb";
import GalleryCorousel from "@/components/Corousel";
import BackButton from "@/components/BackButton";
import "@/styles/spot.scss";

export async function generateStaticParams() {
  return spots.map((spot) => ({
    slug: spot.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const spot = spots.find((s) => s.slug === slug);
  if (!spot) return {};

  return {
    title: `${spot.name} - Workfrom Kigali`,
    description: spot.teaser,
    openGraph: {
      title: `${spot.name} - Workfrom Kigali`,
      description: spot.description,
      type: "article",
      url: `https://workfrom.vercel.app/spot/${spot.slug}`,
      images: spot.gallery?.[0]
        ? [{ url: spot.gallery[0] }]
        : [{ url: "/images/brand/og-image.png" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${spot.name} - Workfrom Kigali`,
      description: spot.teaser,
    },
  };
}

export default async function SpotPage({ params }) {
  const { slug } = await params;
  const spot = spots.find((s) => s.slug === slug);

  if (!spot) notFound();

  return (
    <div className="spotpage">
      <section className="hero">
        <div className="bg_img" aria-hidden="true">
          <Image
            src={spot.gallery[0] || assets.other.bg2}
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
        <div className="container">
          <div className="content">
            <BackButton />
            <p>{spot.teaser}</p>
            <h2>{spot.name}</h2>
            {spot.isVerified && (
              <span className="badge">
                <div className="glow-animation"></div>
                <span>
                  <TbRosetteDiscountCheckFilled />
                </span>
                <span>Verified</span>
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="spot_details">
        <div className="container">
          <div className="content">
            <div className="left_part">
              <div className="gallery_items">
                <GalleryCorousel images={spot.gallery} />
              </div>
              <div className="left_info">
                <div className="reviews"></div>
                <div className="links_card">
                  <div className="links_head">
                    <ul>
                      {spot.socials?.instagram && (
                        <li>
                          <Link
                            href={`https://instagram.com/${spot.socials.instagram.replace("@", "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                          >
                            <span>
                              <TbBrandInstagram />
                            </span>
                          </Link>
                        </li>
                      )}
                      {spot.socials?.tiktok && (
                        <li>
                          <Link
                            href={`https://tiktok.com/${spot.socials.tiktok}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="TikTok"
                          >
                            <span>
                              <TbBrandTiktok />
                            </span>
                          </Link>
                        </li>
                      )}
                      {spot.socials?.facebook && (
                        <li>
                          <Link
                            href={spot.socials.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                          >
                            <span>
                              <TbBrandFacebook />
                            </span>
                          </Link>
                        </li>
                      )}
                    </ul>
                    {spot.socials?.website && (
                      <Link
                        href={spot.socials.website}
                        className="website"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <div className="glow-animation"></div>
                        <span>
                          <TbWorldWww />
                        </span>
                        <span>Visit website</span>
                      </Link>
                    )}
                  </div>
                  <div className="links_list">
                    <li>
                      <Link
                        href={
                          spot.contact?.phone
                            ? `tel:${spot.contact.phone}`
                            : "#"
                        }
                      >
                        <span className="icon">
                          <TbPhone />
                        </span>
                        <span>{spot.contact?.phone || "N/A"}</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href={
                          spot.contact?.email
                            ? `mailto:${spot.contact.email}`
                            : "#"
                        }
                      >
                        <span className="icon">
                          <TbMail />
                        </span>
                        <span>{spot.contact?.email || "N/A"}</span>
                      </Link>
                    </li>
                  </div>
                </div>
              </div>
            </div>

            <div className="right_part">
              <div className="info_descr">
                <h2>
                  <span>{spot.name}</span>
                  {spot.isVerified && (
                    <span className="badge_item badge">
                      <TbRosetteDiscountCheckFilled />
                    </span>
                  )}
                </h2>
                <div className="info_loc">
                  <span className="item_loc">
                    <span>
                      <TbMapPinPin />
                    </span>
                    <span>
                      {spot.location.address}, {spot.location.city}
                    </span>
                  </span>
                  <span className="item_best">
                    <span>Best time - {spot.best_time}</span>
                  </span>
                </div>

                <h3>{spot.teaser}</h3>
                <p>{spot.description}</p>
              </div>

              <div className="spot_map">
                <iframe
                  width="100%"
                  height="400"
                  loading="lazy"
                  allowFullScreen
                  title={`Map of ${spot.name}`}
                  style={{ border: 0 }}
                  src={`https://maps.google.com/maps?q=${spot.location.latitude},${spot.location.longitude}&z=15&output=embed`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { assets, slugify, spots } from "../assets/assets";
import {
  TbArrowNarrowLeft,
  TbBrandFacebook,
  TbBrandInstagram,
  TbBrandTiktok,
  TbLocation,
  TbMail,
  TbMapPinPin,
  TbPhone,
  TbRosetteDiscountCheckFilled,
  TbWorldWww,
} from "react-icons/tb";
import GalleryCorousel from "../components/Corousel";

import "./../style/spot.scss";

const SpotPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const spot = spots.find((s) => slugify(s.name) === slug);

  if (!spot) return <p>Spot not found</p>;

  return (
    <>
      <div className="spotpage">
        <div className="hero">
          <div className="bg_img">
            <img src={assets.other.bg2} alt="" />
          </div>
          <div className="container">
            <div className="content">
              <button onClick={() => navigate(-1)} className="back">
                <span className="icon">
                  <TbArrowNarrowLeft/>
                </span>
                <span>Go Back</span>
              </button>
              <p>{spot.teaser}</p>
              <h2>{spot.name}</h2>
              {spot.isVerified ? (
                <span className="badge">
                  <div className="glow-animation"></div>
                  <span>
                    <TbRosetteDiscountCheckFilled />
                  </span>
                  <span>Verified</span>
                </span>
              ) : (
                ""
              )}
            </div>
          </div>
        </div>
        <div className="spot_details">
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
                        <li>
                          <Link>
                            <span>
                              <TbBrandInstagram />
                            </span>
                          </Link>
                        </li>
                        <li>
                          <Link>
                            <span>
                              <TbBrandTiktok />
                            </span>
                          </Link>
                        </li>
                        <li>
                          <Link>
                            <span>
                              <TbBrandFacebook />
                            </span>
                          </Link>
                        </li>
                      </ul>
                      <Link className="website">
                        <div className="glow-animation"></div>
                        <span>
                          <TbWorldWww />
                        </span>
                        <span>Visit website</span>
                      </Link>
                    </div>
                    <div className="links_list">
                      <li>
                        <Link>
                          <span className="icon">
                            <TbPhone />
                          </span>
                          <span>{spot.contact?.phone}</span>
                        </Link>
                      </li>
                      <li>
                        <Link>
                          <span className="icon">
                            <TbMail />
                          </span>
                          <span>{spot.contact?.email}</span>
                        </Link>
                      </li>
                    </div>
                  </div>
                </div>
              </div>

              <div className="right_part">
                <div className="info_descr">
                  <h2>{spot.name}</h2>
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
                      <span>Best time – {spot.best_time}</span>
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
                    style={{ border: 0 }}
                    src={`https://maps.google.com/maps?q=${spot.location.latitude},${spot.location.longitude}&z=15&output=embed`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SpotPage;

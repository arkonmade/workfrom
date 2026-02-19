

import './../style/home.scss'

import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import { TbMap2 } from "react-icons/tb";



const Homepage = () => {
  return (
    <>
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
                  Discover work-friendly spaces in Kigali. Fast WiFi,
                  Reliable Power, and Quit vibes.
                </h2>
                <div className="hero_btns">
                  <Link to={"/spots"} className="btn">
                    <span>
                      <TbMap2 />
                    </span>
                    <span>View Spots</span>
                    <span className="glow-animation"></span>
                  </Link>
                  <Link className="recommend">
                    <span>Recommend place</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Homepage;

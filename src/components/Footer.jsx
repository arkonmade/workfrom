import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/assets";
import {
  IoLogoFacebook,
  IoLogoInstagram,
  IoLogoTiktok,
  IoLogoWhatsapp,
} from "react-icons/io5";

import "./../style/component.scss";

const Footer = () => {
  return (
    <>
      <div className="footer">
        <div className="container">
          <div className="content">
            <div className="left_footer">
              <Link className="logo" to={"/"}>
                <img src={assets.brand.logowhite} alt="WorkFrom Logo" />
              </Link>
              <div className="greeting_contacts">
                <h2>
                  <span className="spark"></span>
                  <span>Say hello</span>
                </h2>
                <ul>
                  <li>
                    <Link>
                      <span>(250) 78 8812 345</span>
                    </Link>
                  </li>
                  <li>
                    <Link>
                      <span>hello@workfrom.rw</span>
                    </Link>
                  </li>
                </ul>
                <p>&copy; {new Date().getFullYear()}. All right reserved.</p>
              </div>
            </div>
            <div className="socials_footer">
              <h3>/@workfrom</h3>
              <ul>
                <li>
                  <Link>
                    <span>
                      <IoLogoInstagram />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link>
                    <span>
                      <IoLogoTiktok />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link>
                    <span>
                      <IoLogoWhatsapp />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link>
                    <span>
                      <IoLogoFacebook />
                    </span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;

import Link from "next/link";
import { assets } from "@/lib/data";
import {
  IoLogoFacebook,
  IoLogoInstagram,
  IoLogoTiktok,
  IoLogoWhatsapp,
} from "react-icons/io5";

import "@/styles/component.scss";

export default function Footer() {
  return (
    <div className="footer">
      <div className="container">
        <div className="content">
          <div className="left_footer">
            <Link className="logo" href="/">
              <img src={assets.brand.logowhite} alt="WorkFrom Logo" />
            </Link>
            <div className="greeting_contacts">
              <h2>
                <span className="spark"></span>
                <span>Say hello</span>
              </h2>
              <ul>
                <li>
                  <Link href="tel:+250788812345">
                    <span>(250) 78 8812 345</span>
                  </Link>
                </li>
                <li>
                  <Link href="mailto:hello@workfrom.rw">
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
                <Link href="#">
                  <span>
                    <IoLogoInstagram />
                  </span>
                </Link>
              </li>
              <li>
                <Link href="#">
                  <span>
                    <IoLogoTiktok />
                  </span>
                </Link>
              </li>
              <li>
                <Link href="#">
                  <span>
                    <IoLogoWhatsapp />
                  </span>
                </Link>
              </li>
              <li>
                <Link href="#">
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
  );
}

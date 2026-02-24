import Link from "next/link";
import Image from "next/image";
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
    <footer className="footer">
      <div className="container">
        <div className="content">
          <div className="left_footer">
            <Link className="logo" href="/">
              <Image
                src={assets.brand.logowhite}
                alt="WorkFrom Kigali"
                width={144}
                height={40}
              />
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
              <p>&copy; {new Date().getFullYear()}. All rights reserved.</p>
            </div>
          </div>
          <div className="socials_footer">
            <h3>/@workfrom</h3>
            <ul>
              <li>
                <Link href="#" aria-label="Instagram">
                  <span>
                    <IoLogoInstagram />
                  </span>
                </Link>
              </li>
              <li>
                <Link href="#" aria-label="TikTok">
                  <span>
                    <IoLogoTiktok />
                  </span>
                </Link>
              </li>
              <li>
                <Link href="#" aria-label="WhatsApp">
                  <span>
                    <IoLogoWhatsapp />
                  </span>
                </Link>
              </li>
              <li>
                <Link href="#" aria-label="Facebook">
                  <span>
                    <IoLogoFacebook />
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

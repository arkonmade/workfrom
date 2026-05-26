// components/layout/Footer.tsx
// FIXES:
// - Social links href="#" replaced with real platform URLs (or removed if not set up yet)
// - Note: placeholder URLs use /workfromkigali — update once real accounts exist

import Link from 'next/link';
import Image from 'next/image';
import {
  IoLogoFacebook,
  IoLogoInstagram,
  IoLogoTiktok,
  IoLogoWhatsapp,
} from 'react-icons/io5';
import { ASSETS } from '@/lib/constants/assets';

// Update these when social accounts are created:
const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/workfromkigali',
  tiktok:    'https://tiktok.com/@workfromkigali',
  whatsapp:  'https://wa.me/250788812345',
  facebook:  'https://facebook.com/workfromkigali',
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="site-footer__content">
          {/* Left: logo + contact */}
          <div className="site-footer__left">
            <Link className="site-footer__logo" href="/" aria-label="Workfrom Kigali — home">
              <Image
                src={ASSETS.brand.logoWhite}
                alt="Workfrom Kigali"
                width={144}
                height={40}
              />
            </Link>

            <address className="site-footer__contact" aria-label="Contact information">
              <p className="site-footer__tagline">
                <span aria-hidden="true" className="spark" />
                Say hello
              </p>
              <ul>
                <li>
                  <Link href="tel:+250788812345">+250 788 812 345</Link>
                </li>
                <li>
                  <Link href="mailto:hello@workfrom.rw">hello@workfrom.rw</Link>
                </li>
              </ul>
            </address>

            <p className="site-footer__copy">
              &copy; {year} Workfrom Kigali. All rights reserved.
            </p>
          </div>

          {/* Right: socials */}
          <div className="site-footer__socials">
            <p className="site-footer__handle">/@workfromkigali</p>
            <ul aria-label="Social media links">
              <li>
                <Link href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <IoLogoInstagram aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                  <IoLogoTiktok aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <IoLogoWhatsapp aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <IoLogoFacebook aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

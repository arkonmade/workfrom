'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { TbSearch, TbUser } from 'react-icons/tb';
import { ASSETS } from '@/lib/constants/assets';

import '@/styles/component.scss';

export function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header" role="banner">
      <div className="site-header__inner">
        <div className="container">
          <div className="site-header__content">
            <Link
              href="/"
              className="site-header__logo"
              aria-label="Workfrom Kigali — home"
            >
              <Image
                src={ASSETS.brand.logoWhite}
                alt="Workfrom Kigali"
                width={120}
                height={32}
                priority
              />
            </Link>

            <nav className="site-header__nav" aria-label="Main navigation">
              <Link
                href="/spots"
                aria-label="Search work spots"
                className={`site-header__nav-icon ${pathname === '/spots' ? 'site-header__nav-icon--active' : ''}`}
              >
                <TbSearch aria-hidden="true" />
              </Link>

              <div
                className="site-header__avatar"
                aria-label="User menu (coming soon)"
                role="button"
                tabIndex={0}
              >
                <TbUser aria-hidden="true" />
              </div>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

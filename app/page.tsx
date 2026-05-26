// app/page.tsx
// Homepage.
//
// FIXES:
// - BUG AC-09 / CQ-05: Hero heading changed from <h2> to <h1>
// - BUG BUG-05: "Near Me" now uses the real <NearMeButton> component
// - BUG BUG-06: "Recommend place" link now points to /submit (not /spots)
// - Hero background: uses /images/bg/open.jpg (93KB) instead of open.png (1.1MB)
// - TypeScript
// - SpotCard imported from components/spot/ (correct path)

import Link from 'next/link';
import Image from 'next/image';
import { TbMap2, TbListSearch } from 'react-icons/tb';
import { spots } from '@/lib/data';
import { ASSETS } from '@/lib/constants/assets';
import { SpotCard } from '@/components/spot/SpotCard';
import { NearMeButton } from '@/components/discovery/NearMeButton';
import {
  ScrollProvider,
  ScrollButtons,
  ScrollContainer,
} from '@/components/discovery/CardScroller';
import '@/styles/home.scss';

export default function Homepage() {
  const featuredSpots = spots.filter((s) => s.featured);

  return (
    <div className="homepage">
      {/* ── HERO ── */}
      <section className="hero" aria-label="Hero">
        <div className="hero__bg" aria-hidden="true">
          {/* BUG-FIX: was open.png (1.1MB), now open.jpg (93KB) */}
          <Image
            src={ASSETS.bg.hero}
            alt=""
            fill
            sizes="100vw"
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>

        <div className="container">
          <div className="hero__content">
            <div className="hero__text">
              <p className="hero__eyebrow">Where can you work from today in Kigali?</p>

              {/* BUG-FIX AC-09: was <h2> — now correctly <h1> */}
              <h1 className="hero__heading text-balance">
                Discover work-friendly spaces in Kigali.{' '}
                <span>Fast WiFi, Reliable Power, and Quiet vibes.</span>
              </h1>

              <div className="hero__actions">
                <Link href="/spots" className="btn btn--primary">
                  <TbMap2 aria-hidden="true" />
                  <span>View Spots</span>
                  <span className="glow-animation" aria-hidden="true" />
                </Link>

                {/* BUG-FIX BUG-06: was href="/spots", labelled "Recommend place" */}
                <Link href="/submit" className="btn btn--ghost">
                  <span>Recommend a place</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURED SPOTS ── */}
      <section className="home-spots" aria-label="Featured work spots in Kigali">
        <div className="container">
          <ScrollProvider>
            <div className="home-spots__inner">
              <div className="home-spots__actions">
                <ul role="list">
                  <li>
                    <Link href="/spots" className="home-spots__view-all">
                      <TbListSearch aria-hidden="true" />
                      View all
                    </Link>
                  </li>
                  <li>
                    {/* BUG-FIX BUG-05: was a dead <li> with no handler */}
                    <NearMeButton />
                  </li>
                </ul>
                <ScrollButtons />
              </div>

              <ScrollContainer>
                {featuredSpots.map((spot) => (
                  <div key={spot.id} role="listitem">
                    <SpotCard spot={spot} />
                  </div>
                ))}
              </ScrollContainer>
            </div>
          </ScrollProvider>
        </div>
      </section>
    </div>
  );
}

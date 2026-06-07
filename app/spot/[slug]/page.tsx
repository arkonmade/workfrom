import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  TbBrandFacebook,
  TbBrandInstagram,
  TbBrandTiktok,
  TbBrandX,
  TbMail,
  TbMapPinPin,
  TbPhone,
  TbRosetteDiscountCheckFilled,
  TbWorldWww,
} from 'react-icons/tb';
import { spots } from '@/lib/data';
import { ASSETS } from '@/lib/constants/assets';
import { normalizeSpotSocials } from '@/lib/utils/social';
import { WIFI_LABELS, NOISE_LABELS, POWER_LABELS } from '@/lib/utils/format';
import { SpotGallery } from '@/components/spot/SpotGallery';
import { SpotJsonLd } from '@/components/spot/SpotJsonLd';
import { SpotFactSheet } from '@/components/spot/SpotFactSheet';
import { Breadcrumbs } from '@/components/layout/Breadcrumbs';
import { BackButton } from '@/components/layout/BackButton';
import '@/styles/spot.scss';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://workfrom.vercel.app';

// ── Pre-generate all spot pages at build time
export async function generateStaticParams() {
  return spots.map((spot) => ({ slug: spot.slug }));
}

// ── Per-page metadata (richer than original)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const spot = spots.find((s) => s.slug === slug);
  if (!spot) return {};

  const title = `${spot.name} — Work-Friendly ${spot.type.charAt(0).toUpperCase() + spot.type.slice(1)} in ${spot.location.area}, Kigali`;
  const description = `${spot.teaser} WiFi: ${WIFI_LABELS[spot.workEnvironment.wifi_quality]}. Noise: ${NOISE_LABELS[spot.workEnvironment.noise_level]}. Power: ${POWER_LABELS[spot.workEnvironment.power_reliability]}. Work score: ${spot.work_score}/100.`;
  const image = spot.gallery[0] ?? '/images/brand/og-image.png';

  return {
    title,
    description,
    alternates: { canonical: `/spot/${spot.slug}` },
    openGraph: {
      title,
      description: spot.description.slice(0, 200),
      type: 'article',
      url: `${BASE_URL}/spot/${spot.slug}`,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${spot.name} — work-friendly spot in Kigali`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: spot.teaser,
      images: [image],
    },
    other: {
      // Geo meta tags for local SEO
      'geo.region': 'RW-01',
      'geo.placename': `${spot.location.area}, Kigali, Rwanda`,
      'geo.position': `${spot.location.latitude};${spot.location.longitude}`,
      ICBM: `${spot.location.latitude}, ${spot.location.longitude}`,
    },
  };
}

export default async function SpotPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spot = spots.find((s) => s.slug === slug);

  if (!spot) notFound();

  // BUG-FIX BUG-04: normalize all social URLs before rendering
  const socials = normalizeSpotSocials(spot.socials ?? {});

  // BUG-FIX BUG-02: safe gallery access
  const heroImage = spot.gallery.length > 0 ? spot.gallery[0] : ASSETS.bg.hero;

  return (
    <>
      {/* Schema.org JSON-LD — primary entity for this spot */}
      <SpotJsonLd spot={spot} baseUrl={BASE_URL} />

      <div className="spot-page">
        {/* ── HERO ── */}
        <section className="spot-hero" aria-label="Spot hero">
          <div className="spot-hero__bg" aria-hidden="true">
            <Image
              src={heroImage || ASSETS.bg.placeholder}
              alt="Workfrom Spot"
              fill
              sizes="100vw"
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>

          <div className="container">
            <div className="spot-hero__content">
              <BackButton />

              {/* BUG-FIX: Breadcrumbs for navigation and SEO */}
              <Breadcrumbs
                baseUrl={BASE_URL}
                items={[
                  { label: 'Home', href: '/' },
                  { label: 'All Spots', href: '/spots' },
                  { label: spot.name },
                ]}
              />

              <p className="spot-hero__teaser">{spot.teaser}</p>

              {/* BUG-FIX: was <h2> — spot name is the primary heading of this page */}
              <h1 className="spot-hero__name">
                {spot.name}
                {spot.isVerified && (
                  <span
                    className="spot-hero__verified-badge"
                    aria-label="Verified by Workfrom"
                  >
                    <TbRosetteDiscountCheckFilled aria-hidden="true" />
                  </span>
                )}
              </h1>

              {spot.isVerified && (
                <span className="badge badge--verified">
                  <span className="glow-animation" aria-hidden="true" />
                  <TbRosetteDiscountCheckFilled aria-hidden="true" />
                  <span>Verified</span>
                </span>
              )}
            </div>
          </div>
        </section>

        {/* ── DETAIL CONTENT ── */}
        <section className="spot-details" aria-label="Spot details">
          <div className="container">
            <div className="spot-details__layout">
              {/* LEFT: Gallery + contact */}
              <div className="spot-details__left">
                {/* Gallery (renamed from Corousel) */}
                <SpotGallery images={spot.gallery} altPrefix={`${spot.name} photo`} />

                {/* Contact & socials card */}
                <div className="spot-contact">
                  {/* Social icon row */}
                  <div className="spot-contact__socials">
                    <ul aria-label="Social media links">
                      {/* BUG-FIX BUG-04: all URLs now go through normalizeSpotSocials() */}
                      {socials.instagram && (
                        <li>
                          <Link
                            href={socials.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                          >
                            <TbBrandInstagram aria-hidden="true" />
                          </Link>
                        </li>
                      )}
                      {socials.facebook && (
                        <li>
                          <Link
                            href={socials.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                          >
                            <TbBrandFacebook aria-hidden="true" />
                          </Link>
                        </li>
                      )}
                      {socials.twitter && (
                        <li>
                          <Link
                            href={socials.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="X (Twitter)"
                          >
                            <TbBrandX aria-hidden="true" />
                          </Link>
                        </li>
                      )}
                      {socials.tiktok && (
                        <li>
                          <Link
                            href={socials.tiktok}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="TikTok"
                          >
                            <TbBrandTiktok aria-hidden="true" />
                          </Link>
                        </li>
                      )}
                    </ul>

                    {socials.website && (
                      <Link
                        href={socials.website}
                        className="btn btn--ghost btn--sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="glow-animation" aria-hidden="true" />
                        <TbWorldWww aria-hidden="true" />
                        <span>Visit website</span>
                      </Link>
                    )}
                  </div>

                  {/* Contact links */}
                  <address className="spot-contact__links" aria-label="Contact details">
                    <div className="spot-contact__row">
                      <TbPhone aria-hidden="true" />
                      {spot.contact?.phone ? (
                        <Link href={`tel:${spot.contact.phone}`}>
                          {spot.contact.phone}
                        </Link>
                      ) : (
                        <span className="spot-contact__na">No phone listed</span>
                      )}
                    </div>

                    <div className="spot-contact__row">
                      <TbMail aria-hidden="true" />
                      {spot.contact?.email ? (
                        <Link href={`mailto:${spot.contact.email}`}>
                          {spot.contact.email}
                        </Link>
                      ) : (
                        <span className="spot-contact__na">No email listed</span>
                      )}
                    </div>
                  </address>
                </div>

                <div className="spot-map" aria-label={`Map location of ${spot.name}`}>
                  <iframe
                    width="100%"
                    height="380"
                    loading="lazy"
                    allowFullScreen
                    title={`Map showing location of ${spot.name} in Kigali`}
                    style={{ border: 0, borderRadius: 'var(--radius-lg)' }}
                    src={`https://maps.google.com/maps?q=${spot.location.latitude},${spot.location.longitude}&z=15&output=embed`}
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* RIGHT: Info + fact sheet + map */}
              <div className="spot-details__right">
                {/* Spot description */}
                <div className="spot-info">
                  <h2 className="spot-info__name">
                    {spot.name}
                    {spot.isVerified && (
                      <TbRosetteDiscountCheckFilled
                        className="spot-info__verified"
                        aria-label="Verified"
                      />
                    )}
                  </h2>

                  <div className="spot-info__meta">
                    <span className="spot-info__address">
                      <TbMapPinPin aria-hidden="true" />
                      {spot.location.address}, {spot.location.city}
                    </span>
                    <span className="spot-info__best-time">
                      Best time: {spot.best_time}
                    </span>
                  </div>

                  <p className="spot-info__description">{spot.description}</p>
                </div>

                {/* Fact sheet — semantic dl for AI extraction */}
                <SpotFactSheet spot={spot} />

                {/* Embedded Google Map */}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

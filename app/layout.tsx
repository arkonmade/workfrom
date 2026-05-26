
import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import Script from 'next/script';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { GeolocationProvider } from '@/lib/hooks/useGeolocation';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bricolage',
});

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://workfrom.vercel.app';
const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? 'G-2JVK7EFBFQ';

export const metadata: Metadata = {
  title: {
    default: 'Workfrom Kigali — Best Cafes & Work-Friendly Spots in Rwanda',
    template: '%s — Workfrom Kigali',
  },
  description:
    'Find verified work-friendly cafes, coworking spaces, libraries, and remote work spots in Kigali, Rwanda. Reliable WiFi, power backup, cost, and distance data for every spot.',
  keywords: [
    'work friendly cafes Kigali',
    'remote work Rwanda',
    'coworking Kigali',
    'best wifi cafes Kigali',
    'digital nomad Rwanda',
    'study spots Kigali',
    'laptop friendly cafes Rwanda',
    'reliable wifi Kigali',
    'power backup cafes Kigali',
    'Workfrom Kigali',
    'freelance work in rwanda',
  ],
  authors: [{ name: 'Workfrom Kigali', url: BASE_URL }],
  robots: { index: true, follow: true },
  metadataBase: new URL(BASE_URL),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Workfrom Kigali — Reliable Work Spots in Rwanda',
    description:
      'Discover verified work-friendly places in Kigali with strong WiFi, reliable power, and comfortable seating.',
    type: 'website',
    url: BASE_URL,
    siteName: 'Workfrom Kigali',
    locale: 'en_US',
    images: [
      {
        url: '/images/brand/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Workfrom Kigali — remote work spots directory',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Workfrom Kigali',
    description: 'Find reliable remote work spots in Kigali, Rwanda.',
    images: ['/images/brand/og-image.png'],
  },
  icons: {
    icon: '/images/brand/favicon.svg',
    apple: '/images/brand/favicon.svg',
  },
  manifest: '/manifest.json',
  verification: {
    // Value from env so it's not hardcoded and version-controlled
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  other: {
    'geo.region': 'RW-01',
    'geo.placename': 'Kigali, Rwanda',
    'geo.position': '-1.9441;30.0619',
    ICBM: '-1.9441, 30.0619',
    'google-adsense-account': 'ca-pub-6148892242547936',
  },
};

export const viewport: Viewport = {
  themeColor: '#101211',
  width: 'device-width',
  initialScale: 1,
};

// Global Website + Organization JSON-LD (on every page)
function SiteJsonLd() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': `${BASE_URL}/#website`,
            name: 'Workfrom Kigali',
            url: BASE_URL,
            description:
              'The definitive guide to work-friendly cafes, coworking spaces, and remote work spots in Kigali, Rwanda.',
            inLanguage: 'en',
            potentialAction: {
              '@type': 'SearchAction',
              target: {
                '@type': 'EntryPoint',
                urlTemplate: `${BASE_URL}/spots?q={search_term_string}`,
              },
              'query-input': 'required name=search_term_string',
            },
            publisher: {
              '@type': 'Organization',
              '@id': `${BASE_URL}/#organization`,
              name: 'Workfrom Kigali',
              url: BASE_URL,
              logo: {
                '@type': 'ImageObject',
                url: `${BASE_URL}/images/brand/logo.svg`,
              },
              contactPoint: {
                '@type': 'ContactPoint',
                email: 'hello@workfrom.rw',
                telephone: '+250788812345',
                contactType: 'customer support',
                areaServed: 'RW',
                availableLanguage: 'English',
              },
              areaServed: {
                '@type': 'City',
                name: 'Kigali',
                containedInPlace: {
                  '@type': 'Country',
                  name: 'Rwanda',
                },
              },
            },
          }),
        }}
      />
    </>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={bricolage.variable}>
      <head>
        <SiteJsonLd />
      </head>
      <body>
        {/* GeolocationProvider: single geolocation context for entire app */}
        <GeolocationProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </GeolocationProvider>

        <Analytics />

        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}

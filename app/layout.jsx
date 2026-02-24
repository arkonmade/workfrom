import { Bricolage_Grotesque } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

export const metadata = {
  title: "Workfrom Kigali - Best Cafes & Work-Friendly Spots in Rwanda",
  description:
    "Find reliable work-friendly cafes, coworking spaces, libraries, and remote work spots in Kigali, Rwanda. Verified WiFi, power reliability, cost, and distance.",
  keywords:
    "Workfrom Kigali, work friendly cafes Kigali, remote work Rwanda, coworking Kigali, best wifi cafes Kigali, digital nomad Rwanda, study spots Kigali, laptop friendly cafes Rwanda, reliable wifi Kigali, power backup cafes Kigali",
  authors: [{ name: "Workfrom Kigali" }],
  robots: "index, follow",
  metadataBase: new URL("https://workfrom.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Workfrom Kigali - Reliable Work Spots in Rwanda",
    description:
      "Discover verified work-friendly places in Kigali with strong WiFi, reliable power, and comfortable seating.",
    type: "website",
    url: "https://workfrom.vercel.app/",
    images: [
      {
        url: "/images/brand/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Workfrom Kigali",
    description:
      "Find reliable remote work spots in Kigali and across Rwanda.",
  },
  icons: {
    icon: "/images/brand/favicon.ico",
    apple: "/images/brand/favicon.svg",
  },
  manifest: "/manifest.json",
  verification: {
    google: "qMgTE7D5CftPGK4IqIbLrtoj-v1p2nBx0rv2vJnV348",
  },
  other: {
    "geo.region": "RW-01",
    "geo.placename": "Kigali",
    "geo.position": "-1.9441;30.0619",
    ICBM: "-1.9441, 30.0619",
    "google-adsense-account": "ca-pub-6148892242547936",
  },
};

export const viewport = {
  themeColor: "#111827",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={bricolage.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Workfrom Kigali",
              url: "https://workfrom.vercel.app",
              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://workfrom.vercel.app/spots?query={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Workfrom Kigali",
              url: "https://workfrom.vercel.app",
              logo: "https://workfrom.vercel.app/images/brand/favicon.svg",
              areaServed: {
                "@type": "Place",
                name: "Kigali, Rwanda",
              },
            }),
          }}
        />
      </head>
      <body style={{ fontFamily: "var(--font-bricolage), sans-serif" }}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-2JVK7EFBFQ"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-2JVK7EFBFQ');
          `}
        </Script>
      </body>
    </html>
  );
}

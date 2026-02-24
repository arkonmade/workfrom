export const metadata = {
  title: "All Spots - Workfrom Kigali",
  description:
    "Browse all verified work-friendly cafes, coworking spaces, libraries, and remote work spots in Kigali, Rwanda. Compare WiFi quality, power reliability, and distance.",
  openGraph: {
    title: "All Spots - Workfrom Kigali",
    description:
      "Browse verified remote work spots in Kigali with interactive map.",
    type: "website",
    url: "https://workfrom.vercel.app/spots",
    images: [{ url: "/images/brand/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "All Spots - Workfrom Kigali",
    description:
      "Browse verified remote work spots in Kigali with interactive map.",
  },
};

export default function SpotsLayout({ children }) {
  return children;
}

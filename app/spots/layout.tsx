// app/spots/layout.tsx
// Spots section layout — applies SEO metadata to all /spots/* routes.
// CHANGES: TypeScript, richer metadata targeting high-intent queries.

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Work-Friendly Spots in Kigali, Rwanda',
  description:
    'Browse all verified cafes, coworking spaces, libraries, and remote work spots in Kigali. Filter by WiFi quality, power reliability, noise level, and distance.',
  keywords: [
    'work spots Kigali',
    'remote work Kigali',
    'cafes with wifi Kigali',
    'coworking spaces Rwanda',
    'quiet places to work Kigali',
    'laptop friendly restaurants Kigali',
    'reliable power cafes Kigali',
    'digital nomad Kigali',
  ],
  alternates: {
    canonical: '/spots',
  },
  openGraph: {
    title: 'All Work-Friendly Spots in Kigali — Workfrom',
    description:
      'Discover curated cafes, coworking spaces, and libraries in Kigali with strong WiFi, reliable power, and space to focus.',
    type: 'website',
    url: '/spots',
  },
};

export default function SpotsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

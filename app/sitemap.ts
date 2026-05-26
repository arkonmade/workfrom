// app/sitemap.ts
// BUG-FIX BUG-01: Replaces public/sitemap.xml which listed spots_v1 slugs
// (non-existent pages). This generates the sitemap from the actual live data.
//
// Phase 2: Replace `spots` import with DB query (getSpots from lib/db/queries).

import type { MetadataRoute } from 'next';
import { spots } from '@/lib/data';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://workfrom.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  // Static pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      priority: 1.0,
      changeFrequency: 'daily',
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/spots`,
      priority: 0.9,
      changeFrequency: 'daily',
      lastModified: new Date(),
    },
    {
      url: `${BASE_URL}/submit`,
      priority: 0.5,
      changeFrequency: 'monthly',
    },
  ];

  // Dynamic spot pages — only published (all in Phase 1)
  const spotRoutes: MetadataRoute.Sitemap = spots.map((spot) => ({
    url: `${BASE_URL}/spot/${spot.slug}`,
    lastModified: new Date(spot.created_at),
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  }));

  return [...staticRoutes, ...spotRoutes];
}

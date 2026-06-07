// // app/spots/page.supabase.tsx
// // Phase 2 drop-in: rename this to page.tsx once Supabase is configured.
// // Fetches from Supabase spot_summaries view instead of static lib/data.ts

// import type { Metadata } from 'next';
// import { getPublishedSpots } from '@/lib/db/spots-queries';
// import { SpotsClient } from './SpotsClient';

// export const revalidate = 3600;

// export const metadata: Metadata = {
//   title: 'Work-Friendly Spots in Kigali, Rwanda',
//   description: 'Browse verified cafes, coworking spaces, libraries in Kigali. Filter by WiFi, power, noise, cost.',
//   alternates: { canonical: '/spots' },
// };

// interface PageProps {
//   searchParams: Promise<{ type?: string; wifi?: string; power?: string; noise?: string; price?: string; sort?: string; }>;
// }

// export default async function SpotsPage({ searchParams }: PageProps) {
//   const p = await searchParams;

//   const { spots } = await getPublishedSpots({
//     type: p.type, wifi: p.wifi, power: p.power,
//     noise: p.noise, price: p.price,
//     sort: (p.sort as any) ?? 'work_score',
//     limit: 100,
//   });

//   // Adapt Supabase row → Spot type used by components
//   const adapted = spots.map((s: any) => ({
//     id: s.id, slug: s.slug, name: s.name, type: s.type,
//     teaser: s.teaser, description: s.teaser,
//     featured: s.featured, isVerified: s.is_verified,
//     best_time: s.best_time ?? '',
//     location: { area: s.area, address: s.address, city: s.city, latitude: s.latitude, longitude: s.longitude },
//     workEnvironment: { wifi_quality: s.wifi_quality, power_reliability: s.power_reliability, noise_level: s.noise_level, seating_comfort: s.seating_comfort ?? 'good', work_friendly_hours: true },
//     cost: { price_range: s.price_range, min_spend: s.min_spend ?? null, entry: s.entry_fee ?? null },
//     amenities: { air_conditioning: s.has_ac ?? false, parking: s.has_parking ?? false, security: s.has_security ?? false, food_available: s.has_food ?? false, outdoor_seating: s.has_outdoor_seating ?? false, coffee_quality: s.coffee_quality ?? null },
//     reviews: { total: s.review_count ?? 0, avg_rating: Number(s.avg_rating ?? 0) },
//     gallery: s.gallery ?? [],
//     contact: {}, socials: {},
//     work_score: s.work_score ?? 0,
//     created_at: s.published_at ?? '',
//   }));

//   return <SpotsClient initialSpots={adapted as any} />;
// }

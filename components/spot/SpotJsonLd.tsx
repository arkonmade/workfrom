// components/spot/SpotJsonLd.tsx
// Schema.org JSON-LD for individual spot pages.
// Consumed by Google, Bing, AI crawlers (GPTBot, ClaudeBot, PerplexityBot).
// This is the primary entity definition for each spot.

import type { Spot } from '@/types/spot';

const SCHEMA_TYPE_MAP: Record<string, string> = {
  cafe: 'CafeOrCoffeeShop',
  coworking: 'LocalBusiness',
  library: 'Library',
  restaurant: 'Restaurant',
  hotel: 'Hotel',
  bar: 'BarOrPub',
  public_space: 'Park',
  other: 'LocalBusiness',
};

const WIFI_LABEL_MAP: Record<string, string> = {
  excellent: 'High-speed WiFi (50+ Mbps)',
  good: 'High-speed WiFi (20–50 Mbps)',
  fair: 'Standard WiFi (5–20 Mbps)',
  poor: 'Basic WiFi (<5 Mbps)',
  none: 'No WiFi',
};

const PRICE_RANGE_MAP: Record<string, string> = {
  free: 'Free',
  '$': 'RWF',
  '$$': 'RWF RWF',
  '$$$': 'RWF RWF RWF',
};

interface SpotJsonLdProps {
  spot: Spot;
  baseUrl: string;
}

export function SpotJsonLd({ spot, baseUrl }: SpotJsonLdProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': SCHEMA_TYPE_MAP[spot.type] ?? 'LocalBusiness',
    '@id': `${baseUrl}/spot/${spot.slug}`,
    name: spot.name,
    description: spot.description,
    url: `${baseUrl}/spot/${spot.slug}`,
    image: spot.gallery,
    telephone: spot.contact?.phone ?? undefined,
    email: spot.contact?.email ?? undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: spot.location.address,
      addressLocality: spot.location.city,
      addressRegion: 'Kigali',
      addressCountry: 'RW',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: spot.location.latitude,
      longitude: spot.location.longitude,
    },
    hasMap: `https://maps.google.com/maps?q=${spot.location.latitude},${spot.location.longitude}`,
    priceRange: PRICE_RANGE_MAP[spot.cost.price_range] ?? undefined,
    amenityFeature: [
      {
        '@type': 'LocationFeatureSpecification',
        name: 'WiFi',
        value: spot.workEnvironment.wifi_quality !== 'none',
        description: WIFI_LABEL_MAP[spot.workEnvironment.wifi_quality],
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Power Outlets',
        value: spot.workEnvironment.power_reliability !== 'unreliable',
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Air Conditioning',
        value: spot.amenities.air_conditioning ?? false,
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Parking',
        value: spot.amenities.parking ?? false,
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Food Available',
        value: spot.amenities.food_available ?? false,
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Outdoor Seating',
        value: spot.amenities.outdoor_seating ?? false,
      },
    ],
    ...(spot.reviews.total > 0 && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: spot.reviews.avg_rating.toFixed(1),
        reviewCount: spot.reviews.total,
        bestRating: '5',
        worstRating: '1',
      },
    }),
    ...(spot.socials?.website && {
      sameAs: [spot.socials.website],
    }),
    isAccessibleForFree: spot.cost.entry?.toLowerCase() === 'free' || !spot.cost.min_spend,
    keywords: [
      'remote work',
      'work from cafe',
      'wifi kigali',
      spot.type,
      spot.location.area,
      spot.location.city,
      'Rwanda',
    ].join(', '),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

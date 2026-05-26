// types/spot.ts
// Single source of truth for the Spot data shape.
// Phase 1: mirrors lib/data.js structure with full type safety.
// Phase 2: will be generated from Prisma schema.

export type SpotType =
  | 'cafe'
  | 'coworking'
  | 'library'
  | 'restaurant'
  | 'hotel'
  | 'bar'
  | 'public_space'
  | 'other';

export type WifiQuality = 'excellent' | 'good' | 'fair' | 'poor' | 'none';
export type PowerReliability = 'always' | 'mostly' | 'limited' | 'unreliable';
export type NoiseLevel = 'quiet' | 'moderate' | 'loud';
export type SeatingComfort = 'excellent' | 'good' | 'basic' | 'poor';
export type PriceRange = 'free' | '$' | '$$' | '$$$';

export interface SpotLocation {
  area: string;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
}

export interface SpotWorkEnvironment {
  wifi_quality: WifiQuality;
  power_reliability: PowerReliability;
  noise_level: NoiseLevel;
  seating_comfort: SeatingComfort;
  work_friendly_hours: boolean;
}

export interface SpotCost {
  price_range: PriceRange;
  min_spend?: number | null;
  entry?: string | null;
}

export interface SpotAmenities {
  air_conditioning?: boolean;
  parking?: boolean;
  security?: boolean;
  food_available?: boolean;
  coffee_quality?: string | null;
  outdoor_seating?: boolean;
}

export interface SpotContact {
  phone?: string;
  email?: string;
}

export interface SpotSocials {
  instagram?: string;
  facebook?: string;
  twitter?: string;
  tiktok?: string;
  website?: string;
}

export interface SpotReviews {
  total: number;
  avg_rating: number;
}

export interface Spot {
  id: string;
  featured: boolean;
  name: string;
  slug: string;
  type: SpotType;
  description: string;
  teaser: string;
  location: SpotLocation;
  workEnvironment: SpotWorkEnvironment;
  cost: SpotCost;
  best_time: string;
  amenities: SpotAmenities;
  reviews: SpotReviews;
  gallery: string[];
  contact: SpotContact;
  socials: SpotSocials;
  work_score: number;
  isVerified: boolean;
  created_at: string;
}

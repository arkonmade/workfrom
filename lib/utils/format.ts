// lib/utils/format.ts
// Human-readable label functions for spot enum-like values.

import type { SpotType, WifiQuality, PowerReliability, NoiseLevel } from '@/types/spot';

export const SPOT_TYPE_LABELS: Record<SpotType, string> = {
  cafe: 'Café',
  coworking: 'Coworking Space',
  library: 'Library',
  restaurant: 'Restaurant',
  hotel: 'Hotel',
  bar: 'Bar',
  public_space: 'Public Space',
  other: 'Other',
};

export const WIFI_LABELS: Record<WifiQuality, string> = {
  excellent: 'Excellent (50+ Mbps)',
  good: 'Good (20–50 Mbps)',
  fair: 'Fair (5–20 Mbps)',
  poor: 'Poor (<5 Mbps)',
  none: 'No WiFi',
};

export const POWER_LABELS: Record<PowerReliability, string> = {
  always: 'Always on (generator backup)',
  mostly: 'Mostly reliable',
  limited: 'Limited outlets',
  unreliable: 'Unreliable',
};

export const NOISE_LABELS: Record<NoiseLevel, string> = {
  quiet: 'Quiet',
  moderate: 'Moderate',
  loud: 'Loud',
};

/**
 * Returns a short cost label from a spot's cost object.
 * "Free" if entry is free and min_spend is 0/null,
 * otherwise shows the RWF amount.
 */
export function formatCostLabel(cost: {
  price_range?: string | null;
  min_spend?: number | null;
  entry?: string | null;
}): string {
  if (cost.entry?.toLowerCase() === 'free' || !cost.min_spend) {
    return 'Free entry';
  }
  return `${cost.min_spend.toLocaleString()} RWF min`;
}

/**
 * Returns the colour class for a work score badge.
 */
export function workScoreClass(score: number): 'excellent' | 'good' | 'fair' | 'poor' {
  if (score >= 85) return 'excellent';
  if (score >= 70) return 'good';
  if (score >= 55) return 'fair';
  return 'poor';
}

// lib/utils/social.ts
// Normalizes all social link inputs to full URLs.
// Fixes BUG-04: instagram "@handle" vs "https://..." mixed formats
// producing "https://instagram.com/https://instagram.com/..." on the spot page.

const PLATFORM_BASE_URLS = {
  instagram: 'https://instagram.com/',
  facebook: 'https://facebook.com/',
  twitter: 'https://twitter.com/',
  tiktok: 'https://tiktok.com/@',
} as const;

type SocialPlatform = keyof typeof PLATFORM_BASE_URLS;

/**
 * Normalize any social input to a full HTTPS URL.
 *
 * Handles all three formats:
 *   "@questioncoffee"              → "https://instagram.com/questioncoffee"
 *   "questioncoffee"               → "https://instagram.com/questioncoffee"
 *   "https://instagram.com/handle" → "https://instagram.com/handle" (passthrough)
 */
export function normalizeSocialUrl(
  platform: SocialPlatform,
  value: string
): string {
  const trimmed = value.trim();
  if (!trimmed) return '';

  // Already a full URL — return as-is
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }

  // Strip leading @ and prepend base
  const handle = trimmed.replace(/^@/, '');
  return `${PLATFORM_BASE_URLS[platform]}${handle}`;
}

export interface SpotSocialsInput {
  instagram?: string | null;
  facebook?: string | null;
  twitter?: string | null;
  tiktok?: string | null;
  website?: string | null;
}

/**
 * Normalizes all social fields on a spot object.
 * Safe to call even if socials is an empty object or has null values.
 */
export function normalizeSpotSocials(socials: SpotSocialsInput) {
  return {
    instagram: socials.instagram
      ? normalizeSocialUrl('instagram', socials.instagram)
      : null,
    facebook: socials.facebook
      ? normalizeSocialUrl('facebook', socials.facebook)
      : null,
    twitter: socials.twitter
      ? normalizeSocialUrl('twitter', socials.twitter)
      : null,
    tiktok: socials.tiktok
      ? normalizeSocialUrl('tiktok', socials.tiktok)
      : null,
    website: socials.website ?? null,
  };
}

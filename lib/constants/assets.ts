// lib/constants/assets.ts
// Centralized brand and image asset paths.
// Moved from lib/data.js so components don't import from the data layer for static paths.

export const ASSETS = {
  brand: {
    icon: '/images/brand/icon.svg',
    logo: '/images/brand/logo.svg',
    logoWhite: '/images/brand/logow.svg',
    ogImage: '/images/brand/og-image.png',
    favicon: '/images/brand/favicon.ico',
  },
  bg: {
    // Use open.jpg (93KB) — NOT open.png (1.1MB). BUG-FIX: AC-13.
    hero: '/images/bg/open.jpg',
    placeholder: '/images/bg/placeholder.jpeg',
  },
  map: {
    markerIcon: '/images/map/marker-icon.png',
    markerIcon2x: '/images/map/marker-icon-2x.png',
    markerIconActive: '/images/map/marker-icon-active.png',
    markerShadow: '/images/map/marker-shadow.png',
  },
} as const;

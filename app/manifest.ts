// app/manifest.ts
// Dynamic PWA manifest generation.
// Replaces public/manifest.json.
//
// FIXES:
// - "image/ico" → "image/x-icon" (correct MIME type)
// - "image/svg" → "image/svg+xml" (correct MIME type)
// - Added proper 192x192 and 512x512 sizes (requires creating those icons)

import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Workfrom Kigali',
    short_name: 'Workfrom',
    description: 'Find work-friendly cafes and coworking spaces in Kigali, Rwanda.',
    start_url: '/',
    display: 'standalone',
    background_color: '#101211',
    theme_color: '#101211',
    orientation: 'portrait-primary',
    scope: '/',
    lang: 'en',
    icons: [
      {
        src: '/images/brand/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',      // FIX: was "image/ico"
      },
      {
        src: '/images/brand/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',     // FIX: was "image/svg"
        purpose: 'any',
      },
      {
        // TODO: Create this 192x192 PNG icon for proper PWA install support
        src: '/images/brand/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        // TODO: Create this 512x512 PNG icon for splash screen
        src: '/images/brand/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
    categories: ['productivity', 'travel', 'lifestyle'],
    shortcuts: [
      {
        name: 'Browse Spots',
        short_name: 'Spots',
        description: 'See all work-friendly spots in Kigali',
        url: '/spots',
        icons: [{ src: '/images/brand/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
      },
    ],
  };
}

// next.config.ts
// Replaces next.config.mjs
// CHANGES:
// - TypeScript
// - Security headers added (CSP, X-Frame-Options, etc.)
// - silenceDeprecations kept for SCSS (still needed for sass@1.x)
// - Image remote patterns preserved

import type { NextConfig } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://workfrom.vercel.app';

const securityHeaders = [
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(self)',
  },
  {
    // Allow geolocation from self only; block framing; allow GA/AdSense scripts
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://pagead2.googlesyndication.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://unpkg.com",
      "img-src 'self' data: blob: https://res.cloudinary.com https://lh3.googleusercontent.com https://*.tile.openstreetmap.org https://unpkg.com",
      "font-src 'self' https://fonts.gstatic.com",
      "frame-src https://maps.google.com https://www.google.com",
      "connect-src 'self' https://vitals.vercel-insights.com https://www.google-analytics.com https://*.tile.openstreetmap.org",
      "worker-src 'self' blob:",
    ].join('; '),
  },
];

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/**',
      },
    ],
  },

  sassOptions: {
    silenceDeprecations: ['legacy-js-api'],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },

  // Enable strict mode for React 19 concurrent features
  reactStrictMode: true,

  // Compress output
  compress: true,

  // Disable powered-by header
  poweredByHeader: false,
};

export default nextConfig;

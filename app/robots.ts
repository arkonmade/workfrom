// app/robots.ts
// Dynamic robots.txt generation.
// Replaces public/robots.txt.
// Key addition: explicitly allow AI crawlers by user-agent.

import type { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? 'https://workfrom.vercel.app';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Default: all crawlers get full access to public content
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/api/',
          '/login/',
          '/callback/',
        ],
      },
      // Explicitly allow AI crawlers — these are opt-in, not default
      { userAgent: 'GPTBot',        allow: '/' },
      { userAgent: 'ChatGPT-User',  allow: '/' },
      { userAgent: 'ClaudeBot',     allow: '/' },
      { userAgent: 'Claude-Web',    allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
      { userAgent: 'Googlebot',     allow: '/' },
      { userAgent: 'Bingbot',       allow: '/' },
      { userAgent: 'DuckDuckBot',   allow: '/' },
      { userAgent: 'meta-externalagent', allow: '/' },
      { userAgent: 'cohere-ai',     allow: '/' },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}

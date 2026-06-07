// app/spots/page.tsx
// Phase 1: static data from lib/data.ts
// Phase 2: rename page.supabase.tsx → page.tsx for Supabase

import type { Metadata } from 'next';
import { spots } from '@/lib/data';
import { SpotsClient } from './SpotsClient';

export const metadata: Metadata = {
  title: 'Work-Friendly Spots in Kigali, Rwanda',
  description: 'Browse verified cafes, coworking spaces, libraries, and remote work spots in Kigali. Filter by WiFi, power, noise, and distance.',
  alternates: { canonical: '/spots' },
};

export default function SpotsPage() {
  return <SpotsClient initialSpots={spots} />;
}

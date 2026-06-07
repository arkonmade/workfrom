import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { default: 'Work Spots in Kigali — Workfrom', template: '%s — Workfrom Kigali' },
  description: 'Find work-friendly cafes, coworking spaces, and libraries in Kigali, Rwanda.',
  alternates: { canonical: '/spots' },
};

export default function SpotsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

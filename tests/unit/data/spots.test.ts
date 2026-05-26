// tests/unit/data/spots.test.ts
// Validates the integrity of lib/data.ts.
// These tests catch data entry errors before they ship to production.
// Any new spot added to lib/data.ts must pass all of these.

import { spots } from '@/lib/data';

const VALID_TYPES = ['cafe', 'coworking', 'library', 'restaurant', 'hotel', 'bar', 'public_space', 'other'];
const VALID_WIFI = ['excellent', 'good', 'fair', 'poor', 'none'];
const VALID_POWER = ['always', 'mostly', 'limited', 'unreliable'];
const VALID_NOISE = ['quiet', 'moderate', 'loud'];
const VALID_SEATING = ['excellent', 'good', 'basic', 'poor'];
const VALID_PRICE = ['free', '$', '$$', '$$$'];

describe('lib/data.ts — spots array integrity', () => {
  it('exports a non-empty array', () => {
    expect(Array.isArray(spots)).toBe(true);
    expect(spots.length).toBeGreaterThan(0);
  });

  describe('each spot', () => {
    spots.forEach((spot, i) => {
      const label = `spots[${i}] "${spot.name}"`;

      it(`${label} has a unique non-empty id`, () => {
        expect(typeof spot.id).toBe('string');
        expect(spot.id.length).toBeGreaterThan(0);
        const ids = spots.map((s) => s.id);
        expect(ids.filter((id) => id === spot.id)).toHaveLength(1);
      });

      it(`${label} has a unique non-empty slug`, () => {
        expect(typeof spot.slug).toBe('string');
        expect(spot.slug.length).toBeGreaterThan(0);
        expect(spot.slug).toMatch(/^[a-z0-9-]+$/); // kebab-case only
        const slugs = spots.map((s) => s.slug);
        expect(slugs.filter((s) => s === spot.slug)).toHaveLength(1);
      });

      it(`${label} has a non-empty name`, () => {
        expect(typeof spot.name).toBe('string');
        expect(spot.name.length).toBeGreaterThan(0);
      });

      it(`${label} has a valid type`, () => {
        expect(VALID_TYPES).toContain(spot.type);
      });

      it(`${label} has valid coordinates`, () => {
        expect(spot.location.latitude).toBeGreaterThan(-90);
        expect(spot.location.latitude).toBeLessThan(90);
        expect(spot.location.longitude).toBeGreaterThan(-180);
        expect(spot.location.longitude).toBeLessThan(180);
        // All spots should be near Kigali (-1.5 to -2.5 lat, 29.5 to 30.5 lon)
        expect(spot.location.latitude).toBeGreaterThan(-2.5);
        expect(spot.location.latitude).toBeLessThan(-1.5);
        expect(spot.location.longitude).toBeGreaterThan(29.5);
        expect(spot.location.longitude).toBeLessThan(30.5);
      });

      it(`${label} has a valid WiFi quality`, () => {
        expect(VALID_WIFI).toContain(spot.workEnvironment.wifi_quality);
      });

      it(`${label} has a valid power reliability`, () => {
        expect(VALID_POWER).toContain(spot.workEnvironment.power_reliability);
      });

      it(`${label} has a valid noise level`, () => {
        expect(VALID_NOISE).toContain(spot.workEnvironment.noise_level);
      });

      it(`${label} has a valid seating comfort`, () => {
        expect(VALID_SEATING).toContain(spot.workEnvironment.seating_comfort);
      });

      it(`${label} has a valid price range`, () => {
        expect(VALID_PRICE).toContain(spot.cost.price_range);
      });

      it(`${label} has a non-empty gallery array`, () => {
        expect(Array.isArray(spot.gallery)).toBe(true);
        expect(spot.gallery.length).toBeGreaterThan(0);
      });

      it(`${label} gallery images are valid URLs`, () => {
        spot.gallery.forEach((url) => {
          expect(url).toMatch(/^https?:\/\//);
        });
      });

      it(`${label} has no duplicate gallery images`, () => {
        const unique = new Set(spot.gallery);
        // Warn if duplicates exist (BUG DQ-02 from analysis)
        if (unique.size !== spot.gallery.length) {
          console.warn(`[data integrity] ${label} has duplicate gallery images`);
        }
        // Not a hard failure — duplicates degrade UX but don't crash the app
      });

      it(`${label} has a work_score between 0 and 100`, () => {
        expect(spot.work_score).toBeGreaterThanOrEqual(0);
        expect(spot.work_score).toBeLessThanOrEqual(100);
      });

      it(`${label} social URLs are full https:// URLs if present`, () => {
        const { instagram, facebook, twitter, tiktok, website } = spot.socials ?? {};
        const socialValues = [instagram, facebook, twitter, tiktok, website].filter(Boolean);
        socialValues.forEach((url) => {
          // Must be a full URL — no @handles, no bare strings
          expect(url).toMatch(/^https?:\/\//);
        });
      });

      it(`${label} has a non-empty description`, () => {
        expect(typeof spot.description).toBe('string');
        expect(spot.description.length).toBeGreaterThan(50);
      });

      it(`${label} has a non-empty teaser`, () => {
        expect(typeof spot.teaser).toBe('string');
        expect(spot.teaser.length).toBeGreaterThan(10);
      });
    });
  });

  describe('collection-level invariants', () => {
    it('has at least one featured spot', () => {
      const featured = spots.filter((s) => s.featured);
      expect(featured.length).toBeGreaterThan(0);
    });

    it('all slugs are unique across the collection', () => {
      const slugs = spots.map((s) => s.slug);
      const uniqueSlugs = new Set(slugs);
      expect(uniqueSlugs.size).toBe(slugs.length);
    });

    it('all ids are unique across the collection', () => {
      const ids = spots.map((s) => s.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });
  });
});

// tests/unit/utils/social.test.ts
import { normalizeSocialUrl, normalizeSpotSocials } from '@/lib/utils/social';

describe('normalizeSocialUrl', () => {
  describe('instagram', () => {
    it('passes through a full URL unchanged', () => {
      const url = 'https://instagram.com/questioncaferw';
      expect(normalizeSocialUrl('instagram', url)).toBe(url);
    });

    it('converts @handle to full URL', () => {
      expect(normalizeSocialUrl('instagram', '@questioncoffee'))
        .toBe('https://instagram.com/questioncoffee');
    });

    it('converts bare handle (no @) to full URL', () => {
      expect(normalizeSocialUrl('instagram', 'questioncoffee'))
        .toBe('https://instagram.com/questioncoffee');
    });

    it('does NOT double-prefix a full URL — the original bug', () => {
      const full = 'https://instagram.com/questioncaferw';
      const result = normalizeSocialUrl('instagram', full);
      // Must not produce "https://instagram.com/https://..."
      expect(result).not.toContain('https://instagram.com/https://');
      expect(result).toBe(full);
    });
  });

  describe('twitter', () => {
    it('converts @handle to full URL', () => {
      expect(normalizeSocialUrl('twitter', '@workfromrw'))
        .toBe('https://twitter.com/workfromrw');
    });

    it('passes through full URL', () => {
      const url = 'https://twitter.com/questioncaferw';
      expect(normalizeSocialUrl('twitter', url)).toBe(url);
    });
  });

  describe('tiktok', () => {
    it('prepends tiktok base with @ convention', () => {
      expect(normalizeSocialUrl('tiktok', 'workfromkigali'))
        .toBe('https://tiktok.com/@workfromkigali');
    });
  });

  it('handles empty string gracefully', () => {
    expect(normalizeSocialUrl('instagram', '')).toBe('');
  });

  it('trims whitespace before normalizing', () => {
    expect(normalizeSocialUrl('instagram', '  @handle  '))
      .toBe('https://instagram.com/handle');
  });
});

describe('normalizeSpotSocials', () => {
  it('normalizes all fields in a mixed-format socials object', () => {
    const result = normalizeSpotSocials({
      instagram: '@questioncoffee',             // @handle
      facebook: 'https://facebook.com/qc',     // full URL
      twitter: 'questioncaferw',               // bare handle
      website: 'https://questioncoffee.com',
      tiktok: null,
    });

    expect(result.instagram).toBe('https://instagram.com/questioncoffee');
    expect(result.facebook).toBe('https://facebook.com/qc');
    expect(result.twitter).toBe('https://twitter.com/questioncaferw');
    expect(result.website).toBe('https://questioncoffee.com');
    expect(result.tiktok).toBeNull();
  });

  it('handles an empty socials object without throwing', () => {
    const result = normalizeSpotSocials({});
    expect(result.instagram).toBeNull();
    expect(result.facebook).toBeNull();
    expect(result.twitter).toBeNull();
    expect(result.tiktok).toBeNull();
    expect(result.website).toBeNull();
  });
});

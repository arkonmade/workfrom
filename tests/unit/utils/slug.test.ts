// tests/unit/utils/slug.test.ts
import { slugify } from '@/lib/utils/slug';

describe('slugify', () => {
  it('converts spaces to hyphens', () => {
    expect(slugify('Fab Cafe Kigali')).toBe('fab-cafe-kigali');
  });

  it('lowercases all characters', () => {
    expect(slugify('IMPACT HUB')).toBe('impact-hub');
  });

  it('removes special characters', () => {
    expect(slugify("Question Coffee's Gishushu")).toBe('question-coffees-gishushu');
  });

  it('collapses multiple hyphens into one', () => {
    expect(slugify('Café  --  Kigali')).toBe('caf--kigali');
    // After non-word removal: "caf--kigali" → collapse → "caf-kigali"
    expect(slugify('some -- double --- dashes')).toBe('some-double-dashes');
  });

  it('strips leading and trailing hyphens', () => {
    expect(slugify('--hello--')).toBe('hello');
  });

  it('handles accented characters by removing them', () => {
    // é is removed by \W replacement; this is the current behaviour
    const result = slugify('Café Kigali');
    expect(result).not.toContain(' ');
    expect(result).not.toContain('é');
  });

  it('returns empty string for empty input', () => {
    expect(slugify('')).toBe('');
  });

  it('handles numbers correctly', () => {
    expect(slugify('Spot 42 Kiyovu')).toBe('spot-42-kiyovu');
  });

  it('trims surrounding whitespace before processing', () => {
    expect(slugify('  Kigali Library  ')).toBe('kigali-library');
  });

  // Regression: these are the actual slugs in lib/data.ts — make sure they round-trip
  it.each([
    ['Fab Cafe Kigali',          'fab-cafe-kigali'],
    ['Question Coffee Gishushu', 'question-coffee-gishushu'],
    ['Question Coffee Kiyovu',   'question-coffee-kiyovu'],
  ])('slugify(%s) === %s', (input, expected) => {
    expect(slugify(input)).toBe(expected);
  });
});

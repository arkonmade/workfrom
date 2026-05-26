// tests/unit/utils/geo.test.ts
import { getDistanceKm, formatDistance } from '@/lib/utils/geo';

describe('getDistanceKm', () => {
  it('returns 0 for identical coordinates', () => {
    const d = getDistanceKm(-1.9441, 30.0619, -1.9441, 30.0619);
    expect(d).toBeCloseTo(0, 5);
  });

  it('calculates distance between two Kigali spots correctly', () => {
    // Fab Cafe (Kacyiru) to Kigali Public Library (~6.5 km)
    const fabCafe  = { lat: -1.939463836687829, lon: 30.088147974487235 };
    const library  = { lat: -1.9347655366776944, lon: 30.076073674487237 };
    const distance = getDistanceKm(fabCafe.lat, fabCafe.lon, library.lat, library.lon);

    // Should be roughly 1.5 km
    expect(distance).toBeGreaterThan(0.5);
    expect(distance).toBeLessThan(3.0);
  });

  it('is symmetric — distance A→B equals B→A', () => {
    const d1 = getDistanceKm(-1.9441, 30.0619, -1.955, 30.1067);
    const d2 = getDistanceKm(-1.955, 30.1067, -1.9441, 30.0619);
    expect(d1).toBeCloseTo(d2, 6);
  });

  it('returns a positive value for distinct points', () => {
    const d = getDistanceKm(-1.9441, 30.0619, -1.955, 30.1067);
    expect(d).toBeGreaterThan(0);
  });

  it('handles antipodal points without NaN', () => {
    const d = getDistanceKm(0, 0, 0, 180);
    expect(isNaN(d)).toBe(false);
    expect(d).toBeGreaterThan(0);
  });
});

describe('formatDistance', () => {
  it('formats sub-kilometre distances in metres', () => {
    expect(formatDistance(0.5)).toBe('500 m');
    expect(formatDistance(0.35)).toBe('350 m');
    expect(formatDistance(0.999)).toBe('999 m');
  });

  it('formats kilometre distances with one decimal place', () => {
    expect(formatDistance(1.0)).toBe('1.0 km');
    expect(formatDistance(2.567)).toBe('2.6 km');
    expect(formatDistance(10)).toBe('10.0 km');
  });

  it('shows 0 m for zero distance', () => {
    expect(formatDistance(0)).toBe('0 m');
  });
});

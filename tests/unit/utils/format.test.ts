// tests/unit/utils/format.test.ts
import {
  SPOT_TYPE_LABELS,
  WIFI_LABELS,
  POWER_LABELS,
  NOISE_LABELS,
  formatCostLabel,
  workScoreClass,
} from '@/lib/utils/format';

describe('SPOT_TYPE_LABELS', () => {
  it('has a label for every SpotType value', () => {
    const types = ['cafe', 'coworking', 'library', 'restaurant', 'hotel', 'bar', 'public_space', 'other'] as const;
    types.forEach((t) => {
      expect(SPOT_TYPE_LABELS[t]).toBeTruthy();
    });
  });

  it('returns human-readable labels', () => {
    expect(SPOT_TYPE_LABELS['cafe']).toBe('Café');
    expect(SPOT_TYPE_LABELS['coworking']).toBe('Coworking Space');
    expect(SPOT_TYPE_LABELS['library']).toBe('Library');
  });
});

describe('formatCostLabel', () => {
  it('returns "Free entry" when entry is "Free"', () => {
    expect(formatCostLabel({ entry: 'Free', price_range: '$', min_spend: null }))
      .toBe('Free entry');
  });

  it('returns "Free entry" when min_spend is 0', () => {
    expect(formatCostLabel({ price_range: '$', min_spend: 0 }))
      .toBe('Free entry');
  });

  it('returns "Free entry" when min_spend is null', () => {
    expect(formatCostLabel({ price_range: '$$', min_spend: null }))
      .toBe('Free entry');
  });

  it('formats min_spend with locale number and RWF suffix', () => {
    expect(formatCostLabel({ price_range: '$$', min_spend: 2000 }))
      .toBe('2,000 RWF min');
  });

  it('formats large min_spend correctly', () => {
    expect(formatCostLabel({ price_range: '$$$', min_spend: 10000 }))
      .toBe('10,000 RWF min');
  });
});

describe('workScoreClass', () => {
  it('returns "excellent" for score >= 85', () => {
    expect(workScoreClass(85)).toBe('excellent');
    expect(workScoreClass(100)).toBe('excellent');
  });

  it('returns "good" for 70 <= score < 85', () => {
    expect(workScoreClass(70)).toBe('good');
    expect(workScoreClass(84)).toBe('good');
  });

  it('returns "fair" for 55 <= score < 70', () => {
    expect(workScoreClass(55)).toBe('fair');
    expect(workScoreClass(69)).toBe('fair');
  });

  it('returns "poor" for score < 55', () => {
    expect(workScoreClass(0)).toBe('poor');
    expect(workScoreClass(54)).toBe('poor');
  });

  // Spot-specific regression tests
  it.each([
    [89, 'excellent'], // Question Coffee Gishushu
    [88, 'excellent'], // Question Coffee Kiyovu
    [85, 'excellent'], // Kigali Public Library
    [78, 'good'],      // Fab Cafe Kigali
  ])('workScoreClass(%i) === "%s"', (score, expected) => {
    expect(workScoreClass(score)).toBe(expected);
  });
});

describe('label completeness', () => {
  it('WIFI_LABELS covers all WifiQuality values', () => {
    const values = ['excellent', 'good', 'fair', 'poor', 'none'] as const;
    values.forEach((v) => expect(WIFI_LABELS[v]).toBeTruthy());
  });

  it('POWER_LABELS covers all PowerReliability values', () => {
    const values = ['always', 'mostly', 'limited', 'unreliable'] as const;
    values.forEach((v) => expect(POWER_LABELS[v]).toBeTruthy());
  });

  it('NOISE_LABELS covers all NoiseLevel values', () => {
    const values = ['quiet', 'moderate', 'loud'] as const;
    values.forEach((v) => expect(NOISE_LABELS[v]).toBeTruthy());
  });
});

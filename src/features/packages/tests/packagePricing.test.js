import { describe, expect, it } from 'vitest';
import { calculateSalePrice } from '../utils/packagePricing';

describe('calculateSalePrice', () => {
  it('applies a percentage discount', () => {
    expect(calculateSalePrice({ originalPrice: 10000, discountPercentage: 20 })).toBe(
      8000,
    );
  });

  it('returns the original price when discount is zero', () => {
    expect(calculateSalePrice({ originalPrice: 10000, discountPercentage: 0 })).toBe(
      10000,
    );
  });

  it('rejects invalid discount values', () => {
    expect(() =>
      calculateSalePrice({ originalPrice: 10000, discountPercentage: 120 }),
    ).toThrow();
  });
});

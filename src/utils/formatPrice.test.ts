import { describe, it, expect } from 'vitest';
import { formatPrice } from './formatPrice';

describe('formatPrice', () => {
  it('converts pence to pounds', () => {
    expect(formatPrice(110)).toBe('£1.10');
  });

  it('works for zero', () => {
    expect(formatPrice(0)).toBe('£0.00');
  });

  it('works for less than a pound', () => {
    expect(formatPrice(50)).toBe('£0.50');
  });
});
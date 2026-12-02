import { describe, expect, it } from 'vitest';
import { createItem, lineDiscountType } from './types';

describe('invoice-line discount defaults (#1224)', () => {
  it('starts a new line with a percentage discount while leaving its value blank', () => {
    expect(createItem(1)).toMatchObject({
      discount_type: 'percentage',
      discount_value: '',
    });
  });

  it('shows the percentage control for older lines with no stored type', () => {
    expect(lineDiscountType(null)).toBe('percentage');
    expect(lineDiscountType(undefined)).toBe('percentage');
    expect(lineDiscountType('net')).toBe('net');
    expect(lineDiscountType('unexpected')).toBe('percentage');
  });
});

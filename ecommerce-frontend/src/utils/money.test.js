import {describe, it , expect} from 'vitest';

import {formatPrice} from './money';

//test suite
describe('formatPrice', () => {

  //unit test
  it('formats 1099 centes to $10.99', () => {
    expect(formatPrice(1099)).toBe('$10.99');
  });

  it('formats pirce to two decimal digits', () => {
    expect(formatPrice(1090)).toBe('$10.90');
    expect(formatPrice(100)).toBe('$1.00');
  });

  it('formats ero values', () => {
    expect(formatPrice(0)).toBe('$0.00');
  });

  it('formats negative values', () => {
    expect(formatPrice(-999)).toBe('$9.99');
    expect(formatPrice(-100)).toBe('$1.00');
  });
})
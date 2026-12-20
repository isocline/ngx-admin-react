import { describe, expect, it } from 'vitest';
import { capitalize, numberWithCommas, plural, round, timing } from './pipes';

describe('ported ngx-admin pipes', () => {
  it('capitalize lowercases the rest and uppercases first char', () => {
    expect(capitalize('hello')).toBe('Hello');
    expect(capitalize('hELLO')).toBe('Hello');
    expect(capitalize('')).toBe('');
  });

  it('plural formats singular and plural labels', () => {
    expect(plural(1, 'item')).toBe('1 item');
    expect(plural(2, 'item')).toBe('2 items');
    expect(plural(0, 'item')).toBe('0 items');
    expect(plural(2, 'person', 'people')).toBe('2 people');
  });

  it('round rounds numbers', () => {
    expect(round(1.4)).toBe(1);
    expect(round(1.5)).toBe(2);
  });

  it('timing formats seconds as mm:ss', () => {
    expect(timing(0)).toBe('0:00');
    expect(timing(65)).toBe('1:05');
    expect(timing(600)).toBe('10:00');
  });

  it('numberWithCommas adds thousand separators', () => {
    expect(numberWithCommas(572900)).toBe('572,900');
    expect(numberWithCommas(6378)).toBe('6,378');
  });
});

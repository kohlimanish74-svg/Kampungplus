import { describe, expect, it } from 'vitest';
import { generateUuid } from './uuid';

describe('generateUuid', () => {
  it('returns a valid UUID string', () => {
    const uuid = generateUuid();

    expect(uuid).toBeTypeOf('string');
    expect(uuid).toHaveLength(36);
    expect(uuid[14]).toBe('4');
    expect(uuid[8]).toBe('-');
    expect(uuid[13]).toBe('-');
    expect(uuid[18]).toBe('-');
    expect(uuid[23]).toBe('-');
  });

  it('produces unique values across multiple calls', () => {
    const values = new Set(Array.from({ length: 20 }, () => generateUuid()));
    expect(values.size).toBe(20);
  });
});

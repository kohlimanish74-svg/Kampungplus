import { describe, expect, it } from 'vitest';
import { optionButtonClasses, toggleSelection } from './ui-utils';

describe('toggleSelection', () => {
  it('adds a value when it is not already selected', () => {
    expect(toggleSelection(['A', 'B'], 'C')).toEqual(['A', 'B', 'C']);
  });

  it('removes a value when it is already selected', () => {
    expect(toggleSelection(['A', 'B'], 'B')).toEqual(['A']);
  });
});

describe('optionButtonClasses', () => {
  it('returns the base class for inactive enabled option', () => {
    expect(optionButtonClasses(false, false)).toBe('option-pill');
  });

  it('returns active class when active', () => {
    expect(optionButtonClasses(true, false)).toBe('option-pill active');
  });

  it('returns disabled class when disabled', () => {
    expect(optionButtonClasses(false, true)).toBe('option-pill disabled');
  });

  it('returns both active and disabled classes when both are true', () => {
    expect(optionButtonClasses(true, true)).toBe('option-pill active disabled');
  });
});

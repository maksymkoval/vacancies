import { describe, expect, it } from 'vitest';
import { parseFilters, serializeFilters } from './filters';

describe('parseFilters', () => {
  it('reads valid params', () => {
    expect(
      parseFilters(new URLSearchParams('q=react&city=2&salaryFrom=30000&remote=1&page=3')),
    ).toEqual({
      q: 'react',
      city: 2,
      salaryFrom: 30000,
      remote: true,
      page: 3,
    });
  });

  it('drops invalid params instead of failing', () => {
    expect(
      parseFilters(new URLSearchParams('q=%20&city=abc&salaryFrom=-5&remote=yes&page=0')),
    ).toEqual({
      q: undefined,
      city: undefined,
      salaryFrom: undefined,
      remote: false,
      page: 1,
    });
  });
});

describe('serializeFilters', () => {
  it('omits defaults and round-trips', () => {
    const filters = { q: 'дизайнер', city: undefined, salaryFrom: 0, remote: true, page: 1 };
    const params = serializeFilters(filters);
    expect(params.toString()).toBe(
      'q=%D0%B4%D0%B8%D0%B7%D0%B0%D0%B9%D0%BD%D0%B5%D1%80&salaryFrom=0&remote=1',
    );
    expect(parseFilters(params)).toEqual(filters);
  });
});

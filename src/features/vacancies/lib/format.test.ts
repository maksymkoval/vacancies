import { describe, expect, it } from 'vitest';
import {
  formatDate,
  formatFoundCount,
  formatLocation,
  formatRelativeDate,
  formatSalary,
} from './format';

const normalizeSpaces = (text: string | null) => text?.replace(/\s/g, ' ');

describe('formatSalary', () => {
  it.each([
    [{ from: 25000, to: 35000 }, '25 000 – 35 000 грн'],
    [{ from: 28000 }, 'від 28 000 грн'],
    [{ to: 30000 }, 'до 30 000 грн'],
    [{}, null],
    [null, null],
  ])('%j → %s', (salary, expected) => {
    expect(normalizeSpaces(formatSalary(salary))).toBe(expected ?? undefined);
  });
});

describe('formatLocation', () => {
  it('joins city and remote', () => {
    expect(formatLocation({ id: 1, name: 'Київ' }, true)).toBe('Київ · Віддалено');
  });
  it('shows remote only when there is no city', () => {
    expect(formatLocation(null, true)).toBe('Віддалено');
  });
  it('returns null when there is nothing to show', () => {
    expect(formatLocation(null, false)).toBeNull();
  });
});

describe('formatRelativeDate', () => {
  const now = new Date('2026-12-09T12:00:00.000Z');
  it.each([
    ['2026-12-09T11:59:30.000Z', 'щойно'],
    ['2026-12-09T10:00:00.000Z', '2 години тому'],
    ['2026-12-09T07:00:00.000Z', '5 годин тому'],
    ['2026-12-08T10:00:00.000Z', 'вчора'],
    ['2026-12-07T10:00:00.000Z', '2 дні тому'],
  ])('%s → %s', (iso, expected) => {
    expect(formatRelativeDate(iso, now)).toBe(expected);
  });
});

describe('formatDate', () => {
  it('prints the date without the "р." suffix', () => {
    expect(formatDate('2026-11-28T11:05:00.000Z')).toBe('28 листопада 2026');
  });
});

describe('formatFoundCount', () => {
  it.each([
    [1, 'Знайдено 1 вакансію'],
    [3, 'Знайдено 3 вакансії'],
    [11, 'Знайдено 11 вакансій'],
    [21, 'Знайдено 21 вакансію'],
    [40, 'Знайдено 40 вакансій'],
  ])('%i', (count, expected) => {
    expect(formatFoundCount(count)).toBe(expected);
  });
});

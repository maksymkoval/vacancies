import type { City, Salary } from '../api/schemas';

const LOCALE = 'uk-UA';
const numberFormat = new Intl.NumberFormat(LOCALE);
const relativeFormat = new Intl.RelativeTimeFormat(LOCALE, { numeric: 'always' });
const dateFormat = new Intl.DateTimeFormat(LOCALE, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
const pluralRules = new Intl.PluralRules(LOCALE);

export const formatSalary = (salary: Salary | null): string | null => {
  const from = salary?.from;
  const to = salary?.to;
  if (from !== undefined && to !== undefined) {
    return `${numberFormat.format(from)} – ${numberFormat.format(to)} грн`;
  }
  if (from !== undefined) return `від ${numberFormat.format(from)} грн`;
  if (to !== undefined) return `до ${numberFormat.format(to)} грн`;
  return null;
};

export const formatLocation = (city: City | null, remote: boolean): string | null => {
  const parts = [city?.name, remote ? 'Віддалено' : undefined].filter(Boolean);
  return parts.length > 0 ? parts.join(' · ') : null;
};

const RELATIVE_UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 365 * 24 * 60 * 60],
  ['month', 30 * 24 * 60 * 60],
  ['week', 7 * 24 * 60 * 60],
  ['day', 24 * 60 * 60],
  ['hour', 60 * 60],
  ['minute', 60],
];

export const formatRelativeDate = (iso: string, now: Date = new Date()): string => {
  const secondsAgo = Math.max(0, (now.getTime() - new Date(iso).getTime()) / 1000);
  for (const [unit, seconds] of RELATIVE_UNITS) {
    if (secondsAgo >= seconds) {
      const value = Math.floor(secondsAgo / seconds);
      return unit === 'day' && value === 1 ? 'вчора' : relativeFormat.format(-value, unit);
    }
  }
  return 'щойно';
};

export const formatDate = (iso: string): string =>
  dateFormat
    .formatToParts(new Date(iso))
    .filter(({ type }) => type === 'day' || type === 'month' || type === 'year')
    .map(({ value }) => value)
    .join(' ');

const VACANCY_WORDS: Partial<Record<Intl.LDMLPluralRule, string>> = {
  one: 'вакансію',
  few: 'вакансії',
  many: 'вакансій',
};

export const formatFoundCount = (count: number): string =>
  `Знайдено ${count} ${VACANCY_WORDS[pluralRules.select(count)] ?? 'вакансії'}`;

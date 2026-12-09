export type PageItem = number | 'gap';

const MAX_VISIBLE = 7;

export const getPageItems = (current: number, total: number): PageItem[] => {
  if (total <= MAX_VISIBLE) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }
  const start = Math.max(2, Math.min(current - 1, total - 4));
  const end = Math.min(total - 1, Math.max(current + 1, 5));
  const middle = Array.from({ length: end - start + 1 }, (_, index) => start + index);
  return [
    1,
    ...(start > 2 ? ['gap' as const] : []),
    ...middle,
    ...(end < total - 1 ? ['gap' as const] : []),
    total,
  ];
};

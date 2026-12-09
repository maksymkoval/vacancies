import { z } from 'zod';

const filtersSchema = z.object({
  q: z.string().trim().min(1).optional().catch(undefined),
  city: z.coerce.number().int().positive().optional().catch(undefined),
  salaryFrom: z.coerce.number().int().nonnegative().optional().catch(undefined),
  remote: z
    .literal('1')
    .optional()
    .transform((value) => value === '1')
    .catch(false),
  page: z.coerce.number().int().positive().catch(1).default(1),
});

export type Filters = z.output<typeof filtersSchema>;

export const parseFilters = (params: URLSearchParams): Filters =>
  filtersSchema.parse(Object.fromEntries(params));

export const serializeFilters = ({ q, city, salaryFrom, remote, page }: Filters) => {
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (city !== undefined) params.set('city', String(city));
  if (salaryFrom !== undefined) params.set('salaryFrom', String(salaryFrom));
  if (remote) params.set('remote', '1');
  if (page > 1) params.set('page', String(page));
  return params;
};

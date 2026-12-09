import type { Vacancy, VacancyPage } from '../features/vacancies/api/schemas';

export const makeVacancy = (overrides: Partial<Vacancy> = {}): Vacancy => ({
  id: 1001,
  title: 'Frontend-розробник (Junior)',
  company: { name: 'Студія Піксель', logo: null },
  city: { id: 1, name: 'Київ' },
  salary: { from: 25000, to: 35000 },
  remote: true,
  tags: ['HTML', 'CSS'],
  description: 'Перший абзац.\nДругий абзац.',
  publishedAt: '2026-12-09T08:00:00.000Z',
  isHot: false,
  isClosed: false,
  isFavorite: false,
  ...overrides,
});

export const makePage = (items: Vacancy[], overrides: Partial<VacancyPage> = {}): VacancyPage => ({
  items,
  total: items.length,
  page: 1,
  pages: 1,
  ...overrides,
});

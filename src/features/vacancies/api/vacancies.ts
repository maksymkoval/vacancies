import { serializeFilters, type Filters } from '../lib/filters';
import { getJson, sendCommand } from '../../../shared/api/client';
import { citiesSchema, vacancyPageSchema, vacancySchema } from './schemas';

export const fetchVacancies = (filters: Filters, signal?: AbortSignal) => {
  const query = serializeFilters(filters).toString();
  return getJson(`/vacancies${query ? `?${query}` : ''}`, vacancyPageSchema, signal);
};

export const fetchVacancy = (id: number, signal?: AbortSignal) =>
  getJson(`/vacancies/${id}`, vacancySchema, signal);

export const fetchCities = (signal?: AbortSignal) => getJson('/cities', citiesSchema, signal);

export const setFavorite = (id: number, isFavorite: boolean) =>
  sendCommand(`/favorites/${id}`, isFavorite ? 'POST' : 'DELETE');

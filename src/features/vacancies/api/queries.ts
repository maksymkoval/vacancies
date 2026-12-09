import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Filters } from '../lib/filters';
import { showToast } from '../../../shared/lib/toast';
import type { Vacancy, VacancyPage } from './schemas';
import { fetchCities, fetchVacancies, fetchVacancy, setFavorite } from './vacancies';

export const queryKeys = {
  vacancies: ['vacancies'] as const,
  vacancyLists: () => [...queryKeys.vacancies, 'list'] as const,
  vacancyList: (filters: Filters) => [...queryKeys.vacancyLists(), filters] as const,
  vacancy: (id: number) => [...queryKeys.vacancies, 'detail', id] as const,
  cities: ['cities'] as const,
};

export const useVacancies = (filters: Filters) =>
  useQuery({
    queryKey: queryKeys.vacancyList(filters),
    queryFn: ({ signal }) => fetchVacancies(filters, signal),
    placeholderData: keepPreviousData,
  });

export const useVacancy = (id: number) =>
  useQuery({
    queryKey: queryKeys.vacancy(id),
    queryFn: ({ signal }) => fetchVacancy(id, signal),
  });

export const useCities = () =>
  useQuery({
    queryKey: queryKeys.cities,
    queryFn: ({ signal }) => fetchCities(signal),
    staleTime: Infinity,
  });

type FavoriteChange = { id: number; isFavorite: boolean };

const FAVORITE_MUTATION_KEY = ['favorite'];

export const useToggleFavorite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: FAVORITE_MUTATION_KEY,
    mutationFn: ({ id, isFavorite }: FavoriteChange) => setFavorite(id, isFavorite),
    onMutate: async ({ id, isFavorite }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.vacancies });
      const snapshot = queryClient.getQueriesData({ queryKey: queryKeys.vacancies });

      const patch = (vacancy: Vacancy) =>
        vacancy.id === id ? { ...vacancy, isFavorite } : vacancy;
      queryClient.setQueriesData<VacancyPage>({ queryKey: queryKeys.vacancyLists() }, (page) =>
        page ? { ...page, items: page.items.map(patch) } : page,
      );
      queryClient.setQueryData<Vacancy>(queryKeys.vacancy(id), (vacancy) =>
        vacancy ? patch(vacancy) : vacancy,
      );

      return { snapshot };
    },
    onError: (_error, { isFavorite }, context) => {
      context?.snapshot.forEach(([key, data]) => queryClient.setQueryData(key, data));
      showToast(
        isFavorite
          ? 'Не вдалося зберегти вакансію. Спробуйте ще раз.'
          : 'Не вдалося прибрати вакансію зі збережених. Спробуйте ще раз.',
      );
    },
    onSettled: () => {
      if (queryClient.isMutating({ mutationKey: FAVORITE_MUTATION_KEY }) === 1) {
        return queryClient.invalidateQueries({ queryKey: queryKeys.vacancies });
      }
    },
  });
};

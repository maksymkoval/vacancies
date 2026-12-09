import { Link, useSearchParams } from 'react-router';
import { useVacancies } from '../api/queries';
import { FilterForm } from '../components/FilterForm';
import { Pagination } from '../../../shared/ui/Pagination';
import { RetryButton, StatusMessage } from '../../../shared/ui/StatusMessage';
import { VacancyCard } from '../components/VacancyCard';
import { VacancyCardSkeleton } from '../components/VacancyCardSkeleton';
import { cn } from '../../../shared/lib/cn';
import { parseFilters, serializeFilters, type Filters } from '../lib/filters';
import { formatFoundCount } from '../lib/format';

const SKELETON_COUNT = 4;

const toHref = (filters: Filters) => {
  const query = serializeFilters(filters).toString();
  return query ? `?${query}` : '/';
};

export const VacancyListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = parseFilters(searchParams);
  const { data, isPending, isError, isPlaceholderData, refetch } = useVacancies(filters);

  const renderResults = () => {
    if (isPending) {
      return (
        <div aria-busy="true" aria-label="Завантаження вакансій" className="flex flex-col gap-4">
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <VacancyCardSkeleton key={index} />
          ))}
        </div>
      );
    }
    if (isError) {
      return (
        <StatusMessage
          role="alert"
          title="Не вдалося завантажити вакансії"
          description="Перевірте з’єднання з інтернетом і спробуйте ще раз."
          action={<RetryButton onRetry={() => refetch()} />}
        />
      );
    }
    if (data.items.length === 0) {
      return (
        <StatusMessage
          title="Нічого не знайдено"
          description="Спробуйте змінити запит або прибрати частину фільтрів."
          action={
            <Link to="/" className="text-link font-semibold hover:underline">
              Скинути фільтри
            </Link>
          }
        />
      );
    }
    return (
      <>
        <ul
          aria-busy={isPlaceholderData}
          className={cn(
            'flex flex-col gap-4 transition-opacity',
            isPlaceholderData && 'opacity-60',
          )}
        >
          {data.items.map((vacancy) => (
            <li key={vacancy.id}>
              <VacancyCard vacancy={vacancy} />
            </li>
          ))}
        </ul>
        <Pagination
          page={filters.page}
          pages={data.pages}
          hrefFor={(page) => toHref({ ...filters, page })}
        />
      </>
    );
  };

  return (
    <>
      <title>Вакансії</title>
      <h1 aria-live="polite" className="text-[28px] leading-[34px] font-semibold">
        {data && !isError ? formatFoundCount(data.total) : 'Вакансії'}
      </h1>
      <FilterForm filters={filters} onApply={(next) => setSearchParams(serializeFilters(next))} />
      {renderResults()}
    </>
  );
};

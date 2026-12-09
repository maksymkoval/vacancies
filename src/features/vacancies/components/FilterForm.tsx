import { useId, useState, type FormEvent } from 'react';
import { useCities } from '../api/queries';
import chevronDownIcon from '../../../shared/assets/icons/chevron-down.svg';
import searchIcon from '../../../shared/assets/icons/search.svg';
import type { Filters } from '../lib/filters';

const FIELD =
  'border-line hover:border-ink focus-visible:border-ink h-11 w-full rounded-[10px] border bg-white text-base leading-6 transition-colors placeholder:text-muted';

const toOptionalNumber = (value: string) => (value === '' ? undefined : Number(value));

type FilterFormProps = {
  filters: Filters;
  onApply: (filters: Filters) => void;
};

const useDraft = (applied: string) => {
  const [draft, setDraft] = useState(applied);
  const [lastApplied, setLastApplied] = useState(applied);
  if (applied !== lastApplied) {
    setLastApplied(applied);
    setDraft(applied);
  }
  return [draft, setDraft] as const;
};

export const FilterForm = ({ filters, onApply }: FilterFormProps) => {
  const id = useId();
  const { data: cities = [] } = useCities();
  const [q, setQ] = useDraft(filters.q ?? '');
  const [salaryFrom, setSalaryFrom] = useDraft(filters.salaryFrom?.toString() ?? '');

  const apply = (changes: Partial<Filters> = {}) =>
    onApply({
      q: q.trim() || undefined,
      city: filters.city,
      salaryFrom: toOptionalNumber(salaryFrom),
      remote: filters.remote,
      ...changes,
      page: 1,
    });

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    apply();
  };

  return (
    <form
      role="search"
      aria-label="Пошук вакансій"
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 md:flex-row md:items-center"
    >
      <div className="relative md:min-w-0 md:flex-1">
        <label htmlFor={`${id}-q`} className="sr-only">
          Посада або компанія
        </label>
        <img
          src={searchIcon}
          alt=""
          width={24}
          height={24}
          className="pointer-events-none absolute top-2.5 left-3 size-6"
        />
        <input
          id={`${id}-q`}
          type="search"
          value={q}
          onChange={(event) => setQ(event.target.value)}
          placeholder="Посада або компанія"
          autoComplete="off"
          className={`${FIELD} pr-3 pl-10`}
        />
      </div>

      <div className="relative md:w-[200px] md:shrink-0">
        <label htmlFor={`${id}-city`} className="sr-only">
          Місто
        </label>
        <select
          id={`${id}-city`}
          value={filters.city?.toString() ?? ''}
          onChange={(event) => apply({ city: toOptionalNumber(event.target.value) })}
          className={`${FIELD} cursor-pointer appearance-none pr-11 pl-3`}
        >
          <option value="">Усі міста</option>
          {cities.map(({ id: cityId, name }) => (
            <option key={cityId} value={cityId}>
              {name}
            </option>
          ))}
        </select>
        <img
          src={chevronDownIcon}
          alt=""
          width={24}
          height={24}
          className="pointer-events-none absolute top-2.5 right-3 size-6"
        />
      </div>

      <div className="md:w-[200px] md:shrink-0">
        <label htmlFor={`${id}-salary`} className="sr-only">
          Зарплата від, грн
        </label>
        <input
          id={`${id}-salary`}
          type="text"
          inputMode="numeric"
          value={salaryFrom}
          onChange={(event) => setSalaryFrom(event.target.value.replace(/\D/g, ''))}
          placeholder="Зарплата від"
          maxLength={9}
          autoComplete="off"
          className={`${FIELD} px-3`}
        />
      </div>

      <div className="flex flex-col gap-[15px] md:flex-row md:items-center">
        <label className="flex h-11 cursor-pointer items-center gap-2 self-start text-base leading-6 md:self-auto">
          <input
            type="checkbox"
            checked={filters.remote}
            onChange={(event) => apply({ remote: event.target.checked })}
            className="border-line checked:border-brand checked:bg-brand hover:border-ink checkbox-checkmark size-5 cursor-pointer appearance-none rounded-[5px] border bg-white bg-center bg-no-repeat transition-colors"
          />
          Віддалено
        </label>
        <button
          type="submit"
          className="bg-brand hover:bg-brand-strong h-11 cursor-pointer rounded-[10px] px-6 text-base leading-6 font-semibold text-white transition-[background-color,scale] active:scale-[0.98]"
        >
          Знайти
        </button>
      </div>
    </form>
  );
};

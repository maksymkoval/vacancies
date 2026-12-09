import { Link, useLocation } from 'react-router';
import type { Vacancy } from '../api/schemas';
import { cn } from '../../../shared/lib/cn';
import { formatLocation, formatRelativeDate, formatSalary } from '../lib/format';
import { CompanyLogo } from './CompanyLogo';
import { FavoriteButton } from './FavoriteButton';
import { Location } from './Location';
import { TagList } from './TagList';
import { VacancyBadges } from './VacancyBadges';

export type ListLocationState = { listSearch: string };

export const VacancyCard = ({ vacancy }: { vacancy: Vacancy }) => {
  const { search } = useLocation();
  const location = formatLocation(vacancy.city, vacancy.remote);
  const salary = formatSalary(vacancy.salary);
  const linkState: ListLocationState = { listSearch: search };

  return (
    <article className="vacancy-card-grid border-line hover:border-ink relative flex flex-col gap-3 rounded-[20px] border bg-white py-4 pr-3 pl-4 transition-colors md:grid md:gap-x-4 md:gap-y-2 md:rounded-2xl md:py-5 md:pr-4 md:pl-6">
      <div className="flex items-start gap-3 md:contents">
        <CompanyLogo
          name={vacancy.company.name}
          size="card"
          dimmed={vacancy.isClosed}
          className="md:[grid-area:logo]"
        />
        <div className="min-w-0 flex-1 md:[grid-area:head]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h2
              className={cn(
                'text-base leading-[22px] font-semibold md:text-lg md:leading-[26px]',
                vacancy.isClosed ? 'text-muted' : 'text-link',
              )}
            >
              <Link
                to={`/vacancies/${vacancy.id}`}
                state={linkState}
                className="rounded-sm after:absolute after:inset-0 after:rounded-[inherit] hover:underline"
              >
                {vacancy.title}
              </Link>
            </h2>
            <VacancyBadges vacancy={vacancy} size="card" className="hidden md:flex" />
          </div>
          <p className="text-muted mt-0.5 text-sm leading-[22px]">{vacancy.company.name}</p>
        </div>
        <FavoriteButton
          vacancy={vacancy}
          className="relative z-10 md:justify-self-end md:[grid-area:fav]"
        />
      </div>

      <VacancyBadges vacancy={vacancy} size="card" className="md:hidden" />

      {(location || salary) && (
        <div className="flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-5 md:[grid-area:meta]">
          {location && <Location text={location} className="text-sm leading-[22px]" />}
          {salary && <p className="text-[15px] leading-[22px] font-semibold">{salary}</p>}
        </div>
      )}

      <TagList tags={vacancy.tags} className="md:[grid-area:tags]" />

      <p className="text-subtle text-xs leading-4 md:self-end md:justify-self-end md:whitespace-nowrap md:[grid-area:date]">
        <time dateTime={vacancy.publishedAt}>{formatRelativeDate(vacancy.publishedAt)}</time>
      </p>
    </article>
  );
};

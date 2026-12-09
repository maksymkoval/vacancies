import type { MouseEvent } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { z } from 'zod';
import { ApiError } from '../../../shared/api/client';
import { useVacancy } from '../api/queries';
import type { Vacancy } from '../api/schemas';
import arrowLeftIcon from '../../../shared/assets/icons/arrow-left.svg';
import { CompanyLogo } from '../components/CompanyLogo';
import { FavoriteToggle } from '../components/FavoriteButton';
import { Location } from '../components/Location';
import { SkeletonBlock } from '../../../shared/ui/Skeleton';
import { RetryButton, StatusMessage } from '../../../shared/ui/StatusMessage';
import { TagList } from '../components/TagList';
import { VacancyBadges } from '../components/VacancyBadges';
import { formatDate, formatLocation, formatSalary } from '../lib/format';

const idSchema = z.coerce.number().int().positive();
const listStateSchema = z.object({ listSearch: z.string() });

const CARD = 'border-line flex flex-col gap-5 rounded-2xl border bg-white p-5 md:gap-6 md:p-8';

const BackLink = () => {
  const navigate = useNavigate();
  const state = listStateSchema.safeParse(useLocation().state);
  const cameFromList = state.success;

  const handleClick = (event: MouseEvent) => {
    if (!cameFromList) return;
    event.preventDefault();
    navigate(-1);
  };

  return (
    <Link
      to={`/${cameFromList ? state.data.listSearch : ''}`}
      onClick={handleClick}
      className="text-link flex items-center gap-1.5 self-start text-[15px] leading-6 font-semibold hover:underline"
    >
      <img src={arrowLeftIcon} alt="" width={24} height={24} className="size-5" />
      До списку вакансій
    </Link>
  );
};

const Fact = ({ label, children }: { label: string; children: string }) => (
  <div className="flex flex-col gap-0.5">
    <dt className="text-muted text-[13px] leading-[18px]">{label}</dt>
    <dd className="text-[15px] leading-[22px] font-semibold">{children}</dd>
  </div>
);

const VacancyDetails = ({ vacancy }: { vacancy: Vacancy }) => {
  const location = formatLocation(vacancy.city, vacancy.remote);
  const salary = formatSalary(vacancy.salary);
  const paragraphs = vacancy.description.split('\n').filter((line) => line.trim() !== '');

  return (
    <article className={CARD}>
      <title>{`${vacancy.title} — ${vacancy.company.name}`}</title>
      <header className="flex flex-col gap-4 md:flex-row md:items-start md:gap-5">
        <div className="flex min-w-0 flex-1 items-start gap-4">
          <CompanyLogo name={vacancy.company.name} size="details" dimmed={vacancy.isClosed} />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <h1 className="text-[22px] leading-7 font-semibold md:text-[28px] md:leading-[34px]">
              {vacancy.title}
            </h1>
            <p className="text-muted text-base leading-[22px]">{vacancy.company.name}</p>
            <VacancyBadges vacancy={vacancy} size="details" />
          </div>
        </div>
        <FavoriteToggle vacancy={vacancy} className="w-full shrink-0 md:w-auto" />
      </header>

      <hr className="border-divider" />

      <dl className="flex flex-col gap-4 md:flex-row md:gap-12">
        {location && (
          <div className="flex flex-col gap-0.5">
            <dt className="text-muted text-[13px] leading-[18px]">Місто</dt>
            <dd className="text-[15px] leading-[22px] font-semibold">
              <Location text={location} />
            </dd>
          </div>
        )}
        {salary && <Fact label="Зарплата">{salary}</Fact>}
        <Fact label="Опубліковано">{formatDate(vacancy.publishedAt)}</Fact>
      </dl>

      <TagList tags={vacancy.tags} />

      <hr className="border-divider" />

      <section aria-labelledby="description-title" className="flex max-w-[760px] flex-col gap-3">
        <h2 id="description-title" className="text-xl leading-7 font-semibold">
          Опис вакансії
        </h2>
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="text-base leading-[26px]">
            {paragraph}
          </p>
        ))}
      </section>
    </article>
  );
};

const DetailsSkeleton = () => (
  <div aria-busy="true" aria-label="Завантаження вакансії" className={CARD}>
    <div className="flex gap-4">
      <SkeletonBlock className="size-14 shrink-0 rounded-[10px] md:size-[72px]" />
      <div className="flex flex-1 flex-col gap-2">
        <SkeletonBlock className="h-8 w-3/4 max-w-[420px]" />
        <SkeletonBlock className="h-5 w-40" />
      </div>
    </div>
    <SkeletonBlock className="h-px w-full" />
    <SkeletonBlock className="h-10 w-full max-w-[520px]" />
    <SkeletonBlock className="h-32 w-full max-w-[760px]" />
  </div>
);

const NotFound = () => (
  <StatusMessage
    title="Вакансію не знайдено"
    description="Можливо, її видалили або посилання містить помилку."
  />
);

const VacancyContent = ({ id }: { id: number }) => {
  const { data, isPending, isError, error, refetch } = useVacancy(id);

  if (isPending) return <DetailsSkeleton />;
  if (isError) {
    if (error instanceof ApiError && error.status === 404) return <NotFound />;
    return (
      <StatusMessage
        role="alert"
        title="Не вдалося завантажити вакансію"
        description="Перевірте з’єднання з інтернетом і спробуйте ще раз."
        action={<RetryButton onRetry={() => refetch()} />}
      />
    );
  }
  return <VacancyDetails vacancy={data} />;
};

export const VacancyDetailsPage = () => {
  const id = idSchema.safeParse(useParams().id);

  return (
    <>
      <BackLink />
      {id.success ? <VacancyContent id={id.data} /> : <NotFound />}
    </>
  );
};

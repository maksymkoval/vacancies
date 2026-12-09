import type { Vacancy } from '../api/schemas';
import { cn } from '../../../shared/lib/cn';

type VacancyBadgesProps = {
  vacancy: Pick<Vacancy, 'isHot' | 'isClosed'>;
  size: 'card' | 'details';
  className?: string;
};

export const VacancyBadges = ({ vacancy, size, className }: VacancyBadgesProps) => {
  if (!vacancy.isHot && !vacancy.isClosed) return null;

  const badge = cn(
    'rounded-full px-2.5 py-0.5 text-[13px] whitespace-nowrap',
    size === 'card' ? 'leading-4' : 'leading-5',
  );

  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {vacancy.isClosed ? (
        <span className={cn(badge, 'bg-closed-soft text-closed')}>Вакансію закрито</span>
      ) : (
        <span className={cn(badge, 'bg-hot-soft text-hot')}>Гаряча</span>
      )}
    </div>
  );
};

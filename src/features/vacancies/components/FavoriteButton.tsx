import { useToggleFavorite } from '../api/queries';
import type { Vacancy } from '../api/schemas';
import heartFilledIcon from '../../../shared/assets/icons/heart-filled.svg';
import heartOutlineIcon from '../../../shared/assets/icons/heart-outline.svg';
import { cn } from '../../../shared/lib/cn';

type FavoriteProps = {
  vacancy: Pick<Vacancy, 'id' | 'title' | 'isFavorite'>;
  className?: string;
};

const useFavorite = ({ id, isFavorite }: FavoriteProps['vacancy']) => {
  const { mutate } = useToggleFavorite();
  return () => mutate({ id, isFavorite: !isFavorite });
};

const HeartIcon = ({ filled }: { filled: boolean }) => (
  <img
    src={filled ? heartFilledIcon : heartOutlineIcon}
    alt=""
    width={24}
    height={24}
    className="size-6"
  />
);

export const FavoriteButton = ({ vacancy, className }: FavoriteProps) => {
  const toggle = useFavorite(vacancy);

  return (
    <button
      type="button"
      aria-pressed={vacancy.isFavorite}
      aria-label={`Зберегти вакансію «${vacancy.title}»`}
      onClick={toggle}
      className={cn(
        'hover:bg-brand-soft flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] transition-[background-color,scale] active:scale-95',
        className,
      )}
    >
      <HeartIcon filled={vacancy.isFavorite} />
    </button>
  );
};

export const FavoriteToggle = ({ vacancy, className }: FavoriteProps) => {
  const toggle = useFavorite(vacancy);

  return (
    <button
      type="button"
      aria-pressed={vacancy.isFavorite}
      onClick={toggle}
      className={cn(
        'flex cursor-pointer items-center justify-center gap-2 rounded-[10px] border py-2.5 pr-[18px] pl-4 text-[15px] leading-6 font-semibold transition-[background-color,border-color,scale] active:scale-[0.98]',
        vacancy.isFavorite
          ? 'border-brand bg-brand-soft text-brand'
          : 'border-line hover:border-ink bg-white',
        className,
      )}
    >
      <HeartIcon filled={vacancy.isFavorite} />
      {vacancy.isFavorite ? 'Збережено' : 'Зберегти'}
    </button>
  );
};

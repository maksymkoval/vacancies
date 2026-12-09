import { Link } from 'react-router';
import arrowLeftIcon from '../assets/icons/arrow-left.svg';
import arrowRightIcon from '../assets/icons/arrow-right.svg';
import { cn } from '../lib/cn';
import { getPageItems } from '../lib/pagination';

const ITEM = 'flex size-11 items-center justify-center rounded-[10px] text-base leading-6';

type PaginationProps = {
  page: number;
  pages: number;
  hrefFor: (page: number) => string;
};

type ArrowProps = {
  page: number;
  enabled: boolean;
  label: string;
  icon: string;
  hrefFor: PaginationProps['hrefFor'];
};

const Arrow = ({ page, enabled, label, icon, hrefFor }: ArrowProps) => {
  const image = <img src={icon} alt="" width={24} height={24} className="size-6" />;
  return enabled ? (
    <Link to={hrefFor(page)} aria-label={label} className={cn(ITEM, 'hover:bg-white')}>
      {image}
    </Link>
  ) : (
    <span aria-hidden="true" className={cn(ITEM, 'opacity-30')}>
      {image}
    </span>
  );
};

export const Pagination = ({ page, pages, hrefFor }: PaginationProps) => {
  if (pages <= 1) return null;

  return (
    <nav aria-label="Сторінки результатів">
      <ul className="flex flex-wrap items-center justify-center gap-2">
        <li>
          <Arrow
            page={page - 1}
            enabled={page > 1}
            label="Попередня сторінка"
            icon={arrowLeftIcon}
            hrefFor={hrefFor}
          />
        </li>
        {getPageItems(page, pages).map((item, index) => (
          <li key={item === 'gap' ? `gap-${index}` : item}>
            {item === 'gap' ? (
              <span className={ITEM}>…</span>
            ) : (
              <Link
                to={hrefFor(item)}
                aria-label={`Сторінка ${item}`}
                aria-current={item === page ? 'page' : undefined}
                className={cn(
                  ITEM,
                  item === page ? 'border-ink border-2 bg-white' : 'hover:bg-white',
                )}
              >
                {item}
              </Link>
            )}
          </li>
        ))}
        <li>
          <Arrow
            page={page + 1}
            enabled={page < pages}
            label="Наступна сторінка"
            icon={arrowRightIcon}
            hrefFor={hrefFor}
          />
        </li>
      </ul>
    </nav>
  );
};

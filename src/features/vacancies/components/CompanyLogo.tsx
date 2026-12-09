import { cn } from '../../../shared/lib/cn';

const COLORS = ['#0074ad', '#2e7d32', '#7b1fa2', '#ad1457', '#c2410c', '#00796b'];

const pickColor = (name: string) => {
  const hash = [...name].reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) >>> 0, 0);
  return COLORS[hash % COLORS.length];
};

const SIZES = {
  card: 'size-12 rounded-[10px] text-xl leading-[26px] md:size-14 md:text-[22px]',
  details:
    'size-14 rounded-[10px] text-[24px] leading-[34px] md:size-[72px] md:rounded-xl md:text-[28px] md:leading-[39px]',
};

type CompanyLogoProps = {
  name: string;
  size: keyof typeof SIZES;
  dimmed?: boolean;
  className?: string;
};

export const CompanyLogo = ({ name, size, dimmed = false, className }: CompanyLogoProps) => (
  <div
    aria-hidden="true"
    className={cn(
      'flex shrink-0 items-center justify-center font-semibold text-white',
      SIZES[size],
      dimmed && 'opacity-50',
      className,
    )}
    style={{ backgroundColor: pickColor(name) }}
  >
    {name.trim().charAt(0).toUpperCase()}
  </div>
);

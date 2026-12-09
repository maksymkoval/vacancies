import { cn } from '../lib/cn';

export const SkeletonBlock = ({ className }: { className?: string }) => (
  <div
    className={cn('bg-divider animate-pulse rounded-md motion-reduce:animate-none', className)}
  />
);

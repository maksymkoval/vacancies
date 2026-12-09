import { SkeletonBlock } from '../../../shared/ui/Skeleton';

export const VacancyCardSkeleton = () => (
  <div className="border-line flex gap-4 rounded-[20px] border bg-white py-4 pr-3 pl-4 md:rounded-2xl md:py-5 md:pr-4 md:pl-6">
    <SkeletonBlock className="size-12 shrink-0 rounded-[10px] md:size-14" />
    <div className="flex flex-1 flex-col gap-2">
      <SkeletonBlock className="h-6 w-2/3 max-w-80" />
      <SkeletonBlock className="h-4 w-32" />
      <SkeletonBlock className="h-4 w-48" />
      <div className="flex gap-2">
        <SkeletonBlock className="h-[30px] w-14 rounded-full" />
        <SkeletonBlock className="h-[30px] w-20 rounded-full" />
      </div>
    </div>
  </div>
);

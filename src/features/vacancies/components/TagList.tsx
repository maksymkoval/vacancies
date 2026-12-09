import { cn } from '../../../shared/lib/cn';

export const TagList = ({ tags, className }: { tags: string[]; className?: string }) => {
  if (tags.length === 0) return null;

  return (
    <ul aria-label="Навички та умови" className={cn('flex flex-wrap gap-2', className)}>
      {tags.map((tag) => (
        <li key={tag} className="bg-canvas rounded-full px-2 py-1 text-sm leading-[22px]">
          {tag}
        </li>
      ))}
    </ul>
  );
};

import type { ReactNode } from 'react';

type StatusMessageProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  role?: 'alert' | 'status';
};

export const StatusMessage = ({
  title,
  description,
  action,
  role = 'status',
}: StatusMessageProps) => (
  <div
    role={role}
    className="border-line flex flex-col items-center gap-2 rounded-2xl border bg-white px-6 py-12 text-center"
  >
    <p className="text-lg leading-[26px] font-semibold">{title}</p>
    {description && <p className="text-muted text-sm leading-[22px]">{description}</p>}
    {action && <div className="mt-2">{action}</div>}
  </div>
);

export const RetryButton = ({ onRetry }: { onRetry: () => void }) => (
  <button
    type="button"
    onClick={onRetry}
    className="bg-brand hover:bg-brand-strong h-11 cursor-pointer rounded-[10px] px-6 font-semibold text-white"
  >
    Спробувати ще раз
  </button>
);

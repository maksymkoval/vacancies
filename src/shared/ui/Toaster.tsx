import { useToastMessage } from '../lib/toast';

export const Toaster = () => {
  const message = useToastMessage();

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4"
    >
      {message && (
        <p className="bg-ink rounded-[10px] px-4 py-3 text-sm leading-[22px] text-white shadow-lg">
          {message}
        </p>
      )}
    </div>
  );
};

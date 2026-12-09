import { useSyncExternalStore } from 'react';

let message: string | null = null;
let hideTimer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((listener) => listener());

export const showToast = (text: string, durationMs = 4000) => {
  message = text;
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => {
    message = null;
    emit();
  }, durationMs);
  emit();
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useToastMessage = () => useSyncExternalStore(subscribe, () => message);

import { act, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { showToast } from '../lib/toast';
import { Toaster } from './Toaster';

describe('Toaster', () => {
  it('announces a message and hides it after a while', () => {
    vi.useFakeTimers();
    render(<Toaster />);

    act(() => showToast('Не вдалося зберегти', 1000));
    expect(screen.getByRole('status')).toHaveTextContent('Не вдалося зберегти');

    act(() => vi.advanceTimersByTime(1000));
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });
});

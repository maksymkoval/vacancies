import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../test/render';

describe('NotFoundPage', () => {
  it('handles unknown routes with a way back', () => {
    renderApp('/no-such-page');

    expect(screen.getByText('Сторінку не знайдено')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'До списку вакансій' })).toHaveAttribute('href', '/');
  });
});

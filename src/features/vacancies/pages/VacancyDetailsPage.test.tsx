import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { makeVacancy } from '../../../test/fixtures';
import { json, mockApi, renderApp } from '../../../test/render';

describe('VacancyDetailsPage', () => {
  it('renders the vacancy and toggles the favorite', async () => {
    const user = userEvent.setup();
    let isFavorite = false;
    const fetchMock = mockApi((url, init) => {
      if (url.pathname.includes('/favorites/')) {
        isFavorite = init?.method === 'POST';
        return new Response(null, { status: 204 });
      }
      return json(makeVacancy({ id: 5, isHot: true, isFavorite }));
    });
    renderApp('/vacancies/5');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Frontend-розробник (Junior)' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Київ · Віддалено')).toBeInTheDocument();
    expect(screen.getByText('Перший абзац.')).toBeInTheDocument();
    expect(screen.getByText('Другий абзац.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'До списку вакансій' })).toHaveAttribute('href', '/');

    await user.click(screen.getByRole('button', { name: 'Зберегти' }));
    expect(await screen.findByRole('button', { name: 'Збережено' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await waitFor(() =>
      expect(fetchMock).toHaveBeenCalledWith(expect.stringMatching(/\/favorites\/5$/), {
        method: 'POST',
      }),
    );
  });

  it('shows "not found" for a missing vacancy', async () => {
    mockApi(() => json({ message: 'Not Found' }, 404));
    renderApp('/vacancies/99999');

    expect(await screen.findByText('Вакансію не знайдено')).toBeInTheDocument();
  });

  it('does not call the API for a malformed id', () => {
    const fetchMock = mockApi(() => json({}));
    renderApp('/vacancies/abc');

    expect(screen.getByText('Вакансію не знайдено')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('returns to the list it came from', async () => {
    const user = userEvent.setup();
    mockApi((url) => {
      if (url.pathname.endsWith('/cities')) return json([]);
      if (url.pathname.endsWith('/vacancies'))
        return json({ items: [makeVacancy({ id: 5 })], total: 1, page: 1, pages: 1 });
      return json(makeVacancy({ id: 5 }));
    });
    const { router } = renderApp('/?remote=1');

    await user.click(await screen.findByRole('link', { name: 'Frontend-розробник (Junior)' }));
    const back = await screen.findByRole('link', { name: 'До списку вакансій' });
    expect(back).toHaveAttribute('href', '/?remote=1');
    await user.click(back);

    await waitFor(() => expect(router.state.location.search).toBe('?remote=1'));
  });
});

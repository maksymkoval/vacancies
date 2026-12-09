import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { makePage, makeVacancy } from '../../../test/fixtures';
import { json, mockApi, renderApp } from '../../../test/render';

const setup = (favoriteStatus: number) => {
  let isFavorite = false;
  const fetchMock = mockApi((url, init) => {
    if (url.pathname.endsWith('/cities')) return json([]);
    if (url.pathname.includes('/favorites/')) {
      if (favoriteStatus === 204) isFavorite = init?.method === 'POST';
      return new Response(null, { status: favoriteStatus });
    }
    return json(makePage([makeVacancy({ id: 7, title: 'Бариста', isFavorite })]));
  });
  return fetchMock;
};

describe('favorite heart', () => {
  it('saves a vacancy optimistically', async () => {
    const user = userEvent.setup();
    const fetchMock = setup(204);
    renderApp('/');

    const heart = await screen.findByRole('button', { name: 'Зберегти вакансію «Бариста»' });
    await user.click(heart);

    await waitFor(() => expect(heart).toHaveAttribute('aria-pressed', 'true'));
    await waitFor(() =>
      expect(fetchMock).toHaveBeenCalledWith(expect.stringMatching(/\/favorites\/7$/), {
        method: 'POST',
      }),
    );
  });

  it('rolls back and explains when saving fails', async () => {
    const user = userEvent.setup();
    setup(500);
    renderApp('/');

    const heart = await screen.findByRole('button', { name: 'Зберегти вакансію «Бариста»' });
    await user.click(heart);

    expect(
      await screen.findByText('Не вдалося зберегти вакансію. Спробуйте ще раз.'),
    ).toBeInTheDocument();
    expect(heart).toHaveAttribute('aria-pressed', 'false');
  });
});

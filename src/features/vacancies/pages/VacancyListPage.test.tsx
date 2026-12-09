import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { makePage, makeVacancy } from '../../../test/fixtures';
import { json, mockApi, renderApp } from '../../../test/render';

const cities = [
  { id: 1, name: 'Київ' },
  { id: 2, name: 'Львів' },
];

const vacancies = [
  makeVacancy({ id: 1, title: 'Frontend-розробник', isHot: true }),
  makeVacancy({ id: 2, title: 'Кухар', isClosed: true, salary: null, isFavorite: true }),
];

const listApi = (page = makePage(vacancies, { total: 12, pages: 2 })) =>
  mockApi((url) => {
    if (url.pathname.endsWith('/cities')) return json(cities);
    return json(page);
  });

const vacancyRequests = (fetchMock: ReturnType<typeof mockApi>) =>
  fetchMock.mock.calls
    .map(([input]) => new URL(String(input)))
    .filter((url) => url.pathname.endsWith('/vacancies'));

describe('VacancyListPage', () => {
  it('shows the found count, cards and badges', async () => {
    listApi();
    renderApp('/');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Знайдено 12 вакансій' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Frontend-розробник' })).toHaveAttribute(
      'href',
      '/vacancies/1',
    );
    expect(screen.getAllByText('Гаряча').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Вакансію закрито').length).toBeGreaterThan(0);
    expect(
      screen
        .getAllByRole('button', { name: /Зберегти вакансію/ })
        .map((b) => b.getAttribute('aria-pressed')),
    ).toEqual(['false', 'true']);
  });

  it('applies filters to the URL and the API request on submit', async () => {
    const user = userEvent.setup();
    const fetchMock = listApi();
    const { router } = renderApp('/?page=2');
    await screen.findByText('Frontend-розробник');
    await screen.findByRole('option', { name: 'Львів' });

    await user.type(screen.getByLabelText('Посада або компанія'), '  react ');
    await user.selectOptions(screen.getByLabelText('Місто'), 'Львів');
    await user.type(screen.getByLabelText('Зарплата від, грн'), '30k000');
    await user.click(screen.getByRole('checkbox', { name: 'Віддалено' }));
    await user.click(screen.getByRole('button', { name: 'Знайти' }));

    const expected = 'q=react&city=2&salaryFrom=30000&remote=1';
    await waitFor(() => expect(router.state.location.search).toBe(`?${expected}`));
    await waitFor(() => expect(vacancyRequests(fetchMock).at(-1)?.search).toBe(`?${expected}`));
  });

  it('applies the city and the remote filter immediately', async () => {
    const user = userEvent.setup();
    listApi();
    const { router } = renderApp('/?page=2');
    await screen.findByRole('option', { name: 'Львів' });

    await user.selectOptions(screen.getByLabelText('Місто'), 'Львів');
    await waitFor(() => expect(router.state.location.search).toBe('?city=2'));

    await user.click(screen.getByRole('checkbox', { name: 'Віддалено' }));
    await waitFor(() => expect(router.state.location.search).toBe('?city=2&remote=1'));
    expect(screen.getByRole('checkbox', { name: 'Віддалено' })).toHaveFocus();
  });

  it('applies text fields on Enter, not on every keystroke', async () => {
    const user = userEvent.setup();
    listApi();
    const { router } = renderApp('/');
    await screen.findByText('Frontend-розробник');

    await user.type(screen.getByLabelText('Посада або компанія'), 'react');
    expect(router.state.location.search).toBe('');

    await user.keyboard('{Enter}');
    await waitFor(() => expect(router.state.location.search).toBe('?q=react'));
  });

  it('restores the form from the URL', async () => {
    listApi();
    renderApp('/?q=react&salaryFrom=1000&remote=1');

    expect(await screen.findByLabelText('Посада або компанія')).toHaveValue('react');
    expect(screen.getByLabelText('Зарплата від, грн')).toHaveValue('1000');
    expect(screen.getByRole('checkbox', { name: 'Віддалено' })).toBeChecked();
  });

  it('keeps the form in sync with back/forward navigation', async () => {
    listApi();
    const { router } = renderApp('/?q=react');
    const search = await screen.findByLabelText('Посада або компанія');

    await act(() => router.navigate('/?q=vue'));
    expect(search).toHaveValue('vue');
  });

  it('paginates while keeping filters', async () => {
    const user = userEvent.setup();
    listApi();
    const { router } = renderApp('/?remote=1');

    const pagination = await screen.findByRole('navigation', { name: 'Сторінки результатів' });
    expect(within(pagination).getByRole('link', { name: 'Сторінка 1' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await user.click(within(pagination).getByRole('link', { name: 'Наступна сторінка' }));

    await waitFor(() => expect(router.state.location.search).toBe('?remote=1&page=2'));
  });

  it('shows an empty state', async () => {
    listApi(makePage([]));
    renderApp('/?q=nothing');

    expect(await screen.findByText('Нічого не знайдено')).toBeInTheDocument();
    expect(
      screen.queryByRole('navigation', { name: 'Сторінки результатів' }),
    ).not.toBeInTheDocument();
  });

  it('shows an error with a working retry', async () => {
    const user = userEvent.setup();
    let fail = true;
    mockApi((url) => {
      if (url.pathname.endsWith('/cities')) return json(cities);
      return fail ? json({ message: 'boom' }, 500) : json(makePage(vacancies));
    });
    renderApp('/');

    expect(await screen.findByRole('alert')).toHaveTextContent('Не вдалося завантажити вакансії');
    fail = false;
    await user.click(screen.getByRole('button', { name: 'Спробувати ще раз' }));

    expect(await screen.findByText('Frontend-розробник')).toBeInTheDocument();
  });
});

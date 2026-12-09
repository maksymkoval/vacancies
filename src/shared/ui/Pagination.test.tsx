import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { Pagination } from './Pagination';

const renderPagination = (page: number, pages: number) =>
  render(
    <MemoryRouter>
      <Pagination page={page} pages={pages} hrefFor={(target) => `?page=${target}`} />
    </MemoryRouter>,
  );

const visibleItems = () =>
  within(screen.getByRole('navigation'))
    .getAllByRole('listitem')
    .map((item) => item.textContent);

describe('Pagination', () => {
  it('collapses long ranges around the current page', () => {
    renderPagination(10, 20);

    expect(visibleItems()).toEqual(['', '1', '…', '9', '10', '11', '…', '20', '']);
    expect(screen.getByRole('link', { name: 'Сторінка 10' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('link', { name: 'Попередня сторінка' })).toHaveAttribute(
      'href',
      '/?page=9',
    );
    expect(screen.getByRole('link', { name: 'Наступна сторінка' })).toHaveAttribute(
      'href',
      '/?page=11',
    );
  });

  it('disables the arrow that leads nowhere', () => {
    renderPagination(1, 3);

    expect(screen.queryByRole('link', { name: 'Попередня сторінка' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Наступна сторінка' })).toBeInTheDocument();
  });

  it('renders nothing for a single page', () => {
    renderPagination(1, 1);
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });
});

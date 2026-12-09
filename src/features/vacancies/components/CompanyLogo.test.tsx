import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CompanyLogo } from './CompanyLogo';

const renderLogo = (props: Partial<Parameters<typeof CompanyLogo>[0]> = {}) =>
  render(<CompanyLogo name="студія Піксель" size="card" {...props} />).container
    .firstElementChild as HTMLElement;

describe('CompanyLogo', () => {
  it('shows the capitalised first letter and stays out of the accessibility tree', () => {
    const logo = renderLogo();
    expect(logo).toHaveTextContent(/^С$/);
    expect(logo).toHaveAttribute('aria-hidden', 'true');
  });

  it('gives a company the same colour every time', () => {
    const first = renderLogo().style.backgroundColor;
    const second = renderLogo().style.backgroundColor;
    expect(first).not.toBe('');
    expect(second).toBe(first);
  });

  it('is dimmed for closed vacancies', () => {
    expect(renderLogo({ dimmed: true })).toHaveClass('opacity-50');
  });
});

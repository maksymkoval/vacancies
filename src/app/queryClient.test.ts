import { describe, expect, it } from 'vitest';
import { ApiError } from '../shared/api/client';
import { createQueryClient } from './queryClient';

const retry = createQueryClient().getDefaultOptions().queries?.retry;
if (typeof retry !== 'function') throw new Error('retry policy must be a function');

describe('query retry policy', () => {
  it('does not retry client errors', () => {
    expect(retry(0, new ApiError(404, 'Not Found'))).toBe(false);
    expect(retry(0, new ApiError(422, 'Unprocessable'))).toBe(false);
  });

  it('retries server and network errors a limited number of times', () => {
    expect(retry(0, new ApiError(503, 'Unavailable'))).toBe(true);
    expect(retry(1, new TypeError('Failed to fetch'))).toBe(true);
    expect(retry(2, new TypeError('Failed to fetch'))).toBe(false);
  });
});

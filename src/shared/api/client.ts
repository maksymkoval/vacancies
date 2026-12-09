import type { z } from 'zod';
import { API_BASE_URL } from './env';

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

const send = async (path: string, init?: RequestInit): Promise<Response> => {
  const response = await fetch(`${API_BASE_URL}${path}`, init);
  if (!response.ok) {
    throw new ApiError(
      response.status,
      `${init?.method ?? 'GET'} ${path} failed: ${response.status}`,
    );
  }
  return response;
};

export const getJson = async <T>(
  path: string,
  schema: z.ZodType<T>,
  signal?: AbortSignal,
): Promise<T> => {
  const response = await send(path, { signal });
  return schema.parse(await response.json());
};

export const sendCommand = async (path: string, method: 'POST' | 'DELETE'): Promise<void> => {
  await send(path, { method });
};

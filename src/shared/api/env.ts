import { z } from 'zod';

export const API_BASE_URL = z
  .url({ error: 'VITE_API_BASE_URL is missing or invalid — copy .env.example to .env' })
  .parse(import.meta.env.VITE_API_BASE_URL);

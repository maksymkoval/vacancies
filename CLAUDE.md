# Vacancies

Vacancy search app (React 19 + TypeScript + Vite + Tailwind 4 + TanStack Query + React Router + Zod).
Task brief: `docs/TASK.md`. API contract: `docs/API.md`. Design: Figma file `6m6YjnRoLsxmYYxzR6r8FI`.

## Commands

- `npm run dev` — dev server (needs `.env`, copy from `.env.example`)
- `npm test` / `npm run test:coverage` — Vitest
- `npm run lint` — ESLint (incl. jsx-a11y and import boundaries)
- `npm run typecheck`, `npm run build`

Hooks in `.claude/settings.json` format + lint every edited file and run typecheck + tests when
a turn that touched `src/` ends. Don't run those by hand after each edit; react to hook failures.

## Structure and boundaries

- `src/app` — entry, router, layout, QueryClient config
- `src/features/vacancies` — everything domain-specific (`api`, `components`, `lib`, `pages`)
- `src/shared` — feature-agnostic code (`api` client, `ui`, `lib`, `assets/icons`)
- Dependencies point one way: `app → features → shared`. ESLint enforces it — never silence the rule; move the code instead.
- A component used by one feature lives in that feature. Promote to `shared/ui` only when a second feature needs it.

## Conventions

- UI copy is Ukrainian and matches the Figma wording.
- Colors, fonts: use the `@theme` tokens in `src/app/index.css` (`text-ink`, `bg-brand`, `border-line`…); no raw hex in components.
- Validate at boundaries with Zod: API responses (`features/vacancies/api/schemas.ts`), URL params (`lib/filters.ts`), route params. Types come from `z.infer`, not hand-written duplicates.
- Filter state lives in the URL. URL param names equal API param names, so `serializeFilters` feeds both.
- Server state goes through TanStack Query hooks in `features/vacancies/api/queries.ts`; components never call `fetch`.
- Favorites are optimistic: update every cached list/detail, roll back + toast on error.
- Accessibility is part of done: native controls, labels, `aria-pressed`/`aria-current`, visible focus, one link per card.

## Tests

- Test behaviour through the UI: `renderApp(path)` + `mockApi(handler)` from `src/test/render.tsx`, queries by role/label.
- Never hit the real API in tests. Build data with `makeVacancy` / `makePage` from `src/test/fixtures.ts`.
- Pure logic (formatting, filters, pagination) gets unit tests next to the module.

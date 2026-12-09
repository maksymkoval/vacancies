---
name: new-component
description: Add a UI component to this project the way the codebase expects — right layer, design tokens, accessibility, and a behaviour test. Use when creating or extracting a React component.
---

# New component

1. **Pick the layer.**
   - Used only by vacancies → `src/features/vacancies/components/`.
   - Generic and already needed by a second feature → `src/shared/ui/`. Don't put it in `shared`
     "for later"; `shared` must not import from `features` (ESLint blocks it).
2. **Find the design.** Locate the node in Figma (file `6m6YjnRoLsxmYYxzR6r8FI`, base components
   frame `91:516`) and read it with the Figma MCP `get_design_context` tool (load the
   `figma-design-to-code` guidance first). Treat its Tailwind output as a reference: translate raw
   hex/px to the `@theme` tokens in `src/app/index.css` and to the existing components
   (`TagList`, `VacancyBadges`, `StatusMessage`, `SkeletonBlock`…). Icons live in
   `src/shared/assets/icons/`; download new ones from Figma, never redraw them.
3. **Write it.**
   - Named export, props typed with `type`, `className?` passed through `cn()`.
   - Native elements first (`button`, `a`, `select`, `input`); every control has an accessible name;
     toggles use `aria-pressed`; decorative images get `alt=""`.
   - No data fetching inside presentational components — take data via props or use a hook from
     `features/vacancies/api/queries.ts`.
   - Ukrainian copy matching the design.
4. **Test it.** If it carries logic or states (toggle, empty, error, disabled), add
   `Component.test.tsx` next to it and assert by role/label. For page-level behaviour extend the page
   test with `renderApp` + `mockApi` instead.
5. **Check it.** Hooks run lint and tests; for visual changes run the `visual-check` skill.

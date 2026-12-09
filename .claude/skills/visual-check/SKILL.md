---
name: visual-check
description: Compare the running app against the Figma design at desktop (1280) and mobile (375) widths. Use after changing layout, styles, or components, or when asked whether the UI matches the design.
---

# Visual check against Figma

1. Build and serve the production bundle in the background:
   `npm run build && npx vite preview --port 4173`
2. Take screenshots with the bundled script (uses headless Chrome over the DevTools protocol, so the
   viewport really is 375px — plain `--window-size` cannot go that narrow):

   ```bash
   node .claude/skills/visual-check/scripts/screenshot.mjs <url> <out.png> <width> <height>
   ```

   Save screenshots to the session scratchpad, not the repo. Capture at least:
   - `http://localhost:4173/` at 1280 and 375
   - `http://localhost:4173/vacancies/1001` at 1280 and 375
   - any page/state you changed (e.g. `?remote=1`, an empty result, a closed vacancy)

   The script prints `scrollWidth`; on mobile it must equal 375 (no horizontal scroll).

3. Get the reference from Figma (file `6m6YjnRoLsxmYYxzR6r8FI`) with the Figma MCP screenshot tool:
   | Frame                                                  | Node     |
   | ------------------------------------------------------ | -------- |
   | List — Desktop 1280                                    | `91:292` |
   | List — Mobile 375                                      | `91:315` |
   | Details — Desktop 1280                                 | `91:434` |
   | Details — Mobile 375                                   | `91:475` |
   | Base components (states: favorite, pagination, inputs) | `91:516` |
4. Read both images and compare spacing, sizes, colours, typography, and states. Data differs
   (the API is live), so compare structure and styling, not text.
5. Stop the preview server. Report mismatches with the file and class to change; fix in-scope ones.

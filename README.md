DB-Eric I: Parity evidence for [janhesters/remixcn#243](https://github.com/janhesters/remixcn/issues/243): Calendar, Date Picker and Direction against shadcn's Base UI pages.

This branch is for review only. It holds screenshots of shadcn's site, so it never merges into main.

## What was captured

- **How:** headless Chromium 156.0.8078.4 through Playwright 1.64.1, fonts loaded, each preview scrolled into view, reduced motion for the screens and states. The motion probe in `interact-*.json` runs with motion on.
- **Sizes and themes:** desktop 1280×800 and mobile 390×844, light and dark. Each site gets its own theme setting (`theme` on shadcn, `remixcn-theme` on RemixCN) and the matching color scheme, in a fresh context without cookies or storage.
- **shadcn:** https://ui.shadcn.com/docs/components/base/calendar, https://ui.shadcn.com/docs/components/base/date-picker and https://ui.shadcn.com/docs/components/base/direction, which render the `base-nova` style.
- **Before:** https://remixcn.com/, deployed from main at `3e95df0`, on 2 December 2026: screens 17:16 to 17:29 UTC (`before.json`), interactions from 17:28 UTC (`interact-before.json`).
- **After:** PR #291 at `8f7aea0`, rebased on main at `3202641`, built with `bun run build:site` and served with `bun run preview:site`, which is what the Pages workflow publishes. On 3 December 2026: screens 00:16 to 00:28 UTC (`after.json`), states 00:16 to 00:32 UTC (`states/states.json`), interactions 00:28 to 00:31 UTC (`interact-after.json`). The PR's later commits change only its row files, which the site doesn't render.

## Files

| File | Holds |
| --- | --- |
| `pairs-before/`, `pairs-after/` | One image per example at rest: shadcn on the left, RemixCN on the right, one row per size and theme. "No counterpart" marks an example one site lacks |
| `pairs-states/` | One image per state, after the same step on both sites, with any popup it opened: a day picked in each Calendar example, Range after two clicks, January picked in the month dropdown, "In 2 weeks" pressed, the lead's keyboard focus after Tab, each Date Picker open and after a pick (two for Range), Input after Arrow Down, and Direction's card after signing in with a made-up password |
| `measured-before.md`, `measured-after.md` | For each pair at desktop size, in both themes: computed radius, padding, margin, font, colors, borders, shadows, gap, size and alignment of the first element of each kind; tag, role and `data-slot` counts; ARIA and state attributes; the Tab order |
| `before.json`, `after.json` | The raw measurements behind those tables, for every size and theme |
| `states/states.json` | What each state recorded on both sites, for every size and theme: picked days, focus, the Tab stops, the trigger's text and `aria-expanded`, the popup's box, whether it stayed open, Direction's status text, whether the password shows in the page's text or in any request, and whether the URL changed |
| `interact-before.json`, `interact-after.json` | The same scripted steps on both sites: Calendar's lead (hover, Tab order, focus ring, Arrow keys, Page Down, Home, End, Enter), Range (two clicks across months), the month and year dropdowns, Presets; each Date Picker opened by pointer, closed with Escape with focus returned, and picked from, with the popup's place, focus on open and motion; Range, Time and RTL, also Time's own field and Arrow Left in right-to-left text; Input's Arrow Down and Escape; Direction's card and its submit |
| `scripts/` | The scripts that made all of this: `compare.mjs` (screens and measurements; `PHASE=before` maps the deployed site's examples), `states.mjs` (states), `interact.mjs`, `analyze.mjs`, `compose.mjs` (lays out the pairs), and `inventory.mjs` (lists each page's examples) |

Run them with Playwright's `index.mjs` from the repo's `node_modules`, for example `PHASE=after node scripts/compare.mjs <playwright>/index.mjs http://localhost:4441/ after after`, `node scripts/states.mjs <playwright>/index.mjs http://localhost:4441/ states`, and `node scripts/compose.mjs <playwright>/index.mjs states/states.json states/shots pairs-states "RemixCN after"`.

## Steps that don't apply

- **Hover:** Calendar's days and the pickers' triggers change only their color on hover, which the measured styles cover; nothing opens on hover on either site.
- **The month and year dropdowns' lists:** they're native `select`s on both sites. The browser draws their open list outside the page, so no screenshot shows it; the states record the option picked and the grid it moves to.
- **Direction's submit on shadcn:** its login button sits outside the form, so pressing it does nothing there: no status, no request, no change of URL. The pair shows both cards after the press.
- **Natural Language:** not on the PR's branch, so it has no RemixCN side; it waits for DB-Remo's decision.
- **Persian / Hijri:** not ported, since RemixCN counts days in the Gregorian calendar only.
- **Animation:** both sites' previews show their popups with reduced motion in the screens; the motion probe in `interact-*.json` records the enter animation with motion on.

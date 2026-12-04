# Toggle

**Result: Pending.** Every reference example now has its counterpart, in the reference's order, and each toggle presses, releases, takes focus and refuses a disabled press as the reference's does. What still differs is Toggle's own size: its sm, default and lg toggles are 4px taller than Nova's, with 16px icons against 14px. That comes from the shared styles, which [#410](https://github.com/janhesters/remixcn/issues/410) sweeps after [#260](https://github.com/janhesters/remixcn/pull/260). Under R-1302 this batch's comparison is finished on these base styles, and the row stays Pending until #410 lands.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-03 22:59 Europe/Zurich (`2026-12-03T21:59:05.477Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/toggle, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`. Uncustomized Base UI view: style `base-nova`, Lucide icons, in a fresh context without cookies or storage |
| RemixCN | The submitted build: commit `c34eeb55` of #346's branch, on main at `44eea64`, built with `bun run build:site` and served with `bun run preview:site`, as GitHub Pages serves it |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each page's theme was read back from its preview's background |
| Reproduce | `bun run parity:capture toggle --remixcn http://localhost:4441 --ref <commit>`, then `node docs/component-parity/batches/242/interactions.ts --remixcn http://localhost:4441 --ref <commit> --evidence docs/component-parity/evidence --phase fix --only toggle`; [`specs.ts`](specs.ts) holds the example map and the measured parts |

## Example inventory

| Reference | RemixCN | Pairs | Result |
| --- | --- | --- | --- |
| Lead preview | `ToggleDemo` | [desktop-light](evidence/toggle/pairs/lead-desktop-light-rest.webp), [desktop-dark](evidence/toggle/pairs/lead-desktop-dark-rest.webp), [mobile-light](evidence/toggle/pairs/lead-mobile-light-rest.webp), [mobile-dark](evidence/toggle/pairs/lead-mobile-dark-rest.webp) | 32px against 28px: #410 |
| Outline | `ToggleOutline` | [desktop-light](evidence/toggle/pairs/outline-desktop-light-rest.webp), [desktop-dark](evidence/toggle/pairs/outline-desktop-dark-rest.webp), [mobile-light](evidence/toggle/pairs/outline-mobile-light-rest.webp), [mobile-dark](evidence/toggle/pairs/outline-mobile-dark-rest.webp) | Toggle 36px against 32px: #410 |
| With Text | `ToggleWithText` | [desktop-light](evidence/toggle/pairs/with-text-desktop-light-rest.webp), [desktop-dark](evidence/toggle/pairs/with-text-desktop-dark-rest.webp), [mobile-light](evidence/toggle/pairs/with-text-mobile-light-rest.webp), [mobile-dark](evidence/toggle/pairs/with-text-mobile-dark-rest.webp) | Toggle 36px against 32px: #410 |
| Size | `ToggleSizes` | [desktop-light](evidence/toggle/pairs/size-desktop-light-rest.webp), [desktop-dark](evidence/toggle/pairs/size-desktop-dark-rest.webp), [mobile-light](evidence/toggle/pairs/size-mobile-light-rest.webp), [mobile-dark](evidence/toggle/pairs/size-mobile-dark-rest.webp) | Each size 4px taller: #410 |
| Disabled | `ToggleDisabled` | [desktop-light](evidence/toggle/pairs/disabled-desktop-light-rest.webp), [desktop-dark](evidence/toggle/pairs/disabled-desktop-dark-rest.webp), [mobile-light](evidence/toggle/pairs/disabled-mobile-light-rest.webp), [mobile-dark](evidence/toggle/pairs/disabled-mobile-dark-rest.webp) | Toggle 36px against 32px: #410 |
| RTL | `ToggleRtl` | [desktop-light](evidence/toggle/pairs/rtl-desktop-light-rest.webp), [desktop-dark](evidence/toggle/pairs/rtl-desktop-dark-rest.webp), [mobile-light](evidence/toggle/pairs/rtl-mobile-light-rest.webp), [mobile-dark](evidence/toggle/pairs/rtl-mobile-dark-rest.webp) | Same, mirrored; Arabic name |
| None | `ToggleBasic` (RemixCN only) | [desktop-light](evidence/toggle/pairs/basic-desktop-light-rest.webp), [desktop-dark](evidence/toggle/pairs/basic-desktop-dark-rest.webp), [mobile-light](evidence/toggle/pairs/basic-mobile-light-rest.webp), [mobile-dark](evidence/toggle/pairs/basic-mobile-dark-rest.webp) |  |
| None | `ToggleWithIcon` (RemixCN only) | [desktop-light](evidence/toggle/pairs/with-icon-desktop-light-rest.webp), [desktop-dark](evidence/toggle/pairs/with-icon-desktop-dark-rest.webp), [mobile-light](evidence/toggle/pairs/with-icon-mobile-light-rest.webp), [mobile-dark](evidence/toggle/pairs/with-icon-mobile-dark-rest.webp) |  |
| None | `ToggleFormatting` (RemixCN only) | [desktop-light](evidence/toggle/pairs/formatting-desktop-light-rest.webp), [desktop-dark](evidence/toggle/pairs/formatting-desktop-dark-rest.webp), [mobile-light](evidence/toggle/pairs/formatting-mobile-light-rest.webp), [mobile-dark](evidence/toggle/pairs/formatting-mobile-dark-rest.webp) |  |

The evidence is in [`evidence/toggle/`](evidence/toggle/). [`summary.md`](evidence/toggle/summary.md) has a table per example and combination with links to every pair. [`capture.json`](evidence/toggle/capture.json) holds every measured value: the computed styles of each part, the rendered structure, the accessibility tree and the focus order. [`interactions.json`](evidence/toggle/interactions.json) holds the scripted interactions on both sites under `fix`, with their pairs in [`interaction-pairs/`](evidence/toggle/interaction-pairs/): hover, the focus ring and Tab order, a press by pointer, Space and Enter, and a click on a disabled toggle. Under `baseline`, [`interactions.json`](evidence/toggle/interactions.json) and [`baseline/`](evidence/toggle/baseline/) hold the deployed site before this change. The submitted build is commit `c34eeb55`. The later commits of #346 change only the Button and Button Group examples.

## Findings

Each finding below is a measurement in [`capture.json`](evidence/toggle/capture.json) or [`interactions.json`](evidence/toggle/interactions.json), in all four theme and window combinations unless it says otherwise.

1. **Fixed: examples.** The deployed page led with its own formatting toggles and had no With Text or RTL example. It now leads with the reference's Bookmark toggle, whose icon fills while it's pressed. Outline, With Text, Size, Disabled and RTL follow in the reference's order, with the same labels and icons. Basic, With icon and Formatting stay last, as RemixCN's own.
2. **Same: behavior.** On both sites, a pointer press, Space and Enter each flip `aria-pressed`. Hover changes only the background. Tab reaches the same toggles in the same order, and a click on a disabled toggle neither presses it nor focuses it. In the compared examples, no press moves the preview or the toggle. Radius (8px), side padding (10px) and text size match.
3. **Differs for accessibility: names.** The RTL toggle is named in Arabic, "إشارة مرجعية", the language of its text, where the reference's is named "Toggle bookmark". Borders are 3:1 against the background (gray 134 against the reference's 229), as `theme.test.ts` requires, and focus is the theme's 2px outline instead of a 3px translucent ring.
4. **Differs for motion.** RemixCN's background transition runs for the theme's 100ms where the reference's runs for 150ms, and reduced motion sets it to 0.
5. **Differs for the default look ([#410](https://github.com/janhesters/remixcn/issues/410)).** Toggle keeps Vega's sizes in `registry/ui/toggle.tsx`. The sm, default and lg toggles measure 32, 36 and 40px against Nova's 28, 32 and 36px. The lead's icon is 16px against 14px. The baseline measured the same heights, so this batch didn't change them. The font differs as on every page, since RemixCN loads none, so widths differ by a few pixels.

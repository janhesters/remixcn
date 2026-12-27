# Toggle

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: nothing of its own.

**Its own batch.** Every reference example now has its counterpart, in the reference's order, and each toggle presses, releases, takes focus and refuses a disabled press as the reference's does. What still differed then was Toggle's own size: its sm, default and lg toggles are 4px taller than Nova's, with 16px icons against 14px. That comes from the shared styles, which [#410](https://github.com/janhesters/remixcn/issues/410) sweeps after [#260](https://github.com/janhesters/remixcn/pull/260). Under R-1302 this batch's comparison is finished on these base styles, and the row stays Pending until #410 lands.

**Sizes and pressed look since then:** [#1498](https://github.com/janhesters/remixcn/issues/1498) gave toggles shadcn's heights, padding, icon and pressed fill, and keeps the bar for readers who ask for more contrast. [Nova measures](#nova-measures-1498) has the comparison.

## Nova measures (#1498)

[#1498](https://github.com/janhesters/remixcn/issues/1498) settles row 26 of the [earlier decisions](prior-decisions.md#decisions) for Toggle, with its own share of rows 15 and 23, and replaces finding 5 below.

| Input | Value |
| --- | --- |
| Captured | 2026-12-23, by [`batches/1498/toggle.ts`](batches/1498/toggle.ts) |
| Reference | https://ui.shadcn.com/docs/components/base/toggle, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, style `base-nova` |
| Before | `c5eb52ceb`, main's commit this change starts from |
| After | `5bc2cc37b` of [#1555](https://github.com/janhesters/remixcn/pull/1555) |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 with a mouse and 390×844 with touch, light and dark |

Pictures of shadcn, before and after at one scale, at rest, focused and pressed: [desktop light](evidence/toggle/1498/pairs/toggle-desktop-light.webp), [desktop dark](evidence/toggle/1498/pairs/toggle-desktop-dark.webp), [phone light](evidence/toggle/1498/pairs/toggle-mobile-light.webp), [phone dark](evidence/toggle/1498/pairs/toggle-mobile-dark.webp).

| Measure | shadcn | Before | After | Differences settled |
| --- | --- | --- | --- | --- |
| Height of sm, default and lg | 28, 32, 36px | 32, 36, 40px | 28, 32, 36px | `toggle-990e3`, `toggle-62533`, `toggle-d6fa2` |
| Height that takes a press | 28, 32, 36px | 32, 36, 40px | 28, 32, 36px | `toggle-6b0c0`, `toggle-a60b2`, `toggle-4560a` |
| Block padding | 0px | 1px | 0px | `toggle-0261f` |
| Side padding and border, outline | 11px | 11px | 11px | |
| Side padding and border, default variant | 10px | 11px | 10px | `toggle-0261f` |
| Icon in sm | 14px | 16px | 14px | `toggle-72d55` |
| Line height of sm, on a page at 1.75 and at 1.5 | 22.4px, 19.2px | 18.29px | 22.4px, 19.2px | `toggle-2c0b1` |
| Shadow of outline | none | 0 1px 2px at 5% black | none | `toggle-a540b` |
| Border with keyboard focus, light | rgb(161, 161, 161) | rgb(229, 229, 229) | rgb(161, 161, 161) | `toggle-1df26` |
| Border with keyboard focus, dark | rgb(115, 115, 115) | rgb(255, 255, 255) at 15% | rgb(115, 115, 115) | `toggle-41590` |
| Pressed, light | fill rgb(245, 245, 245) | the same, and a 2px bar in the text color | fill rgb(245, 245, 245) | row 26 |
| Pressed, dark | fill rgb(38, 38, 38) | the same, and a 2px bar in the text color | fill rgb(38, 38, 38) | row 26 |
| Cursor | default | default | default | row 15, fixed by [#1487](https://github.com/janhesters/remixcn/issues/1487) |

- **Line height.** A small toggle takes the line height around it, as a small button does. shadcn's page is set at 1.75 and RemixCN's previews at 1.5, so [`summary.md`](evidence/toggle/1498/summary.md) reads 22.4px beside 19.2px. The toggle's height doesn't depend on it.
- **Pointer, touch and keyboard.** Each toggle answers a click, or on the phone a tap, just inside each of its four edges, on all three sites. Enter and Space each change it once.
- **More contrast.** A reader who asks for more contrast keeps the 2px bar under a pressed toggle, beside the stronger border: rgb(134, 134, 134) in light and rgb(115, 115, 115) in dark.
- **Forced colors.** A pressed toggle has a 3px bottom border in the system's highlight color, where its fill doesn't show, and focus keeps the 2px outline. Reduced motion takes 0s.

What still differs:

| Difference | shadcn | RemixCN | Why | Owner |
| --- | --- | --- | --- | --- |
| Border of the default variant | none, with 10px side padding | A transparent 1px border inside the same size, with 9px side padding | Better: an invalid toggle and forced colors draw that border, and nothing moves. The pixels are the same at rest | Kept here |
| Focus (row 5) | A 3px ring at 50% | A 2px outline, 2px away, beside the same border | The shared focus style | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Text, light (row 8) | rgb(0, 0, 0) | rgb(10, 10, 10) | The theme's Neutral tokens | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Font (row 9) | Geist | Inter, where it's installed | RemixCN loads no font, so widths differ by a few pixels | [#1477](https://github.com/janhesters/remixcn/issues/1477) |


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
5. **The default look (sizes fixed by [#1498](https://github.com/janhesters/remixcn/issues/1498)).** Before [#1498](#nova-measures-1498), Toggle kept Vega's sizes in `registry/ui/toggle.tsx`. The sm, default and lg toggles measure 32, 36 and 40px against Nova's 28, 32 and 36px. The lead's icon is 16px against 14px. The baseline measured the same heights, so this batch didn't change them. The font differs as on every page, since RemixCN loads none, so widths differ by a few pixels.

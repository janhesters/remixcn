# Kbd

**Result: Differs, for Remix or accessibility.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its buttons keep no hover look since [#1633](batches/1633/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: a screen reader hears the keys' names (row 99), and the search field's type.

**Its own batch.** Every reference example has its counterpart, in the reference's order, with the same keys, sizes and tooltips, and since [#1510](https://github.com/janhesters/remixcn/issues/1510) a key in an Input Group has Nova's 5px corners. [Nova measures](#nova-measures-1510) has that comparison. What still differs belongs to shared parts: the text color, the font and the focus outline, which [#1479](https://github.com/janhesters/remixcn/issues/1479) records, and the size of the Input Group around a key, which [#1492](https://github.com/janhesters/remixcn/issues/1492) owns. The row stayed Pending then until those are settled.

## Nova measures (#1510)

[#1510](https://github.com/janhesters/remixcn/issues/1510) settles row 35 of the [earlier decisions](prior-decisions.md#decisions), and replaces the key's radius in finding 8 below. [The batch's page](batches/1510/README.md) has the inputs, the measured differences and what still differs, and [`summary.md`](batches/1510/evidence/summary.md) every value that changed.

| Measure | shadcn | Before | After |
| --- | --- | --- | --- |
| Corners of a key directly in an Input Group's addon | 5px | 6px | 5px |
| Corners of any other key | 6px | 6px | 6px |
| Height and least width of a key | 20px | the same | the same |
| Padding of a key, gap of a group | 0px 4px, 4px | the same | the same |
| Fill and text of a key, light | rgb(245, 245, 245), rgb(115, 115, 115) | the same | the same |
| Fill and text of a key in a tooltip, light | rgb(255, 255, 255) at 20%, rgb(255, 255, 255) | the same | the same |

- **Where the 5px comes from.** Nova gives a key that is an addon's own child the group's 10px less 5px. A key inside a `kbd.group()` there keeps 6px on both sides.
- **Height of Ctrl + B.** It's a line of the page's text: 26.25px on shadcn's docs, 24px on RemixCN's. With the same text around it, both are 24px.
- **Pointer, touch and keyboard.** A press on the K key focuses the field, and one on Accept's key presses the button, on all three pages.

Pictures of shadcn, before and after at one scale: [the corners up close](batches/1510/evidence/pairs/corners-light.webp), [desktop light](batches/1510/evidence/pairs/kbd-desktop-light.webp), [desktop dark](batches/1510/evidence/pairs/kbd-desktop-dark.webp), [phone light](batches/1510/evidence/pairs/kbd-phone-light.webp), [phone dark](batches/1510/evidence/pairs/kbd-phone-dark.webp).

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-03 03:39 Europe/Zurich (`2026-12-03T02:39:54Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/kbd, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`. Uncustomized Base UI view: style `base-nova`, Lucide icons, in a fresh context without cookies or storage |
| RemixCN | The submitted build: commit `28d3012` of #241's branch, on main at `bf38388`, built with `bun run build:site` and served with `bun run preview:site`, as GitHub Pages serves it |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each page's theme was read back from its preview's background |
| Reproduce | `bun run parity:capture kbd --remixcn http://localhost:4441 --ref <commit>`, then `node docs/component-parity/popups.ts kbd --remixcn http://localhost:4441 --ref <commit>` for the tooltips; [`specs.ts`](specs.ts) holds the example map and the measured parts |

The evidence is in [`evidence/kbd/`](evidence/kbd/): [`summary.md`](evidence/kbd/summary.md) has a table per example and combination with links to every pair, and [`capture.json`](evidence/kbd/capture.json) every measured value: the computed styles of each part, the rendered structure, the accessibility tree and the focus order. [`popups.json`](evidence/kbd/popups.json) has each scripted tooltip step on both sites: hover, leave, keyboard focus and Escape, and its motion from the hover and the leave until it settles: its opacity and transform on every frame and every 8ms, and each animation and transition with when it started and ended. A record that couldn't see the whole motion, because the page left a gap over 50ms between samples or the popup hadn't settled within 3 seconds, says why in `incomplete`.

A baseline of the deployed site, taken the same evening before the change, found the missing examples and the style differences this batch fixed. It stays in scratch; the numbers below quote it.

## Example inventory

| Reference | RemixCN | Pairs | Result |
| --- | --- | --- | --- |
| Lead preview | `KbdDemo` | [desktop-light](evidence/kbd/pairs/lead-desktop-light-rest.webp), [desktop-dark](evidence/kbd/pairs/lead-desktop-dark-rest.webp), [mobile-light](evidence/kbd/pairs/lead-mobile-light-rest.webp), [mobile-dark](evidence/kbd/pairs/lead-mobile-dark-rest.webp) | Fixed: example and the + size |
| Group | `KbdCombinations` | [desktop-light](evidence/kbd/pairs/group-desktop-light-rest.webp), [desktop-dark](evidence/kbd/pairs/group-desktop-dark-rest.webp), [mobile-light](evidence/kbd/pairs/group-mobile-light-rest.webp), [mobile-dark](evidence/kbd/pairs/group-mobile-dark-rest.webp) | Same structure, tree and focus order |
| Button | `KbdButton` | [desktop-light](evidence/kbd/pairs/button-desktop-light-rest.webp), [desktop-dark](evidence/kbd/pairs/button-desktop-dark-rest.webp), [mobile-light](evidence/kbd/pairs/button-mobile-light-rest.webp), [mobile-dark](evidence/kbd/pairs/button-mobile-dark-rest.webp) | Fixed: missing; Button size: #260 |
| Tooltip | `KbdTooltip` | [desktop-light](evidence/kbd/pairs/tooltip-desktop-light-rest.webp), [desktop-dark](evidence/kbd/pairs/tooltip-desktop-dark-rest.webp), [mobile-light](evidence/kbd/pairs/tooltip-mobile-light-rest.webp), [mobile-dark](evidence/kbd/pairs/tooltip-mobile-dark-rest.webp) | Fixed: missing; tooltip behavior same |
| Input Group | `KbdInputGroup` | [desktop-light](evidence/kbd/pairs/input-group-desktop-light-rest.webp), [desktop-dark](evidence/kbd/pairs/input-group-desktop-dark-rest.webp), [mobile-light](evidence/kbd/pairs/input-group-mobile-light-rest.webp), [mobile-dark](evidence/kbd/pairs/input-group-mobile-dark-rest.webp) | Fixed: missing; Input Group size: #260 |
| RTL | `KbdRtl` | [desktop-light](evidence/kbd/pairs/rtl-desktop-light-rest.webp), [desktop-dark](evidence/kbd/pairs/rtl-desktop-dark-rest.webp), [mobile-light](evidence/kbd/pairs/rtl-mobile-light-rest.webp), [mobile-dark](evidence/kbd/pairs/rtl-mobile-dark-rest.webp) | Fixed: missing |
| None | `KbdBasic` (RemixCN only) | [desktop-light](evidence/kbd/pairs/basic-desktop-light-rest.webp), [desktop-dark](evidence/kbd/pairs/basic-desktop-dark-rest.webp), [mobile-light](evidence/kbd/pairs/basic-mobile-light-rest.webp), [mobile-dark](evidence/kbd/pairs/basic-mobile-dark-rest.webp) |  |
| None | `KbdWithIcons` (RemixCN only) | [desktop-light](evidence/kbd/pairs/with-icons-desktop-light-rest.webp), [desktop-dark](evidence/kbd/pairs/with-icons-desktop-dark-rest.webp), [mobile-light](evidence/kbd/pairs/with-icons-mobile-light-rest.webp), [mobile-dark](evidence/kbd/pairs/with-icons-mobile-dark-rest.webp) |  |
| None | `KbdInControls` (RemixCN only) | [desktop-light](evidence/kbd/pairs/in-controls-desktop-light-rest.webp), [desktop-dark](evidence/kbd/pairs/in-controls-desktop-dark-rest.webp), [mobile-light](evidence/kbd/pairs/in-controls-mobile-light-rest.webp), [mobile-dark](evidence/kbd/pairs/in-controls-mobile-dark-rest.webp) |  |
| None | `KbdWithSamp` (RemixCN only) | [desktop-light](evidence/kbd/pairs/with-samp-desktop-light-rest.webp), [desktop-dark](evidence/kbd/pairs/with-samp-desktop-dark-rest.webp), [mobile-light](evidence/kbd/pairs/with-samp-mobile-light-rest.webp), [mobile-dark](evidence/kbd/pairs/with-samp-mobile-dark-rest.webp) |  |

The tooltips were opened on both sites in all four combinations: [Save](evidence/kbd/pairs/tooltip-save-desktop-light-popup.webp) and [Print](evidence/kbd/pairs/tooltip-print-desktop-light-popup.webp) at 1280 in light; [`popups.json`](evidence/kbd/popups.json) has every step.

## Findings

1. **Fixed: examples.** The deployed page had no Button, Tooltip, Input Group or RTL example. It now leads with the reference's demo, the four modifier keys and Ctrl + B, and Group, Button, Tooltip, Input Group and RTL follow in the reference's order. Basic, With icons, In controls and With samp stay last, as RemixCN's own.
2. **Fixed: a combination's size.** A `kbd` takes the browser's monospace font at a smaller size, so the `+` in Ctrl + B showed at 13px. The reference's group is its mono font, Geist Mono, at the text's size, as Tailwind's reset sets a `kbd`. `kbd.group()` now takes the theme's mono font at `1em`, so the `+` is the size of the text around it.
3. **Same.** Keys are 20px tall with a 20px minimum width and 4px padding, at 12px. Group's structure, accessibility tree and focus order match.
4. **Same: tooltips.** On both sites, hovering Save or Print shows its tooltip 4px above the button, centered, with the same text, keys, padding and 32px height, leaving hides it, keyboard focus shows it, and Escape hides it.
5. **Same focus order.** The capture starts from the tab stop before each preview, so Button, Tooltip and Input Group list their controls: the Accept button, the Save and Print buttons, and the search field, one tab stop each and in the same order on both sites. Only their names differ, as finding 7 says: "Accept ⏎ Enter" for "Accept ⏎", and a field named "Search" where the reference's has no name. RemixCN's tooltip buttons carry the `tooltip-trigger` slot.
6. **Motion (fixed by [#1489](https://github.com/janhesters/remixcn/issues/1489)).** All 32 records are complete on both sites. In each opening record, the reference's tooltip runs its 150ms `enter` animation: it fades in from 0, grows from 95% and slides 8px toward its button, and settles 173–208ms after the hover. In each closing record, its 150ms `exit` animation fades it out, and the tooltip is gone 167–199ms after the leave. RemixCN's tooltip fades in with a 100ms opacity transition on the theme's ease-out and settles 103–123ms after the hover. It doesn't grow or slide, as the repo keeps a popup's box still for its anchor positioning, and it's gone 16–19ms after the leave, with nothing running. That's Tooltip's own motion, which this batch doesn't change. That was before [#1489](https://github.com/janhesters/remixcn/issues/1489). Now the tooltip grows and slides in and shrinks out in 150ms, as the reference's does ([Popups](popups.md#what-changed)).
7. **Differs for accessibility.** The symbol keys, such as ⌘, carry their names for screen readers, "Command" and so on, and the return key reads "Enter". The search field is named "Search". RemixCN's tooltip has `role="tooltip"`, describes its trigger through `aria-describedby`, and stays in the document while closed, as a native popover does.
8. **Differed for the default look ([#232](https://github.com/janhesters/remixcn/issues/232)).** This is the look of 3 December 2026; [Nova measures](#nova-measures-1510) has the keys' corners since. The font and colors differ as on every page, and with them the keys' widths by a few pixels. A key's radius is 2px against 6px, the theme's radius token. The Button group around the tooltips is 36px against 32px and Input Group 36px against 32px with a darker border, their own sizes, which #260 changes.

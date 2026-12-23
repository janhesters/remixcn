# Popups: placement, padding and motion

[#1489](https://github.com/janhesters/remixcn/issues/1489) gave RemixCN's popups shadcn's own placement, padding and motion. This page holds the comparison of nine components, the check of all 27 pages that show a popup, and what still differs. It settles rows 13, 30, 80 and 146 and the tooltip's part of row 35 of the [earlier decisions](prior-decisions.md#decisions).

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-23T07:05:06Z, Chromium 156.0.8078.4, headless |
| Reference | shadcn's live Base UI pages, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2` |
| Before | Commit [`ac6133cc5`](https://github.com/janhesters/remixcn/tree/ac6133cc5), with [#1487](https://github.com/janhesters/remixcn/issues/1487)'s control states |
| After | Commit [`91593f400`](https://github.com/janhesters/remixcn/tree/91593f400), built with `bun run build:site` |
| Windows and themes | 1280×800 and 390×844, light and dark, by `prefers-color-scheme`. All three sites are pictured at one scale |
| Input | A real pointer and the keyboard, and taps on the phone-sized window |
| Reproduce | [`batches/1489/`](batches/1489/README.md) |

[#1520](https://github.com/janhesters/remixcn/pull/1520), at `72e95aaac`, measured the same deployment and names the same differences: `vega` (padding and gap), `hairline` (the border), `room` (the side on a phone), `docs-tokens` (colors) and `popup-shadow`. It has no record of a motion, so this capture measured those itself.

## Pictures

Each one shows shadcn, before and after beside each other, with every popup opened by the pointer and then from the keyboard, so the focused trigger shows too.

| Component | Pictures |
| --- | --- |
| Popover | [1280×800 light](evidence/popups/1489/pairs/popover-desktop-light.webp) · [1280×800 dark](evidence/popups/1489/pairs/popover-desktop-dark.webp) · [390×844 light](evidence/popups/1489/pairs/popover-phone-light.webp) · [390×844 dark](evidence/popups/1489/pairs/popover-phone-dark.webp) |
| Hover Card | [1280×800 light](evidence/popups/1489/pairs/hover-card-desktop-light.webp) · [1280×800 dark](evidence/popups/1489/pairs/hover-card-desktop-dark.webp) · [390×844 light](evidence/popups/1489/pairs/hover-card-phone-light.webp) · [390×844 dark](evidence/popups/1489/pairs/hover-card-phone-dark.webp) |
| Tooltip | [1280×800 light](evidence/popups/1489/pairs/tooltip-desktop-light.webp) · [1280×800 dark](evidence/popups/1489/pairs/tooltip-desktop-dark.webp) · [390×844 light](evidence/popups/1489/pairs/tooltip-phone-light.webp) · [390×844 dark](evidence/popups/1489/pairs/tooltip-phone-dark.webp) |
| Dropdown Menu | [1280×800 light](evidence/popups/1489/pairs/dropdown-menu-desktop-light.webp) · [1280×800 dark](evidence/popups/1489/pairs/dropdown-menu-desktop-dark.webp) · [390×844 light](evidence/popups/1489/pairs/dropdown-menu-phone-light.webp) · [390×844 dark](evidence/popups/1489/pairs/dropdown-menu-phone-dark.webp) |
| Context Menu | [1280×800 light](evidence/popups/1489/pairs/context-menu-desktop-light.webp) · [1280×800 dark](evidence/popups/1489/pairs/context-menu-desktop-dark.webp) · [390×844 light](evidence/popups/1489/pairs/context-menu-phone-light.webp) · [390×844 dark](evidence/popups/1489/pairs/context-menu-phone-dark.webp) |
| Menubar | [1280×800 light](evidence/popups/1489/pairs/menubar-desktop-light.webp) · [1280×800 dark](evidence/popups/1489/pairs/menubar-desktop-dark.webp) · [390×844 light](evidence/popups/1489/pairs/menubar-phone-light.webp) · [390×844 dark](evidence/popups/1489/pairs/menubar-phone-dark.webp) |
| Navigation Menu | [1280×800 light](evidence/popups/1489/pairs/navigation-menu-desktop-light.webp) · [1280×800 dark](evidence/popups/1489/pairs/navigation-menu-desktop-dark.webp) · [390×844 light](evidence/popups/1489/pairs/navigation-menu-phone-light.webp) · [390×844 dark](evidence/popups/1489/pairs/navigation-menu-phone-dark.webp) |
| Select | [1280×800 light](evidence/popups/1489/pairs/select-desktop-light.webp) · [1280×800 dark](evidence/popups/1489/pairs/select-desktop-dark.webp) · [390×844 light](evidence/popups/1489/pairs/select-phone-light.webp) · [390×844 dark](evidence/popups/1489/pairs/select-phone-dark.webp) |
| Combobox | [1280×800 light](evidence/popups/1489/pairs/combobox-desktop-light.webp) · [1280×800 dark](evidence/popups/1489/pairs/combobox-desktop-dark.webp) · [390×844 light](evidence/popups/1489/pairs/combobox-phone-light.webp) · [390×844 dark](evidence/popups/1489/pairs/combobox-phone-dark.webp) |

RemixCN names Inter and loads no font, so the captured machine draws its text in its own sans-serif, a few pixels narrower or wider than shadcn's.

## What changed

[`summary.md`](evidence/popups/1489/summary.md) lists every changed value and [`popups.json`](evidence/popups/1489/popups.json) every reading.

| Row | Part | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| 30 | Padding of Popover and Hover Card | 10px | 16px | The same as shadcn |
| 30 | Gap between a Popover's parts | 10px | 16px | The same as shadcn |
| 80 | Hover Card's Right example at 390 | Below its button, 256px wide | On the left, 249px wide | The same as shadcn |
| 35 | Tooltip's corner | 8px | 8px | 8px. shadcn's page showed 4px when row 35 was written and shows 8px now |
| 13, 146 | Opening | Fades in, grows from 95% and slides 8px from its trigger in 100ms, 150ms for a tooltip, on `ease` | Faded in over 100ms | The same as shadcn |
| 13, 146 | Closing | Fades out and shrinks to 95% where it is, in the same time | Faded out over 100ms | The same as shadcn |
| 13, 146 | Navigation Menu's panel | Grows from 90% in 350ms and shrinks back in 150ms, on `cubic-bezier(0.22, 1, 0.36, 1)` | Faded in and out over 100ms | The same as shadcn |
| 13, 146 | Select's list over its trigger | Opens and closes at once | At once | The same as shadcn |

- **The motion's origin** is the trigger's middle, or the point nearest to it, as on shadcn's site.
- **Nothing jumps.** No popup moved after it came to rest, and a press in the middle and near each corner reaches every popup. [`anchor-position.ts`](../../registry/lib/anchor-position.ts) measures the box as it rests, whatever the motion scales or moves, so the grow and slide no longer change where a popup lands. That was the reason for fading only.
- **A popup that fits nowhere across** keeps the side it asked for. Before, a wide popover at 390 could take the other side for one frame.
- **A popup the browser opened before the script ran** stays in view as the script takes it over, and doesn't grow in again. That came in a commit after the captured one and changes nothing else.
- **Narrow windows.** Popover, Hover Card, Tooltip and submenus move below or above their trigger when neither side has room. Top-level menus, Select and Combobox don't, as Base UI's don't.
- **Reduced motion** opens and closes every popup at once. **Forced colors** keep every 1px border, and the tooltip's outline.
- **Focus** goes where it went before, and Escape gives it back to the trigger. A popover that gets focus itself still shows an outline, which shadcn's hides.

[`test/overlays.test.e2e.ts`](../../test/overlays.test.e2e.ts) and [`test/dropdown-menu.test.e2e.ts`](../../test/dropdown-menu.test.e2e.ts) check these as the browser paints them, and [`anchor-position.test.browser.tsx`](../../registry/lib/anchor-position.test.browser.tsx) the resting box and the side.

## Every page with a popup

[`catalog.md`](evidence/popups/1489/catalog.md) opens up to five popups of each kind on the 27 pages that rows 13, 30, 35, 80 and 146 list, on shadcn's site and after, at both widths. Every popup that both sites show opens and closes with the same length, opacity and size. Padding and corners match on every page but two:

- **Bubble and Message Scroller.** shadcn draws these two pages' demos in Rhea, another of its styles, with rounder corners and 16px padding. RemixCN follows Nova, shadcn's default style, as their records say for [Bubble](bubble.md#findings) and [Message Scroller](message-scroller.md#findings).
- **Chart** shows no popup with a trigger on either site. **Calendar** shows a popover on RemixCN only, the same one as Date Picker's.

## What still differs

| Difference | Where | Why it stays | Owner |
| --- | --- | --- | --- |
| A 1px border, against a 1px ring drawn as a shadow, so a popup is 2px taller | Every popup but Tooltip | Forced colors keep borders and drop shadows ([row 10](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| Fields are 36px tall, against 32px, so the lead popover is 248px tall, against 230px | Popover | Input's own size | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| The menus' widths, and the lead menu's height at 1280 | Dropdown Menu, Context Menu, Menubar | The menus' own sizes | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| The panel is 180px tall, against 170px, and Enter leaves focus on the button | Navigation Menu | The component's own size and keys | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| A switch between two panels resizes and fades in 100ms, against 350ms | Navigation Menu | The component's own motion | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| The list's size, and focus stays on the trigger | Select | The component's own size and focus | [#1494](https://github.com/janhesters/remixcn/issues/1494) |
| The list is 22px taller, centers on its input 7px below it, against starting at its edge 6px below | Combobox | The component's own size and placement | [#1496](https://github.com/janhesters/remixcn/issues/1496) |
| The country list opens below with 318px of room there, against above. Both open it below with 384px | Combobox | shadcn's list asks for more room than it takes | [#1496](https://github.com/janhesters/remixcn/issues/1496) |
| The background is rgb(10, 10, 10) in light, against black | Tooltip | shadcn's docs site paints its own theme ([row 8](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| Text widths, and with them positions by a few pixels | Every popup | RemixCN loads no font ([row 9](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| Tab leaves an open popover, and a card opens at once on keyboard focus | Popover, Hover Card | Kept: the first matches Base UI ([row 79](prior-decisions.md#decisions)), the second is better for the keyboard ([row 81](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |

The panel switch was read from the running transitions in Chromium at 1280: shadcn's panel moves over 350ms on `cubic-bezier(0.22, 1, 0.36, 1)`, RemixCN's takes its new width and height over 100ms on `cubic-bezier(0, 0, 0.2, 1)`.

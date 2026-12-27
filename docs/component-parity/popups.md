# Popups: placement, padding and motion

[#1489](https://github.com/janhesters/remixcn/issues/1489) gave RemixCN's popups shadcn's own placement, padding and motion. This page holds the comparison of nine components, the check of all 27 pages that show a popup, and what still differs. It settles rows 13, 30, 80 and 146 and the tooltip's part of row 35 of the [earlier decisions](prior-decisions.md#decisions).

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-23T08:28:47Z, Chromium 156.0.8078.4, headless |
| Reference | shadcn's live Base UI pages, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2` |
| Before | Commit [`460cb1bda`](https://github.com/janhesters/remixcn/tree/460cb1bda), main, with [#1487](https://github.com/janhesters/remixcn/issues/1487)'s control states and [#1490](https://github.com/janhesters/remixcn/issues/1490)'s buttons |
| After | Commit [`754f307aa`](https://github.com/janhesters/remixcn/tree/754f307aa), the last one that changes a component, built with `bun run build:site` |
| Windows and themes | 1280×800 and 390×844, light and dark, by `prefers-color-scheme`. All three sites are pictured at one scale, in a browser that runs at 2x |
| Input | A real pointer and the keyboard, and taps on the phone-sized window. Context Menu: a right click and Shift+F10 at both sizes, and a held touch on the phone-sized one |
| Reproduce | [`batches/1489/`](batches/1489/README.md) |

[#1520](https://github.com/janhesters/remixcn/pull/1520), at `72e95aaac`, measured the same deployment and names the same differences: `vega` (padding and gap), `hairline` (the border), `room` (the side on a phone), `docs-tokens` (colors) and `popup-shadow`. It has no record of a motion, so this capture measured those itself.

## Pictures

Each one shows shadcn, before and after beside each other, with every popup opened by the pointer and then from the keyboard, so the focused trigger shows too. Context Menu's have a row for each [way in](#context-menus-ways-in).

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
- **A popup the browser opened before the script ran** stays in view as the script takes it over, and doesn't grow in again.
- **Narrow windows.** Popover, Hover Card, Tooltip and submenus move below or above their trigger when neither side has room. Top-level menus, Select and Combobox don't, as Base UI's don't.
- **Reduced motion** opens and closes every popup at once. **Forced colors** keep every 1px border, and the tooltip's outline.
- **Focus** goes where it went before, and Escape gives it back to the trigger. A popover that gets focus itself still shows an outline, which shadcn's hides.

[`test/overlays.test.e2e.ts`](../../test/overlays.test.e2e.ts) and [`test/dropdown-menu.test.e2e.ts`](../../test/dropdown-menu.test.e2e.ts) check these as the browser paints them, and [`anchor-position.test.browser.tsx`](../../registry/lib/anchor-position.test.browser.tsx) the resting box and the side.

## Colors

The computed colors of each open popup, the same at 1280 and 390 and the same before and after. The edge is shadcn's 1px ring and RemixCN's 1px border.

| Popups | Theme | Part | shadcn | RemixCN |
| --- | --- | --- | --- | --- |
| Every one but Tooltip | Light | Background | rgb(255 255 255) | The same |
| Every one but Tooltip | Light | Text | rgb(0 0 0) | rgb(10 10 10) |
| Every one but Tooltip | Light | Edge | rgb(0 0 0 / 10%) | rgb(10 10 10 / 10%) |
| Every one but Tooltip | Dark | Background | rgb(23 23 23) | The same |
| Every one but Tooltip | Dark | Text | rgb(250 250 250) | The same |
| Every one but Tooltip | Dark | Edge | rgb(250 250 250 / 10%) | The same |
| Tooltip | Light | Background | rgb(0 0 0) | rgb(10 10 10) |
| Tooltip | Light | Text | rgb(255 255 255) | The same |
| Tooltip | Dark | Background | rgb(250 250 250) | The same |
| Tooltip | Dark | Text | rgb(10 10 10) | The same |
| Dropdown Menu, Context Menu, Menubar, Select, Combobox | Light | Item under the pointer: fill, text | rgb(245 245 245), rgb(23 23 23) | The same |
| Dropdown Menu, Context Menu, Menubar, Select, Combobox | Dark | Item under the pointer: fill, text | rgb(64 64 64), rgb(250 250 250) | rgb(38 38 38), rgb(250 250 250) |

Tooltip draws no edge on either site. The values that differ come from the theme shadcn's docs site paints over its Neutral one, black text in light and a lighter `--accent` in dark ([row 8](prior-decisions.md#decisions), [Colors](colors.md)). The items were read once at 1280 on the same builds, apart from the capture.

## Context Menu's ways in

Both sites read the lead menu and the Submenu example in full for each way in. shadcn's area takes no focus, so Shift+F10 opens nothing there. To compare the rest, the capture also gives shadcn's area a `tabindex`, which its rows call `focusable`. Offsets are the menu's corner from its area's corner, across and down.

| Way in | Window | shadcn | RemixCN, before and after |
| --- | --- | --- | --- |
| Right click, 20px 20px into the area | Both | Opens 21px 25px in, beside the pointer | The same, within 1px |
| Touch held 20px 20px into the area | 390 | Opens 30px 24px in, 10px beside the finger | Opens 20px 24px in, under the finger |
| Shift+F10 | Both | Stays closed | Opens, as below |
| Shift+F10 on a focusable area | 1280 | Opens at the area's middle, 160px 94px in | Opens at the area's start edge, 0px 100px above its top |
| Shift+F10 on a focusable area | 390 | Opens at the area's middle, 128px 77px in | Opens at the area's start edge, 0px 177px in |

- **The same for every way in:** the opening and closing motion, 4px of padding, a 10px corner, the colors, and presses that reach the menu. No menu moves once it's open.
- **Focus** goes into the menu from the keyboard on both sites, and Escape gives it back to the area. RemixCN shows its focus outline on the first item ([row 5](prior-decisions.md#decisions)), and shadcn's highlights none until an arrow key.
- **The submenu** opens beside its item with every way in. From a focusable area at 390, shadcn's menu starts at the middle, so its submenu opens on the left, and RemixCN's on the right.

This change made none of these differences: before and after read the same. Where a touch and a key open the menu is [#1488](https://github.com/janhesters/remixcn/issues/1488)'s, and the area's focus is kept.

## Every page with a popup

[`catalog.md`](evidence/popups/1489/catalog.md) opens up to five popups of each kind on the 27 pages that rows 13, 30, 35, 80 and 146 list, on shadcn's site and after, at both widths. Every popup that both sites show opens and closes with the same length, opacity and size. Padding and corners match on every page but two:

- **Bubble and Message Scroller.** shadcn draws these two pages' demos in Rhea, another of its styles, with rounder corners and 16px padding. RemixCN follows Nova, shadcn's default style, as their records say for [Bubble](bubble.md#findings) and [Message Scroller](message-scroller.md#findings).
- **Message Scroller's** fourth dropdown opened above its button on shadcn's page in this run and below it in three others, so the table lists its side. RemixCN's opened below each time.
- **Chart** shows no popup with a trigger on either site. **Calendar** shows a popover on RemixCN only, the same one as Date Picker's.

## What still differs

This is what the comparison found. The component batches and [#1478's family comparison](batches/1478/README.md) settled every row since: an "until" names the change that removed the difference, and the others are kept on purpose.

| Difference | Where | Why it stays | Owner |
| --- | --- | --- | --- |
| A 1px border, against a 1px ring drawn as a shadow, so a popup is 2px taller | Every popup but Tooltip | Forced colors keep borders and drop shadows ([row 10](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| Fields are 36px tall, against 32px, so the lead popover is 248px tall, against 230px | Popover, until [#1491](input.md#nova-comparison) gave them 32px | Input's own size | [#1491](https://github.com/janhesters/remixcn/issues/1491) |
| The menus' widths, and the lead menu's height at 1280 | Dropdown Menu, Context Menu, Menubar, until [#1488](dropdown-menu.md#nova-comparison) matched them | The menus' own sizes | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| A held touch opens the menu under the finger, against 10px beside it, and Shift+F10 at the area's edge, against its middle | Context Menu, until [#1488](context-menu.md#nova-comparison) matched both | The menu's own placement | [#1488](https://github.com/janhesters/remixcn/issues/1488) |
| The area takes focus, so Shift+F10 opens the menu | Context Menu | Kept: a keyboard path shadcn's area lacks ([row 78](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| The panel is 180px tall, against 170px, and Enter leaves focus on the button | Navigation Menu, until [#1505](navigation-menu.md#nova-comparison) matched both | The component's own size and keys | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| A switch between two panels resizes and fades in 100ms, against 350ms | Navigation Menu, until [#1505](navigation-menu.md#nova-comparison) matched it | The component's own motion | [#1505](https://github.com/janhesters/remixcn/issues/1505) |
| The list's size | Select, until [#1494](select.md#nova-measures-1494) matched it | The component's own size | [#1494](https://github.com/janhesters/remixcn/issues/1494) |
| Focus stays on the trigger | Select | Kept: the trigger names the active option, and a native control works without a script | [#1494](https://github.com/janhesters/remixcn/issues/1494) |
| The list is 22px taller, centers on its input 7px below it, against starting at its edge 6px below | Combobox, until [#1496](combobox.md#nova-measures-1496) matched its size and start | The component's own size and placement | [#1496](https://github.com/janhesters/remixcn/issues/1496) |
| The country list opens below with 318px of room there, against above. Both open it below with 384px | Combobox | Kept: shadcn's list asks for more room than it takes | [#1496](https://github.com/janhesters/remixcn/issues/1496) |
| Text and edge are made from rgb(10 10 10) in light, against black, and so is Tooltip's background. A dark menu's or list's item under the pointer is rgb(38 38 38), against rgb(64 64 64) ([Colors](#colors)) | Every popup | shadcn's docs site paints its own theme ([row 8](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| Text widths, and with them positions by a few pixels | Every popup | RemixCN loads no font ([row 9](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| Tab leaves an open popover, and a card opens at once on keyboard focus | Popover, Hover Card | Kept: the first matches Base UI ([row 79](prior-decisions.md#decisions)), the second is better for the keyboard ([row 81](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |

The panel switch was read from the running transitions in Chromium at 1280: shadcn's panel moves over 350ms on `cubic-bezier(0.22, 1, 0.36, 1)`, RemixCN's takes its new width and height over 100ms on `cubic-bezier(0, 0, 0.2, 1)`.

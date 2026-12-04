# hover-card: capture summary

Captured 2026-12-04T00:28:11.104Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture hover-card`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/hover-card, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4452/docs/components/hover-card/, 33bfba3a, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | HoverCardBasic |  |
| Basic | #basic | HoverCardBasic | The reference's Basic is its lead preview's demo, and RemixCN's Basic is its lead. |
| Sides | #sides | HoverCardSides |  |
| RTL | #rtl | HoverCardRtl |  |
| Delays | None | HoverCardDelays |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | yes | yes |
| Lead preview | mobile | no | yes | yes | yes |
| Basic | desktop | no | yes | yes | yes |
| Basic | mobile | no | yes | yes | yes |
| Sides | desktop | no | yes | yes | yes |
| Sides | mobile | no | yes | yes | yes |
| RTL | desktop | no | yes | no | yes |
| RTL | mobile | no | yes | no | yes |
| Delays | desktop | n/a | n/a | n/a | n/a |
| Delays | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 5, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 4, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 5, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | light / light | 5, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | dark / dark | 4, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | light / light | 5, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| Sides | desktop-light | [rest](pairs/sides-desktop-light-rest.webp) | light / light | 5, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| Sides | desktop-dark | [rest](pairs/sides-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| Sides | mobile-light | [rest](pairs/sides-mobile-light-rest.webp) | light / light | 5, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| Sides | mobile-dark | [rest](pairs/sides-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 5, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 5, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open | n/a: hover-card has no trigger to open |
| Delays | desktop-light | [rest](pairs/delays-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: hover-card has no trigger to open | n/a | n/a: hover-card has no trigger to open |
| Delays | desktop-dark | [rest](pairs/delays-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: hover-card has no trigger to open | n/a | n/a: hover-card has no trigger to open |
| Delays | mobile-light | [rest](pairs/delays-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: hover-card has no trigger to open | n/a | n/a: hover-card has no trigger to open |
| Delays | mobile-dark | [rest](pairs/delays-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: hover-card has no trigger to open | n/a | n/a: hover-card has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sides | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sides | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sides | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sides | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Delays | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Delays | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Delays | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Delays | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

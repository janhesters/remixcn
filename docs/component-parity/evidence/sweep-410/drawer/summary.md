# drawer: capture summary

Captured 2026-12-06T07:28:15.334Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture drawer`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/drawer, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/drawer/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | DrawerDemo |  |
| Position | #position | DrawerSides |  |
| Swipe Handle | #swipe-handle | DrawerWithSwipeHandle |  |
| Nested | #nested | DrawerNested |  |
| Non-modal | #non-modal | DrawerNonModal |  |
| Snap Points | #snap-points | DrawerSnapPoints |  |
| Responsive | #responsive | DrawerResponsive |  |
| Scrollable content | None | DrawerScrollableContent |  |
| Custom size | None | DrawerCustomSize |  |
| With form | None | DrawerWithForm |  |
| Controlled | None | DrawerControlled |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | yes | yes |
| Lead preview | mobile | no | yes | yes | yes |
| Position | desktop | no | yes | no | yes |
| Position | mobile | no | yes | no | yes |
| Swipe Handle | desktop | no | yes | yes | yes |
| Swipe Handle | mobile | no | yes | yes | yes |
| Nested | desktop | no | yes | yes | yes |
| Nested | mobile | no | yes | yes | yes |
| Non-modal | desktop | no | yes | no | yes |
| Non-modal | mobile | no | yes | no | yes |
| Snap Points | desktop | no | yes | yes | yes |
| Snap Points | mobile | no | yes | yes | yes |
| Responsive | desktop | no | yes | yes | yes |
| Responsive | mobile | no | yes | yes | yes |
| Scrollable content | desktop | n/a | n/a | n/a | n/a |
| Scrollable content | mobile | n/a | n/a | n/a | n/a |
| Custom size | desktop | n/a | n/a | n/a | n/a |
| Custom size | mobile | n/a | n/a | n/a | n/a |
| With form | desktop | n/a | n/a | n/a | n/a |
| With form | mobile | n/a | n/a | n/a | n/a |
| Controlled | desktop | n/a | n/a | n/a | n/a |
| Controlled | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Position | desktop-light | rest | light / light | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Position | desktop-dark | rest | dark / dark | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Position | mobile-light | rest | light / light | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Position | mobile-dark | rest | dark / dark | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Swipe Handle | desktop-light | rest | light / light | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Swipe Handle | desktop-dark | rest | dark / dark | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Swipe Handle | mobile-light | rest | light / light | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Swipe Handle | mobile-dark | rest | dark / dark | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Nested | desktop-light | rest | light / light | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Nested | desktop-dark | rest | dark / dark | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Nested | mobile-light | rest | light / light | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Nested | mobile-dark | rest | dark / dark | 5, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Non-modal | desktop-light | rest | light / light | 6, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Non-modal | desktop-dark | rest | dark / dark | 10, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Non-modal | mobile-light | rest | light / light | 6, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Non-modal | mobile-dark | rest | dark / dark | 10, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Snap Points | desktop-light | rest | light / light | 6, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Snap Points | desktop-dark | rest | dark / dark | 10, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Snap Points | mobile-light | rest | light / light | 6, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Snap Points | mobile-dark | rest | dark / dark | 10, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Responsive | desktop-light | rest | light / light | 6, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Responsive | desktop-dark | rest | dark / dark | 10, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Responsive | mobile-light | rest | light / light | 6, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Responsive | mobile-dark | rest | dark / dark | 10, n/a | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open | n/a: drawer has no trigger to open |
| Scrollable content | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| Scrollable content | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| Scrollable content | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| Scrollable content | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| Custom size | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| Custom size | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| Custom size | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| Custom size | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| With form | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| With form | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| With form | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| With form | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| Controlled | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| Controlled | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| Controlled | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |
| Controlled | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: drawer has no trigger to open | n/a | n/a: drawer has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Position | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Position | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Position | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Position | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Swipe Handle | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Swipe Handle | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Swipe Handle | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Swipe Handle | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Nested | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Nested | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Nested | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Nested | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Non-modal | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Non-modal | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Non-modal | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Non-modal | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Snap Points | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Snap Points | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Snap Points | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Snap Points | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Responsive | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Responsive | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Responsive | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Responsive | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Scrollable content | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Scrollable content | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Scrollable content | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Scrollable content | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Custom size | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Custom size | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Custom size | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Custom size | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

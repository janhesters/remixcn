# select: capture summary

Captured 2026-12-06T07:30:07.066Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture select`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/select, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/select/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | SelectBasic |  |
| Align Item With Trigger | #align-item-with-trigger | SelectItemAligned |  |
| Groups | #groups | SelectWithGroups |  |
| Scrollable | #scrollable | SelectLargeList |  |
| Disabled | #disabled | SelectDisabled |  |
| Invalid | #invalid | SelectInvalid |  |
| RTL | #rtl | SelectRtl |  |
| Sides | None | SelectSides |  |
| With icons | None | SelectWithIcons |  |
| Multiple | None | SelectMultiple |  |
| Sizes | None | SelectSizes |  |
| Plan | None | SelectPlan |  |
| With a button | None | SelectWithButton |  |
| With a field | None | SelectWithField |  |
| Inline | None | SelectInline |  |
| In a dialog | None | SelectInDialog |  |
| Controlled | None | SelectControlled |  |
| Form | None | SelectForm |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Align Item With Trigger | desktop | no | no | no | yes |
| Align Item With Trigger | mobile | no | no | no | yes |
| Groups | desktop | no | no | no | yes |
| Groups | mobile | no | no | no | yes |
| Scrollable | desktop | no | no | no | yes |
| Scrollable | mobile | no | no | no | yes |
| Disabled | desktop | no | no | yes | yes |
| Disabled | mobile | no | no | yes | yes |
| Invalid | desktop | no | no | no | yes |
| Invalid | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Sides | desktop | n/a | n/a | n/a | n/a |
| Sides | mobile | n/a | n/a | n/a | n/a |
| With icons | desktop | n/a | n/a | n/a | n/a |
| With icons | mobile | n/a | n/a | n/a | n/a |
| Multiple | desktop | n/a | n/a | n/a | n/a |
| Multiple | mobile | n/a | n/a | n/a | n/a |
| Sizes | desktop | n/a | n/a | n/a | n/a |
| Sizes | mobile | n/a | n/a | n/a | n/a |
| Plan | desktop | n/a | n/a | n/a | n/a |
| Plan | mobile | n/a | n/a | n/a | n/a |
| With a button | desktop | n/a | n/a | n/a | n/a |
| With a button | mobile | n/a | n/a | n/a | n/a |
| With a field | desktop | n/a | n/a | n/a | n/a |
| With a field | mobile | n/a | n/a | n/a | n/a |
| Inline | desktop | n/a | n/a | n/a | n/a |
| Inline | mobile | n/a | n/a | n/a | n/a |
| In a dialog | desktop | n/a | n/a | n/a | n/a |
| In a dialog | mobile | n/a | n/a | n/a | n/a |
| Controlled | desktop | n/a | n/a | n/a | n/a |
| Controlled | mobile | n/a | n/a | n/a | n/a |
| Form | desktop | n/a | n/a | n/a | n/a |
| Form | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 13, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 13, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Align Item With Trigger | desktop-light | rest | light / light | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Align Item With Trigger | desktop-dark | rest | dark / dark | 13, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Align Item With Trigger | mobile-light | rest | light / light | 17, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Align Item With Trigger | mobile-dark | rest | dark / dark | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Groups | desktop-light | rest | light / light | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Groups | desktop-dark | rest | dark / dark | 13, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Groups | mobile-light | rest | light / light | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Groups | mobile-dark | rest | dark / dark | 13, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Scrollable | desktop-light | rest | light / light | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Scrollable | desktop-dark | rest | dark / dark | 13, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Scrollable | mobile-light | rest | light / light | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Scrollable | mobile-dark | rest | dark / dark | 13, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Disabled | desktop-light | rest | light / light | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Disabled | desktop-dark | rest | dark / dark | 13, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Disabled | mobile-light | rest | light / light | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Disabled | mobile-dark | rest | dark / dark | 13, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Invalid | desktop-light | rest | light / light | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Invalid | desktop-dark | rest | dark / dark | 13, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Invalid | mobile-light | rest | light / light | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Invalid | mobile-dark | rest | dark / dark | 13, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| RTL | desktop-light | rest | light / light | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 13, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| RTL | mobile-light | rest | light / light | 15, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 13, n/a | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open | n/a: select has no trigger to open |
| Sides | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Sides | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Sides | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Sides | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| With icons | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| With icons | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| With icons | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| With icons | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Multiple | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Multiple | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Multiple | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Multiple | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Sizes | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Sizes | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Sizes | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Sizes | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Plan | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Plan | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Plan | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Plan | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| With a button | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| With a button | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| With a button | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| With a button | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| With a field | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| With a field | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| With a field | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| With a field | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Inline | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Inline | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Inline | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Inline | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| In a dialog | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| In a dialog | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| In a dialog | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| In a dialog | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Controlled | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Controlled | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Controlled | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Controlled | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Form | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Form | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Form | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |
| Form | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: select has no trigger to open | n/a | n/a: select has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Align Item With Trigger | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Align Item With Trigger | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Align Item With Trigger | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Align Item With Trigger | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Scrollable | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Scrollable | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Scrollable | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Scrollable | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sides | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Plan | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Plan | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Plan | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Plan | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a button | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a button | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a button | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a button | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a field | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a field | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a field | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a field | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Inline | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Inline | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Inline | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Inline | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Form | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Form | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Form | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Form | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

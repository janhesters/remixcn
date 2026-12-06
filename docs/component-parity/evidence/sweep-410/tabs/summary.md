# tabs: capture summary

Captured 2026-12-06T07:30:26.814Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture tabs`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/tabs, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/tabs/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | lead preview |  |
| Line | #line | TabsLine |  |
| Vertical | #vertical | TabsVertical |  |
| Disabled | #disabled | TabsDisabled |  |
| Icons | #icons | TabsWithIcons |  |
| RTL | #rtl | TabsRtl |  |
| Basic | None | TabsBasic |  |
| Variants alignment | None | TabsVariantsAlignment |  |
| Icon only | None | TabsIconOnly |  |
| Multiple | None | TabsMultiple |  |
| With content | None | TabsWithContent |  |
| Line with content | None | TabsLineWithContent |  |
| Automatic | None | TabsAutomatic |  |
| With input and button | None | TabsWithInputAndButton |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Line | desktop | no | no | yes | yes |
| Line | mobile | no | no | yes | yes |
| Vertical | desktop | no | no | yes | yes |
| Vertical | mobile | no | no | yes | yes |
| Disabled | desktop | no | no | yes | yes |
| Disabled | mobile | no | no | yes | yes |
| Icons | desktop | no | no | yes | yes |
| Icons | mobile | no | no | yes | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| Basic | desktop | n/a | n/a | n/a | n/a |
| Basic | mobile | n/a | n/a | n/a | n/a |
| Variants alignment | desktop | n/a | n/a | n/a | n/a |
| Variants alignment | mobile | n/a | n/a | n/a | n/a |
| Icon only | desktop | n/a | n/a | n/a | n/a |
| Icon only | mobile | n/a | n/a | n/a | n/a |
| Multiple | desktop | n/a | n/a | n/a | n/a |
| Multiple | mobile | n/a | n/a | n/a | n/a |
| With content | desktop | n/a | n/a | n/a | n/a |
| With content | mobile | n/a | n/a | n/a | n/a |
| Line with content | desktop | n/a | n/a | n/a | n/a |
| Line with content | mobile | n/a | n/a | n/a | n/a |
| Automatic | desktop | n/a | n/a | n/a | n/a |
| Automatic | mobile | n/a | n/a | n/a | n/a |
| With input and button | desktop | n/a | n/a | n/a | n/a |
| With input and button | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 24, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 24, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 26, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 26, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Line | desktop-light | rest | light / light | 21, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Line | desktop-dark | rest | dark / dark | 17, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Line | mobile-light | rest | light / light | 21, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Line | mobile-dark | rest | dark / dark | 17, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Vertical | desktop-light | rest | light / light | 21, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Vertical | desktop-dark | rest | dark / dark | 22, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Vertical | mobile-light | rest | light / light | 21, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Vertical | mobile-dark | rest | dark / dark | 22, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Disabled | desktop-light | rest | light / light | 21, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Disabled | desktop-dark | rest | dark / dark | 22, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Disabled | mobile-light | rest | light / light | 21, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Disabled | mobile-dark | rest | dark / dark | 22, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Icons | desktop-light | rest | light / light | 24, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Icons | desktop-dark | rest | dark / dark | 24, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Icons | mobile-light | rest | light / light | 24, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Icons | mobile-dark | rest | dark / dark | 24, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| RTL | desktop-light | rest | light / light | 24, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 24, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| RTL | mobile-light | rest | light / light | 26, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 26, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Basic | desktop-light |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Basic | desktop-dark |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Basic | mobile-light |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Basic | mobile-dark |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Variants alignment | desktop-light |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Variants alignment | desktop-dark |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Variants alignment | mobile-light |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Variants alignment | mobile-dark |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Icon only | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Icon only | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Icon only | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Icon only | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Multiple | desktop-light |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Multiple | desktop-dark |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Multiple | mobile-light |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Multiple | mobile-dark |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| With content | desktop-light |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| With content | desktop-dark |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| With content | mobile-light |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| With content | mobile-dark |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Line with content | desktop-light |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Line with content | desktop-dark |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Line with content | mobile-light |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Line with content | mobile-dark |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| Automatic | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Automatic | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Automatic | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Automatic | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| With input and button | desktop-light |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| With input and button | desktop-dark |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| With input and button | mobile-light |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |
| With input and button | mobile-dark |  | - / - | n/a, n/a | n/a | n/a | n/a | n/a |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Line | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Line | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Line | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Line | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-light | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Basic | desktop-dark | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Basic | mobile-light | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Basic | mobile-dark | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Variants alignment | desktop-light | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Variants alignment | desktop-dark | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Variants alignment | mobile-light | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Variants alignment | mobile-dark | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Icon only | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Icon only | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Icon only | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Icon only | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple | desktop-light | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Multiple | desktop-dark | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Multiple | mobile-light | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Multiple | mobile-dark | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| With content | desktop-light | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| With content | desktop-dark | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| With content | mobile-light | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| With content | mobile-dark | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Line with content | desktop-light | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Line with content | desktop-dark | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Line with content | mobile-light | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Line with content | mobile-dark | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| Automatic | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Automatic | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Automatic | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Automatic | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With input and button | desktop-light | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| With input and button | desktop-dark | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| With input and button | mobile-light | none: no counterpart on either site | - / - | - / - | - / - | - / - |
| With input and button | mobile-dark | none: no counterpart on either site | - / - | - / - | - / - | - / - |

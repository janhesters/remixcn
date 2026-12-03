# tabs: capture summary

Captured 2026-12-03T17:18:40.794Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture tabs`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/tabs, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: https://remixcn.com/docs/components/tabs/, the deployed site, last modified Thu, 03 Dec 2026 15:54:04 GMT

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
| Lead preview | desktop | no | no | no | no |
| Lead preview | mobile | no | no | no | yes |
| Line | desktop | no | no | yes | yes |
| Line | mobile | no | no | yes | yes |
| Vertical | desktop | no | no | no | yes |
| Vertical | mobile | no | no | no | yes |
| Disabled | desktop | no | no | no | yes |
| Disabled | mobile | no | no | no | yes |
| Icons | desktop | no | no | yes | yes |
| Icons | mobile | no | no | yes | yes |
| RTL | desktop | n/a | n/a | n/a | n/a |
| RTL | mobile | n/a | n/a | n/a | n/a |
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
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 29, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 30, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 29, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 30, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Line | desktop-light | [rest](pairs/line-desktop-light-rest.webp) | light / light | 27, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Line | desktop-dark | [rest](pairs/line-desktop-dark-rest.webp) | dark / dark | 23, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Line | mobile-light | [rest](pairs/line-mobile-light-rest.webp) | light / light | 27, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Line | mobile-dark | [rest](pairs/line-mobile-dark-rest.webp) | dark / dark | 23, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Vertical | desktop-light | [rest](pairs/vertical-desktop-light-rest.webp) | light / light | 31, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Vertical | desktop-dark | [rest](pairs/vertical-desktop-dark-rest.webp) | dark / dark | 32, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Vertical | mobile-light | [rest](pairs/vertical-mobile-light-rest.webp) | light / light | 31, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Vertical | mobile-dark | [rest](pairs/vertical-mobile-dark-rest.webp) | dark / dark | 32, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Disabled | desktop-light | [rest](pairs/disabled-desktop-light-rest.webp) | light / light | 28, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Disabled | desktop-dark | [rest](pairs/disabled-desktop-dark-rest.webp) | dark / dark | 29, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Disabled | mobile-light | [rest](pairs/disabled-mobile-light-rest.webp) | light / light | 28, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Disabled | mobile-dark | [rest](pairs/disabled-mobile-dark-rest.webp) | dark / dark | 29, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Icons | desktop-light | [rest](pairs/icons-desktop-light-rest.webp) | light / light | 31, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Icons | desktop-dark | [rest](pairs/icons-desktop-dark-rest.webp) | dark / dark | 31, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Icons | mobile-light | [rest](pairs/icons-mobile-light-rest.webp) | light / light | 31, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| Icons | mobile-dark | [rest](pairs/icons-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open | n/a: tabs has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open | n/a |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open | n/a |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open | n/a |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open | n/a |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Variants alignment | desktop-light | [rest](pairs/variants-alignment-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Variants alignment | desktop-dark | [rest](pairs/variants-alignment-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Variants alignment | mobile-light | [rest](pairs/variants-alignment-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Variants alignment | mobile-dark | [rest](pairs/variants-alignment-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Icon only | desktop-light | [rest](pairs/icon-only-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Icon only | desktop-dark | [rest](pairs/icon-only-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Icon only | mobile-light | [rest](pairs/icon-only-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Icon only | mobile-dark | [rest](pairs/icon-only-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Multiple | desktop-light | [rest](pairs/multiple-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Multiple | desktop-dark | [rest](pairs/multiple-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Multiple | mobile-light | [rest](pairs/multiple-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Multiple | mobile-dark | [rest](pairs/multiple-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| With content | desktop-light | [rest](pairs/with-content-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| With content | desktop-dark | [rest](pairs/with-content-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| With content | mobile-light | [rest](pairs/with-content-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| With content | mobile-dark | [rest](pairs/with-content-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Line with content | desktop-light | [rest](pairs/line-with-content-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Line with content | desktop-dark | [rest](pairs/line-with-content-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Line with content | mobile-light | [rest](pairs/line-with-content-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Line with content | mobile-dark | [rest](pairs/line-with-content-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Automatic | desktop-light | [rest](pairs/automatic-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Automatic | desktop-dark | [rest](pairs/automatic-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Automatic | mobile-light | [rest](pairs/automatic-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| Automatic | mobile-dark | [rest](pairs/automatic-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| With input and button | desktop-light | [rest](pairs/with-input-and-button-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| With input and button | desktop-dark | [rest](pairs/with-input-and-button-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| With input and button | mobile-light | [rest](pairs/with-input-and-button-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |
| With input and button | mobile-dark | [rest](pairs/with-input-and-button-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tabs has no trigger to open | n/a | n/a: tabs has no trigger to open |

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
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Basic | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Variants alignment | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Variants alignment | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Variants alignment | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Variants alignment | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Icon only | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Icon only | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Icon only | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Icon only | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With content | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With content | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With content | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With content | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Line with content | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Line with content | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Line with content | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Line with content | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Automatic | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Automatic | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Automatic | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Automatic | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With input and button | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With input and button | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With input and button | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With input and button | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

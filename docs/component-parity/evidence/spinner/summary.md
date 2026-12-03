# spinner: capture summary

Captured 2026-12-03T20:03:15.755Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture spinner`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/spinner, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:45151/docs/components/spinner/, 86f0456651ff340c59d86abd94b11dbad0874149, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | SpinnerDemo |  |
| Customization | #customization | SpinnerCustom |  |
| Size | #size | SpinnerSizes |  |
| Button | #button | SpinnerInButtons |  |
| Badge | #badge | SpinnerInBadges |  |
| Input Group | #input-group | SpinnerInputGroup |  |
| Empty | #empty | SpinnerEmpty |  |
| RTL | #rtl | SpinnerRtl |  |
| In field | None | SpinnerInField |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | yes | yes |
| Lead preview | mobile | no | yes | yes | no |
| Customization | desktop | no | yes | yes | no |
| Customization | mobile | no | yes | yes | yes |
| Size | desktop | no | no | yes | yes |
| Size | mobile | no | no | yes | yes |
| Button | desktop | no | no | yes | no |
| Button | mobile | no | no | yes | no |
| Badge | desktop | no | no | yes | no |
| Badge | mobile | no | no | yes | yes |
| Input Group | desktop | no | yes | no | no |
| Input Group | mobile | no | yes | no | no |
| Empty | desktop | no | yes | yes | no |
| Empty | mobile | no | yes | yes | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| In field | desktop | n/a | n/a | n/a | n/a |
| In field | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 2, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 1, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 2, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 1, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Customization | desktop-light | [rest](pairs/customization-desktop-light-rest.webp) | light / light | 4, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Customization | desktop-dark | [rest](pairs/customization-desktop-dark-rest.webp) | dark / dark | 3, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Customization | mobile-light | [rest](pairs/customization-mobile-light-rest.webp) | light / light | 4, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Customization | mobile-dark | [rest](pairs/customization-mobile-dark-rest.webp) | dark / dark | 3, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Size | desktop-light | [rest](pairs/size-desktop-light-rest.webp) | light / light | 4, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Size | desktop-dark | [rest](pairs/size-desktop-dark-rest.webp) | dark / dark | 3, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Size | mobile-light | [rest](pairs/size-mobile-light-rest.webp) | light / light | 4, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Size | mobile-dark | [rest](pairs/size-mobile-dark-rest.webp) | dark / dark | 3, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Button | desktop-light | [rest](pairs/button-desktop-light-rest.webp) | light / light | 5, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Button | desktop-dark | [rest](pairs/button-desktop-dark-rest.webp) | dark / dark | 5, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Button | mobile-light | [rest](pairs/button-mobile-light-rest.webp) | light / light | 5, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Button | mobile-dark | [rest](pairs/button-mobile-dark-rest.webp) | dark / dark | 5, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Badge | desktop-light | [rest](pairs/badge-desktop-light-rest.webp) | light / light | 1, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Badge | desktop-dark | [rest](pairs/badge-desktop-dark-rest.webp) | dark / dark | 1, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Badge | mobile-light | [rest](pairs/badge-mobile-light-rest.webp) | light / light | 1, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Badge | mobile-dark | [rest](pairs/badge-mobile-dark-rest.webp) | dark / dark | 1, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Input Group | desktop-light | [rest](pairs/input-group-desktop-light-rest.webp) | light / light | 2, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Input Group | desktop-dark | [rest](pairs/input-group-desktop-dark-rest.webp) | dark / dark | 1, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Input Group | mobile-light | [rest](pairs/input-group-mobile-light-rest.webp) | light / light | 2, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Input Group | mobile-dark | [rest](pairs/input-group-mobile-dark-rest.webp) | dark / dark | 1, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Empty | desktop-light | [rest](pairs/empty-desktop-light-rest.webp) | light / light | 4, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Empty | desktop-dark | [rest](pairs/empty-desktop-dark-rest.webp) | dark / dark | 3, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Empty | mobile-light | [rest](pairs/empty-mobile-light-rest.webp) | light / light | 4, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| Empty | mobile-dark | [rest](pairs/empty-mobile-dark-rest.webp) | dark / dark | 3, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 2, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 1, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 2, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 1, n/a | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open | n/a: spinner has no trigger to open |
| In field | desktop-light | [rest](pairs/in-field-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: spinner has no trigger to open | n/a | n/a: spinner has no trigger to open |
| In field | desktop-dark | [rest](pairs/in-field-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: spinner has no trigger to open | n/a | n/a: spinner has no trigger to open |
| In field | mobile-light | [rest](pairs/in-field-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: spinner has no trigger to open | n/a | n/a: spinner has no trigger to open |
| In field | mobile-dark | [rest](pairs/in-field-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: spinner has no trigger to open | n/a | n/a: spinner has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Customization | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Customization | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Customization | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Customization | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Badge | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Empty | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Empty | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Empty | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Empty | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| In field | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In field | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In field | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In field | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

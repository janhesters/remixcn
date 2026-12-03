# badge: capture summary

Captured 2026-12-03T02:38:02.167Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture badge`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/badge, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: http://localhost:4795/docs/components/badge/, 28d30126, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | BadgeDemo |  |
| Variants | #variants | BadgeVariants |  |
| With Icon | #with-icon | BadgeWithIcons |  |
| With Spinner | #with-spinner | BadgeWithSpinner |  |
| Link | #link | BadgeAsLink |  |
| Custom Colors | #custom-colors | BadgeCustomColors |  |
| RTL | #rtl | BadgeRtl |  |
| Long text | None | BadgeLongText |  |
| Invalid | None | BadgeInvalid |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | yes | yes | yes | yes |
| Lead preview | mobile | yes | yes | yes | yes |
| Variants | desktop | yes | yes | yes | yes |
| Variants | mobile | yes | yes | yes | yes |
| With Icon | desktop | no | no | yes | yes |
| With Icon | mobile | no | no | yes | yes |
| With Spinner | desktop | no | no | yes | yes |
| With Spinner | mobile | no | no | yes | yes |
| Link | desktop | no | no | yes | yes |
| Link | mobile | no | no | yes | yes |
| Custom Colors | desktop | yes | yes | yes | yes |
| Custom Colors | mobile | yes | yes | yes | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| Long text | desktop | n/a | n/a | n/a | n/a |
| Long text | mobile | n/a | n/a | n/a | n/a |
| Invalid | desktop | n/a | n/a | n/a | n/a |
| Invalid | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 10, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 8, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 11, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Variants | desktop-light | [rest](pairs/variants-desktop-light-rest.webp) | light / light | 10, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Variants | desktop-dark | [rest](pairs/variants-desktop-dark-rest.webp) | dark / dark | 8, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Variants | mobile-light | [rest](pairs/variants-mobile-light-rest.webp) | light / light | 10, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Variants | mobile-dark | [rest](pairs/variants-mobile-dark-rest.webp) | dark / dark | 8, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| With Icon | desktop-light | [rest](pairs/with-icon-desktop-light-rest.webp) | light / light | 10, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| With Icon | desktop-dark | [rest](pairs/with-icon-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| With Icon | mobile-light | [rest](pairs/with-icon-mobile-light-rest.webp) | light / light | 10, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| With Icon | mobile-dark | [rest](pairs/with-icon-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| With Spinner | desktop-light | [rest](pairs/with-spinner-desktop-light-rest.webp) | light / light | 13, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| With Spinner | desktop-dark | [rest](pairs/with-spinner-desktop-dark-rest.webp) | dark / dark | 11, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| With Spinner | mobile-light | [rest](pairs/with-spinner-mobile-light-rest.webp) | light / light | 13, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| With Spinner | mobile-dark | [rest](pairs/with-spinner-mobile-dark-rest.webp) | dark / dark | 11, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Link | desktop-light | [rest](pairs/link-desktop-light-rest.webp) | light / light | 6, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Link | desktop-dark | [rest](pairs/link-desktop-dark-rest.webp) | dark / dark | 5, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Link | mobile-light | [rest](pairs/link-mobile-light-rest.webp) | light / light | 6, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Link | mobile-dark | [rest](pairs/link-mobile-dark-rest.webp) | dark / dark | 5, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Custom Colors | desktop-light | [rest](pairs/custom-colors-desktop-light-rest.webp) | light / light | 9, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Custom Colors | desktop-dark | [rest](pairs/custom-colors-desktop-dark-rest.webp) | dark / dark | 8, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Custom Colors | mobile-light | [rest](pairs/custom-colors-mobile-light-rest.webp) | light / light | 10, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Custom Colors | mobile-dark | [rest](pairs/custom-colors-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 11, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 11, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open | n/a: badge has no trigger to open |
| Long text | desktop-light | [rest](pairs/long-text-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: badge has no trigger to open | n/a | n/a: badge has no trigger to open |
| Long text | desktop-dark | [rest](pairs/long-text-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: badge has no trigger to open | n/a | n/a: badge has no trigger to open |
| Long text | mobile-light | [rest](pairs/long-text-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: badge has no trigger to open | n/a | n/a: badge has no trigger to open |
| Long text | mobile-dark | [rest](pairs/long-text-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: badge has no trigger to open | n/a | n/a: badge has no trigger to open |
| Invalid | desktop-light | [rest](pairs/invalid-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: badge has no trigger to open | n/a | n/a: badge has no trigger to open |
| Invalid | desktop-dark | [rest](pairs/invalid-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: badge has no trigger to open | n/a | n/a: badge has no trigger to open |
| Invalid | mobile-light | [rest](pairs/invalid-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: badge has no trigger to open | n/a | n/a: badge has no trigger to open |
| Invalid | mobile-dark | [rest](pairs/invalid-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: badge has no trigger to open | n/a | n/a: badge has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variants | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variants | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variants | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variants | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icon | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icon | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icon | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icon | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Spinner | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Spinner | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Spinner | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Spinner | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Colors | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Colors | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Colors | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Colors | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Long text | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Long text | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Long text | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Long text | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invalid | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invalid | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invalid | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invalid | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

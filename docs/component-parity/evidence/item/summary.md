# item: capture summary

Captured 2026-12-03T03:50:01.951Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture item`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/item, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: http://localhost:4795/docs/components/item/, 8e579a43, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | ItemDemo |  |
| Variant | #variant | ItemVariantExample |  |
| Size | #size | ItemSizeExample |  |
| Icon | #icon | ItemIcon |  |
| Avatar | #avatar | ItemAvatar |  |
| Image | #image | ItemImage |  |
| Group | #group | ItemGroupWithActions |  |
| Header | #header | ItemHeaderExample |  |
| Link | #link | ItemLink |  |
| Dropdown | #dropdown | ItemDropdown |  |
| RTL | #rtl | ItemRtl |  |
| Variants and sizes | None | ItemVariantsAndSizes |  |
| With media | None | ItemWithMedia |  |
| Group of links | None | ItemGroupOfLinks |  |
| With header and footer | None | ItemWithHeaderAndFooter |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Variant | desktop | no | no | yes | yes |
| Variant | mobile | no | no | yes | yes |
| Size | desktop | no | no | yes | yes |
| Size | mobile | no | no | yes | yes |
| Icon | desktop | no | no | yes | yes |
| Icon | mobile | no | no | yes | yes |
| Avatar | desktop | no | no | yes | yes |
| Avatar | mobile | no | no | yes | yes |
| Image | desktop | no | no | yes | yes |
| Image | mobile | no | no | yes | yes |
| Group | desktop | no | no | no | yes |
| Group | mobile | no | no | no | yes |
| Header | desktop | no | no | yes | yes |
| Header | mobile | no | no | yes | yes |
| Link | desktop | no | no | yes | yes |
| Link | mobile | no | no | yes | yes |
| Dropdown | desktop | no | no | yes | yes |
| Dropdown | mobile | no | no | yes | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| Variants and sizes | desktop | n/a | n/a | n/a | n/a |
| Variants and sizes | mobile | n/a | n/a | n/a | n/a |
| With media | desktop | n/a | n/a | n/a | n/a |
| With media | mobile | n/a | n/a | n/a | n/a |
| Group of links | desktop | n/a | n/a | n/a | n/a |
| Group of links | mobile | n/a | n/a | n/a | n/a |
| With header and footer | desktop | n/a | n/a | n/a | n/a |
| With header and footer | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 38, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 34, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 40, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 36, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Variant | desktop-light | [rest](pairs/variant-desktop-light-rest.webp) | light / light | 24, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Variant | desktop-dark | [rest](pairs/variant-desktop-dark-rest.webp) | dark / dark | 17, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Variant | mobile-light | [rest](pairs/variant-mobile-light-rest.webp) | light / light | 26, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Variant | mobile-dark | [rest](pairs/variant-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Size | desktop-light | [rest](pairs/size-desktop-light-rest.webp) | light / light | 24, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Size | desktop-dark | [rest](pairs/size-desktop-dark-rest.webp) | dark / dark | 17, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Size | mobile-light | [rest](pairs/size-mobile-light-rest.webp) | light / light | 28, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Size | mobile-dark | [rest](pairs/size-mobile-dark-rest.webp) | dark / dark | 21, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Icon | desktop-light | [rest](pairs/icon-desktop-light-rest.webp) | light / light | 33, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Icon | desktop-dark | [rest](pairs/icon-desktop-dark-rest.webp) | dark / dark | 30, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Icon | mobile-light | [rest](pairs/icon-mobile-light-rest.webp) | light / light | 34, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Icon | mobile-dark | [rest](pairs/icon-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Avatar | desktop-light | [rest](pairs/avatar-desktop-light-rest.webp) | light / light | 34, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Avatar | desktop-dark | [rest](pairs/avatar-desktop-dark-rest.webp) | dark / dark | 31, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Avatar | mobile-light | [rest](pairs/avatar-mobile-light-rest.webp) | light / light | 38, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Avatar | mobile-dark | [rest](pairs/avatar-mobile-dark-rest.webp) | dark / dark | 35, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Image | desktop-light | [rest](pairs/image-desktop-light-rest.webp) | light / light | 23, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Image | desktop-dark | [rest](pairs/image-desktop-dark-rest.webp) | dark / dark | 17, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Image | mobile-light | [rest](pairs/image-mobile-light-rest.webp) | light / light | 25, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Image | mobile-dark | [rest](pairs/image-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Group | desktop-light | [rest](pairs/group-desktop-light-rest.webp) | light / light | 32, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Group | desktop-dark | [rest](pairs/group-desktop-dark-rest.webp) | dark / dark | 24, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Group | mobile-light | [rest](pairs/group-mobile-light-rest.webp) | light / light | 34, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Group | mobile-dark | [rest](pairs/group-mobile-dark-rest.webp) | dark / dark | 26, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Header | desktop-light | [rest](pairs/header-desktop-light-rest.webp) | light / light | 26, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Header | desktop-dark | [rest](pairs/header-desktop-dark-rest.webp) | dark / dark | 20, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Header | mobile-light | [rest](pairs/header-mobile-light-rest.webp) | light / light | 29, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Header | mobile-dark | [rest](pairs/header-mobile-dark-rest.webp) | dark / dark | 23, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Link | desktop-light | [rest](pairs/link-desktop-light-rest.webp) | light / light | 22, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Link | desktop-dark | [rest](pairs/link-desktop-dark-rest.webp) | dark / dark | 16, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Link | mobile-light | [rest](pairs/link-mobile-light-rest.webp) | light / light | 24, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Link | mobile-dark | [rest](pairs/link-mobile-dark-rest.webp) | dark / dark | 18, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Dropdown | desktop-light | [rest](pairs/dropdown-desktop-light-rest.webp) | light / light | 8, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Dropdown | desktop-dark | [rest](pairs/dropdown-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Dropdown | mobile-light | [rest](pairs/dropdown-mobile-light-rest.webp) | light / light | 8, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Dropdown | mobile-dark | [rest](pairs/dropdown-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 38, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 34, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 42, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 38, n/a | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open | n/a: item has no trigger to open |
| Variants and sizes | desktop-light | [rest](pairs/variants-and-sizes-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| Variants and sizes | desktop-dark | [rest](pairs/variants-and-sizes-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| Variants and sizes | mobile-light | [rest](pairs/variants-and-sizes-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| Variants and sizes | mobile-dark | [rest](pairs/variants-and-sizes-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| With media | desktop-light | [rest](pairs/with-media-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| With media | desktop-dark | [rest](pairs/with-media-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| With media | mobile-light | [rest](pairs/with-media-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| With media | mobile-dark | [rest](pairs/with-media-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| Group of links | desktop-light | [rest](pairs/group-of-links-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| Group of links | desktop-dark | [rest](pairs/group-of-links-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| Group of links | mobile-light | [rest](pairs/group-of-links-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| Group of links | mobile-dark | [rest](pairs/group-of-links-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| With header and footer | desktop-light | [rest](pairs/with-header-and-footer-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| With header and footer | desktop-dark | [rest](pairs/with-header-and-footer-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| With header and footer | mobile-light | [rest](pairs/with-header-and-footer-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |
| With header and footer | mobile-dark | [rest](pairs/with-header-and-footer-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: item has no trigger to open | n/a | n/a: item has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variant | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variant | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variant | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variant | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icon | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icon | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icon | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icon | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Header | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Header | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Header | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Header | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variants and sizes | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Variants and sizes | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Variants and sizes | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Variants and sizes | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With media | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With media | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With media | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With media | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Group of links | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Group of links | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Group of links | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Group of links | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With header and footer | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With header and footer | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With header and footer | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With header and footer | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

# skeleton: capture summary

Captured 2026-12-03T20:02:36.804Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture skeleton`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/skeleton, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:45151/docs/components/skeleton/, 86f0456651ff340c59d86abd94b11dbad0874149, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | SkeletonDemo |  |
| Avatar | #avatar | SkeletonAvatar |  |
| Card | #card | SkeletonCard |  |
| Text | #text | SkeletonText |  |
| Form | #form | SkeletonForm |  |
| Table | #table | SkeletonTable |  |
| RTL | #rtl | SkeletonRtl |  |
| Reload | None | SkeletonReload |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | yes | yes |
| Lead preview | mobile | no | yes | yes | yes |
| Avatar | desktop | no | yes | yes | yes |
| Avatar | mobile | no | yes | yes | yes |
| Card | desktop | no | yes | yes | yes |
| Card | mobile | no | yes | yes | yes |
| Text | desktop | no | yes | yes | yes |
| Text | mobile | no | yes | yes | yes |
| Form | desktop | no | yes | yes | yes |
| Form | mobile | no | yes | yes | yes |
| Table | desktop | no | yes | yes | yes |
| Table | mobile | no | yes | yes | yes |
| RTL | desktop | no | yes | yes | yes |
| RTL | mobile | no | yes | yes | yes |
| Reload | desktop | no root on RemixCN | no root on RemixCN | no root on RemixCN | no root on RemixCN |
| Reload | mobile | no root on RemixCN | no root on RemixCN | no root on RemixCN | no root on RemixCN |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 9, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 8, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 9, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 8, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Avatar | desktop-light | [rest](pairs/avatar-desktop-light-rest.webp) | light / light | 9, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Avatar | desktop-dark | [rest](pairs/avatar-desktop-dark-rest.webp) | dark / dark | 8, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Avatar | mobile-light | [rest](pairs/avatar-mobile-light-rest.webp) | light / light | 9, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Avatar | mobile-dark | [rest](pairs/avatar-mobile-dark-rest.webp) | dark / dark | 8, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Card | desktop-light | [rest](pairs/card-desktop-light-rest.webp) | light / light | 7, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Card | desktop-dark | [rest](pairs/card-desktop-dark-rest.webp) | dark / dark | 6, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Card | mobile-light | [rest](pairs/card-mobile-light-rest.webp) | light / light | 7, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Card | mobile-dark | [rest](pairs/card-mobile-dark-rest.webp) | dark / dark | 6, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Text | desktop-light | [rest](pairs/text-desktop-light-rest.webp) | light / light | 8, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Text | desktop-dark | [rest](pairs/text-desktop-dark-rest.webp) | dark / dark | 7, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Text | mobile-light | [rest](pairs/text-mobile-light-rest.webp) | light / light | 9, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Text | mobile-dark | [rest](pairs/text-mobile-dark-rest.webp) | dark / dark | 8, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Form | desktop-light | [rest](pairs/form-desktop-light-rest.webp) | light / light | 8, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Form | desktop-dark | [rest](pairs/form-desktop-dark-rest.webp) | dark / dark | 7, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Form | mobile-light | [rest](pairs/form-mobile-light-rest.webp) | light / light | 8, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Form | mobile-dark | [rest](pairs/form-mobile-dark-rest.webp) | dark / dark | 7, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Table | desktop-light | [rest](pairs/table-desktop-light-rest.webp) | light / light | 8, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Table | desktop-dark | [rest](pairs/table-desktop-dark-rest.webp) | dark / dark | 7, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Table | mobile-light | [rest](pairs/table-mobile-light-rest.webp) | light / light | 9, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Table | mobile-dark | [rest](pairs/table-mobile-dark-rest.webp) | dark / dark | 8, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 9, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 8, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 9, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 8, n/a | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open | n/a: skeleton has no trigger to open |
| Reload | desktop-light | [rest](pairs/reload-desktop-light-rest.webp) | - / light | no root on RemixCN, no root on RemixCN | n/a | no root | n/a | no root |
| Reload | desktop-dark | [rest](pairs/reload-desktop-dark-rest.webp) | - / dark | no root on RemixCN, no root on RemixCN | n/a | no root | n/a | no root |
| Reload | mobile-light | [rest](pairs/reload-mobile-light-rest.webp) | - / light | no root on RemixCN, no root on RemixCN | n/a | no root | n/a | no root |
| Reload | mobile-dark | [rest](pairs/reload-mobile-dark-rest.webp) | - / dark | no root on RemixCN, no root on RemixCN | n/a | no root | n/a | no root |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Card | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Card | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Card | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Card | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Text | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Text | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Text | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Text | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Form | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Form | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Form | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Form | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Table | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Table | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Table | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Table | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Reload | desktop-light | none: no root on RemixCN | - / no root | - / no root | - / no root | - / no root |
| Reload | desktop-dark | none: no root on RemixCN | - / no root | - / no root | - / no root | - / no root |
| Reload | mobile-light | none: no root on RemixCN | - / no root | - / no root | - / no root | - / no root |
| Reload | mobile-dark | none: no root on RemixCN | - / no root | - / no root | - / no root | - / no root |

## Previews without the component's root

These previews show on the page but don't hold the component's root, `[data-slot="skeleton"]`. Their rest screenshots are kept. Their styles, structure, accessibility tree, focus order and interactions need the root, so they aren't measured, and their cells above read "no root".

| Example | Combination | Site | Screenshot |
| --- | --- | --- | --- |
| Reload | desktop-light | RemixCN | [rest](pairs/reload-desktop-light-rest.webp) |
| Reload | desktop-dark | RemixCN | [rest](pairs/reload-desktop-dark-rest.webp) |
| Reload | mobile-light | RemixCN | [rest](pairs/reload-mobile-light-rest.webp) |
| Reload | mobile-dark | RemixCN | [rest](pairs/reload-mobile-dark-rest.webp) |

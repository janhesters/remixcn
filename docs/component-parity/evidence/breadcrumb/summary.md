# breadcrumb: capture summary

Captured 2026-12-03T02:38:38.694Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture breadcrumb`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/breadcrumb, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: http://localhost:4795/docs/components/breadcrumb/, 28d30126, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | BreadcrumbDemo |  |
| Basic | #basic | BreadcrumbBasic |  |
| Custom separator | #custom-separator | BreadcrumbCustomSeparator |  |
| Dropdown | #dropdown | BreadcrumbDropdown |  |
| Collapsed | #collapsed | BreadcrumbCollapsed |  |
| Link component | #link-component | BreadcrumbWithLinkVariants |  |
| RTL | #rtl | BreadcrumbRtl |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Basic | desktop | no | no | yes | yes |
| Basic | mobile | no | no | yes | yes |
| Custom separator | desktop | no | no | yes | yes |
| Custom separator | mobile | no | no | yes | yes |
| Dropdown | desktop | no | no | yes | yes |
| Dropdown | mobile | no | no | yes | yes |
| Collapsed | desktop | no | no | no | yes |
| Collapsed | mobile | no | no | no | yes |
| Link component | desktop | no | yes | yes | yes |
| Link component | mobile | no | yes | yes | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 27, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 19, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 27, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | light / light | 16, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | light / light | 16, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | dark / dark | 10, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Custom separator | desktop-light | [rest](pairs/custom-separator-desktop-light-rest.webp) | light / light | 16, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Custom separator | desktop-dark | [rest](pairs/custom-separator-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Custom separator | mobile-light | [rest](pairs/custom-separator-mobile-light-rest.webp) | light / light | 16, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Custom separator | mobile-dark | [rest](pairs/custom-separator-mobile-dark-rest.webp) | dark / dark | 10, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Dropdown | desktop-light | [rest](pairs/dropdown-desktop-light-rest.webp) | light / light | 19, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Dropdown | desktop-dark | [rest](pairs/dropdown-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Dropdown | mobile-light | [rest](pairs/dropdown-mobile-light-rest.webp) | light / light | 20, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Dropdown | mobile-dark | [rest](pairs/dropdown-mobile-dark-rest.webp) | dark / dark | 13, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Collapsed | desktop-light | [rest](pairs/collapsed-desktop-light-rest.webp) | light / light | 23, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Collapsed | desktop-dark | [rest](pairs/collapsed-desktop-dark-rest.webp) | dark / dark | 16, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Collapsed | mobile-light | [rest](pairs/collapsed-mobile-light-rest.webp) | light / light | 23, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Collapsed | mobile-dark | [rest](pairs/collapsed-mobile-dark-rest.webp) | dark / dark | 16, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Link component | desktop-light | [rest](pairs/link-component-desktop-light-rest.webp) | light / light | 16, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Link component | desktop-dark | [rest](pairs/link-component-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Link component | mobile-light | [rest](pairs/link-component-mobile-light-rest.webp) | light / light | 16, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| Link component | mobile-dark | [rest](pairs/link-component-mobile-dark-rest.webp) | dark / dark | 10, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 19, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 19, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open | n/a: breadcrumb has no trigger to open |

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
| Custom separator | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom separator | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom separator | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom separator | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Dropdown | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Collapsed | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Collapsed | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Collapsed | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Collapsed | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link component | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link component | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link component | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link component | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |

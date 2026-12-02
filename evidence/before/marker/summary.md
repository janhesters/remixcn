# marker: capture summary

Captured 2026-12-02T16:50:23.411Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture marker`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/marker, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: https://remixcn.com/docs/components/marker/, the deployed site, last modified Wed, 02 Dec 2026 16:21:46 GMT

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | MarkerVariants |  |
| Variants | #variants | MarkerVariants |  |
| Status | #status | MarkerStatus |  |
| Shimmer | #shimmer | MarkerShimmer |  |
| Separator | #separator | MarkerSeparator |  |
| Border | #border | MarkerBorder |  |
| With Icon | #with-icon | MarkerWithIcon |  |
| Links and Buttons | #links-and-buttons | MarkerLinksAndButtons |  |
| Right to left | None | MarkerRtl |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Variants | desktop | no | no | yes | yes |
| Variants | mobile | no | no | yes | yes |
| Status | desktop | no | no | no | yes |
| Status | mobile | no | no | no | no |
| Shimmer | desktop | no | no | yes | yes |
| Shimmer | mobile | no | no | yes | yes |
| Separator | desktop | yes | no | yes | yes |
| Separator | mobile | yes | no | yes | yes |
| Border | desktop | no | no | yes | yes |
| Border | mobile | no | no | yes | yes |
| With Icon | desktop | no | no | yes | yes |
| With Icon | mobile | no | no | yes | yes |
| Links and Buttons | desktop | no | no | no | yes |
| Links and Buttons | mobile | no | no | no | yes |
| Right to left | desktop | n/a | n/a | n/a | n/a |
| Right to left | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 10, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 10, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Variants | desktop-light | [rest](pairs/variants-desktop-light-rest.webp) | light / light | 8, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Variants | desktop-dark | [rest](pairs/variants-desktop-dark-rest.webp) | dark / dark | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Variants | mobile-light | [rest](pairs/variants-mobile-light-rest.webp) | light / light | 8, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Variants | mobile-dark | [rest](pairs/variants-mobile-dark-rest.webp) | dark / dark | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Status | desktop-light | [rest](pairs/status-desktop-light-rest.webp) | light / light | 10, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Status | desktop-dark | [rest](pairs/status-desktop-dark-rest.webp) | dark / dark | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Status | mobile-light | [rest](pairs/status-mobile-light-rest.webp) | light / light | 10, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Status | mobile-dark | [rest](pairs/status-mobile-dark-rest.webp) | dark / dark | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Shimmer | desktop-light | [rest](pairs/shimmer-desktop-light-rest.webp) | light / light | 8, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Shimmer | desktop-dark | [rest](pairs/shimmer-desktop-dark-rest.webp) | dark / dark | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Shimmer | mobile-light | [rest](pairs/shimmer-mobile-light-rest.webp) | light / light | 8, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Shimmer | mobile-dark | [rest](pairs/shimmer-mobile-dark-rest.webp) | dark / dark | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Separator | desktop-light | [rest](pairs/separator-desktop-light-rest.webp) | light / light | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Separator | desktop-dark | [rest](pairs/separator-desktop-dark-rest.webp) | dark / dark | 4, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Separator | mobile-light | [rest](pairs/separator-mobile-light-rest.webp) | light / light | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Separator | mobile-dark | [rest](pairs/separator-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Border | desktop-light | [rest](pairs/border-desktop-light-rest.webp) | light / light | 10, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Border | desktop-dark | [rest](pairs/border-desktop-dark-rest.webp) | dark / dark | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Border | mobile-light | [rest](pairs/border-mobile-light-rest.webp) | light / light | 10, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Border | mobile-dark | [rest](pairs/border-mobile-dark-rest.webp) | dark / dark | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| With Icon | desktop-light | [rest](pairs/with-icon-desktop-light-rest.webp) | light / light | 10, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| With Icon | desktop-dark | [rest](pairs/with-icon-desktop-dark-rest.webp) | dark / dark | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| With Icon | mobile-light | [rest](pairs/with-icon-mobile-light-rest.webp) | light / light | 12, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| With Icon | mobile-dark | [rest](pairs/with-icon-mobile-dark-rest.webp) | dark / dark | 8, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Links and Buttons | desktop-light | [rest](pairs/links-and-buttons-desktop-light-rest.webp) | light / light | 10, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Links and Buttons | desktop-dark | [rest](pairs/links-and-buttons-desktop-dark-rest.webp) | dark / dark | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Links and Buttons | mobile-light | [rest](pairs/links-and-buttons-mobile-light-rest.webp) | light / light | 10, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Links and Buttons | mobile-dark | [rest](pairs/links-and-buttons-mobile-dark-rest.webp) | dark / dark | 6, n/a | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open | n/a: marker has no trigger to open |
| Right to left | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: marker has no trigger to open | n/a | n/a: marker has no trigger to open |
| Right to left | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: marker has no trigger to open | n/a | n/a: marker has no trigger to open |
| Right to left | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: marker has no trigger to open | n/a | n/a: marker has no trigger to open |
| Right to left | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: marker has no trigger to open | n/a | n/a: marker has no trigger to open |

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
| Status | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Status | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Status | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Status | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shimmer | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shimmer | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shimmer | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shimmer | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Separator | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Separator | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Separator | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Separator | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Border | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Border | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Border | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Border | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icon | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icon | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icon | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icon | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Links and Buttons | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Links and Buttons | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Links and Buttons | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Links and Buttons | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Right to left | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

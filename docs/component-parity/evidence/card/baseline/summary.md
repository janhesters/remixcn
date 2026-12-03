# card: capture summary

Captured 2026-12-02T22:07:38.387Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture card`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/card, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: https://remixcn.com/docs/components/card/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | CardWithForm |  |
| Size | #size | CardSizes |  |
| Spacing | #spacing | CardCustomSpacing |  |
| Edge to edge | #spacing | CardEdgeToEdge |  |
| Image | #image | CardWithImage |  |
| RTL | #rtl | None |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Size | desktop | no | no | no | yes |
| Size | mobile | no | no | no | yes |
| Spacing | desktop | no | no | no | yes |
| Spacing | mobile | no | no | no | yes |
| Edge to edge | desktop | no | no | no | yes |
| Edge to edge | mobile | no | no | no | yes |
| Image | desktop | no | no | no | yes |
| Image | mobile | no | no | no | yes |
| RTL | desktop | n/a | n/a | n/a | n/a |
| RTL | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 42, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 35, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 42, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 35, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Size | desktop-light | [rest](pairs/size-desktop-light-rest.webp) | light / light | 39, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Size | desktop-dark | [rest](pairs/size-desktop-dark-rest.webp) | dark / dark | 33, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Size | mobile-light | [rest](pairs/size-mobile-light-rest.webp) | light / light | 40, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Size | mobile-dark | [rest](pairs/size-mobile-dark-rest.webp) | dark / dark | 34, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Spacing | desktop-light | [rest](pairs/spacing-desktop-light-rest.webp) | light / light | 34, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Spacing | desktop-dark | [rest](pairs/spacing-desktop-dark-rest.webp) | dark / dark | 29, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Spacing | mobile-light | [rest](pairs/spacing-mobile-light-rest.webp) | light / light | 34, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Spacing | mobile-dark | [rest](pairs/spacing-mobile-dark-rest.webp) | dark / dark | 29, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Edge to edge | desktop-light | [rest](pairs/edge-to-edge-desktop-light-rest.webp) | light / light | 30, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Edge to edge | desktop-dark | [rest](pairs/edge-to-edge-desktop-dark-rest.webp) | dark / dark | 26, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Edge to edge | mobile-light | [rest](pairs/edge-to-edge-mobile-light-rest.webp) | light / light | 30, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Edge to edge | mobile-dark | [rest](pairs/edge-to-edge-mobile-dark-rest.webp) | dark / dark | 26, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Image | desktop-light | [rest](pairs/image-desktop-light-rest.webp) | light / light | 36, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Image | desktop-dark | [rest](pairs/image-desktop-dark-rest.webp) | dark / dark | 31, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Image | mobile-light | [rest](pairs/image-mobile-light-rest.webp) | light / light | 36, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| Image | mobile-dark | [rest](pairs/image-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open | n/a: card has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open | n/a |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open | n/a |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open | n/a |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: card has no trigger to open | n/a | n/a: card has no trigger to open | n/a |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Edge to edge | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Edge to edge | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Edge to edge | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Edge to edge | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Image | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |

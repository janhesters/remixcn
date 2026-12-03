# slider: capture summary

Captured 2026-12-02T17:52:59.425Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture slider`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/slider, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: https://remixcn.com/docs/components/slider/, the deployed site, last modified Wed, 02 Dec 2026 16:21:46 GMT

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | SliderBasic |  |
| Range | #range | SliderRange |  |
| Multiple Thumbs | #multiple-thumbs | SliderMultiple |  |
| Vertical | #vertical | SliderVertical |  |
| Controlled | #controlled | SliderControlled |  |
| Disabled | #disabled | SliderDisabled |  |
| RTL | #rtl | SliderRtl |  |
| Price form | None | SliderPriceForm |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Range | desktop | no | no | no | yes |
| Range | mobile | no | no | no | yes |
| Multiple Thumbs | desktop | no | no | no | yes |
| Multiple Thumbs | mobile | no | no | no | yes |
| Vertical | desktop | no | no | no | yes |
| Vertical | mobile | no | no | no | yes |
| Controlled | desktop | no | no | no | yes |
| Controlled | mobile | no | no | no | yes |
| Disabled | desktop | no | no | yes | yes |
| Disabled | mobile | no | no | yes | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Price form | desktop | n/a | n/a | n/a | n/a |
| Price form | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 34, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 29, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 34, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 29, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Range | desktop-light | [rest](pairs/range-desktop-light-rest.webp) | light / light | 34, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Range | desktop-dark | [rest](pairs/range-desktop-dark-rest.webp) | dark / dark | 29, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Range | mobile-light | [rest](pairs/range-mobile-light-rest.webp) | light / light | 34, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Range | mobile-dark | [rest](pairs/range-mobile-dark-rest.webp) | dark / dark | 29, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Multiple Thumbs | desktop-light | [rest](pairs/multiple-desktop-light-rest.webp) | light / light | 34, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Multiple Thumbs | desktop-dark | [rest](pairs/multiple-desktop-dark-rest.webp) | dark / dark | 29, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Multiple Thumbs | mobile-light | [rest](pairs/multiple-mobile-light-rest.webp) | light / light | 34, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Multiple Thumbs | mobile-dark | [rest](pairs/multiple-mobile-dark-rest.webp) | dark / dark | 29, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Vertical | desktop-light | [rest](pairs/vertical-desktop-light-rest.webp) | light / light | 32, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Vertical | desktop-dark | [rest](pairs/vertical-desktop-dark-rest.webp) | dark / dark | 27, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Vertical | mobile-light | [rest](pairs/vertical-mobile-light-rest.webp) | light / light | 32, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Vertical | mobile-dark | [rest](pairs/vertical-mobile-dark-rest.webp) | dark / dark | 27, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Controlled | desktop-light | [rest](pairs/controlled-desktop-light-rest.webp) | light / light | 34, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Controlled | desktop-dark | [rest](pairs/controlled-desktop-dark-rest.webp) | dark / dark | 29, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Controlled | mobile-light | [rest](pairs/controlled-mobile-light-rest.webp) | light / light | 34, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Controlled | mobile-dark | [rest](pairs/controlled-mobile-dark-rest.webp) | dark / dark | 29, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Disabled | desktop-light | [rest](pairs/disabled-desktop-light-rest.webp) | light / light | 36, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Disabled | desktop-dark | [rest](pairs/disabled-desktop-dark-rest.webp) | dark / dark | 31, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Disabled | mobile-light | [rest](pairs/disabled-mobile-light-rest.webp) | light / light | 36, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Disabled | mobile-dark | [rest](pairs/disabled-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 34, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 29, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 34, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 29, n/a | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open | n/a: slider has no trigger to open |
| Price form | desktop-light | [rest](pairs/price-form-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: slider has no trigger to open | n/a | n/a: slider has no trigger to open |
| Price form | desktop-dark | [rest](pairs/price-form-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: slider has no trigger to open | n/a | n/a: slider has no trigger to open |
| Price form | mobile-light | [rest](pairs/price-form-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: slider has no trigger to open | n/a | n/a: slider has no trigger to open |
| Price form | mobile-dark | [rest](pairs/price-form-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: slider has no trigger to open | n/a | n/a: slider has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Range | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Range | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Range | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Range | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple Thumbs | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple Thumbs | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple Thumbs | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple Thumbs | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Price form | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Price form | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Price form | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Price form | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

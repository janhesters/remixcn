# aspect-ratio: capture summary

Captured 2026-12-03T08:45:27.382Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture aspect-ratio`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/aspect-ratio, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: https://remixcn.com/docs/components/aspect-ratio/, the deployed site, last modified Thu, 03 Dec 2026 07:15:40 GMT

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | AspectRatioRatios |  |
| Square | #square | None |  |
| Portrait | #portrait | None |  |
| RTL | #rtl | None |  |
| Ratios | None | AspectRatioRatios |  |
| Video | None | AspectRatioVideo |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | yes | no | yes | yes |
| Lead preview | mobile | yes | no | yes | yes |
| Square | desktop | n/a | n/a | n/a | n/a |
| Square | mobile | n/a | n/a | n/a | n/a |
| Portrait | desktop | n/a | n/a | n/a | n/a |
| Portrait | mobile | n/a | n/a | n/a | n/a |
| RTL | desktop | n/a | n/a | n/a | n/a |
| RTL | mobile | n/a | n/a | n/a | n/a |
| Ratios | desktop | n/a | n/a | n/a | n/a |
| Ratios | mobile | n/a | n/a | n/a | n/a |
| Video | desktop | n/a | n/a | n/a | n/a |
| Video | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 14, n/a | n/a: aspect-ratio has no trigger to open | n/a: aspect-ratio has no trigger to open | n/a: aspect-ratio has no trigger to open | n/a: aspect-ratio has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: aspect-ratio has no trigger to open | n/a: aspect-ratio has no trigger to open | n/a: aspect-ratio has no trigger to open | n/a: aspect-ratio has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 14, n/a | n/a: aspect-ratio has no trigger to open | n/a: aspect-ratio has no trigger to open | n/a: aspect-ratio has no trigger to open | n/a: aspect-ratio has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 13, n/a | n/a: aspect-ratio has no trigger to open | n/a: aspect-ratio has no trigger to open | n/a: aspect-ratio has no trigger to open | n/a: aspect-ratio has no trigger to open |
| Square | desktop-light | [rest](pairs/square-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open | n/a |
| Square | desktop-dark | [rest](pairs/square-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open | n/a |
| Square | mobile-light | [rest](pairs/square-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open | n/a |
| Square | mobile-dark | [rest](pairs/square-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open | n/a |
| Portrait | desktop-light | [rest](pairs/portrait-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open | n/a |
| Portrait | desktop-dark | [rest](pairs/portrait-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open | n/a |
| Portrait | mobile-light | [rest](pairs/portrait-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open | n/a |
| Portrait | mobile-dark | [rest](pairs/portrait-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open | n/a |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open | n/a |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open | n/a |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open | n/a |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open | n/a |
| Ratios | desktop-light | [rest](pairs/ratios-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open |
| Ratios | desktop-dark | [rest](pairs/ratios-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open |
| Ratios | mobile-light | [rest](pairs/ratios-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open |
| Ratios | mobile-dark | [rest](pairs/ratios-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open |
| Video | desktop-light | [rest](pairs/video-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open |
| Video | desktop-dark | [rest](pairs/video-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open |
| Video | mobile-light | [rest](pairs/video-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open |
| Video | mobile-dark | [rest](pairs/video-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: aspect-ratio has no trigger to open | n/a | n/a: aspect-ratio has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Square | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Square | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Square | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Square | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Portrait | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Portrait | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Portrait | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Portrait | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Ratios | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Ratios | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Ratios | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Ratios | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Video | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Video | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Video | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Video | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

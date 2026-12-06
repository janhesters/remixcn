# carousel: capture summary

Captured 2026-12-06T07:27:24.878Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture carousel`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/carousel, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/carousel/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | CarouselBasic |  |
| Sizes | #sizes | CarouselSizes |  |
| Spacing | #spacing | CarouselSpacing |  |
| Orientation | #orientation | CarouselVertical |  |
| API | #api | CarouselWithApi |  |
| Plugins | #plugins | CarouselAutoplay |  |
| RTL | #rtl | CarouselRightToLeft |  |
| Loop | None | CarouselLoop |  |
| Invoices | None | CarouselInvoices |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Sizes | desktop | no | no | no | yes |
| Sizes | mobile | no | no | no | yes |
| Spacing | desktop | no | no | no | yes |
| Spacing | mobile | no | no | no | yes |
| Orientation | desktop | no | no | no | yes |
| Orientation | mobile | no | no | no | yes |
| API | desktop | no | no | no | yes |
| API | mobile | no | no | no | yes |
| Plugins | desktop | no | no | no | yes |
| Plugins | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Loop | desktop | n/a | n/a | n/a | n/a |
| Loop | mobile | n/a | n/a | n/a | n/a |
| Invoices | desktop | n/a | n/a | n/a | n/a |
| Invoices | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 24, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 25, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 24, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 25, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Sizes | desktop-light | rest | light / light | 24, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Sizes | desktop-dark | rest | dark / dark | 25, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Sizes | mobile-light | rest | light / light | 27, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Sizes | mobile-dark | rest | dark / dark | 28, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Spacing | desktop-light | rest | light / light | 24, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Spacing | desktop-dark | rest | dark / dark | 25, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Spacing | mobile-light | rest | light / light | 24, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Spacing | mobile-dark | rest | dark / dark | 25, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Orientation | desktop-light | rest | light / light | 27, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Orientation | desktop-dark | rest | dark / dark | 28, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Orientation | mobile-light | rest | light / light | 29, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Orientation | mobile-dark | rest | dark / dark | 30, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| API | desktop-light | rest | light / light | 27, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| API | desktop-dark | rest | dark / dark | 27, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| API | mobile-light | rest | light / light | 27, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| API | mobile-dark | rest | dark / dark | 27, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Plugins | desktop-light | rest | light / light | 25, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Plugins | desktop-dark | rest | dark / dark | 26, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Plugins | mobile-light | rest | light / light | 25, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Plugins | mobile-dark | rest | dark / dark | 26, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| RTL | desktop-light | rest | light / light | 24, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 25, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| RTL | mobile-light | rest | light / light | 24, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 25, n/a | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open | n/a: carousel has no trigger to open |
| Loop | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: carousel has no trigger to open | n/a | n/a: carousel has no trigger to open |
| Loop | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: carousel has no trigger to open | n/a | n/a: carousel has no trigger to open |
| Loop | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: carousel has no trigger to open | n/a | n/a: carousel has no trigger to open |
| Loop | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: carousel has no trigger to open | n/a | n/a: carousel has no trigger to open |
| Invoices | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: carousel has no trigger to open | n/a | n/a: carousel has no trigger to open |
| Invoices | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: carousel has no trigger to open | n/a | n/a: carousel has no trigger to open |
| Invoices | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: carousel has no trigger to open | n/a | n/a: carousel has no trigger to open |
| Invoices | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: carousel has no trigger to open | n/a | n/a: carousel has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sizes | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sizes | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sizes | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sizes | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spacing | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Orientation | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Orientation | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Orientation | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Orientation | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| API | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| API | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| API | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| API | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Plugins | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Plugins | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Plugins | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Plugins | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Loop | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loop | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loop | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loop | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invoices | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invoices | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invoices | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invoices | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

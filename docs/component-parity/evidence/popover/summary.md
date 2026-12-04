# popover: capture summary

Captured 2026-12-04T06:48:27.937Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture popover`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/popover, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4452/docs/components/popover/, 55be60bf, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | PopoverDemo |  |
| Basic | #basic | PopoverBasic |  |
| Align | #align | PopoverAlignments |  |
| With Form | #with-form | PopoverWithForm |  |
| RTL | #rtl | PopoverRtl |  |
| Sides | None | PopoverSides |  |
| Open on hover | None | PopoverOpenOnHover |  |
| Controlled | None | PopoverControlled |  |
| Nested | None | PopoverNested |  |
| Modal | None | PopoverModal |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | no | yes |
| Lead preview | mobile | no | yes | no | yes |
| Basic | desktop | no | yes | no | yes |
| Basic | mobile | no | yes | no | yes |
| Align | desktop | no | yes | no | yes |
| Align | mobile | no | yes | no | yes |
| With Form | desktop | no | yes | no | yes |
| With Form | mobile | no | yes | no | yes |
| RTL | desktop | no | yes | yes | yes |
| RTL | mobile | no | yes | yes | yes |
| Sides | desktop | n/a | n/a | n/a | n/a |
| Sides | mobile | n/a | n/a | n/a | n/a |
| Open on hover | desktop | n/a | n/a | n/a | n/a |
| Open on hover | mobile | n/a | n/a | n/a | n/a |
| Controlled | desktop | n/a | n/a | n/a | n/a |
| Controlled | mobile | n/a | n/a | n/a | n/a |
| Nested | desktop | n/a | n/a | n/a | n/a |
| Nested | mobile | n/a | n/a | n/a | n/a |
| Modal | desktop | n/a | n/a | n/a | n/a |
| Modal | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 5, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 5, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | light / light | 5, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | light / light | 5, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| Align | desktop-light | [rest](pairs/align-desktop-light-rest.webp) | light / light | 6, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| Align | desktop-dark | [rest](pairs/align-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| Align | mobile-light | [rest](pairs/align-mobile-light-rest.webp) | light / light | 6, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| Align | mobile-dark | [rest](pairs/align-mobile-dark-rest.webp) | dark / dark | 10, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| With Form | desktop-light | [rest](pairs/with-form-desktop-light-rest.webp) | light / light | 5, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| With Form | desktop-dark | [rest](pairs/with-form-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| With Form | mobile-light | [rest](pairs/with-form-mobile-light-rest.webp) | light / light | 5, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| With Form | mobile-dark | [rest](pairs/with-form-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 5, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 5, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open | n/a: popover has no trigger to open |
| Sides | desktop-light | [rest](pairs/sides-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Sides | desktop-dark | [rest](pairs/sides-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Sides | mobile-light | [rest](pairs/sides-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Sides | mobile-dark | [rest](pairs/sides-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Open on hover | desktop-light | [rest](pairs/open-on-hover-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Open on hover | desktop-dark | [rest](pairs/open-on-hover-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Open on hover | mobile-light | [rest](pairs/open-on-hover-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Open on hover | mobile-dark | [rest](pairs/open-on-hover-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Controlled | desktop-light | [rest](pairs/controlled-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Controlled | desktop-dark | [rest](pairs/controlled-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Controlled | mobile-light | [rest](pairs/controlled-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Controlled | mobile-dark | [rest](pairs/controlled-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Nested | desktop-light | [rest](pairs/nested-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Nested | desktop-dark | [rest](pairs/nested-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Nested | mobile-light | [rest](pairs/nested-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Nested | mobile-dark | [rest](pairs/nested-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Modal | desktop-light | [rest](pairs/modal-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Modal | desktop-dark | [rest](pairs/modal-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Modal | mobile-light | [rest](pairs/modal-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |
| Modal | mobile-dark | [rest](pairs/modal-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: popover has no trigger to open | n/a | n/a: popover has no trigger to open |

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
| Align | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Align | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Align | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Align | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Form | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Form | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Form | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Form | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sides | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Open on hover | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Open on hover | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Open on hover | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Open on hover | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Nested | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Nested | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Nested | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Nested | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Modal | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Modal | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Modal | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Modal | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

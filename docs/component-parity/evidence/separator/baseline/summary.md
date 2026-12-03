# separator: capture summary

Captured 2026-12-02T22:09:15.628Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture separator`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/separator, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: https://remixcn.com/docs/components/separator/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | SeparatorHorizontal |  |
| Vertical | #vertical | SeparatorVertical |  |
| Menu | #menu | SeparatorVerticalMenu |  |
| List | #list | SeparatorInList |  |
| RTL | #rtl | None |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | yes | yes |
| Lead preview | mobile | no | yes | yes | yes |
| Vertical | desktop | no | no | no | yes |
| Vertical | mobile | no | no | no | yes |
| Menu | desktop | no | no | yes | yes |
| Menu | mobile | no | no | yes | yes |
| List | desktop | no | no | yes | yes |
| List | mobile | no | no | yes | yes |
| RTL | desktop | n/a | n/a | n/a | n/a |
| RTL | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 5, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 4, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 5, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| Vertical | desktop-light | [rest](pairs/vertical-desktop-light-rest.webp) | light / light | 4, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| Vertical | desktop-dark | [rest](pairs/vertical-desktop-dark-rest.webp) | dark / dark | 3, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| Vertical | mobile-light | [rest](pairs/vertical-mobile-light-rest.webp) | light / light | 4, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| Vertical | mobile-dark | [rest](pairs/vertical-mobile-dark-rest.webp) | dark / dark | 3, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| Menu | desktop-light | [rest](pairs/menu-desktop-light-rest.webp) | light / light | 5, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| Menu | desktop-dark | [rest](pairs/menu-desktop-dark-rest.webp) | dark / dark | 4, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| Menu | mobile-light | [rest](pairs/menu-mobile-light-rest.webp) | light / light | 5, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| Menu | mobile-dark | [rest](pairs/menu-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| List | desktop-light | [rest](pairs/list-desktop-light-rest.webp) | light / light | 5, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| List | desktop-dark | [rest](pairs/list-desktop-dark-rest.webp) | dark / dark | 4, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| List | mobile-light | [rest](pairs/list-mobile-light-rest.webp) | light / light | 5, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| List | mobile-dark | [rest](pairs/list-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open | n/a: separator has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: separator has no trigger to open | n/a | n/a: separator has no trigger to open | n/a |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: separator has no trigger to open | n/a | n/a: separator has no trigger to open | n/a |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: separator has no trigger to open | n/a | n/a: separator has no trigger to open | n/a |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: separator has no trigger to open | n/a | n/a: separator has no trigger to open | n/a |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Vertical | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Menu | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Menu | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Menu | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Menu | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| List | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| List | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| List | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| List | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |

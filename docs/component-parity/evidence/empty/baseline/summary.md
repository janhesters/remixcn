# empty: capture summary

Captured 2026-12-02T22:08:33.398Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture empty`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/empty, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: https://remixcn.com/docs/components/empty/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | EmptyBasic |  |
| Outline | #outline | EmptyOutlineAndBackground |  |
| Background | #background | EmptyOutlineAndBackground |  |
| Avatar | #avatar | EmptyWithAvatars |  |
| Avatar Group | #avatar-group | EmptyWithAvatars |  |
| InputGroup | #inputgroup | EmptyWithSearch |  |
| RTL | #rtl | None |  |
| Loading | None | EmptyLoading |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Outline | desktop | no | no | no | yes |
| Outline | mobile | no | no | no | yes |
| Background | desktop | no | no | no | yes |
| Background | mobile | no | no | no | yes |
| Avatar | desktop | no | no | no | yes |
| Avatar | mobile | no | no | no | yes |
| Avatar Group | desktop | no | no | no | yes |
| Avatar Group | mobile | no | no | no | yes |
| InputGroup | desktop | no | no | no | yes |
| InputGroup | mobile | no | no | no | yes |
| RTL | desktop | n/a | n/a | n/a | n/a |
| RTL | mobile | n/a | n/a | n/a | n/a |
| Loading | desktop | n/a | n/a | n/a | n/a |
| Loading | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 41, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 34, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 41, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 34, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Outline | desktop-light | [rest](pairs/outline-desktop-light-rest.webp) | light / light | 41, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Outline | desktop-dark | [rest](pairs/outline-desktop-dark-rest.webp) | dark / dark | 34, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Outline | mobile-light | [rest](pairs/outline-mobile-light-rest.webp) | light / light | 41, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Outline | mobile-dark | [rest](pairs/outline-mobile-dark-rest.webp) | dark / dark | 34, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Background | desktop-light | [rest](pairs/background-desktop-light-rest.webp) | light / light | 45, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Background | desktop-dark | [rest](pairs/background-desktop-dark-rest.webp) | dark / dark | 38, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Background | mobile-light | [rest](pairs/background-mobile-light-rest.webp) | light / light | 45, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Background | mobile-dark | [rest](pairs/background-mobile-dark-rest.webp) | dark / dark | 38, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar | desktop-light | [rest](pairs/avatar-desktop-light-rest.webp) | light / light | 37, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar | desktop-dark | [rest](pairs/avatar-desktop-dark-rest.webp) | dark / dark | 31, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar | mobile-light | [rest](pairs/avatar-mobile-light-rest.webp) | light / light | 37, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar | mobile-dark | [rest](pairs/avatar-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar Group | desktop-light | [rest](pairs/avatar-group-desktop-light-rest.webp) | light / light | 39, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar Group | desktop-dark | [rest](pairs/avatar-group-desktop-dark-rest.webp) | dark / dark | 33, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar Group | mobile-light | [rest](pairs/avatar-group-mobile-light-rest.webp) | light / light | 37, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar Group | mobile-dark | [rest](pairs/avatar-group-mobile-dark-rest.webp) | dark / dark | 31, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| InputGroup | desktop-light | [rest](pairs/input-group-desktop-light-rest.webp) | light / light | 32, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| InputGroup | desktop-dark | [rest](pairs/input-group-desktop-dark-rest.webp) | dark / dark | 27, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| InputGroup | mobile-light | [rest](pairs/input-group-mobile-light-rest.webp) | light / light | 32, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| InputGroup | mobile-dark | [rest](pairs/input-group-mobile-dark-rest.webp) | dark / dark | 27, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open | n/a |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open | n/a |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open | n/a |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open | n/a |
| Loading | desktop-light | [rest](pairs/loading-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Loading | desktop-dark | [rest](pairs/loading-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Loading | mobile-light | [rest](pairs/loading-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Loading | mobile-dark | [rest](pairs/loading-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Outline | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Outline | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Outline | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Outline | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Background | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Background | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Background | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Background | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| InputGroup | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| InputGroup | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| InputGroup | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| InputGroup | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Loading | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loading | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loading | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loading | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

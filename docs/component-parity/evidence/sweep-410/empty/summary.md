# empty: capture summary

Captured 2026-12-06T07:25:11.452Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture empty`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/empty, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/empty/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | EmptyDemo |  |
| Outline | #outline | EmptyOutline |  |
| Background | #background | EmptyBackground |  |
| Avatar | #avatar | EmptyAvatar |  |
| Avatar Group | #avatar-group | EmptyAvatarGroup |  |
| InputGroup | #inputgroup | EmptyInputGroup |  |
| RTL | #rtl | EmptyRtl |  |
| Basic | None | EmptyBasic |  |
| Outline and background | None | EmptyOutlineAndBackground |  |
| With avatars | None | EmptyWithAvatars |  |
| With search | None | EmptyWithSearch |  |
| Loading | None | EmptyLoading |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Outline | desktop | no | no | yes | yes |
| Outline | mobile | no | no | yes | yes |
| Background | desktop | no | no | yes | yes |
| Background | mobile | no | no | yes | yes |
| Avatar | desktop | no | no | yes | yes |
| Avatar | mobile | no | no | yes | yes |
| Avatar Group | desktop | no | no | yes | yes |
| Avatar Group | mobile | no | no | yes | yes |
| InputGroup | desktop | no | no | no | yes |
| InputGroup | mobile | no | no | no | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| Basic | desktop | n/a | n/a | n/a | n/a |
| Basic | mobile | n/a | n/a | n/a | n/a |
| Outline and background | desktop | n/a | n/a | n/a | n/a |
| Outline and background | mobile | n/a | n/a | n/a | n/a |
| With avatars | desktop | n/a | n/a | n/a | n/a |
| With avatars | mobile | n/a | n/a | n/a | n/a |
| With search | desktop | n/a | n/a | n/a | n/a |
| With search | mobile | n/a | n/a | n/a | n/a |
| Loading | desktop | n/a | n/a | n/a | n/a |
| Loading | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 24, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 17, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 27, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 20, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Outline | desktop-light | rest | light / light | 29, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Outline | desktop-dark | rest | dark / dark | 22, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Outline | mobile-light | rest | light / light | 27, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Outline | mobile-dark | rest | dark / dark | 20, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Background | desktop-light | rest | light / light | 25, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Background | desktop-dark | rest | dark / dark | 18, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Background | mobile-light | rest | light / light | 28, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Background | mobile-dark | rest | dark / dark | 21, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar | desktop-light | rest | light / light | 20, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar | desktop-dark | rest | dark / dark | 14, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar | mobile-light | rest | light / light | 26, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar | mobile-dark | rest | dark / dark | 20, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar Group | desktop-light | rest | light / light | 22, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar Group | desktop-dark | rest | dark / dark | 16, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar Group | mobile-light | rest | light / light | 23, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Avatar Group | mobile-dark | rest | dark / dark | 17, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| InputGroup | desktop-light | rest | light / light | 18, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| InputGroup | desktop-dark | rest | dark / dark | 13, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| InputGroup | mobile-light | rest | light / light | 21, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| InputGroup | mobile-dark | rest | dark / dark | 16, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| RTL | desktop-light | rest | light / light | 26, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 19, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| RTL | mobile-light | rest | light / light | 27, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 20, n/a | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open | n/a: empty has no trigger to open |
| Basic | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Basic | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Basic | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Basic | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Outline and background | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Outline and background | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Outline and background | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Outline and background | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| With avatars | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| With avatars | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| With avatars | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| With avatars | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| With search | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| With search | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| With search | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| With search | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Loading | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Loading | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Loading | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |
| Loading | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: empty has no trigger to open | n/a | n/a: empty has no trigger to open |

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
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Outline and background | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Outline and background | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Outline and background | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Outline and background | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With avatars | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With avatars | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With avatars | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With avatars | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With search | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With search | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With search | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With search | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loading | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loading | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loading | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loading | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

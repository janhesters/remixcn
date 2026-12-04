# alert-dialog: capture summary

Captured 2026-12-03T20:10:51.787Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture alert-dialog`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/alert-dialog, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4735/docs/components/alert-dialog/, c122dd5a16b223ac2a4e0ae78c58339fce701795, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | AlertDialogDemo |  |
| Basic | #basic | AlertDialogBasic |  |
| Small | #small | AlertDialogSmall |  |
| Media | #media | AlertDialogWithMedia |  |
| Small with Media | #small-with-media | AlertDialogSmallWithMedia |  |
| Destructive | #destructive | AlertDialogDestructive |  |
| RTL | #rtl | AlertDialogRtl |  |
| With form | None | AlertDialogWithForm |  |
| In a dialog | None | AlertDialogInDialog |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | no | yes |
| Lead preview | mobile | no | yes | no | yes |
| Basic | desktop | no | yes | no | yes |
| Basic | mobile | no | yes | no | yes |
| Small | desktop | no | yes | no | yes |
| Small | mobile | no | yes | no | yes |
| Media | desktop | no | yes | no | yes |
| Media | mobile | no | yes | no | yes |
| Small with Media | desktop | no | yes | no | yes |
| Small with Media | mobile | no | yes | no | yes |
| Destructive | desktop | no | yes | no | yes |
| Destructive | mobile | no | yes | no | yes |
| RTL | desktop | no | yes | yes | yes |
| RTL | mobile | no | yes | yes | yes |
| With form | desktop | n/a | n/a | n/a | n/a |
| With form | mobile | n/a | n/a | n/a | n/a |
| In a dialog | desktop | n/a | n/a | n/a | n/a |
| In a dialog | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | light / light | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | light / light | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Small | desktop-light | [rest](pairs/small-desktop-light-rest.webp) | light / light | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Small | desktop-dark | [rest](pairs/small-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Small | mobile-light | [rest](pairs/small-mobile-light-rest.webp) | light / light | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Small | mobile-dark | [rest](pairs/small-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Media | desktop-light | [rest](pairs/media-desktop-light-rest.webp) | light / light | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Media | desktop-dark | [rest](pairs/media-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Media | mobile-light | [rest](pairs/media-mobile-light-rest.webp) | light / light | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Media | mobile-dark | [rest](pairs/media-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Small with Media | desktop-light | [rest](pairs/small-media-desktop-light-rest.webp) | light / light | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Small with Media | desktop-dark | [rest](pairs/small-media-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Small with Media | mobile-light | [rest](pairs/small-media-mobile-light-rest.webp) | light / light | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Small with Media | mobile-dark | [rest](pairs/small-media-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Destructive | desktop-light | [rest](pairs/destructive-desktop-light-rest.webp) | light / light | 6, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Destructive | desktop-dark | [rest](pairs/destructive-desktop-dark-rest.webp) | dark / dark | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Destructive | mobile-light | [rest](pairs/destructive-mobile-light-rest.webp) | light / light | 6, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| Destructive | mobile-dark | [rest](pairs/destructive-mobile-dark-rest.webp) | dark / dark | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 5, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open | n/a: alert-dialog has no trigger to open |
| With form | desktop-light | [rest](pairs/with-form-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: alert-dialog has no trigger to open | n/a | n/a: alert-dialog has no trigger to open |
| With form | desktop-dark | [rest](pairs/with-form-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: alert-dialog has no trigger to open | n/a | n/a: alert-dialog has no trigger to open |
| With form | mobile-light | [rest](pairs/with-form-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: alert-dialog has no trigger to open | n/a | n/a: alert-dialog has no trigger to open |
| With form | mobile-dark | [rest](pairs/with-form-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: alert-dialog has no trigger to open | n/a | n/a: alert-dialog has no trigger to open |
| In a dialog | desktop-light | [rest](pairs/in-dialog-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: alert-dialog has no trigger to open | n/a | n/a: alert-dialog has no trigger to open |
| In a dialog | desktop-dark | [rest](pairs/in-dialog-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: alert-dialog has no trigger to open | n/a | n/a: alert-dialog has no trigger to open |
| In a dialog | mobile-light | [rest](pairs/in-dialog-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: alert-dialog has no trigger to open | n/a | n/a: alert-dialog has no trigger to open |
| In a dialog | mobile-dark | [rest](pairs/in-dialog-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: alert-dialog has no trigger to open | n/a | n/a: alert-dialog has no trigger to open |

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
| Small | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Small | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Small | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Small | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Media | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Media | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Media | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Media | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Small with Media | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Small with Media | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Small with Media | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Small with Media | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With form | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

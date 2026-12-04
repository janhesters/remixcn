# alert: capture summary

Captured 2026-12-03T08:44:40.819Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture alert`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/alert, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: https://remixcn.com/docs/components/alert/, the deployed site, last modified Thu, 03 Dec 2026 07:15:37 GMT

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | AlertBasic |  |
| Basic | #basic | AlertBasic |  |
| Destructive | #destructive | AlertDestructive |  |
| Action | #action | AlertWithActions |  |
| Custom Colors | #custom-colors | AlertCustomColors |  |
| RTL | #rtl | None |  |
| With icons | None | AlertWithIcons |  |
| Live status | None | AlertLiveStatus |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Basic | desktop | no | no | yes | yes |
| Basic | mobile | no | no | yes | yes |
| Destructive | desktop | no | no | yes | yes |
| Destructive | mobile | no | no | yes | yes |
| Action | desktop | no | no | no | yes |
| Action | mobile | no | no | no | yes |
| Custom Colors | desktop | no | no | yes | yes |
| Custom Colors | mobile | no | no | yes | yes |
| RTL | desktop | n/a | n/a | n/a | n/a |
| RTL | mobile | n/a | n/a | n/a | n/a |
| With icons | desktop | n/a | n/a | n/a | n/a |
| With icons | mobile | n/a | n/a | n/a | n/a |
| Live status | desktop | n/a | n/a | n/a | n/a |
| Live status | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 12, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 12, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 10, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | light / light | 12, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | light / light | 12, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | dark / dark | 10, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Destructive | desktop-light | [rest](pairs/destructive-desktop-light-rest.webp) | light / light | 15, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Destructive | desktop-dark | [rest](pairs/destructive-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Destructive | mobile-light | [rest](pairs/destructive-mobile-light-rest.webp) | light / light | 15, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Destructive | mobile-dark | [rest](pairs/destructive-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Action | desktop-light | [rest](pairs/action-desktop-light-rest.webp) | light / light | 18, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Action | desktop-dark | [rest](pairs/action-desktop-dark-rest.webp) | dark / dark | 14, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Action | mobile-light | [rest](pairs/action-mobile-light-rest.webp) | light / light | 18, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Action | mobile-dark | [rest](pairs/action-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Custom Colors | desktop-light | [rest](pairs/custom-colors-desktop-light-rest.webp) | light / light | 21, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Custom Colors | desktop-dark | [rest](pairs/custom-colors-desktop-dark-rest.webp) | dark / dark | 21, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Custom Colors | mobile-light | [rest](pairs/custom-colors-mobile-light-rest.webp) | light / light | 22, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| Custom Colors | mobile-dark | [rest](pairs/custom-colors-mobile-dark-rest.webp) | dark / dark | 22, n/a | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open | n/a: alert has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: alert has no trigger to open | n/a | n/a: alert has no trigger to open | n/a |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: alert has no trigger to open | n/a | n/a: alert has no trigger to open | n/a |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: alert has no trigger to open | n/a | n/a: alert has no trigger to open | n/a |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: alert has no trigger to open | n/a | n/a: alert has no trigger to open | n/a |
| With icons | desktop-light | [rest](pairs/with-icons-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: alert has no trigger to open | n/a | n/a: alert has no trigger to open |
| With icons | desktop-dark | [rest](pairs/with-icons-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: alert has no trigger to open | n/a | n/a: alert has no trigger to open |
| With icons | mobile-light | [rest](pairs/with-icons-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: alert has no trigger to open | n/a | n/a: alert has no trigger to open |
| With icons | mobile-dark | [rest](pairs/with-icons-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: alert has no trigger to open | n/a | n/a: alert has no trigger to open |
| Live status | desktop-light | [rest](pairs/live-status-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: alert has no trigger to open | n/a | n/a: alert has no trigger to open |
| Live status | desktop-dark | [rest](pairs/live-status-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: alert has no trigger to open | n/a | n/a: alert has no trigger to open |
| Live status | mobile-light | [rest](pairs/live-status-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: alert has no trigger to open | n/a | n/a: alert has no trigger to open |
| Live status | mobile-dark | [rest](pairs/live-status-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: alert has no trigger to open | n/a | n/a: alert has no trigger to open |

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
| Destructive | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Action | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Action | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Action | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Action | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Colors | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Colors | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Colors | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Colors | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| With icons | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Live status | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Live status | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Live status | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Live status | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

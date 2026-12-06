# collapsible: capture summary

Captured 2026-12-06T07:30:16.756Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture collapsible`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/collapsible, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/collapsible/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | lead preview |  |
| Basic | #basic | CollapsibleBasic |  |
| Settings Panel | #settings-panel | CollapsibleSettings |  |
| File Tree | #file-tree | CollapsibleFileTree |  |
| RTL | #rtl | CollapsibleRtl |  |
| Recovery keys | None | CollapsibleRecoveryKeys |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Basic | desktop | no | no | no | yes |
| Basic | mobile | no | no | no | yes |
| Settings Panel | desktop | no | no | no | yes |
| Settings Panel | mobile | no | no | no | yes |
| File Tree | desktop | no | no | no | yes |
| File Tree | mobile | no | no | no | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| Recovery keys | desktop | n/a | n/a | n/a | n/a |
| Recovery keys | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp), [closed](pairs/lead-desktop-light-closed.webp), [open](pairs/lead-desktop-light-open.webp), [focus](pairs/lead-desktop-light-focus.webp) | light / light | 15, 24 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp), [closed](pairs/lead-desktop-dark-closed.webp), [open](pairs/lead-desktop-dark-open.webp), [focus](pairs/lead-desktop-dark-focus.webp) | dark / dark | 12, 19 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp), [closed](pairs/lead-mobile-light-closed.webp), [open](pairs/lead-mobile-light-open.webp), [focus](pairs/lead-mobile-light-focus.webp) | light / light | 16, 27 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp), [closed](pairs/lead-mobile-dark-closed.webp), [open](pairs/lead-mobile-dark-open.webp), [focus](pairs/lead-mobile-dark-focus.webp) | dark / dark | 13, 22 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Basic | desktop-light | rest, closed, open, focus | light / light | 11, 17 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Basic | desktop-dark | rest, closed, open, focus | dark / dark | 8, 12 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Basic | mobile-light | rest, closed, open, focus | light / light | 11, 20 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Basic | mobile-dark | rest, closed, open, focus | dark / dark | 8, 15 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Settings Panel | desktop-light | rest, closed, open, focus | light / light | 11, 19 | 0, 0, -20 (false→true) | 0, 0, 0 (false→true) | not reached: Tab lands on input[input] | not reached: Tab lands on input[input] |
| Settings Panel | desktop-dark | rest, closed, open, focus | dark / dark | 13, 19 | 0, 0, -20 (false→true) | 0, 0, 0 (false→true) | not reached: Tab lands on input[input] | not reached: Tab lands on input[input] |
| Settings Panel | mobile-light | rest, closed, open, focus | light / light | 11, 19 | 0, 0, -20 (false→true) | 0, 0, 0 (false→true) | not reached: Tab lands on input[input] | not reached: Tab lands on input[input] |
| Settings Panel | mobile-dark | rest, closed, open, focus | dark / dark | 13, 19 | 0, 0, -20 (false→true) | 0, 0, 0 (false→true) | not reached: Tab lands on input[input] | not reached: Tab lands on input[input] |
| File Tree | desktop-light | rest, closed, open, focus | light / light | 11, 17 | -48, -48, 0 (false→true) | 0, 0, 0 (false→true) | -48, -48, 0 (false→true) | 0, 0, 0 (false→true) |
| File Tree | desktop-dark | rest, closed, open, focus | dark / dark | 8, 12 | -48, -48, 0 (false→true) | 0, 0, 0 (false→true) | -48, -48, 0 (false→true) | 0, 0, 0 (false→true) |
| File Tree | mobile-light | rest, closed, open, focus | light / light | 11, 17 | -48, -48, 0 (false→true) | 0, 0, 0 (false→true) | -48, -48, 0 (false→true) | 0, 0, 0 (false→true) |
| File Tree | mobile-dark | rest, closed, open, focus | dark / dark | 8, 12 | -48, -48, 0 (false→true) | 0, 0, 0 (false→true) | -48, -48, 0 (false→true) | 0, 0, 0 (false→true) |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp), [closed](pairs/rtl-desktop-light-closed.webp), [open](pairs/rtl-desktop-light-open.webp), [focus](pairs/rtl-desktop-light-focus.webp) | light / light | 15, 24 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp), [closed](pairs/rtl-desktop-dark-closed.webp), [open](pairs/rtl-desktop-dark-open.webp), [focus](pairs/rtl-desktop-dark-focus.webp) | dark / dark | 12, 19 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp), [closed](pairs/rtl-mobile-light-closed.webp), [open](pairs/rtl-mobile-light-open.webp), [focus](pairs/rtl-mobile-light-focus.webp) | light / light | 16, 27 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp), [closed](pairs/rtl-mobile-dark-closed.webp), [open](pairs/rtl-mobile-dark-open.webp), [focus](pairs/rtl-mobile-dark-focus.webp) | dark / dark | 13, 22 | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) | 0, 0, 0 (false→true) |
| Recovery keys | desktop-light | rest, closed, open, focus | - / light | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Recovery keys | desktop-dark | rest, closed, open, focus | - / dark | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Recovery keys | mobile-light | rest, closed, open, focus | - / light | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |
| Recovery keys | mobile-dark | rest, closed, open, focus | - / dark | n/a, n/a | n/a | 0, 0, 0 (false→true) | n/a | 0, 0, 0 (false→true) |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | #1: button[collapsible-trigger] "Toggle details" / button[collapsible-trigger] "Toggle details" | 0 / 0 | 1 / 1 | 124px, no role, not linked / 124px, no role, not linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Lead preview | desktop-dark | #1: button[collapsible-trigger] "Toggle details" / button[collapsible-trigger] "Toggle details" | 0 / 0 | 1 / 1 | 124px, no role, not linked / 124px, no role, not linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Lead preview | mobile-light | #1: button[collapsible-trigger] "Toggle details" / button[collapsible-trigger] "Toggle details" | 0 / 0 | 1 / 1 | 124px, no role, not linked / 124px, no role, not linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Lead preview | mobile-dark | #1: button[collapsible-trigger] "Toggle details" / button[collapsible-trigger] "Toggle details" | 0 / 0 | 1 / 1 | 124px, no role, not linked / 124px, no role, not linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Basic | desktop-light | #1: button[button] "Product details" / button[collapsible-trigger] "Product details" | 0 / 0 | 1 / 1 | 82px, no role, not linked / 82px, no role, not linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Basic | desktop-dark | #1: button[button] "Product details" / button[collapsible-trigger] "Product details" | 0 / 0 | 1 / 1 | 82px, no role, not linked / 82px, no role, not linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Basic | mobile-light | #1: button[button] "Product details" / button[collapsible-trigger] "Product details" | 0 / 0 | 1 / 1 | 102px, no role, not linked / 82px, no role, not linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Basic | mobile-dark | #1: button[button] "Product details" / button[collapsible-trigger] "Product details" | 0 / 0 | 1 / 1 | 102px, no role, not linked / 82px, no role, not linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Settings Panel | desktop-light | #1: button[collapsible-trigger] / button[collapsible-trigger] "Show the bottom corners" | 0 / 0 | 1 / 1 | 32px, no role, not linked / 36px, no role, not linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px; shadow rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| Settings Panel | desktop-dark | #1: button[collapsible-trigger] / button[collapsible-trigger] "Show the bottom corners" | 0 / 0 | 1 / 1 | 32px, no role, not linked / 36px, no role, not linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px; shadow rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| Settings Panel | mobile-light | #1: button[collapsible-trigger] / button[collapsible-trigger] "Show the bottom corners" | 0 / 0 | 1 / 1 | 32px, no role, not linked / 36px, no role, not linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px; shadow rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| Settings Panel | mobile-dark | #1: button[collapsible-trigger] / button[collapsible-trigger] "Show the bottom corners" | 0 / 0 | 1 / 1 | 32px, no role, not linked / 36px, no role, not linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px; shadow rgba(0, 0, 0, 0.05) 0px 1px 2px 0px |
| File Tree | desktop-light | #1: button[button] "components" / button[collapsible-trigger] "components" | 0 / 0 | 1 / 1 | 92px, no role, not linked / 92px, no role, not linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| File Tree | desktop-dark | #1: button[button] "components" / button[collapsible-trigger] "components" | 0 / 0 | 1 / 1 | 92px, no role, not linked / 92px, no role, not linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| File Tree | mobile-light | #1: button[button] "components" / button[collapsible-trigger] "components" | 0 / 0 | 1 / 1 | 92px, no role, not linked / 92px, no role, not linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| File Tree | mobile-dark | #1: button[button] "components" / button[collapsible-trigger] "components" | 0 / 0 | 1 / 1 | 92px, no role, not linked / 92px, no role, not linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| RTL | desktop-light | #1: button[collapsible-trigger] "Toggle details" / button[collapsible-trigger] "Toggle details" | 0 / 0 | 1 / 1 | 124px, no role, not linked / 124px, no role, not linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| RTL | desktop-dark | #1: button[collapsible-trigger] "Toggle details" / button[collapsible-trigger] "Toggle details" | 0 / 0 | 1 / 1 | 124px, no role, not linked / 124px, no role, not linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| RTL | mobile-light | #1: button[collapsible-trigger] "Toggle details" / button[collapsible-trigger] "Toggle details" | 0 / 0 | 1 / 1 | 124px, no role, not linked / 124px, no role, not linked | shadow rgba(161, 161, 161, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| RTL | mobile-dark | #1: button[collapsible-trigger] "Toggle details" / button[collapsible-trigger] "Toggle details" | 0 / 0 | 1 / 1 | 124px, no role, not linked / 124px, no role, not linked | shadow rgba(116, 116, 116, 0.5) 0px 0px 0px 3px / outline rgb(115, 115, 115) solid 2px |
| Recovery keys | desktop-light | #1: - / button[collapsible-trigger] "Recovery keys" | - / 0 | - / 1 | - / 79px, no role, not linked | - / outline rgb(115, 115, 115) solid 2px |
| Recovery keys | desktop-dark | #1: - / button[collapsible-trigger] "Recovery keys" | - / 0 | - / 1 | - / 79px, no role, not linked | - / outline rgb(115, 115, 115) solid 2px |
| Recovery keys | mobile-light | #1: - / button[collapsible-trigger] "Recovery keys" | - / 0 | - / 1 | - / 79px, no role, not linked | - / outline rgb(115, 115, 115) solid 2px |
| Recovery keys | mobile-dark | #1: - / button[collapsible-trigger] "Recovery keys" | - / 0 | - / 1 | - / 79px, no role, not linked | - / outline rgb(115, 115, 115) solid 2px |

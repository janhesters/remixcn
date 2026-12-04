# navigation-menu: capture summary

Captured 2026-12-03T20:19:04.340Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture navigation-menu`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/navigation-menu, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4441/docs/components/navigation-menu/, ba802b15987ecb18a0927501a9209acbfd6f56cf, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | NavigationMenuDemo |  |
| RTL | #rtl | NavigationMenuRtl |  |
| Basic | None | NavigationMenuBasic |  |
| With indicator | None | NavigationMenuWithIndicator |  |
| Vertical | None | NavigationMenuVertical |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| Basic | desktop | n/a | n/a | n/a | n/a |
| Basic | mobile | n/a | n/a | n/a | n/a |
| With indicator | desktop | n/a | n/a | n/a | n/a |
| With indicator | mobile | n/a | n/a | n/a | n/a |
| Vertical | desktop | n/a | n/a | n/a | n/a |
| Vertical | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 22, n/a | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 17, n/a | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 24, n/a | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 22, n/a | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 17, n/a | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 22, n/a | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 17, n/a | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open | n/a: navigation-menu has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: navigation-menu has no trigger to open | n/a | n/a: navigation-menu has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: navigation-menu has no trigger to open | n/a | n/a: navigation-menu has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: navigation-menu has no trigger to open | n/a | n/a: navigation-menu has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: navigation-menu has no trigger to open | n/a | n/a: navigation-menu has no trigger to open |
| With indicator | desktop-light | [rest](pairs/with-indicator-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: navigation-menu has no trigger to open | n/a | n/a: navigation-menu has no trigger to open |
| With indicator | desktop-dark | [rest](pairs/with-indicator-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: navigation-menu has no trigger to open | n/a | n/a: navigation-menu has no trigger to open |
| With indicator | mobile-light | [rest](pairs/with-indicator-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: navigation-menu has no trigger to open | n/a | n/a: navigation-menu has no trigger to open |
| With indicator | mobile-dark | [rest](pairs/with-indicator-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: navigation-menu has no trigger to open | n/a | n/a: navigation-menu has no trigger to open |
| Vertical | desktop-light | [rest](pairs/vertical-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: navigation-menu has no trigger to open | n/a | n/a: navigation-menu has no trigger to open |
| Vertical | desktop-dark | [rest](pairs/vertical-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: navigation-menu has no trigger to open | n/a | n/a: navigation-menu has no trigger to open |
| Vertical | mobile-light | [rest](pairs/vertical-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: navigation-menu has no trigger to open | n/a | n/a: navigation-menu has no trigger to open |
| Vertical | mobile-dark | [rest](pairs/vertical-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: navigation-menu has no trigger to open | n/a | n/a: navigation-menu has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With indicator | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With indicator | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With indicator | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With indicator | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Vertical | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Vertical | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Vertical | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Vertical | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

# tooltip: capture summary

Captured 2026-12-04T00:29:52.069Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture tooltip`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/tooltip, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4452/docs/components/tooltip/, 33bfba3a, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | TooltipBasic |  |
| Side | #side | TooltipSides |  |
| With Keyboard Shortcut | #with-keyboard-shortcut | TooltipWithKeyboard |  |
| Disabled Button | #disabled-button | TooltipDisabled |  |
| RTL | #rtl | TooltipRtl |  |
| With icon | None | TooltipWithIcon |  |
| Long content | None | TooltipLongContent |  |
| On a link | None | TooltipOnLink |  |
| Formatted | None | TooltipFormatted |  |
| Toolbar | None | TooltipToolbar |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | no | yes |
| Lead preview | mobile | no | yes | no | yes |
| Side | desktop | no | yes | no | yes |
| Side | mobile | no | yes | no | yes |
| With Keyboard Shortcut | desktop | no | no | no | yes |
| With Keyboard Shortcut | mobile | no | no | no | yes |
| Disabled Button | desktop | no | yes | no | yes |
| Disabled Button | mobile | no | yes | no | yes |
| RTL | desktop | no | yes | yes | yes |
| RTL | mobile | no | yes | yes | yes |
| With icon | desktop | n/a | n/a | n/a | n/a |
| With icon | mobile | n/a | n/a | n/a | n/a |
| Long content | desktop | n/a | n/a | n/a | n/a |
| Long content | mobile | n/a | n/a | n/a | n/a |
| On a link | desktop | n/a | n/a | n/a | n/a |
| On a link | mobile | n/a | n/a | n/a | n/a |
| Formatted | desktop | n/a | n/a | n/a | n/a |
| Formatted | mobile | n/a | n/a | n/a | n/a |
| Toolbar | desktop | n/a | n/a | n/a | n/a |
| Toolbar | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 5, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 5, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| Side | desktop-light | [rest](pairs/side-desktop-light-rest.webp) | light / light | 5, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| Side | desktop-dark | [rest](pairs/side-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| Side | mobile-light | [rest](pairs/side-mobile-light-rest.webp) | light / light | 5, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| Side | mobile-dark | [rest](pairs/side-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| With Keyboard Shortcut | desktop-light | [rest](pairs/keyboard-desktop-light-rest.webp) | light / light | 7, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| With Keyboard Shortcut | desktop-dark | [rest](pairs/keyboard-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| With Keyboard Shortcut | mobile-light | [rest](pairs/keyboard-mobile-light-rest.webp) | light / light | 7, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| With Keyboard Shortcut | mobile-dark | [rest](pairs/keyboard-mobile-dark-rest.webp) | dark / dark | 10, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| Disabled Button | desktop-light | [rest](pairs/disabled-desktop-light-rest.webp) | light / light | 16, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| Disabled Button | desktop-dark | [rest](pairs/disabled-desktop-dark-rest.webp) | dark / dark | 15, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| Disabled Button | mobile-light | [rest](pairs/disabled-mobile-light-rest.webp) | light / light | 17, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| Disabled Button | mobile-dark | [rest](pairs/disabled-mobile-dark-rest.webp) | dark / dark | 16, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 5, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 9, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 5, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 9, n/a | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open | n/a: tooltip has no trigger to open |
| With icon | desktop-light | [rest](pairs/with-icon-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| With icon | desktop-dark | [rest](pairs/with-icon-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| With icon | mobile-light | [rest](pairs/with-icon-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| With icon | mobile-dark | [rest](pairs/with-icon-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| Long content | desktop-light | [rest](pairs/long-content-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| Long content | desktop-dark | [rest](pairs/long-content-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| Long content | mobile-light | [rest](pairs/long-content-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| Long content | mobile-dark | [rest](pairs/long-content-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| On a link | desktop-light | [rest](pairs/on-link-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| On a link | desktop-dark | [rest](pairs/on-link-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| On a link | mobile-light | [rest](pairs/on-link-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| On a link | mobile-dark | [rest](pairs/on-link-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| Formatted | desktop-light | [rest](pairs/formatted-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| Formatted | desktop-dark | [rest](pairs/formatted-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| Formatted | mobile-light | [rest](pairs/formatted-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| Formatted | mobile-dark | [rest](pairs/formatted-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| Toolbar | desktop-light | [rest](pairs/toolbar-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| Toolbar | desktop-dark | [rest](pairs/toolbar-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| Toolbar | mobile-light | [rest](pairs/toolbar-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |
| Toolbar | mobile-dark | [rest](pairs/toolbar-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: tooltip has no trigger to open | n/a | n/a: tooltip has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Side | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Side | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Side | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Side | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Keyboard Shortcut | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Keyboard Shortcut | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Keyboard Shortcut | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Keyboard Shortcut | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled Button | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled Button | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled Button | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled Button | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With icon | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icon | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icon | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icon | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Long content | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Long content | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Long content | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Long content | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| On a link | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| On a link | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| On a link | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| On a link | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Formatted | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Formatted | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Formatted | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Formatted | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Toolbar | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Toolbar | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Toolbar | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Toolbar | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

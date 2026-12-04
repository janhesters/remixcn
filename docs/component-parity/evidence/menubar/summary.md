# menubar: capture summary

Captured 2026-12-03T20:17:43.175Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture menubar`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/menubar, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4441/docs/components/menubar/, ba802b15987ecb18a0927501a9209acbfd6f56cf, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | MenubarDemo |  |
| Checkbox | #checkbox | MenubarCheckbox |  |
| Radio | #radio | MenubarRadio |  |
| Submenu | #submenu | MenubarSubmenu |  |
| With Icons | #with-icons | MenubarWithIcons |  |
| RTL | #rtl | MenubarRtl |  |
| Basic | None | MenubarBasic |  |
| Sides | None | MenubarSides |  |
| Vertical | None | MenubarVertical |  |
| Controlled | None | MenubarControlled |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | yes | yes |
| Lead preview | mobile | no | yes | yes | yes |
| Checkbox | desktop | no | yes | yes | yes |
| Checkbox | mobile | no | yes | yes | yes |
| Radio | desktop | no | yes | yes | yes |
| Radio | mobile | no | yes | yes | yes |
| Submenu | desktop | no | yes | yes | yes |
| Submenu | mobile | no | yes | yes | yes |
| With Icons | desktop | no | yes | yes | yes |
| With Icons | mobile | no | yes | yes | yes |
| RTL | desktop | no | yes | yes | yes |
| RTL | mobile | no | yes | yes | yes |
| Basic | desktop | n/a | n/a | n/a | n/a |
| Basic | mobile | n/a | n/a | n/a | n/a |
| Sides | desktop | n/a | n/a | n/a | n/a |
| Sides | mobile | n/a | n/a | n/a | n/a |
| Vertical | desktop | n/a | n/a | n/a | n/a |
| Vertical | mobile | n/a | n/a | n/a | n/a |
| Controlled | desktop | n/a | n/a | n/a | n/a |
| Controlled | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 15, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 16, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Checkbox | desktop-light | [rest](pairs/checkbox-desktop-light-rest.webp) | light / light | 15, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Checkbox | desktop-dark | [rest](pairs/checkbox-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Checkbox | mobile-light | [rest](pairs/checkbox-mobile-light-rest.webp) | light / light | 16, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Checkbox | mobile-dark | [rest](pairs/checkbox-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Radio | desktop-light | [rest](pairs/radio-desktop-light-rest.webp) | light / light | 15, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Radio | desktop-dark | [rest](pairs/radio-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Radio | mobile-light | [rest](pairs/radio-mobile-light-rest.webp) | light / light | 16, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Radio | mobile-dark | [rest](pairs/radio-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Submenu | desktop-light | [rest](pairs/submenu-desktop-light-rest.webp) | light / light | 15, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Submenu | desktop-dark | [rest](pairs/submenu-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Submenu | mobile-light | [rest](pairs/submenu-mobile-light-rest.webp) | light / light | 16, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Submenu | mobile-dark | [rest](pairs/submenu-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| With Icons | desktop-light | [rest](pairs/with-icons-desktop-light-rest.webp) | light / light | 15, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| With Icons | desktop-dark | [rest](pairs/with-icons-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| With Icons | mobile-light | [rest](pairs/with-icons-mobile-light-rest.webp) | light / light | 16, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| With Icons | mobile-dark | [rest](pairs/with-icons-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 15, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 13, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 16, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Sides | desktop-light | [rest](pairs/sides-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Sides | desktop-dark | [rest](pairs/sides-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Sides | mobile-light | [rest](pairs/sides-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Sides | mobile-dark | [rest](pairs/sides-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Vertical | desktop-light | [rest](pairs/vertical-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Vertical | desktop-dark | [rest](pairs/vertical-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Vertical | mobile-light | [rest](pairs/vertical-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Vertical | mobile-dark | [rest](pairs/vertical-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Controlled | desktop-light | [rest](pairs/controlled-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Controlled | desktop-dark | [rest](pairs/controlled-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Controlled | mobile-light | [rest](pairs/controlled-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Controlled | mobile-dark | [rest](pairs/controlled-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkbox | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkbox | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkbox | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkbox | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Submenu | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Submenu | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Submenu | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Submenu | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icons | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icons | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icons | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icons | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Basic | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Basic | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Vertical | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Vertical | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Vertical | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Vertical | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

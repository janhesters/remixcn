# context-menu: capture summary

Captured 2026-12-03T20:15:45.147Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture context-menu`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/context-menu, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`
- RemixCN: http://localhost:4441/docs/components/context-menu/, ba802b15987ecb18a0927501a9209acbfd6f56cf, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | ContextMenuDemo |  |
| Basic | #basic | ContextMenuBasic |  |
| Submenu | #submenu | ContextMenuSubmenu |  |
| Shortcuts | #shortcuts | ContextMenuShortcuts |  |
| Groups | #groups | ContextMenuGroups |  |
| Icons | #icons | ContextMenuIcons |  |
| Checkboxes | #checkboxes | ContextMenuCheckboxes |  |
| Radio | #radio | ContextMenuRadio |  |
| Destructive | #destructive | ContextMenuDestructive |  |
| Sides | #sides | ContextMenuSides |  |
| RTL | #rtl | ContextMenuRtl |  |
| With icons | None | ContextMenuWithIcons |  |
| With groups | None | ContextMenuWithGroups |  |
| On rows | None | ContextMenuOnRows |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | no | yes |
| Lead preview | mobile | no | yes | no | yes |
| Basic | desktop | no | yes | no | yes |
| Basic | mobile | no | yes | no | yes |
| Submenu | desktop | no | yes | no | yes |
| Submenu | mobile | no | yes | no | yes |
| Shortcuts | desktop | no | yes | no | yes |
| Shortcuts | mobile | no | yes | no | yes |
| Groups | desktop | no | yes | no | yes |
| Groups | mobile | no | yes | no | yes |
| Icons | desktop | no | yes | no | yes |
| Icons | mobile | no | yes | no | yes |
| Checkboxes | desktop | no | yes | no | yes |
| Checkboxes | mobile | no | yes | no | yes |
| Radio | desktop | no | yes | no | yes |
| Radio | mobile | no | yes | no | yes |
| Destructive | desktop | no | yes | no | yes |
| Destructive | mobile | no | yes | no | yes |
| Sides | desktop | no | yes | no | yes |
| Sides | mobile | no | yes | no | yes |
| RTL | desktop | no | yes | no | yes |
| RTL | mobile | no | yes | no | yes |
| With icons | desktop | n/a | n/a | n/a | n/a |
| With icons | mobile | n/a | n/a | n/a | n/a |
| With groups | desktop | n/a | n/a | n/a | n/a |
| With groups | mobile | n/a | n/a | n/a | n/a |
| On rows | desktop | n/a | n/a | n/a | n/a |
| On rows | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Submenu | desktop-light | [rest](pairs/submenu-desktop-light-rest.webp) | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Submenu | desktop-dark | [rest](pairs/submenu-desktop-dark-rest.webp) | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Submenu | mobile-light | [rest](pairs/submenu-mobile-light-rest.webp) | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Submenu | mobile-dark | [rest](pairs/submenu-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Shortcuts | desktop-light | [rest](pairs/shortcuts-desktop-light-rest.webp) | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Shortcuts | desktop-dark | [rest](pairs/shortcuts-desktop-dark-rest.webp) | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Shortcuts | mobile-light | [rest](pairs/shortcuts-mobile-light-rest.webp) | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Shortcuts | mobile-dark | [rest](pairs/shortcuts-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Groups | desktop-light | [rest](pairs/groups-desktop-light-rest.webp) | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Groups | desktop-dark | [rest](pairs/groups-desktop-dark-rest.webp) | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Groups | mobile-light | [rest](pairs/groups-mobile-light-rest.webp) | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Groups | mobile-dark | [rest](pairs/groups-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Icons | desktop-light | [rest](pairs/icons-desktop-light-rest.webp) | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Icons | desktop-dark | [rest](pairs/icons-desktop-dark-rest.webp) | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Icons | mobile-light | [rest](pairs/icons-mobile-light-rest.webp) | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Icons | mobile-dark | [rest](pairs/icons-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Checkboxes | desktop-light | [rest](pairs/checkboxes-desktop-light-rest.webp) | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Checkboxes | desktop-dark | [rest](pairs/checkboxes-desktop-dark-rest.webp) | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Checkboxes | mobile-light | [rest](pairs/checkboxes-mobile-light-rest.webp) | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Checkboxes | mobile-dark | [rest](pairs/checkboxes-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Radio | desktop-light | [rest](pairs/radio-desktop-light-rest.webp) | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Radio | desktop-dark | [rest](pairs/radio-desktop-dark-rest.webp) | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Radio | mobile-light | [rest](pairs/radio-mobile-light-rest.webp) | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Radio | mobile-dark | [rest](pairs/radio-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Destructive | desktop-light | [rest](pairs/destructive-desktop-light-rest.webp) | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Destructive | desktop-dark | [rest](pairs/destructive-desktop-dark-rest.webp) | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Destructive | mobile-light | [rest](pairs/destructive-mobile-light-rest.webp) | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Destructive | mobile-dark | [rest](pairs/destructive-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Sides | desktop-light | [rest](pairs/sides-desktop-light-rest.webp) | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Sides | desktop-dark | [rest](pairs/sides-desktop-dark-rest.webp) | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Sides | mobile-light | [rest](pairs/sides-mobile-light-rest.webp) | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Sides | mobile-dark | [rest](pairs/sides-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| With icons | desktop-light | [rest](pairs/with-icons-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With icons | desktop-dark | [rest](pairs/with-icons-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With icons | mobile-light | [rest](pairs/with-icons-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With icons | mobile-dark | [rest](pairs/with-icons-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With groups | desktop-light | [rest](pairs/with-groups-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With groups | desktop-dark | [rest](pairs/with-groups-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With groups | mobile-light | [rest](pairs/with-groups-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With groups | mobile-dark | [rest](pairs/with-groups-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| On rows | desktop-light | [rest](pairs/on-rows-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| On rows | desktop-dark | [rest](pairs/on-rows-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| On rows | mobile-light | [rest](pairs/on-rows-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| On rows | mobile-dark | [rest](pairs/on-rows-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |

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
| Submenu | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Submenu | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Submenu | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Submenu | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shortcuts | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shortcuts | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shortcuts | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shortcuts | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkboxes | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkboxes | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkboxes | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkboxes | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sides | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sides | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sides | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sides | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With icons | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With groups | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With groups | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With groups | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With groups | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| On rows | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| On rows | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| On rows | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| On rows | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

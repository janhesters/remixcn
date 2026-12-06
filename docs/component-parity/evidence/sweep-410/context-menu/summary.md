# context-menu: capture summary

Captured 2026-12-06T07:29:09.703Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture context-menu`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/context-menu, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/context-menu/, e41a89e9, last modified unknown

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
| Lead preview | desktop-light | rest | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Basic | desktop-light | rest | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Basic | desktop-dark | rest | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Basic | mobile-light | rest | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Basic | mobile-dark | rest | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Submenu | desktop-light | rest | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Submenu | desktop-dark | rest | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Submenu | mobile-light | rest | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Submenu | mobile-dark | rest | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Shortcuts | desktop-light | rest | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Shortcuts | desktop-dark | rest | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Shortcuts | mobile-light | rest | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Shortcuts | mobile-dark | rest | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Groups | desktop-light | rest | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Groups | desktop-dark | rest | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Groups | mobile-light | rest | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Groups | mobile-dark | rest | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Icons | desktop-light | rest | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Icons | desktop-dark | rest | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Icons | mobile-light | rest | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Icons | mobile-dark | rest | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Checkboxes | desktop-light | rest | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Checkboxes | desktop-dark | rest | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Checkboxes | mobile-light | rest | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Checkboxes | mobile-dark | rest | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Radio | desktop-light | rest | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Radio | desktop-dark | rest | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Radio | mobile-light | rest | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Radio | mobile-dark | rest | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Destructive | desktop-light | rest | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Destructive | desktop-dark | rest | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Destructive | mobile-light | rest | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Destructive | mobile-dark | rest | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Sides | desktop-light | rest | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Sides | desktop-dark | rest | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Sides | mobile-light | rest | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| Sides | mobile-dark | rest | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| RTL | desktop-light | rest | light / light | 3, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 2, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| RTL | mobile-light | rest | light / light | 5, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 4, n/a | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open | n/a: context-menu has no trigger to open |
| With icons | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With icons | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With icons | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With icons | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With groups | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With groups | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With groups | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| With groups | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| On rows | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| On rows | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| On rows | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |
| On rows | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: context-menu has no trigger to open | n/a | n/a: context-menu has no trigger to open |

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

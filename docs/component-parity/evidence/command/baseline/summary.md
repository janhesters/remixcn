# command: capture summary

Captured 2026-12-02T22:41:35.717Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture command`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/command, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: https://remixcn.com/docs/components/command/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | CommandInline |  |
| Basic | #basic | CommandBasic |  |
| Shortcuts | #shortcuts | CommandWithShortcuts |  |
| Groups | #groups | CommandWithGroups |  |
| Scrollable | #scrollable | CommandManyItems |  |
| RTL | #rtl | CommandRtl |  |
| With a keyboard shortcut | None | CommandWithKeyboardShortcut |  |
| Your filter | None | CommandYourFilter |  |
| Checked | None | CommandChecked |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Basic | desktop | no | yes | yes | yes |
| Basic | mobile | no | yes | yes | yes |
| Shortcuts | desktop | no | yes | yes | yes |
| Shortcuts | mobile | no | yes | yes | yes |
| Groups | desktop | no | yes | yes | yes |
| Groups | mobile | no | yes | yes | yes |
| Scrollable | desktop | no | yes | yes | yes |
| Scrollable | mobile | no | yes | yes | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| With a keyboard shortcut | desktop | n/a | n/a | n/a | n/a |
| With a keyboard shortcut | mobile | n/a | n/a | n/a | n/a |
| Your filter | desktop | n/a | n/a | n/a | n/a |
| Your filter | mobile | n/a | n/a | n/a | n/a |
| Checked | desktop | n/a | n/a | n/a | n/a |
| Checked | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 54, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 43, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 54, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 43, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Basic | desktop-light | [rest](pairs/basic-desktop-light-rest.webp) | light / light | 8, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Basic | desktop-dark | [rest](pairs/basic-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Basic | mobile-light | [rest](pairs/basic-mobile-light-rest.webp) | light / light | 8, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Basic | mobile-dark | [rest](pairs/basic-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Shortcuts | desktop-light | [rest](pairs/shortcuts-desktop-light-rest.webp) | light / light | 8, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Shortcuts | desktop-dark | [rest](pairs/shortcuts-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Shortcuts | mobile-light | [rest](pairs/shortcuts-mobile-light-rest.webp) | light / light | 8, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Shortcuts | mobile-dark | [rest](pairs/shortcuts-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Groups | desktop-light | [rest](pairs/groups-desktop-light-rest.webp) | light / light | 8, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Groups | desktop-dark | [rest](pairs/groups-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Groups | mobile-light | [rest](pairs/groups-mobile-light-rest.webp) | light / light | 8, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Groups | mobile-dark | [rest](pairs/groups-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Scrollable | desktop-light | [rest](pairs/scrollable-desktop-light-rest.webp) | light / light | 8, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Scrollable | desktop-dark | [rest](pairs/scrollable-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Scrollable | mobile-light | [rest](pairs/scrollable-mobile-light-rest.webp) | light / light | 8, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Scrollable | mobile-dark | [rest](pairs/scrollable-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| RTL | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | light / light | 54, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| RTL | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | dark / dark | 43, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| RTL | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | light / light | 54, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| RTL | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | dark / dark | 43, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| With a keyboard shortcut | desktop-light | [rest](pairs/keyboard-shortcut-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| With a keyboard shortcut | desktop-dark | [rest](pairs/keyboard-shortcut-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| With a keyboard shortcut | mobile-light | [rest](pairs/keyboard-shortcut-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| With a keyboard shortcut | mobile-dark | [rest](pairs/keyboard-shortcut-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Your filter | desktop-light | [rest](pairs/your-filter-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Your filter | desktop-dark | [rest](pairs/your-filter-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Your filter | mobile-light | [rest](pairs/your-filter-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Your filter | mobile-dark | [rest](pairs/your-filter-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Checked | desktop-light | [rest](pairs/checked-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Checked | desktop-dark | [rest](pairs/checked-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Checked | mobile-light | [rest](pairs/checked-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Checked | mobile-dark | [rest](pairs/checked-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |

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
| Shortcuts | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shortcuts | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shortcuts | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Shortcuts | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Scrollable | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Scrollable | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Scrollable | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Scrollable | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With a keyboard shortcut | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a keyboard shortcut | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a keyboard shortcut | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With a keyboard shortcut | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Your filter | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Your filter | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Your filter | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Your filter | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Checked | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Checked | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Checked | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Checked | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

# command: capture summary

Captured 2026-12-06T07:29:56.552Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture command`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/command, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/command/, e41a89e9, last modified unknown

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
| Lead preview | desktop | no | no | no | no |
| Lead preview | mobile | no | no | no | yes |
| Basic | desktop | no | yes | yes | yes |
| Basic | mobile | no | yes | yes | yes |
| Shortcuts | desktop | no | yes | yes | yes |
| Shortcuts | mobile | no | yes | yes | yes |
| Groups | desktop | no | yes | yes | yes |
| Groups | mobile | no | yes | yes | yes |
| Scrollable | desktop | no | yes | yes | yes |
| Scrollable | mobile | no | yes | yes | yes |
| RTL | desktop | no | no | no | no |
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
| Lead preview | desktop-light | rest | light / light | 42, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 31, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 49, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 38, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Basic | desktop-light | rest | light / light | 5, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Basic | desktop-dark | rest | dark / dark | 9, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Basic | mobile-light | rest | light / light | 5, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Basic | mobile-dark | rest | dark / dark | 9, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Shortcuts | desktop-light | rest | light / light | 5, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Shortcuts | desktop-dark | rest | dark / dark | 9, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Shortcuts | mobile-light | rest | light / light | 5, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Shortcuts | mobile-dark | rest | dark / dark | 9, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Groups | desktop-light | rest | light / light | 5, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Groups | desktop-dark | rest | dark / dark | 9, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Groups | mobile-light | rest | light / light | 5, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Groups | mobile-dark | rest | dark / dark | 9, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Scrollable | desktop-light | rest | light / light | 5, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Scrollable | desktop-dark | rest | dark / dark | 9, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Scrollable | mobile-light | rest | light / light | 5, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| Scrollable | mobile-dark | rest | dark / dark | 9, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| RTL | desktop-light | rest | light / light | 43, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 32, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| RTL | mobile-light | rest | light / light | 50, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 39, n/a | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open | n/a: command has no trigger to open |
| With a keyboard shortcut | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| With a keyboard shortcut | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| With a keyboard shortcut | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| With a keyboard shortcut | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Your filter | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Your filter | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Your filter | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Your filter | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Checked | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Checked | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Checked | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |
| Checked | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: command has no trigger to open | n/a | n/a: command has no trigger to open |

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

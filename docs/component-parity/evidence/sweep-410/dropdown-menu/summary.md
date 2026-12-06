# dropdown-menu: capture summary

Captured 2026-12-06T07:29:14.026Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture dropdown-menu`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/dropdown-menu, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/dropdown-menu/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | DropdownMenuDemo |  |
| Basic | #basic | DropdownMenuBasic |  |
| Submenu | #submenu | DropdownMenuSubmenu |  |
| Shortcuts | #shortcuts | DropdownMenuShortcuts |  |
| Icons | #icons | DropdownMenuIcons |  |
| Checkboxes | #checkboxes | DropdownMenuCheckboxes |  |
| Checkboxes Icons | #checkboxes-icons | DropdownMenuCheckboxesIcons |  |
| Radio Group | #radio-group | DropdownMenuRadioGroupDemo |  |
| Radio Icons | #radio-icons | DropdownMenuRadioIcons |  |
| Destructive | #destructive | DropdownMenuDestructive |  |
| Avatar | #avatar | DropdownMenuAvatar |  |
| Complex | #complex | DropdownMenuComplex |  |
| RTL | #rtl | DropdownMenuRtl |  |
| Theme picker | None | DropdownMenuThemePicker |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | yes | yes | yes |
| Lead preview | mobile | no | yes | yes | yes |
| Basic | desktop | no | yes | yes | yes |
| Basic | mobile | no | yes | yes | yes |
| Submenu | desktop | no | yes | yes | yes |
| Submenu | mobile | no | yes | yes | yes |
| Shortcuts | desktop | no | yes | yes | yes |
| Shortcuts | mobile | no | yes | yes | yes |
| Icons | desktop | no | yes | yes | yes |
| Icons | mobile | no | yes | yes | yes |
| Checkboxes | desktop | no | yes | yes | yes |
| Checkboxes | mobile | no | yes | yes | yes |
| Checkboxes Icons | desktop | no | yes | yes | yes |
| Checkboxes Icons | mobile | no | yes | yes | yes |
| Radio Group | desktop | no | yes | yes | yes |
| Radio Group | mobile | no | yes | yes | yes |
| Radio Icons | desktop | no | yes | yes | yes |
| Radio Icons | mobile | no | yes | yes | yes |
| Destructive | desktop | no | yes | yes | yes |
| Destructive | mobile | no | yes | yes | yes |
| Avatar | desktop | no | no | no | yes |
| Avatar | mobile | no | no | no | yes |
| Complex | desktop | no | yes | yes | yes |
| Complex | mobile | no | yes | yes | yes |
| RTL | desktop | no | yes | yes | yes |
| RTL | mobile | no | yes | yes | yes |
| Theme picker | desktop | n/a | n/a | n/a | n/a |
| Theme picker | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Basic | desktop-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Basic | desktop-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Basic | mobile-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Basic | mobile-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Submenu | desktop-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Submenu | desktop-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Submenu | mobile-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Submenu | mobile-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Shortcuts | desktop-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Shortcuts | desktop-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Shortcuts | mobile-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Shortcuts | mobile-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Icons | desktop-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Icons | desktop-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Icons | mobile-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Icons | mobile-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Checkboxes | desktop-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Checkboxes | desktop-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Checkboxes | mobile-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Checkboxes | mobile-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Checkboxes Icons | desktop-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Checkboxes Icons | desktop-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Checkboxes Icons | mobile-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Checkboxes Icons | mobile-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Radio Group | desktop-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Radio Group | desktop-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Radio Group | mobile-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Radio Group | mobile-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Radio Icons | desktop-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Radio Icons | desktop-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Radio Icons | mobile-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Radio Icons | mobile-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Destructive | desktop-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Destructive | desktop-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Destructive | mobile-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Destructive | mobile-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Avatar | desktop-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Avatar | desktop-dark | rest | dark / dark | 4, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Avatar | mobile-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Avatar | mobile-dark | rest | dark / dark | 4, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Complex | desktop-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Complex | desktop-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Complex | mobile-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Complex | mobile-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| RTL | desktop-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| RTL | mobile-light | rest | light / light | 5, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 9, n/a | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open | n/a: dropdown-menu has no trigger to open |
| Theme picker | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: dropdown-menu has no trigger to open | n/a | n/a: dropdown-menu has no trigger to open |
| Theme picker | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: dropdown-menu has no trigger to open | n/a | n/a: dropdown-menu has no trigger to open |
| Theme picker | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: dropdown-menu has no trigger to open | n/a | n/a: dropdown-menu has no trigger to open |
| Theme picker | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: dropdown-menu has no trigger to open | n/a | n/a: dropdown-menu has no trigger to open |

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
| Icons | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icons | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkboxes | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkboxes | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkboxes | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkboxes | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkboxes Icons | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkboxes Icons | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkboxes Icons | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Checkboxes Icons | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio Icons | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio Icons | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio Icons | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Radio Icons | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Avatar | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Complex | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Complex | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Complex | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Complex | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Theme picker | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Theme picker | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Theme picker | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Theme picker | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

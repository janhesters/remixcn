# menubar: capture summary

Captured 2026-12-06T07:29:17.069Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture menubar`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/menubar, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/menubar/, e41a89e9, last modified unknown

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
| Lead preview | desktop-light | rest | light / light | 15, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 13, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 16, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 14, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Checkbox | desktop-light | rest | light / light | 15, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Checkbox | desktop-dark | rest | dark / dark | 13, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Checkbox | mobile-light | rest | light / light | 16, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Checkbox | mobile-dark | rest | dark / dark | 14, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Radio | desktop-light | rest | light / light | 15, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Radio | desktop-dark | rest | dark / dark | 13, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Radio | mobile-light | rest | light / light | 16, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Radio | mobile-dark | rest | dark / dark | 14, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Submenu | desktop-light | rest | light / light | 15, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Submenu | desktop-dark | rest | dark / dark | 13, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Submenu | mobile-light | rest | light / light | 16, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Submenu | mobile-dark | rest | dark / dark | 14, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| With Icons | desktop-light | rest | light / light | 15, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| With Icons | desktop-dark | rest | dark / dark | 13, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| With Icons | mobile-light | rest | light / light | 16, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| With Icons | mobile-dark | rest | dark / dark | 14, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| RTL | desktop-light | rest | light / light | 15, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 13, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| RTL | mobile-light | rest | light / light | 16, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 14, n/a | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open | n/a: menubar has no trigger to open |
| Basic | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Basic | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Basic | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Basic | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Sides | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Sides | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Sides | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Sides | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Vertical | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Vertical | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Vertical | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Vertical | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Controlled | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Controlled | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Controlled | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |
| Controlled | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: menubar has no trigger to open | n/a | n/a: menubar has no trigger to open |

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

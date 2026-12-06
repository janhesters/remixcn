# combobox: capture summary

Captured 2026-12-06T07:29:53.710Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture combobox`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/combobox, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/combobox/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | ComboboxBasic |  |
| Basic | #basic | ComboboxBasic | RemixCN's Basic example is its lead preview. |
| Multiple | #multiple | ComboboxMultiple |  |
| Clear Button | #clear-button | ComboboxWithClear |  |
| Groups | #groups | ComboboxWithGroups |  |
| Custom Items | #custom-items-1 | ComboboxWithCustomItems |  |
| Invalid | #invalid | ComboboxInvalid |  |
| Disabled | #disabled | ComboboxDisabled |  |
| Auto Highlight | #auto-highlight | ComboboxAutoHighlight |  |
| Popup | #popup | ComboboxInPopup |  |
| Input Group | #input-group | ComboboxInputAddon |  |
| RTL | #rtl | ComboboxRtl |  |
| Sides | None | ComboboxSides |  |
| Large list | None | ComboboxLargeList |  |
| With form | None | ComboboxWithForm |  |
| Multiple, disabled | None | ComboboxMultipleDisabled |  |
| Multiple, invalid | None | ComboboxMultipleInvalid |  |
| Multiple, no remove | None | ComboboxMultipleNoRemove |  |
| In a dialog | None | ComboboxInDialog |  |
| With other inputs | None | ComboboxWithOtherInputs |  |
| Disabled items | None | ComboboxDisabledItems |  |
| Controlled | None | ComboboxControlled |  |
| Async | None | ComboboxAsync |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | no | yes |
| Lead preview | mobile | no | no | no | yes |
| Basic | desktop | no | no | no | yes |
| Basic | mobile | no | no | no | yes |
| Multiple | desktop | no | no | no | yes |
| Multiple | mobile | no | no | no | yes |
| Clear Button | desktop | no | no | no | yes |
| Clear Button | mobile | no | no | no | yes |
| Groups | desktop | no | no | no | yes |
| Groups | mobile | no | no | no | yes |
| Custom Items | desktop | no | no | no | yes |
| Custom Items | mobile | no | no | no | yes |
| Invalid | desktop | no | no | no | yes |
| Invalid | mobile | no | no | no | yes |
| Disabled | desktop | no | no | yes | yes |
| Disabled | mobile | no | no | yes | yes |
| Auto Highlight | desktop | no | no | no | yes |
| Auto Highlight | mobile | no | no | no | yes |
| Popup | desktop | no | no | no | yes |
| Popup | mobile | no | no | no | yes |
| Input Group | desktop | no | no | no | yes |
| Input Group | mobile | no | no | no | yes |
| RTL | desktop | no | no | yes | yes |
| RTL | mobile | no | no | yes | yes |
| Sides | desktop | n/a | n/a | n/a | n/a |
| Sides | mobile | n/a | n/a | n/a | n/a |
| Large list | desktop | n/a | n/a | n/a | n/a |
| Large list | mobile | n/a | n/a | n/a | n/a |
| With form | desktop | n/a | n/a | n/a | n/a |
| With form | mobile | n/a | n/a | n/a | n/a |
| Multiple, disabled | desktop | n/a | n/a | n/a | n/a |
| Multiple, disabled | mobile | n/a | n/a | n/a | n/a |
| Multiple, invalid | desktop | n/a | n/a | n/a | n/a |
| Multiple, invalid | mobile | n/a | n/a | n/a | n/a |
| Multiple, no remove | desktop | n/a | n/a | n/a | n/a |
| Multiple, no remove | mobile | n/a | n/a | n/a | n/a |
| In a dialog | desktop | n/a | n/a | n/a | n/a |
| In a dialog | mobile | n/a | n/a | n/a | n/a |
| With other inputs | desktop | n/a | n/a | n/a | n/a |
| With other inputs | mobile | n/a | n/a | n/a | n/a |
| Disabled items | desktop | n/a | n/a | n/a | n/a |
| Disabled items | mobile | n/a | n/a | n/a | n/a |
| Controlled | desktop | n/a | n/a | n/a | n/a |
| Controlled | mobile | n/a | n/a | n/a | n/a |
| Async | desktop | n/a | n/a | n/a | n/a |
| Async | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Basic | desktop-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Basic | desktop-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Basic | mobile-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Basic | mobile-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Multiple | desktop-light | rest | light / light | 22, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Multiple | desktop-dark | rest | dark / dark | 19, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Multiple | mobile-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Multiple | mobile-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Clear Button | desktop-light | rest | light / light | 27, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Clear Button | desktop-dark | rest | dark / dark | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Clear Button | mobile-light | rest | light / light | 27, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Clear Button | mobile-dark | rest | dark / dark | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Groups | desktop-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Groups | desktop-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Groups | mobile-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Groups | mobile-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Custom Items | desktop-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Custom Items | desktop-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Custom Items | mobile-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Custom Items | mobile-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Invalid | desktop-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Invalid | desktop-dark | rest | dark / dark | 16, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Invalid | mobile-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Invalid | mobile-dark | rest | dark / dark | 16, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Disabled | desktop-light | rest | light / light | 24, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Disabled | desktop-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Disabled | mobile-light | rest | light / light | 24, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Disabled | mobile-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Auto Highlight | desktop-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Auto Highlight | desktop-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Auto Highlight | mobile-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Auto Highlight | mobile-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Popup | desktop-light | rest | light / light | 6, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Popup | desktop-dark | rest | dark / dark | 9, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Popup | mobile-light | rest | light / light | 6, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Popup | mobile-dark | rest | dark / dark | 9, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Input Group | desktop-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Input Group | desktop-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Input Group | mobile-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Input Group | mobile-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| RTL | desktop-light | rest | light / light | 22, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 19, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| RTL | mobile-light | rest | light / light | 23, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 20, n/a | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open | n/a: combobox has no trigger to open |
| Sides | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Sides | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Sides | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Sides | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Large list | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Large list | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Large list | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Large list | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With form | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With form | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With form | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With form | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, disabled | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, disabled | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, disabled | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, disabled | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, invalid | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, invalid | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, invalid | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, invalid | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, no remove | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, no remove | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, no remove | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Multiple, no remove | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| In a dialog | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| In a dialog | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| In a dialog | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| In a dialog | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With other inputs | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With other inputs | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With other inputs | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| With other inputs | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Disabled items | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Disabled items | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Disabled items | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Disabled items | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Controlled | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Controlled | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Controlled | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Controlled | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Async | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Async | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Async | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |
| Async | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: combobox has no trigger to open | n/a | n/a: combobox has no trigger to open |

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
| Multiple | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Multiple | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Clear Button | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Clear Button | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Clear Button | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Clear Button | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Groups | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Items | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Items | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Items | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Custom Items | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Invalid | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Auto Highlight | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Auto Highlight | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Auto Highlight | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Auto Highlight | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Popup | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Popup | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Popup | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Popup | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Input Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sides | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sides | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Large list | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Large list | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Large list | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Large list | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With form | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, disabled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, disabled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, invalid | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, invalid | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, invalid | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, invalid | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, no remove | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, no remove | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, no remove | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Multiple, no remove | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| In a dialog | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With other inputs | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With other inputs | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With other inputs | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With other inputs | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled items | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled items | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled items | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled items | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Controlled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Async | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Async | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Async | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Async | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

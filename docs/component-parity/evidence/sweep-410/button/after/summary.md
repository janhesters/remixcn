# button: capture summary

Captured 2026-12-06T07:41:16.830Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture button`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/button, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4853/docs/components/button/, e96ad073, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | lead preview |  |
| Size | #size | ButtonSize |  |
| Default | #default | ButtonDefault |  |
| Outline | #outline | ButtonOutline |  |
| Secondary | #secondary | ButtonSecondary |  |
| Ghost | #ghost | ButtonGhost |  |
| Destructive | #destructive | ButtonDestructive |  |
| Link | #link | ButtonLink |  |
| Icon | #icon | ButtonIcon |  |
| With Icon | #with-icon | ButtonWithIcon |  |
| Rounded | #rounded | ButtonRounded |  |
| Spinner | #spinner | ButtonSpinner |  |
| Button Group | #button-group | ButtonInGroup |  |
| As Link | #as-link | ButtonLogin |  |
| RTL | #rtl | ButtonRtl |  |
| Variants and sizes | None | ButtonVariantsAndSizes | RemixCN only. |
| Icon only | None | ButtonIconOnly | RemixCN only. |
| As link | None | ButtonAsLink | RemixCN only. |
| With icons | None | ButtonWithIcons | RemixCN only. |
| Loading | None | ButtonLoading | RemixCN only. |
| Invalid | None | ButtonInvalid | RemixCN only. |
| Disabled | None | ButtonDisabled | RemixCN only. |
| Form | None | ButtonForm | RemixCN only. |
| Overrides | None | ButtonOverrides | RemixCN only. |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Size | desktop | no | no | yes | yes |
| Size | mobile | no | no | yes | yes |
| Default | desktop | no | yes | yes | yes |
| Default | mobile | no | yes | yes | yes |
| Outline | desktop | no | yes | yes | yes |
| Outline | mobile | no | yes | yes | yes |
| Secondary | desktop | no | yes | yes | yes |
| Secondary | mobile | no | yes | yes | yes |
| Ghost | desktop | no | yes | yes | yes |
| Ghost | mobile | no | yes | yes | yes |
| Destructive | desktop | no | yes | yes | yes |
| Destructive | mobile | no | yes | yes | yes |
| Link | desktop | no | yes | yes | yes |
| Link | mobile | no | yes | yes | yes |
| Icon | desktop | no | no | no | yes |
| Icon | mobile | no | no | no | yes |
| With Icon | desktop | no | no | yes | yes |
| With Icon | mobile | no | no | yes | yes |
| Rounded | desktop | no | no | no | yes |
| Rounded | mobile | no | no | no | yes |
| Spinner | desktop | no | no | yes | yes |
| Spinner | mobile | no | no | yes | no |
| Button Group | desktop | no | no | no | yes |
| Button Group | mobile | no | no | no | yes |
| As Link | desktop | no | no | no | yes |
| As Link | mobile | no | no | no | yes |
| RTL | desktop | no | no | no | yes |
| RTL | mobile | no | no | no | yes |
| Variants and sizes | desktop | n/a | n/a | n/a | n/a |
| Variants and sizes | mobile | n/a | n/a | n/a | n/a |
| Icon only | desktop | n/a | n/a | n/a | n/a |
| Icon only | mobile | n/a | n/a | n/a | n/a |
| As link | desktop | n/a | n/a | n/a | n/a |
| As link | mobile | n/a | n/a | n/a | n/a |
| With icons | desktop | n/a | n/a | n/a | n/a |
| With icons | mobile | n/a | n/a | n/a | n/a |
| Loading | desktop | n/a | n/a | n/a | n/a |
| Loading | mobile | n/a | n/a | n/a | n/a |
| Invalid | desktop | n/a | n/a | n/a | n/a |
| Invalid | mobile | n/a | n/a | n/a | n/a |
| Disabled | desktop | n/a | n/a | n/a | n/a |
| Disabled | mobile | n/a | n/a | n/a | n/a |
| Form | desktop | n/a | n/a | n/a | n/a |
| Form | mobile | n/a | n/a | n/a | n/a |
| Overrides | desktop | n/a | n/a | n/a | n/a |
| Overrides | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 13, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 15, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 13, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 15, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Size | desktop-light | rest | light / light | 13, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Size | desktop-dark | rest | dark / dark | 15, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Size | mobile-light | rest | light / light | 13, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Size | mobile-dark | rest | dark / dark | 15, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Default | desktop-light | rest | light / light | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Default | desktop-dark | rest | dark / dark | 4, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Default | mobile-light | rest | light / light | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Default | mobile-dark | rest | dark / dark | 4, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Outline | desktop-light | rest | light / light | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Outline | desktop-dark | rest | dark / dark | 9, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Outline | mobile-light | rest | light / light | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Outline | mobile-dark | rest | dark / dark | 9, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Secondary | desktop-light | rest | light / light | 4, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Secondary | desktop-dark | rest | dark / dark | 4, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Secondary | mobile-light | rest | light / light | 4, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Secondary | mobile-dark | rest | dark / dark | 4, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Ghost | desktop-light | rest | light / light | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Ghost | desktop-dark | rest | dark / dark | 4, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Ghost | mobile-light | rest | light / light | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Ghost | mobile-dark | rest | dark / dark | 4, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Destructive | desktop-light | rest | light / light | 6, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Destructive | desktop-dark | rest | dark / dark | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Destructive | mobile-light | rest | light / light | 6, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Destructive | mobile-dark | rest | dark / dark | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Link | desktop-light | rest | light / light | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Link | desktop-dark | rest | dark / dark | 4, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Link | mobile-light | rest | light / light | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Link | mobile-dark | rest | dark / dark | 4, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Icon | desktop-light | rest | light / light | 7, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Icon | desktop-dark | rest | dark / dark | 10, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Icon | mobile-light | rest | light / light | 7, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Icon | mobile-dark | rest | dark / dark | 10, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| With Icon | desktop-light | rest | light / light | 13, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| With Icon | desktop-dark | rest | dark / dark | 15, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| With Icon | mobile-light | rest | light / light | 13, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| With Icon | mobile-dark | rest | dark / dark | 15, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Rounded | desktop-light | rest | light / light | 14, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Rounded | desktop-dark | rest | dark / dark | 11, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Rounded | mobile-light | rest | light / light | 14, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Rounded | mobile-dark | rest | dark / dark | 11, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Spinner | desktop-light | [rest](pairs/spinner-desktop-light-rest.webp) | light / light | 13, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Spinner | desktop-dark | [rest](pairs/spinner-desktop-dark-rest.webp) | dark / dark | 15, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Spinner | mobile-light | [rest](pairs/spinner-mobile-light-rest.webp) | light / light | 13, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Spinner | mobile-dark | [rest](pairs/spinner-mobile-dark-rest.webp) | dark / dark | 15, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Button Group | desktop-light | [rest](pairs/button-group-desktop-light-rest.webp) | light / light | 12, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Button Group | desktop-dark | [rest](pairs/button-group-desktop-dark-rest.webp) | dark / dark | 14, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Button Group | mobile-light | [rest](pairs/button-group-mobile-light-rest.webp) | light / light | 13, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Button Group | mobile-dark | [rest](pairs/button-group-mobile-dark-rest.webp) | dark / dark | 15, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| As Link | desktop-light | rest | light / light | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| As Link | desktop-dark | rest | dark / dark | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| As Link | mobile-light | rest | light / light | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| As Link | mobile-dark | rest | dark / dark | 5, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| RTL | desktop-light | rest | light / light | 12, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| RTL | desktop-dark | rest | dark / dark | 14, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| RTL | mobile-light | rest | light / light | 12, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| RTL | mobile-dark | rest | dark / dark | 14, n/a | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open | n/a: button has no trigger to open |
| Variants and sizes | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Variants and sizes | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Variants and sizes | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Variants and sizes | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Icon only | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Icon only | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Icon only | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Icon only | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| As link | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| As link | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| As link | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| As link | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| With icons | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| With icons | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| With icons | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| With icons | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Loading | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Loading | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Loading | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Loading | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Invalid | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Invalid | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Invalid | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Invalid | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Disabled | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Disabled | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Disabled | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Disabled | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Form | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Form | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Form | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Form | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Overrides | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Overrides | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Overrides | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |
| Overrides | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: button has no trigger to open | n/a | n/a: button has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Size | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Default | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Default | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Default | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Default | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Outline | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Outline | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Outline | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Outline | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Secondary | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Secondary | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Secondary | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Secondary | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Ghost | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Ghost | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Ghost | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Ghost | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Destructive | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Link | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icon | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icon | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icon | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Icon | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icon | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icon | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icon | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| With Icon | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Rounded | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Rounded | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Rounded | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Rounded | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spinner | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spinner | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spinner | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Spinner | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Button Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| As Link | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| As Link | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| As Link | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| As Link | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| RTL | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variants and sizes | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Variants and sizes | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Variants and sizes | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Variants and sizes | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Icon only | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Icon only | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Icon only | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Icon only | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| As link | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| As link | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| As link | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| As link | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| With icons | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loading | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loading | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loading | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Loading | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invalid | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invalid | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invalid | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Invalid | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Disabled | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Form | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Form | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Form | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Form | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Overrides | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Overrides | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Overrides | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Overrides | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

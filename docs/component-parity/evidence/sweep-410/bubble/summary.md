# bubble: capture summary

Captured 2026-12-06T07:23:23.220Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture bubble`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/bubble, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`
- RemixCN: http://localhost:4851/docs/components/bubble/, e41a89e9, last modified unknown

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | BubbleDemo |  |
| Variants | #variants | BubbleVariants |  |
| Alignment | #alignment | BubbleAlignment |  |
| Bubble Group | #bubble-group | BubbleGrouped |  |
| Links and Buttons | #links-and-buttons | BubbleLinksAndButtons |  |
| Reactions | #reactions | BubbleWithReactions |  |
| Show More / Collapsible | #show-more--collapsible | BubbleShowMore |  |
| Tooltip | #tooltip | BubbleTooltip |  |
| Popover | #popover | BubblePopover |  |
| Sizes | None | BubbleSizes |  |
| Reaction buttons | None | BubbleReactionButtons |  |
| Right to left | None | BubbleRtl |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | yes | yes | yes | yes |
| Lead preview | mobile | yes | yes | yes | yes |
| Variants | desktop | yes | yes | yes | yes |
| Variants | mobile | yes | yes | yes | yes |
| Alignment | desktop | yes | yes | yes | yes |
| Alignment | mobile | yes | yes | yes | yes |
| Bubble Group | desktop | yes | yes | yes | yes |
| Bubble Group | mobile | yes | yes | yes | yes |
| Links and Buttons | desktop | yes | yes | yes | yes |
| Links and Buttons | mobile | yes | yes | yes | yes |
| Reactions | desktop | yes | yes | yes | yes |
| Reactions | mobile | yes | yes | yes | yes |
| Show More / Collapsible | desktop | yes | yes | no | yes |
| Show More / Collapsible | mobile | yes | yes | no | yes |
| Tooltip | desktop | yes | yes | no | yes |
| Tooltip | mobile | yes | yes | no | yes |
| Popover | desktop | yes | yes | no | yes |
| Popover | mobile | yes | yes | no | yes |
| Sizes | desktop | n/a | n/a | n/a | n/a |
| Sizes | mobile | n/a | n/a | n/a | n/a |
| Reaction buttons | desktop | n/a | n/a | n/a | n/a |
| Reaction buttons | mobile | n/a | n/a | n/a | n/a |
| Right to left | desktop | n/a | n/a | n/a | n/a |
| Right to left | mobile | n/a | n/a | n/a | n/a |

## Screenshots, styles and scripted steps

Pairs: `rest` as each page ships it, `closed` with every item closed, `open` with the matched item opened by the pointer from there, and `focus` with the trigger Tab reaches. Style differences count the measured properties that differ, at rest and in the opened item.

Shifts are in pixels: the component's top in the window, the trigger's top, and the page's scroll, after the step settled, with `aria-expanded` before and after.

| Example | Combination | Pairs | Theme read back | Style differences: rest, open | Pointer open: shadcn | Pointer open: RemixCN | Enter: shadcn | Enter: RemixCN |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | rest | light / light | 13, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Lead preview | desktop-dark | rest | dark / dark | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Lead preview | mobile-light | rest | light / light | 13, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Lead preview | mobile-dark | rest | dark / dark | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Variants | desktop-light | rest | light / light | 13, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Variants | desktop-dark | rest | dark / dark | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Variants | mobile-light | rest | light / light | 13, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Variants | mobile-dark | rest | dark / dark | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Alignment | desktop-light | rest | light / light | 10, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Alignment | desktop-dark | rest | dark / dark | 8, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Alignment | mobile-light | rest | light / light | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Alignment | mobile-dark | rest | dark / dark | 10, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Bubble Group | desktop-light | rest | light / light | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Bubble Group | desktop-dark | rest | dark / dark | 10, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Bubble Group | mobile-light | rest | light / light | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Bubble Group | mobile-dark | rest | dark / dark | 10, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Links and Buttons | desktop-light | rest | light / light | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Links and Buttons | desktop-dark | rest | dark / dark | 10, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Links and Buttons | mobile-light | rest | light / light | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Links and Buttons | mobile-dark | rest | dark / dark | 10, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Reactions | desktop-light | rest | light / light | 22, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Reactions | desktop-dark | rest | dark / dark | 19, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Reactions | mobile-light | rest | light / light | 22, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Reactions | mobile-dark | rest | dark / dark | 19, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Show More / Collapsible | desktop-light | rest | light / light | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Show More / Collapsible | desktop-dark | rest | dark / dark | 10, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Show More / Collapsible | mobile-light | rest | light / light | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Show More / Collapsible | mobile-dark | rest | dark / dark | 10, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Tooltip | desktop-light | rest | light / light | 13, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Tooltip | desktop-dark | rest | dark / dark | 11, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Tooltip | mobile-light | rest | light / light | 13, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Tooltip | mobile-dark | rest | dark / dark | 11, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Popover | desktop-light | rest | light / light | 13, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Popover | desktop-dark | rest | dark / dark | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Popover | mobile-light | rest | light / light | 13, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Popover | mobile-dark | rest | dark / dark | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Sizes | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Sizes | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Sizes | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Sizes | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Reaction buttons | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Reaction buttons | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Reaction buttons | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Reaction buttons | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Right to left | desktop-light | rest | - / light | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Right to left | desktop-dark | rest | - / dark | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Right to left | mobile-light | rest | - / light | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Right to left | mobile-dark | rest | - / dark | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |

## Matched states

Both sites close every item they can, then open the same item: the first trigger enabled on both. Each cell gives shadcn, then RemixCN. "Linked" means the trigger's `aria-controls` names the panel and the panel's `aria-labelledby` names the trigger.

| Example | Combination | Item opened | Still open after closing | Panels shown when open | Open panel | Focus ring |
| --- | --- | --- | --- | --- | --- | --- |
| Lead preview | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Lead preview | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variants | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variants | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variants | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Variants | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Alignment | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Alignment | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Alignment | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Alignment | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Bubble Group | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Bubble Group | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Bubble Group | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Bubble Group | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Links and Buttons | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Links and Buttons | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Links and Buttons | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Links and Buttons | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Reactions | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Reactions | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Reactions | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Reactions | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Show More / Collapsible | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Show More / Collapsible | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Show More / Collapsible | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Show More / Collapsible | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Tooltip | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Tooltip | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Tooltip | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Tooltip | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Popover | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Popover | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Popover | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Popover | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / n/a | n/a / n/a | n/a / n/a | n/a / n/a |
| Sizes | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Sizes | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Reaction buttons | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Reaction buttons | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Reaction buttons | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Reaction buttons | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | desktop-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | desktop-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | mobile-light | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |
| Right to left | mobile-dark | none: no trigger at the same place is enabled on both sites | - / n/a | - / n/a | - / n/a | - / n/a |

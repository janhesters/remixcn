# bubble: capture summary

Captured 2026-12-02T16:51:15.846Z with Chromium 156.0.8078.4, headless, Playwright 1.64.1, by `bun run parity:capture bubble`. [capture.json](capture.json) holds every value.

- shadcn: https://ui.shadcn.com/docs/components/base/bubble, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`
- RemixCN: https://remixcn.com/docs/components/bubble/, the deployed site, last modified Wed, 02 Dec 2026 16:21:46 GMT

## Example inventory

| Example | shadcn | RemixCN | Note |
| --- | --- | --- | --- |
| Lead preview | lead preview | BubbleVariants |  |
| Variants | #variants | BubbleVariants |  |
| Alignment | #alignment | BubbleAlignment |  |
| Bubble Group | #bubble-group | BubbleGrouped |  |
| Links and Buttons | #links-and-buttons | BubbleLinksAndButtons |  |
| Reactions | #reactions | BubbleWithReactions |  |
| Show More / Collapsible | #show-more--collapsible | BubbleShowMore |  |
| Tooltip | #tooltip | None |  |
| Popover | #popover | None |  |
| Sizes | None | BubbleSizes |  |
| Reaction buttons | None | BubbleReactionButtons |  |
| Right to left | None | BubbleRtl |  |

## Structure, accessibility tree and focus order

Per viewport, in the light theme; "dark too" when the dark theme rendered the same on both sites.

| Example | Viewport | Same structure | Same accessibility tree | Same focus order | Dark too |
| --- | --- | --- | --- | --- | --- |
| Lead preview | desktop | no | no | yes | yes |
| Lead preview | mobile | no | no | yes | yes |
| Variants | desktop | no | no | yes | yes |
| Variants | mobile | no | no | yes | yes |
| Alignment | desktop | no | no | yes | yes |
| Alignment | mobile | no | no | yes | yes |
| Bubble Group | desktop | no | no | yes | yes |
| Bubble Group | mobile | no | no | yes | yes |
| Links and Buttons | desktop | no | no | no | yes |
| Links and Buttons | mobile | no | no | no | yes |
| Reactions | desktop | no | no | no | yes |
| Reactions | mobile | no | no | no | yes |
| Show More / Collapsible | desktop | no | no | no | yes |
| Show More / Collapsible | mobile | no | no | no | yes |
| Tooltip | desktop | n/a | n/a | n/a | n/a |
| Tooltip | mobile | n/a | n/a | n/a | n/a |
| Popover | desktop | n/a | n/a | n/a | n/a |
| Popover | mobile | n/a | n/a | n/a | n/a |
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
| Lead preview | desktop-light | [rest](pairs/lead-desktop-light-rest.webp) | light / light | 15, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Lead preview | desktop-dark | [rest](pairs/lead-desktop-dark-rest.webp) | dark / dark | 14, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Lead preview | mobile-light | [rest](pairs/lead-mobile-light-rest.webp) | light / light | 15, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Lead preview | mobile-dark | [rest](pairs/lead-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Variants | desktop-light | [rest](pairs/variants-desktop-light-rest.webp) | light / light | 15, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Variants | desktop-dark | [rest](pairs/variants-desktop-dark-rest.webp) | dark / dark | 14, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Variants | mobile-light | [rest](pairs/variants-mobile-light-rest.webp) | light / light | 15, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Variants | mobile-dark | [rest](pairs/variants-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Alignment | desktop-light | [rest](pairs/alignment-desktop-light-rest.webp) | light / light | 14, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Alignment | desktop-dark | [rest](pairs/alignment-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Alignment | mobile-light | [rest](pairs/alignment-mobile-light-rest.webp) | light / light | 14, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Alignment | mobile-dark | [rest](pairs/alignment-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Bubble Group | desktop-light | [rest](pairs/group-desktop-light-rest.webp) | light / light | 14, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Bubble Group | desktop-dark | [rest](pairs/group-desktop-dark-rest.webp) | dark / dark | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Bubble Group | mobile-light | [rest](pairs/group-mobile-light-rest.webp) | light / light | 14, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Bubble Group | mobile-dark | [rest](pairs/group-mobile-dark-rest.webp) | dark / dark | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Links and Buttons | desktop-light | [rest](pairs/links-and-buttons-desktop-light-rest.webp) | light / light | 16, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Links and Buttons | desktop-dark | [rest](pairs/links-and-buttons-desktop-dark-rest.webp) | dark / dark | 14, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Links and Buttons | mobile-light | [rest](pairs/links-and-buttons-mobile-light-rest.webp) | light / light | 16, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Links and Buttons | mobile-dark | [rest](pairs/links-and-buttons-mobile-dark-rest.webp) | dark / dark | 14, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Reactions | desktop-light | [rest](pairs/reactions-desktop-light-rest.webp) | light / light | 22, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Reactions | desktop-dark | [rest](pairs/reactions-desktop-dark-rest.webp) | dark / dark | 19, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Reactions | mobile-light | [rest](pairs/reactions-mobile-light-rest.webp) | light / light | 22, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Reactions | mobile-dark | [rest](pairs/reactions-mobile-dark-rest.webp) | dark / dark | 19, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Show More / Collapsible | desktop-light | [rest](pairs/show-more-desktop-light-rest.webp) | light / light | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Show More / Collapsible | desktop-dark | [rest](pairs/show-more-desktop-dark-rest.webp) | dark / dark | 10, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Show More / Collapsible | mobile-light | [rest](pairs/show-more-mobile-light-rest.webp) | light / light | 12, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Show More / Collapsible | mobile-dark | [rest](pairs/show-more-mobile-dark-rest.webp) | dark / dark | 10, n/a | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open | n/a: bubble has no trigger to open |
| Tooltip | desktop-light | [rest](pairs/tooltip-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open | n/a |
| Tooltip | desktop-dark | [rest](pairs/tooltip-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open | n/a |
| Tooltip | mobile-light | [rest](pairs/tooltip-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open | n/a |
| Tooltip | mobile-dark | [rest](pairs/tooltip-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open | n/a |
| Popover | desktop-light | [rest](pairs/popover-desktop-light-rest.webp) | light / - | n/a, n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open | n/a |
| Popover | desktop-dark | [rest](pairs/popover-desktop-dark-rest.webp) | dark / - | n/a, n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open | n/a |
| Popover | mobile-light | [rest](pairs/popover-mobile-light-rest.webp) | light / - | n/a, n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open | n/a |
| Popover | mobile-dark | [rest](pairs/popover-mobile-dark-rest.webp) | dark / - | n/a, n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open | n/a |
| Sizes | desktop-light | [rest](pairs/sizes-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Sizes | desktop-dark | [rest](pairs/sizes-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Sizes | mobile-light | [rest](pairs/sizes-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Sizes | mobile-dark | [rest](pairs/sizes-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Reaction buttons | desktop-light | [rest](pairs/reaction-buttons-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Reaction buttons | desktop-dark | [rest](pairs/reaction-buttons-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Reaction buttons | mobile-light | [rest](pairs/reaction-buttons-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Reaction buttons | mobile-dark | [rest](pairs/reaction-buttons-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Right to left | desktop-light | [rest](pairs/rtl-desktop-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Right to left | desktop-dark | [rest](pairs/rtl-desktop-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Right to left | mobile-light | [rest](pairs/rtl-mobile-light-rest.webp) | - / light | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |
| Right to left | mobile-dark | [rest](pairs/rtl-mobile-dark-rest.webp) | - / dark | n/a, n/a | n/a | n/a: bubble has no trigger to open | n/a | n/a: bubble has no trigger to open |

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
| Tooltip | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Tooltip | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Tooltip | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Tooltip | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Popover | desktop-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Popover | desktop-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Popover | mobile-light | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
| Popover | mobile-dark | none: no trigger at the same place is enabled on both sites | n/a / - | n/a / - | n/a / - | n/a / - |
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

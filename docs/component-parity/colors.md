# Default colors

[#1481](https://github.com/janhesters/remixcn/issues/1481) gave RemixCN shadcn's own default colors. The former, stronger ones, which kept WCAG 2.2 AA's ratios for everyone, now show to readers who ask their system for more contrast (`prefers-contrast: more`). This page holds the comparison for Button, Input, Select, Checkbox, Card and Marker's shimmer, the check of every component page, and what still differs.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-23T03:44:01Z, Chromium 156.0.8078.4, headless |
| Reference | shadcn's live Base UI pages, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2` |
| Before | `main` at [`e69aa78be`](https://github.com/janhesters/remixcn/tree/e69aa78be) |
| After | Commit [`ddcdb7383`](https://github.com/janhesters/remixcn/tree/ddcdb7383), built with `bun run build:site` |
| Windows and themes | 1280×800 and 390×844, light and dark, by `prefers-color-scheme`. The pictures are magnified four times, then drawn at one scale |
| Reproduce | [`batches/1481/`](batches/1481/README.md) |

[#1520](https://github.com/janhesters/remixcn/pull/1520), at `72e95aaac`, measured shadcn's pages at this same deployment. That comparison's own records stay with [#1476](https://github.com/janhesters/remixcn/issues/1476).

## Pictures

Each one shows shadcn, before and after beside each other, for each part and state: at rest, on hover, with keyboard focus, checked or open. Select also shows its whole list with the pointer where it opened it, on an option, and moved off the list. Marker shows its shimmer stopped halfway through its sweep.

| Component | Pictures | Build after |
| --- | --- | --- |
| Button | [1280×800 light](evidence/colors/1481/pairs/button-desktop-light.webp) · [1280×800 dark](evidence/colors/1481/pairs/button-desktop-dark.webp) · [390×844 light](evidence/colors/1481/pairs/button-mobile-light.webp) · [390×844 dark](evidence/colors/1481/pairs/button-mobile-dark.webp) | [as built](https://github.com/janhesters/remixcn/tree/ddcdb7383) |
| Input | [1280×800 light](evidence/colors/1481/pairs/input-desktop-light.webp) · [1280×800 dark](evidence/colors/1481/pairs/input-desktop-dark.webp) · [390×844 light](evidence/colors/1481/pairs/input-mobile-light.webp) · [390×844 dark](evidence/colors/1481/pairs/input-mobile-dark.webp) | [as built](https://github.com/janhesters/remixcn/tree/ddcdb7383) |
| Select | [1280×800 light](evidence/colors/1481/pairs/select-desktop-light.webp) · [1280×800 dark](evidence/colors/1481/pairs/select-desktop-dark.webp) · [390×844 light](evidence/colors/1481/pairs/select-mobile-light.webp) · [390×844 dark](evidence/colors/1481/pairs/select-mobile-dark.webp) | [as built](https://github.com/janhesters/remixcn/tree/ddcdb7383) |
| Checkbox | [1280×800 light](evidence/colors/1481/pairs/checkbox-desktop-light.webp) · [1280×800 dark](evidence/colors/1481/pairs/checkbox-desktop-dark.webp) · [390×844 light](evidence/colors/1481/pairs/checkbox-mobile-light.webp) · [390×844 dark](evidence/colors/1481/pairs/checkbox-mobile-dark.webp) | [as built](https://github.com/janhesters/remixcn/tree/ddcdb7383) |
| Card | [1280×800 light](evidence/colors/1481/pairs/card-desktop-light.webp) · [1280×800 dark](evidence/colors/1481/pairs/card-desktop-dark.webp) · [390×844 light](evidence/colors/1481/pairs/card-mobile-light.webp) · [390×844 dark](evidence/colors/1481/pairs/card-mobile-dark.webp) | [as built](https://github.com/janhesters/remixcn/tree/ddcdb7383) |
| Marker | [1280×800 light](evidence/colors/1481/pairs/marker-desktop-light.webp) · [1280×800 dark](evidence/colors/1481/pairs/marker-desktop-dark.webp) · [390×844 light](evidence/colors/1481/pairs/marker-mobile-light.webp) · [390×844 dark](evidence/colors/1481/pairs/marker-mobile-dark.webp) | [as built](https://github.com/janhesters/remixcn/tree/ddcdb7383) |

RemixCN names Inter and loads no font, so the captured machine draws its text in its own sans-serif. Its text and sizes belong to other issues.

## What changed

[`summary.md`](evidence/colors/1481/summary.md) lists every changed color and [`colors.json`](evidence/colors/1481/colors.json) every reading.

| Color | shadcn | Before | After | With more contrast |
| --- | --- | --- | --- | --- |
| Control border, light | rgb(229, 229, 229) | rgb(134, 134, 134) | rgb(229, 229, 229) | rgb(134, 134, 134) |
| Control border, dark | white at 15% | rgb(115, 115, 115) | white at 15% | rgb(115, 115, 115) |
| Field and outline button fill, dark | white at 4% | rgb(116, 116, 116) at 30% | white at 4% | rgb(116, 116, 116) at 30% |
| Muted text, light | rgb(115, 115, 115) | rgb(110, 111, 111) | rgb(115, 115, 115) | rgb(110, 111, 111) |
| Destructive, light | rgb(231, 0, 11) | rgb(225, 0, 0) | rgb(231, 0, 11) | rgb(225, 0, 0) |
| Focus border and outline, light | rgb(161, 161, 161) | rgb(115, 115, 115) | rgb(161, 161, 161) | rgb(115, 115, 115) |
| Outline button's text in an Input Group, light | rgb(115, 115, 115) | rgb(10, 10, 10) | rgb(115, 115, 115) | rgb(10, 10, 10) |
| Outline button's text in an Input Group, dark | rgb(161, 161, 161) | rgb(250, 250, 250) | rgb(161, 161, 161) | rgb(250, 250, 250) |
| Middle of the shimmer, light | rgb(115, 115, 115) at 20% | rgb(56, 56, 56) | rgb(115, 115, 115) at 20% | rgb(56, 56, 56) |
| Middle of the shimmer, dark | rgb(255, 255, 255) | rgb(204, 204, 204) | rgb(255, 255, 255) | rgb(204, 204, 204) |

The Input Group row comes after that capture: shadcn's colors are from its live Prompt Input and Model Selector pages, at the same deployment, and RemixCN's from the test below. No captured component has that button. Destructive text no longer mixes in the text color by default. The unchecked switch, the resize handle, the scroll thumb, the search boxes of Command and Combobox, Code Block's fill, Trace's descriptions and Model Selector's label follow shadcn's formulas too. [`test/default-colors.test.e2e.ts`](../../test/default-colors.test.e2e.ts) checks both sets as the browser paints them.

## Contrast

Some of shadcn's defaults miss WCAG 2.2 AA's ratios, so RemixCN's do now as well:

| Part | By default | With more contrast |
| --- | --- | --- |
| Control border on the page, light and dark | 1.26:1 and 1.69:1 | 3.64:1 and 4.18:1 |
| Destructive button's text at rest, light and dark | 3.97:1 and 5.31:1 | 6.64:1 and 6.93:1 |
| Destructive button's text on hover, light and dark | 3.31:1 and 4.35:1 | 5.53:1 and 5.69:1 |
| Focus outline on the page, light and dark | 2.58:1 and 4.18:1 | 4.74:1 and 4.18:1 |
| Placeholder and description, light | 4.74:1 | 5.04:1 |
| Middle of the shimmer, light and dark | 1.28:1 and 19.8:1 | 11.73:1 and 12.33:1 |

[`summary.md`](evidence/colors/1481/summary.md#contrast-ratios-after) has every ratio. [`theme.test.ts`](../../registry/lib/theme.test.ts) keeps the stronger set at 4.5:1 for text and 3:1 for borders and focus. In forced colors, the system's colors still draw every border and focus outline.

## Every component page

[`catalog.md`](evidence/colors/1481/catalog.md) compares the theme's tokens on all 66 component pages, built at [`a4e4d74f7`](https://github.com/janhesters/remixcn/tree/a4e4d74f7), with shadcn's and counts the former colors left in RemixCN's previews at rest. Every page has shadcn's values for all five tokens in both themes. The previews painted 5,880 former colors on 119 of the 132 readings before, and none after. The two `catalog.md` still counts on Chart in dark are one swatch in `--chart-2`, whose gray equals the former dark border and didn't change. The later commit changes only the shimmer, which has no part in this count.

## What still differs

These are the only differences the six captures show. The component batches and the family comparisons settled each one since. An "until" names the change that removed the difference, and the others are kept.

| Difference | Where | Why it stays | Owner |
| --- | --- | --- | --- |
| Text and `--primary` are rgb(10, 10, 10) and rgb(23, 23, 23) in light, against black, and mixes of them by the same step | All but Marker | shadcn's docs site paints its own theme over the Neutral one it installs. RemixCN has the installed one ([row 8](prior-decisions.md#decisions)) | [#1477](https://github.com/janhesters/remixcn/issues/1477), and [#1479](https://github.com/janhesters/remixcn/issues/1479) for Card |
| A 2px outline shows focus, against a 3px ring at 50% drawn as a shadow | Button, Input, Select, Checkbox | Forced colors keep outlines and drop shadows. Its color is shadcn's ring color ([row 5](prior-decisions.md#decisions)) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| No red ring around an invalid control, and its dark border is the whole red instead of half | Input, Select, Checkbox | A shared state, not a contrast fix | Settled since by [#1487](https://github.com/janhesters/remixcn/issues/1487): see [`states.md`](states.md) |
| A disabled field has no fill of its own | Input | A shared state, not a contrast fix | Settled since by [#1487](https://github.com/janhesters/remixcn/issues/1487): see [`states.md`](states.md) |
| A small shadow, black at 5% | Input, until [#1491](input.md#nova-comparison) removed it, and Select, until [#1494](select.md#nova-measures-1494) did | A leftover of the former style | [#1491](https://github.com/janhesters/remixcn/issues/1491), [#1494](https://github.com/janhesters/remixcn/issues/1494) |
| The trigger keeps the focus border and outline while its list is open | Select | Focus stays on the trigger, where shadcn moves it into the list | [#1494](https://github.com/janhesters/remixcn/issues/1494) |
| The highlighted option's fill is rgb(38, 38, 38) in dark, against rgb(64, 64, 64) | Select | shadcn's docs site sets its own dark `--accent`, 0.371. The Neutral theme shadcn installs has 0.269, as RemixCN does ([row 8](prior-decisions.md#decisions)) | [#1494](https://github.com/janhesters/remixcn/issues/1494) |
| The list's edge is a 1px border, against a 1px shadow, both the text color at 10% | Select | The same look, and forced colors keep a border. The rest of the shadow is the same | [#1494](https://github.com/janhesters/remixcn/issues/1494) |
| An option stays highlighted once the pointer leaves the list, where shadcn highlights none | Select, until [#1494](select.md#nova-measures-1494) removed it | A behavior, not a color. With the pointer still or on an option, both highlight the same option | [#1494](https://github.com/janhesters/remixcn/issues/1494) |
| The unchecked box's text color | Checkbox | It paints nothing: it's the color of the check the box doesn't show | None |
| The edge is a 1px border, against a 1px shadow in the same color | Card | The same look, and forced colors keep a border | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

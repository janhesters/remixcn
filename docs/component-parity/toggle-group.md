# Toggle Group

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the arrow keys of a vertical group and Custom's chosen weight (row 83), and Custom's squares wrap on a phone, where shadcn's run out of the example.

**Its own batch.** Every reference example now has its counterpart, in the reference's order, with the same groups, spacing and pressed items, and the same presses, Tab order and arrow keys in horizontal groups. What still differed then was the items' size: like Toggle's, they're 4px taller than Nova's. That comes from the shared styles, which [#410](https://github.com/janhesters/remixcn/issues/410) sweeps after [#260](https://github.com/janhesters/remixcn/pull/260). Under R-1302 this batch's comparison is finished on these base styles, and the row stays Pending until #410 lands.

**Sizes, keys and pressed look since then:** [#1498](https://github.com/janhesters/remixcn/issues/1498) gave the items shadcn's heights, corners and pressed fill, and the reference's arrow keys in a vertical group. [Nova measures](#nova-measures-1498) has the comparison.

## Nova measures (#1498)

[#1498](https://github.com/janhesters/remixcn/issues/1498) settles row 26 of the [earlier decisions](prior-decisions.md#decisions) for Toggle Group, with its own share of rows 15 and 23, and measures row 83 again. It replaces finding 7 below, and adds the reference's own arrow keys to finding 4.

| Input | Value |
| --- | --- |
| Captured | 2026-12-23, by [`batches/1498/toggle.ts`](batches/1498/toggle.ts) |
| Reference | https://ui.shadcn.com/docs/components/base/toggle-group, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, style `base-nova` |
| Before | `c5eb52ceb`, main's commit this change starts from |
| After | `5bc2cc37b` of [#1555](https://github.com/janhesters/remixcn/pull/1555) |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 with a mouse and 390×844 with touch, light and dark |

Pictures of shadcn, before and after at one scale, at rest, focused and pressed: [desktop light](evidence/toggle-group/1498/pairs/toggle-group-desktop-light.webp), [desktop dark](evidence/toggle-group/1498/pairs/toggle-group-desktop-dark.webp), [phone light](evidence/toggle-group/1498/pairs/toggle-group-mobile-light.webp), [phone dark](evidence/toggle-group/1498/pairs/toggle-group-mobile-dark.webp).

| Measure | shadcn | Before | After | Differences settled |
| --- | --- | --- | --- | --- |
| Height of sm and default items | 28, 32px | 32, 36px | 28, 32px | `toggle-group-c46fe`, `toggle-group-09359` |
| Height that takes a press | 28, 32px | 32, 36px | 28, 32px | `toggle-group-3839e`, `toggle-group-8cc1f` |
| Height of the Vertical group | 104px | 116px | 104px | `toggle-group-38d1b` |
| Block padding | 0px | 1px | 0px | `toggle-group-9cdcc` |
| Side padding and border, default variant | 10px | 11px | 10px | `toggle-group-9cdcc` |
| Line height of sm, on a page at 1.75 and at 1.5 | 22.4px, 19.2px | 18.29px | 22.4px, 19.2px | `toggle-group-ba045` |
| Corners of a small group | 8px | 10px | 8px | `toggle-group-d65ad` |
| Custom's items | 64px tall, 14px corners | 40px tall, 10px corners, text cut off | 64px tall, 14px corners | `toggle-group-02b10`, `toggle-group-0f742`, `toggle-group-054dc` |
| Shadow of outline | none | 0 1px 2px at 5% black | none | `toggle-group-73406` |
| Pressed, light | fill rgb(245, 245, 245) | the same, and a 2px bar in the text color | fill rgb(245, 245, 245) | `toggle-group-67378`, `toggle-group-68e29` |
| Pressed, dark | fill rgb(38, 38, 38) | the same, and a 2px bar in the text color | fill rgb(38, 38, 38) | `toggle-group-e2a85`, `toggle-group-25470` |
| Border with keyboard focus, light | rgb(161, 161, 161) | rgb(229, 229, 229) | rgb(161, 161, 161) | `toggle-group-5df5b` |
| Border with keyboard focus, dark | rgb(115, 115, 115) | rgb(255, 255, 255) at 15% | rgb(115, 115, 115) | `toggle-group-8e948` |
| Left and Right in a vertical group | move | nothing | move | `toggle-group-8f3a7`, `toggle-group-e04a4` |
| Up and Down in a vertical group | nothing | move | move | row 83, kept |
| Cursor | default | default | default | row 15, fixed by [#1487](https://github.com/janhesters/remixcn/issues/1487) |

- **Custom.** The items' own rule used to come after the caller's `css()` and beat it, so the example's 64px squares were 40px tall. A caller's `css()` wins now, in every variant and size.
- **Pointer, touch and keyboard.** Each item answers a click, or on the phone a tap, just inside each of its four edges, on all three sites. Home, End and the arrow keys move as the table in [`summary.md`](evidence/toggle-group/1498/summary.md) lists, in right-to-left text too.
- **More contrast and forced colors.** As for [Toggle](toggle.md#nova-measures-1498): the 2px bar for readers who ask for more contrast, and a 3px bottom border in the highlight color in forced colors.
- **Card and Message Scroller.** Card's Spacing and Message Scroller's Anchoring Turns show a toggle group. Their items went from 32 to 28px and from 36 to 32px, shadcn's heights, and lost the bar and the shadow ([`summary.md`](evidence/toggle-group/1498/other-pages/summary.md)). Pictures: [Card, light](evidence/toggle-group/1498/other-pages/pairs/card-desktop-light.webp), [Card, dark](evidence/toggle-group/1498/other-pages/pairs/card-desktop-dark.webp), [Message Scroller, light](evidence/toggle-group/1498/other-pages/pairs/message-scroller-desktop-light.webp), [Message Scroller, dark](evidence/toggle-group/1498/other-pages/pairs/message-scroller-desktop-dark.webp).

What still differs:

| Difference | shadcn | RemixCN | Why | Owner |
| --- | --- | --- | --- | --- |
| Up and Down in a vertical group (row 83) | Do nothing | Move to the item above or below | Better: the keys follow the way the items run, as Base UI documents, and shadcn's own keys work too | Kept here |
| Custom's chosen weight (row 83; `a9ddb`, `edafa`, `22718`, `c0176`, `fcfbb`, `481ab`, `6cdf1`, `bf858`, `73b24`, `4e854`, `ea46c`, `7d3b3`) | A press, Enter or Space releases it | It stays chosen | Better: a released weight leaves the hint "Use font- to set the font weight.", without a class | Kept here |
| Custom's first Tab stop (`128bf`) | Light, the first item | Normal, the chosen item | Better: Tab lands on the current choice | Kept here |
| Border of the default variant | none, with 10px side padding | A transparent 1px border inside the same size, with 9px side padding | Better: an invalid item and forced colors draw that border, and nothing moves. The pixels are the same at rest | Kept here |
| Anchoring Turns' group on the Message Scroller page | 18px corners on a white footer | 10px corners on Nova's tinted footer | shadcn shows that page in its Rhea style, and RemixCN in Nova. The pressed fill is fainter on that tint than on white, as Nova draws it | [#1479](https://github.com/janhesters/remixcn/issues/1479) owns the page |
| Focus (row 5) | A 3px ring at 50% | A 2px outline, 2px away, beside the same border | The shared focus style | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Text, light (row 8) | rgb(0, 0, 0) | rgb(10, 10, 10) | The theme's Neutral tokens | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Font (row 9) | Geist | Inter, where it's installed | RemixCN loads no font, so widths differ by a few pixels | [#1477](https://github.com/janhesters/remixcn/issues/1477) |


## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-03 22:59 Europe/Zurich (`2026-12-03T21:59:43.168Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/toggle-group, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`. Uncustomized Base UI view: style `base-nova`, Lucide icons, in a fresh context without cookies or storage |
| RemixCN | The submitted build: commit `c34eeb55` of #346's branch, on main at `44eea64`, built with `bun run build:site` and served with `bun run preview:site`, as GitHub Pages serves it |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark; each page's theme was read back from its preview's background |
| Reproduce | `bun run parity:capture toggle-group --remixcn http://localhost:4441 --ref <commit>`, then `node docs/component-parity/batches/242/interactions.ts --remixcn http://localhost:4441 --ref <commit> --evidence docs/component-parity/evidence --phase fix --only toggle-group`; [`specs.ts`](specs.ts) holds the example map and the measured parts |

## Example inventory

| Reference | RemixCN | Pairs | Result |
| --- | --- | --- | --- |
| Lead preview | `ToggleGroupDemo` | [desktop-light](evidence/toggle-group/pairs/lead-desktop-light-rest.webp), [desktop-dark](evidence/toggle-group/pairs/lead-desktop-dark-rest.webp), [mobile-light](evidence/toggle-group/pairs/lead-mobile-light-rest.webp), [mobile-dark](evidence/toggle-group/pairs/lead-mobile-dark-rest.webp) | Items 36px against 32px: #410; group named |
| Outline | `ToggleGroupOutline` | [desktop-light](evidence/toggle-group/pairs/outline-desktop-light-rest.webp), [desktop-dark](evidence/toggle-group/pairs/outline-desktop-dark-rest.webp), [mobile-light](evidence/toggle-group/pairs/outline-mobile-light-rest.webp), [mobile-dark](evidence/toggle-group/pairs/outline-mobile-dark-rest.webp) | Items 36px against 32px: #410 |
| Size | `ToggleGroupSizes` | [desktop-light](evidence/toggle-group/pairs/size-desktop-light-rest.webp), [desktop-dark](evidence/toggle-group/pairs/size-desktop-dark-rest.webp), [mobile-light](evidence/toggle-group/pairs/size-mobile-light-rest.webp), [mobile-dark](evidence/toggle-group/pairs/size-mobile-dark-rest.webp) | Fixed: gap; items 4px taller: #410 |
| Spacing | `ToggleGroupSpacing` | [desktop-light](evidence/toggle-group/pairs/spacing-desktop-light-rest.webp), [desktop-dark](evidence/toggle-group/pairs/spacing-desktop-dark-rest.webp), [mobile-light](evidence/toggle-group/pairs/spacing-mobile-light-rest.webp), [mobile-dark](evidence/toggle-group/pairs/spacing-mobile-dark-rest.webp) | Items 32px against 28px: #410 |
| Vertical | `ToggleGroupVertical` | [desktop-light](evidence/toggle-group/pairs/vertical-desktop-light-rest.webp), [desktop-dark](evidence/toggle-group/pairs/vertical-desktop-dark-rest.webp), [mobile-light](evidence/toggle-group/pairs/vertical-mobile-light-rest.webp), [mobile-dark](evidence/toggle-group/pairs/vertical-mobile-dark-rest.webp) | Items 38×36 against 36×32: #410; arrows move |
| Disabled | `ToggleGroupDisabled` | [desktop-light](evidence/toggle-group/pairs/disabled-desktop-light-rest.webp), [desktop-dark](evidence/toggle-group/pairs/disabled-desktop-dark-rest.webp), [mobile-light](evidence/toggle-group/pairs/disabled-mobile-light-rest.webp), [mobile-dark](evidence/toggle-group/pairs/disabled-mobile-dark-rest.webp) | Items 36px against 32px: #410 |
| Custom | `ToggleGroupCustom` | [desktop-light](evidence/toggle-group/pairs/custom-desktop-light-rest.webp), [desktop-dark](evidence/toggle-group/pairs/custom-desktop-dark-rest.webp), [mobile-light](evidence/toggle-group/pairs/custom-mobile-light-rest.webp), [mobile-dark](evidence/toggle-group/pairs/custom-mobile-dark-rest.webp) | Fixed: width and gap; keeps a choice |
| RTL | `ToggleGroupRtl` | [desktop-light](evidence/toggle-group/pairs/rtl-desktop-light-rest.webp), [desktop-dark](evidence/toggle-group/pairs/rtl-desktop-dark-rest.webp), [mobile-light](evidence/toggle-group/pairs/rtl-mobile-light-rest.webp), [mobile-dark](evidence/toggle-group/pairs/rtl-mobile-dark-rest.webp) | Same, mirrored; group named |
| None | `ToggleGroupBasic` (RemixCN only) | [desktop-light](evidence/toggle-group/pairs/basic-desktop-light-rest.webp), [desktop-dark](evidence/toggle-group/pairs/basic-desktop-dark-rest.webp), [mobile-light](evidence/toggle-group/pairs/basic-mobile-light-rest.webp), [mobile-dark](evidence/toggle-group/pairs/basic-mobile-dark-rest.webp) |  |
| None | `ToggleGroupJoined` (RemixCN only) | [desktop-light](evidence/toggle-group/pairs/joined-desktop-light-rest.webp), [desktop-dark](evidence/toggle-group/pairs/joined-desktop-dark-rest.webp), [mobile-light](evidence/toggle-group/pairs/joined-mobile-light-rest.webp), [mobile-dark](evidence/toggle-group/pairs/joined-mobile-dark-rest.webp) |  |
| None | `ToggleGroupFilter` (RemixCN only) | [desktop-light](evidence/toggle-group/pairs/filter-desktop-light-rest.webp), [desktop-dark](evidence/toggle-group/pairs/filter-desktop-dark-rest.webp), [mobile-light](evidence/toggle-group/pairs/filter-mobile-light-rest.webp), [mobile-dark](evidence/toggle-group/pairs/filter-mobile-dark-rest.webp) |  |

The evidence is in [`evidence/toggle-group/`](evidence/toggle-group/). [`summary.md`](evidence/toggle-group/summary.md) has a table per example and combination with links to every pair. [`capture.json`](evidence/toggle-group/capture.json) holds every measured value: the computed styles of each part, the rendered structure, the accessibility tree and the focus order. [`interactions.json`](evidence/toggle-group/interactions.json) holds the scripted interactions on both sites under `fix`, with their pairs in [`interaction-pairs/`](evidence/toggle-group/interaction-pairs/): hover, the focus ring and Tab order, a press by pointer, Space and Enter, the arrow keys, Home and End, and a click on a disabled item. Under `baseline`, [`interactions.json`](evidence/toggle-group/interactions.json) and [`baseline/`](evidence/toggle-group/baseline/) hold the deployed site before this change. The submitted build is commit `c34eeb55`. The later commits of #346 change only the Button and Button Group examples.

## Findings

Each finding below is a measurement in [`capture.json`](evidence/toggle-group/capture.json) or [`interactions.json`](evidence/toggle-group/interactions.json), in all four theme and window combinations unless it says otherwise.

1. **Fixed: examples.** The deployed page led with its own example and had no Spacing, Custom or RTL example. It now leads with the reference's formatting group, and Outline, Size, Spacing, Vertical, Disabled, Custom and RTL follow in the reference's order, with the same items, pressed values and icons. Basic, Joined and Filter stay last, as RemixCN's own.
2. **Fixed: spacing.** The Size example's groups were 12px apart against the reference's 16px. They're now 16px apart. The Custom example's field was 280px wide with 12px between its parts, against 320px and 8px. It's now 320px wide with 8px gaps. The reference's group stretches to the field's 320px and RemixCN's stays as wide as its four 64px items. The items sit in the same place, and neither group draws a border or a fill there, so nothing visible differs.
3. **Same: behavior.** On both sites, a pointer press, Space and Enter each flip an item's `aria-pressed`. Hover changes only the background. Tab reaches the same items in the same order. In a horizontal group, ArrowRight and ArrowLeft move focus along the items, and Home and End to the first and last. A click on a disabled item neither presses it nor focuses it. Radii and side padding match, and the Spacing example's items stand apart with the same gap.
4. **Differs for Base UI's documented behavior: vertical arrows.** In the Vertical example, the live reference leaves focus on Bold for ArrowDown and ArrowUp, and moves it only with Home and End. Its source passes `orientation="vertical"`, which Base UI documents as the arrow keys' direction, with `loop` on by default. RemixCN follows that: ArrowDown moves to Italic, and ArrowUp from Bold loops to Underline (R-1191). Since [#1498](#nova-measures-1498), ArrowRight and ArrowLeft move too, as the reference's do.
5. **Differs for accessibility: the Custom example keeps one weight.** On the reference, Space or a press on the chosen weight releases it. That leaves no weight, and its hint reads "Use font- to set the font weight." On a phone, the hint's height changes and the items shift 10.5px. RemixCN's picker keeps the pressed weight, so the group always names a choice and nothing moves. Its tab stop is the chosen item ("Normal"), where the reference's is the first ("Light"), so Tab lands on the current choice.
6. **Differs for accessibility: names and icons.** Each group is named, such as "Formatting", "العرض" in right-to-left text, or "Font Weight" by its field title, where the reference's groups are unnamed. Icons are hidden from assistive technology, where the reference leaves them as unnamed images. Items have the same names on both sites. Borders are 3:1 against the background, as `theme.test.ts` requires, and focus is the theme's 2px outline. Transitions run for the theme's 100ms against the reference's 150ms.
7. **The default look (sizes fixed by [#1498](https://github.com/janhesters/remixcn/issues/1498)).** Before [#1498](#nova-measures-1498), the items kept Toggle's Vega sizes from `registry/ui/toggle.tsx`. Default items are 36px against 32px, sm items 32px against 28px, and the Vertical group's items 38×36 against 36×32, with a transparent 1px border. The font differs as on every page, so widths differ by a few pixels.

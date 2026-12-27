# Native Select

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the arrow is drawn on the select's own background.

**Its own batch.** Native Select has shadcn's five examples first, with the same options and the same keys on both sites. Since [#1495](#nova-comparison), it is as tall as Nova's, without a shadow, and its chevron, transition and hover match too. The row stayed Pending then for the differences [#1477](https://github.com/janhesters/remixcn/issues/1477) owns, such as the focus outline.

## Nova comparison

[#1495](https://github.com/janhesters/remixcn/issues/1495) compared Native Select with shadcn's Nova style, the style RemixCN installs, before and after its fix ([PR #1574](https://github.com/janhesters/remixcn/pull/1574)). The other sections date from the first batch.

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T16:36:33.847Z` |
| Reference | https://ui.shadcn.com/preview/base/native-select-example?preset=b0, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova. Its classes are the pinned [`style-nova.css`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css#L900-L906)'s |
| RemixCN | Static builds of `5d3a65003`, before, and `6337ad466`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1495/`](batches/1495/README.md) |

[`summary.md`](evidence/native-select/1495/summary.md) lists every value that changed or still differs, and [`native-select.json`](evidence/native-select/1495/native-select.json) every reading. Each picture shows the reference, before and after side by side at one scale. The docs examples stand beside shadcn's docs page, which loads Geist. The browser draws the open list outside the page, so the pictures show only the select while its list is open.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest, every state | [picture](evidence/native-select/1495/pairs/rest-desktop-light.webp) | [picture](evidence/native-select/1495/pairs/rest-desktop-dark.webp) | [picture](evidence/native-select/1495/pairs/rest-mobile-light.webp) | [picture](evidence/native-select/1495/pairs/rest-mobile-dark.webp) |
| Hovered (not on the phone), focused and open | [picture](evidence/native-select/1495/pairs/states-desktop-light.webp) | [picture](evidence/native-select/1495/pairs/states-desktop-dark.webp) | [picture](evidence/native-select/1495/pairs/states-mobile-light.webp) | [picture](evidence/native-select/1495/pairs/states-mobile-dark.webp) |
| The docs page's five examples | [picture](evidence/native-select/1495/pairs/docs-examples-desktop-light.webp) | [picture](evidence/native-select/1495/pairs/docs-examples-desktop-dark.webp) | [picture](evidence/native-select/1495/pairs/docs-examples-mobile-light.webp) | [picture](evidence/native-select/1495/pairs/docs-examples-mobile-dark.webp) |

### What changed

Row numbers are those of the [earlier decisions](prior-decisions.md#decisions), and the IDs are the [recorded comparison](style-differences.md)'s.

| Row or ID | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 24, `native-select-ceb5e`, `native-select-d250d` | Height | 32px | 36px | 32px |
| 24 | Height, small | 28px | 32px | 28px |
| 24, `native-select-712a0` | Shadow | None | Black at 5%, 0 1px 2px | None |
| 23 | Padding above and below, small | 2px | 4px | 2px |
| 23 | What fades over 150ms | Text, fill and border | Text, fill, border and shadow | Text, fill and border |
| 23 | The chevron's painted end, from the outer edge | 13px to 13.5px | 15px | 14px |
| 23 | Fill after a tap on the phone, in dark | White at 4%, as at rest | White at 7%, the hover fill | White at 4%, as at rest |

At rest, 9 of the 10 copies paint all but 75 of about 22,000 pixels as Nova's do, in the same font. Those 75 are the chevron's edges. The tenth is right to left: RemixCN mirrors every select there, and shadcn's plain select keeps its chevron on the right. shadcn's own right-to-left example mirrors it, as RemixCN's does.

### What already matched

| Row | Part | Nova and both builds |
| --- | --- | --- |
| 23 | Padding | 10px at the start, 32px at the end, and 4px above and below at the default size |
| 23 | Corners | 10px, or 8px small |
| 23 | Border | 1px, `rgb(229, 229, 229)` in light and white at 15% in dark |
| 23 | Text | 14px on 20px at both widths |
| 23 | Fill in dark | White at 4%, or 7% under the pointer |
| 15 | Cursor | The arrow, also on a disabled one. [#1487](states.md) settled it |
| 11 | An invalid one | A destructive border, half as strong in dark, and a 3px ring. [#1487](states.md) settled it |
| 16 | A disabled one | All of it dimmed to 50%. [#1487](states.md) settled it |

### Pointer, keyboard, touch and forms

These are the same on all three builds.

- A click, or a tap on the phone, opens the browser's list from the middle and one pixel inside each edge, 5 of 5, at both sizes, invalid and right to left. A disabled one opens nothing. The area that takes a press is the select's own box, so it is 4px shorter than before, as Nova's is.
- On the closed select, the arrow keys, Home, End and a typed letter choose the same options. In the open list, Arrow Down twice and Enter choose the same one, close it and keep focus. Tab moves on.
- In a form, a required empty one stops the submit, a disabled one sends nothing, and a reset brings back the first choice.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| At 32px text the select grows to 58px, against 32px, which cuts the 48px line | Larger text stays readable, such as where an app sets a larger size | Kept here |
| The chevron is two strokes on the select's own background, against an icon in a wrapper (`native-select-fac58`, `native-select-b1559`, `native-select-f42b3`). Its painted edges differ by up to 1px | The caller renders the `<select>` itself, which draws no icon inside | Kept in [#1476](https://github.com/janhesters/remixcn/issues/1476) |
| Focus shows as a 2px outline, against a 3px ring (`native-select-71f3b`, `native-select-071cd`, `native-select-e4373`, `native-select-d3b71`) | Forced colors keep outlines and drop shadows, and shadcn's focused select has no ring there (row 5) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| A disabled select takes the pointer and does nothing with it, against letting it through | Both show the arrow, and no press opens or focuses either | [#1487](states.md) |
| With more contrast, the border is stronger | Only readers who ask for it get it. The default border is shadcn's (row 1) | Settled in [#1481](colors.md) |
| With reduced motion, colors change at once, against over 150ms | The reader asked for less motion | Kept here |
| Colors and font of shadcn's docs page | Its own theme and Geist (rows 8 and 9) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |

### Other pages with a native select

The native selects on the eight pages row 24 leaves to #1495 are 32px tall, or 28px small, without a shadow: Data Table, Field, Input, Native Select, Pagination, Questionnaire, Select and Table. On Input's and Select's pages, the control beside one is 32px too, and Pagination's row of small controls is 28px. shadcn shows a Select on most of these pages where RemixCN shows a native one, and [row 49](prior-decisions.md#decisions) covers Field's.

## Capture inputs

The first batch compared the public sites before its fix with its own Pages build after it.

| Input | Before | After |
| --- | --- | --- |
| Captured | `2026-12-02T22:38:20Z` | `2026-12-03T20:32:25Z` at commit `163d861b`, and the scripted keys from `2026-12-03T20:33:02Z` at the same commit |
| Reference | https://ui.shadcn.com/docs/components/base/native-select, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, uncustomized Base UI view (Nova, Neutral, Lucide), in a fresh context | The same page, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/native-select/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | This branch's `bun run build:site`, served by `preview:site` |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 | The same |
| Windows | 1280×800 and 390×844, device scale 1, light and dark, motion on | The same |
| Reproduce | [`batches/249/README.md`](batches/249/README.md) | The same |

The evidence is in [`evidence/native-select/`](evidence/native-select/). [`summary.md`](evidence/native-select/summary.md) and [`capture.json`](evidence/native-select/capture.json) hold the capture after the fix: computed styles, structure, accessibility tree, focus order and pairs for every example, theme and window. [`baseline/`](evidence/native-select/baseline/summary.md) holds the same before the fix. The browser draws a native select's open list itself, outside the page, so no screenshot or script reaches it. The capture covers the control at rest.

[`interactions.json`](evidence/native-select/interactions.json) holds the keys of [`interactions.ts`](batches/249/interactions.ts) on the closed control, after the fix (`fix`): it focuses each shared select, presses Arrow Down twice and Arrow Up, and records the value, the option shown, whether the select holds focus, and whether it's disabled, after each key. Disabled records only its start. The pairs after the first Arrow Down are in [`interaction-pairs/`](evidence/native-select/interaction-pairs/), such as [the lead](evidence/native-select/interaction-pairs/lead-desktop-arrow-down.webp) and [RTL](evidence/native-select/interaction-pairs/rtl-desktop-arrow-down.webp) at 1280×800, named `-mobile-` at 390×844.

## Example inventory

| Reference | RemixCN | After, 1280×800 light | After, 390×844 dark | Before, 1280×800 light |
| --- | --- | --- | --- | --- |
| Lead preview | `NativeSelectBasic` | [pair](evidence/native-select/pairs/lead-desktop-light-rest.webp) | [pair](evidence/native-select/pairs/lead-mobile-dark-rest.webp) | [pair](evidence/native-select/baseline/pairs/lead-desktop-light-rest.webp) |
| Groups | `NativeSelectWithGroups` | [pair](evidence/native-select/pairs/groups-desktop-light-rest.webp) | [pair](evidence/native-select/pairs/groups-mobile-dark-rest.webp) | [pair](evidence/native-select/baseline/pairs/groups-desktop-light-rest.webp) |
| Disabled | `NativeSelectDisabled` | [pair](evidence/native-select/pairs/disabled-desktop-light-rest.webp) | [pair](evidence/native-select/pairs/disabled-mobile-dark-rest.webp) | [pair](evidence/native-select/baseline/pairs/disabled-desktop-light-rest.webp) |
| Invalid | `NativeSelectInvalid` | [pair](evidence/native-select/pairs/invalid-desktop-light-rest.webp) | [pair](evidence/native-select/pairs/invalid-mobile-dark-rest.webp) | [pair](evidence/native-select/baseline/pairs/invalid-desktop-light-rest.webp) |
| RTL | `NativeSelectRtl`, new | [pair](evidence/native-select/pairs/rtl-desktop-light-rest.webp) | [pair](evidence/native-select/pairs/rtl-mobile-dark-rest.webp) | [pair](evidence/native-select/baseline/pairs/rtl-desktop-light-rest.webp), RemixCN missing |
| None | `NativeSelectSizes` (RemixCN only) | [pair](evidence/native-select/pairs/sizes-desktop-light-rest.webp) | [pair](evidence/native-select/pairs/sizes-mobile-dark-rest.webp) | [pair](evidence/native-select/baseline/pairs/sizes-desktop-light-rest.webp) |
| None | `NativeSelectWithField` (RemixCN only) | [pair](evidence/native-select/pairs/field-desktop-light-rest.webp) | [pair](evidence/native-select/pairs/field-mobile-dark-rest.webp) | [pair](evidence/native-select/baseline/pairs/field-desktop-light-rest.webp) |
| None | `NativeSelectControlled` (RemixCN only) | [pair](evidence/native-select/pairs/controlled-desktop-light-rest.webp) | [pair](evidence/native-select/pairs/controlled-mobile-dark-rest.webp) | [pair](evidence/native-select/baseline/pairs/controlled-desktop-light-rest.webp) |

The other two combinations, 1280 in dark and 390 in light, are in [the summary](evidence/native-select/summary.md).

## Findings

Each finding is a measurement in the capture. It held in all four theme and window combinations unless it says otherwise.

1. **Examples (fixed).** Before, the lead listed fruits, Disabled and Invalid listed plans, and RemixCN had no RTL example. Now each shared example has the reference's options in the same order: the statuses of the lead, the departments of Groups, and the fruits of Disabled and Invalid behind the same first option. The new RTL example has the statuses in Arabic, in right-to-left text.
2. **Widths (fixed).** Before, the Invalid select was 189px wide against the reference's 111px, Groups 126px against 191px, and Disabled 73px against 105px. Now each shared select is within 5px of the reference's at 1280: 125 against 130px, 188 against 191px, 104 against 105px, 110 against 111px and 99 against 104px. A native select is as wide as its longest option, so the rest comes from the font: RemixCN uses Inter's stack and loads no font, where the reference loads Geist (R-1228).
3. **The control's size (fixed in [#1495](#nova-comparison)).** The select was 36px tall against 32px, with a `shadow-xs` the reference doesn't draw, both Vega's measures. Since [#232](https://github.com/janhesters/remixcn/issues/232) landed, the corner radius matches, 10px on both. In light, the border is `rgb(134, 134, 134)` against `rgb(229, 229, 229)`: RemixCN's theme darkens control borders to 3:1 for accessibility. The text is `rgb(10, 10, 10)` against `rgb(0, 0, 0)`, and the font is Inter's stack, since RemixCN loads no font, against the reference's Geist (R-1228). At 390 the reference's wrapper is 34px tall around its 32px select. The wrapper's 16px type against 15px is the docs page's, which the select doesn't use.
4. **Structure (decided).** RemixCN names each select with `aria-label`, such as `"Status"`, and the reference's selects have no name. RemixCN wraps its chevron in a `span` with the `native-select-icon` slot, where the reference puts the slot on the SVG. Both hide the icon from assistive technology. The options, the disabled and invalid states, and the focus order match: one stop, and none for Disabled.
5. **Keys on the closed select (same).** In the lead, Groups, Invalid and RTL, at both windows, focus leaves the value empty on both sites. The first Arrow Down picks the first option, the second the next one, and Arrow Up goes back, with the same values on both sites: `todo`, `in-progress` and `todo` in the lead and RTL, `frontend`, `backend` and `frontend` in Groups, and `apple`, `banana` and `apple` in Invalid. The select keeps focus after each key, and shows the chosen option's text, in Arabic in RTL. Disabled is disabled on both and takes no focus.

## Checks that don't apply

- The browser draws the open list, so the open, hover and close steps aren't scripted. The keys on the closed select are (finding 5).
- The three RemixCN-only examples have no reference counterpart, so they're measured on RemixCN only.

## What completes this row

Nothing is open. Every difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason. A kept difference is why the row doesn't count as identical.

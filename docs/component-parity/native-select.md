# Native Select

**Result: Pending.** [#249](https://github.com/janhesters/remixcn/issues/249) puts the reference's five examples first on RemixCN's page, with the same options. That includes RTL, which RemixCN lacked before. The widths now match within 5px, and the arrow keys pick the same values on both sites. What's left is the control's size: the 36px height and the shadow, Vega's measures, which R-1228 keeps for Native Select, against the reference's Nova measures. [#410](https://github.com/janhesters/remixcn/issues/410) checks them once the shared styles land.

This page compares the public sites before the fix with this branch's Pages build after it.

## Capture inputs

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
3. **The control's size ([#410](https://github.com/janhesters/remixcn/issues/410)).** The select is 36px tall against 32px, with a `shadow-xs` the reference doesn't draw. These are Vega's measures, which [R-1228](../../AGENTS.md#accepted-decisions) keeps for Native Select, where the reference shows Nova's. #410 checks them once the shared styles land. Since [#232](https://github.com/janhesters/remixcn/issues/232) landed, the corner radius matches, 10px on both. In light, the border is `rgb(134, 134, 134)` against `rgb(229, 229, 229)`: RemixCN's theme darkens control borders to 3:1 for accessibility. The text is `rgb(10, 10, 10)` against `rgb(0, 0, 0)`, and the font is Inter's stack, since RemixCN loads no font, against the reference's Geist (R-1228). At 390 the reference's wrapper is 34px tall around its 32px select. The wrapper's 16px type against 15px is the docs page's, which the select doesn't use.
4. **Structure (decided).** RemixCN names each select with `aria-label`, such as `"Status"`, and the reference's selects have no name. RemixCN wraps its chevron in a `span` with the `native-select-icon` slot, where the reference puts the slot on the SVG. Both hide the icon from assistive technology. The options, the disabled and invalid states, and the focus order match: one stop, and none for Disabled.
5. **Keys on the closed select (same).** In the lead, Groups, Invalid and RTL, at both windows, focus leaves the value empty on both sites. The first Arrow Down picks the first option, the second the next one, and Arrow Up goes back, with the same values on both sites: `todo`, `in-progress` and `todo` in the lead and RTL, `frontend`, `backend` and `frontend` in Groups, and `apple`, `banana` and `apple` in Invalid. The select keeps focus after each key, and shows the chosen option's text, in Arabic in RTL. Disabled is disabled on both and takes no focus.

## Checks that don't apply

- The browser draws the open list, so the open, hover and close steps aren't scripted. The keys on the closed select are (finding 5).
- The three RemixCN-only examples have no reference counterpart, so they're measured on RemixCN only.

## What completes this row

[#410](https://github.com/janhesters/remixcn/issues/410) checks the 36px height and the shadow once the shared styles land, and then sets the result. Every other difference on this page is fixed, or decided with its reason.

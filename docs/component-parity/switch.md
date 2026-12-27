# Switch

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: native inputs, which a disabled control takes out of the Tab order, and spoken error messages (rows 48 and 90).

**Its own batch.** RemixCN's Switch page now shows the reference's demo as its lead, then the reference's six examples in its order, with the same content (#247). The switch matches the reference's Nova look: no shadow, the same track and thumb sizes in both sizes. This comparison ran after [#232](https://github.com/janhesters/remixcn/issues/232)'s shared styles landed in [PR #260](https://github.com/janhesters/remixcn/pull/260). What still differed then came from those shared styles: the theme's colors, the invalid ring, and the field's spacing, which R-1228 keeps on Vega's measures. Each is recorded for the post-merge sweep in [#410](https://github.com/janhesters/remixcn/issues/410). The rest differs on purpose, for Remix or accessibility.

*Settled since:* [#1499](https://github.com/janhesters/remixcn/issues/1499) gave Field Nova's gaps ([measurements](evidence/field/1499/live.md)), so what this page leaves open with it is done.

**Colors since then:** [#1481](https://github.com/janhesters/remixcn/issues/1481) gave the switch's track shadcn's default colors, and the former, stronger ones to readers who ask for more contrast. [`colors.md`](colors.md) has the comparison, and replaces this page's findings about the darker track.

**Press area, focus and choice cards since then:** [#1500](#nova-comparison) gave the switch shadcn's press area and focus border, and choice cards their 10px padding. It replaces this page's findings about them.

## What the comparison found and what changed

Before the fix, the public pages were compared on 2 December 2026. After it, the reference was compared with the Pages build of this PR's commit, as `bun run build:site` writes it.

1. **Examples: fixed.** The reference's lead is Airplane Mode. Its examples are Description, Choice Card, Disabled, Invalid, Size and RTL. RemixCN had no Choice Card, Invalid or RTL example, and its examples showed other text. RemixCN now shows the same lead and the same six examples in that order, with the same text. Its own With label and Controlled examples follow. Every earlier example keeps its link, such as `#example-sizes`.
2. **Shadow: fixed.** RemixCN drew the track with `shadow-xs`, as Vega does. Nova draws none, and now RemixCN draws none.
3. **Native input: differs for Remix.** The reference renders a `span` with `role="switch"` beside a hidden input. RemixCN renders a native checkbox with `role="switch"`, so Space, forms, reset and validation work before any script runs. The accessibility trees of the lead, Description, Disabled, Size and RTL are identical, and Tab reaches the same switches in the same order in every example.
4. **Choice card name: differs for accessibility.** The reference's choice-card switch takes its whole card as its name. RemixCN names it by the title and describes it with the description.
5. **Invalid message: differs for accessibility.** The reference's Invalid shows "You must accept the terms and conditions to continue." as a description. RemixCN shows the same text as a `FieldError` alert, which the switch points at.
6. **Track color: differs for accessibility.** The unchecked track is `--input`: `rgb(134, 134, 134)` in light in RemixCN against the reference's `rgb(229, 229, 229)`. RemixCN's darker token gives the track 3:1 contrast against the page (WCAG 2.2 1.4.11).
7. **Invalid ring: pending, shared.** The reference rings an invalid switch in the destructive color at rest. RemixCN's shared `invalidState` colors the border only. That helper belongs to the shared styles, so the difference is recorded for [#410](https://github.com/janhesters/remixcn/issues/410).
8. **Theme colors and font: shared**, as on the Checkbox page: the theme's colors, and Inter's stack, as R-1228 sets it, against the docs page's Geist.
9. **Field spacing: pending, shared.** A choice card's field has 12px padding and gap in RemixCN, against 10px and 8px in the reference, and the Size example's fields are 28px apart against 20px. #260 gave the choice card Nova's 10px corner, so the corners now match. The gaps are the Vega measures `registry/ui/field.tsx` keeps under R-1228, which takes Nova's radii but not its spacing (`SOURCES.md`), so they're recorded for [#410](https://github.com/janhesters/remixcn/issues/410).
10. **Focus ring: differs for accessibility.** A 2px outline that stays in forced colors, against the reference's 3px shadow ring.
11. **Transitions: shared.** Both sites slide the thumb and fade the track's color when it toggles, without moving the example: the preview and the page didn't move in any step below. The reference's take 150ms and RemixCN's take the theme's `--duration-fast`, 100ms, and 0s with reduced motion. The theme's motion tokens set that duration, not Switch.

## Nova comparison

[#1500](https://github.com/janhesters/remixcn/issues/1500) compared Switch with shadcn's Nova style, the style RemixCN installs, before and after its fix ([PR #1529](https://github.com/janhesters/remixcn/pull/1529)). The other sections date from the first batch.

The [capture inputs](checkbox.md#nova-comparison) are Checkbox's.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest | [picture](evidence/controls/1500/pairs/switch-rest-desktop-light.webp) | [picture](evidence/controls/1500/pairs/switch-rest-desktop-dark.webp) | [picture](evidence/controls/1500/pairs/switch-rest-mobile-light.webp) | [picture](evidence/controls/1500/pairs/switch-rest-mobile-dark.webp) |
| With keyboard focus | [picture](evidence/controls/1500/pairs/switch-focus-desktop-light.webp) | [picture](evidence/controls/1500/pairs/switch-focus-desktop-dark.webp) | [picture](evidence/controls/1500/pairs/switch-focus-mobile-light.webp) | [picture](evidence/controls/1500/pairs/switch-focus-mobile-dark.webp) |
| The docs page's examples | [picture](evidence/controls/1500/pairs/switch-docs-examples-desktop-light.webp) | [picture](evidence/controls/1500/pairs/switch-docs-examples-desktop-dark.webp) | [picture](evidence/controls/1500/pairs/switch-docs-examples-mobile-light.webp) | [picture](evidence/controls/1500/pairs/switch-docs-examples-mobile-dark.webp) |

### What changed

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 153 | Area that takes a press, in Chromium | 1,815px² | 557px² | 1,815px² |
| 153 | The same, small | 1,363px² | 335px² | 1,363px² |
| 27 | A choice card's padding | 10px | 12px | 10px |
| 27 | The switch's place in its card | 11px down, 11px in | 14px down, 13px in | 11px down, 11px in |
| `1487-focus-border` | Border with keyboard focus | `rgb(161, 161, 161)`, dark `rgb(115, 115, 115)` | None | `rgb(161, 161, 161)`, dark `rgb(115, 115, 115)` |

The sizes stay 32 by 18.4px and 24 by 14px. At rest, all eight copies paint every pixel as Nova's do: off, on, disabled, disabled and on, invalid, invalid and on, small, and small and on. The Choice Card example also takes shadcn's width of 24rem on a wide window.

### Pointer, keyboard and touch

- With its label hidden, a click and a tap in the middle and a pixel inside each side of the area turn the switch, 5 of 5, as on shadcn's page. Before, 1 of 5 clicks and 3 of 5 taps did. A press on its label turns it too. Between the two rows of the Size example, the areas never overlap, and each click or tap turns the nearer switch or none. A click past the area does nothing, apart from one on the label.
- On the home page, the gap between a checkbox and a switch without visible labels is shared, half each, as [Checkbox's section](checkbox.md#pointer-keyboard-and-touch) says.
- A disabled switch takes no press anywhere, and Space turns a focused one.
- Its area covers no other target on any page row 153 names, as [Checkbox's section](checkbox.md#pointer-keyboard-and-touch) lists them.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| Focus shows as a 2px outline, against a 3px ring | Forced colors keep outlines and drop shadows, and shadcn's focused control has no ring there (row 5) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| An invalid example shows its error in text, and a choice card's control takes its title as its name | A state can't rest on color alone, and a short name reads better (row 90) | Kept |
| Field's gap is 12px against 8px, a field group's 28px against 20px, and a card is 1px taller | Field sets them | [#1499](https://github.com/janhesters/remixcn/issues/1499) |
| Colors and font of shadcn's docs page | Its own theme and Geist (rows 8 and 9) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |

### The recorded catalog comparison

[Its record of the page](https://github.com/janhesters/remixcn/blob/72e95aaac3b8eda950bf144e5420bd6a1eced89c/docs/component-parity/styles/switch.json) ([#1476](https://github.com/janhesters/remixcn/issues/1476)) names each difference by its state, part and property.

| Measured difference | Disposition |
| --- | --- |
| `rest`, `focus` / `control` / `background-color` | Fixed in [#1481](colors.md) and equal in this capture |
| `focus` / `control` / `border-color` | Fixed here |
| `focus` / `box-shadow`, `outline` | Row 5, [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Every `font-family` and `font-size`, and the primary fills and borders `rgb(23, 23, 23)` against black | shadcn's docs page has its own font, text size and theme (rows 8 and 9). In Nova the colors are equal |

## Capture inputs

| Input | Baseline | After the fix |
| --- | --- | --- |
| Captured | `2026-12-02T22:38:27.337Z` | `2026-12-03T21:41:25.942Z` |
| Reference | https://ui.shadcn.com/docs/components/base/switch, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3` | https://ui.shadcn.com/docs/components/base/switch, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/switch/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | The Pages build of commit `6e344452fcb8859c29725e26671b2d9c14b85fe1`, from `bun run build:site` and `bun run preview:site` at http://localhost:4441/docs/components/switch/ |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 | Chromium 156.0.8078.4, headless, Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 | The same |
| Themes | `prefers-color-scheme` light and dark, read back from each preview | The same |
| Motion | `prefers-reduced-motion: no-preference` | The same |
| Reproduce | `bun run parity:capture switch`, then `node docs/component-parity/batches/247/interactions.ts --only switch --evidence docs/component-parity/evidence --phase baseline` | `bun run parity:capture switch --remixcn http://localhost:4441 --ref <commit>`, then the interactions script with `--remixcn http://localhost:4441 --ref <commit> --phase fix` |

The evidence is in [`evidence/switch/`](evidence/switch/): [`summary.md`](evidence/switch/summary.md) and [`capture.json`](evidence/switch/capture.json) after the fix, [`baseline/summary.md`](evidence/switch/baseline/summary.md) and [`baseline/capture.json`](evidence/switch/baseline/capture.json) before it, and [`interactions.json`](evidence/switch/interactions.json) for the scripted steps of both. Each capture holds the computed radius, padding, type, colors, borders, shadows, icon size and gap of the root, field, control, indicator, icon, label and description, the rendered tags, roles, ARIA, `data-slot` and state attributes, the accessibility tree and the focus order.

## Example inventory

Screenshot pairs put the reference on the left and RemixCN on the right. "As shipped" is each page as it loads; "Toggled", "Hover" and "Focus" come from the scripted steps below.

| Reference | RemixCN | Before: 1280 light, 390 dark | After: 1280 light, 390 dark | After: toggled, hover, focus at 1280 light |
| --- | --- | --- | --- | --- |
| Lead preview | Lead preview | [desktop](evidence/switch/baseline/pairs/lead-desktop-light-rest.webp), [mobile](evidence/switch/baseline/pairs/lead-mobile-dark-rest.webp) | [desktop](evidence/switch/pairs/lead-desktop-light-rest.webp), [mobile](evidence/switch/pairs/lead-mobile-dark-rest.webp) | [toggled](evidence/switch/interaction-pairs/lead-desktop-light-toggled.webp), [hover](evidence/switch/interaction-pairs/lead-desktop-light-hover.webp), [focus](evidence/switch/interaction-pairs/lead-desktop-light-focus.webp) |
| Description | `SwitchWithDescription` | [desktop](evidence/switch/baseline/pairs/description-desktop-light-rest.webp), [mobile](evidence/switch/baseline/pairs/description-mobile-dark-rest.webp) | [desktop](evidence/switch/pairs/description-desktop-light-rest.webp), [mobile](evidence/switch/pairs/description-mobile-dark-rest.webp) | [toggled](evidence/switch/interaction-pairs/description-desktop-light-toggled.webp), [hover](evidence/switch/interaction-pairs/description-desktop-light-hover.webp), [focus](evidence/switch/interaction-pairs/description-desktop-light-focus.webp) |
| Choice Card | `SwitchChoiceCard` | **Missing on RemixCN**; the reference alone: [desktop](evidence/switch/baseline/pairs/choice-card-desktop-light-rest.webp), [mobile](evidence/switch/baseline/pairs/choice-card-mobile-dark-rest.webp) | [desktop](evidence/switch/pairs/choice-card-desktop-light-rest.webp), [mobile](evidence/switch/pairs/choice-card-mobile-dark-rest.webp) | [toggled](evidence/switch/interaction-pairs/choice-card-desktop-light-toggled.webp), [hover](evidence/switch/interaction-pairs/choice-card-desktop-light-hover.webp), [focus](evidence/switch/interaction-pairs/choice-card-desktop-light-focus.webp) |
| Disabled | `SwitchDisabled` | [desktop](evidence/switch/baseline/pairs/disabled-desktop-light-rest.webp), [mobile](evidence/switch/baseline/pairs/disabled-mobile-dark-rest.webp) | [desktop](evidence/switch/pairs/disabled-desktop-light-rest.webp), [mobile](evidence/switch/pairs/disabled-mobile-dark-rest.webp) |  |
| Invalid | `SwitchInvalid` | **Missing on RemixCN**; the reference alone: [desktop](evidence/switch/baseline/pairs/invalid-desktop-light-rest.webp), [mobile](evidence/switch/baseline/pairs/invalid-mobile-dark-rest.webp) | [desktop](evidence/switch/pairs/invalid-desktop-light-rest.webp), [mobile](evidence/switch/pairs/invalid-mobile-dark-rest.webp) | [toggled](evidence/switch/interaction-pairs/invalid-desktop-light-toggled.webp), [hover](evidence/switch/interaction-pairs/invalid-desktop-light-hover.webp), [focus](evidence/switch/interaction-pairs/invalid-desktop-light-focus.webp) |
| Size | `SwitchSizes` | [desktop](evidence/switch/baseline/pairs/size-desktop-light-rest.webp), [mobile](evidence/switch/baseline/pairs/size-mobile-dark-rest.webp) | [desktop](evidence/switch/pairs/size-desktop-light-rest.webp), [mobile](evidence/switch/pairs/size-mobile-dark-rest.webp) | [toggled](evidence/switch/interaction-pairs/size-desktop-light-toggled.webp), [hover](evidence/switch/interaction-pairs/size-desktop-light-hover.webp), [focus](evidence/switch/interaction-pairs/size-desktop-light-focus.webp) |
| RTL | `SwitchRtl` | **Missing on RemixCN**; the reference alone: [desktop](evidence/switch/baseline/pairs/rtl-desktop-light-rest.webp), [mobile](evidence/switch/baseline/pairs/rtl-mobile-dark-rest.webp) | [desktop](evidence/switch/pairs/rtl-desktop-light-rest.webp), [mobile](evidence/switch/pairs/rtl-mobile-dark-rest.webp) | [toggled](evidence/switch/interaction-pairs/rtl-desktop-light-toggled.webp), [hover](evidence/switch/interaction-pairs/rtl-desktop-light-hover.webp), [focus](evidence/switch/interaction-pairs/rtl-desktop-light-focus.webp) |
| None | `SwitchWithLabel` (RemixCN only) | [desktop](evidence/switch/baseline/pairs/with-label-desktop-light-rest.webp), [mobile](evidence/switch/baseline/pairs/with-label-mobile-dark-rest.webp) | [desktop](evidence/switch/pairs/with-label-desktop-light-rest.webp), [mobile](evidence/switch/pairs/with-label-mobile-dark-rest.webp) | [toggled](evidence/switch/interaction-pairs/with-label-desktop-light-toggled.webp), [hover](evidence/switch/interaction-pairs/with-label-desktop-light-hover.webp), [focus](evidence/switch/interaction-pairs/with-label-desktop-light-focus.webp) |
| None | `SwitchControlled` (RemixCN only) | [desktop](evidence/switch/baseline/pairs/controlled-desktop-light-rest.webp), [mobile](evidence/switch/baseline/pairs/controlled-mobile-dark-rest.webp) | [desktop](evidence/switch/pairs/controlled-desktop-light-rest.webp), [mobile](evidence/switch/pairs/controlled-mobile-dark-rest.webp) | [toggled](evidence/switch/interaction-pairs/controlled-desktop-light-toggled.webp), [hover](evidence/switch/interaction-pairs/controlled-desktop-light-hover.webp), [focus](evidence/switch/interaction-pairs/controlled-desktop-light-focus.webp) |

The other combinations are in [the summary](evidence/switch/summary.md) and [the baseline summary](evidence/switch/baseline/summary.md).

## Accessibility tree and focus order

At 1280 in light. "Focus by role" compares the Tab stops by role and name, since the reference renders a `span` with a role where RemixCN renders the native input; the tags differ in every example, so "same structure" never holds.

| Example | Same tree, before | Same tree, after | Same focus by role, before | Same focus by role, after |
| --- | --- | --- | --- | --- |
| Lead preview | no | yes | yes | yes |
| Description | no | yes | yes | yes |
| Choice Card | n/a | no | n/a | yes |
| Disabled | no | yes | yes | yes |
| Invalid | n/a | no | n/a | yes |
| Size | no | yes | yes | yes |
| RTL | n/a | yes | n/a | yes |

## Scripted steps

`interactions.ts` loads each page fresh in each theme and window and runs each group of steps on the example's first enabled control of its kind, on both sites:

- **Toggles:** it hovers the checkbox, radio or switch, clicks it, clicks its own label when it has one outside it, reaches it with Tab from just before the example and presses Space, presses ArrowDown in a radio group, and force-clicks the first disabled one.
- **Selects:** for every select of the example in turn, such as a form's Month and Year, it opens it with a click, closes it with Escape, then opens it with ArrowDown and chooses the next option with ArrowDown and Enter, reading after each step how far the trigger and the page moved. A native select takes ArrowDown alone.
- **Sliders:** it focuses the first thumb and presses ArrowRight, ArrowLeft, PageUp, Home and End.
- **Text fields:** it clicks the first one and types.

It records the state after each step, the transitions that ran, how far the example and the page moved, and the focus ring. [`interactions.json`](evidence/switch/interactions.json) holds both phases, `baseline` and `fix`. The fix phase ran on 2026-12-03 against the Pages build of commit `6e344452fcb8859c29725e26671b2d9c14b85fe1`.

"Same steps" compares every group that ran on either site, in all four combinations. A group that ran on one site only counts as a difference, and a failed run as pending. ArrowDown in a radio group counts the same when it focuses and checks the next radio on both sites, since the names may differ, as the findings above explain for choice cards named by their title. Each select counts the same when it opens, closes, chooses, gives focus back and moves or stays still the same way as the reference's select in the same place.

RemixCN at 1280 in light:

| Example | RemixCN, after each step | Same steps as the reference | Moved | Transitions: reference, RemixCN | Pairs |
| --- | --- | --- | --- | --- | --- |
| Lead preview | click → true; label → false; Tab reaches it with a ring; Space → true | yes | 0px | 150ms; 100ms | [hover](evidence/switch/interaction-pairs/lead-desktop-light-hover.webp), [toggled](evidence/switch/interaction-pairs/lead-desktop-light-toggled.webp), [focus](evidence/switch/interaction-pairs/lead-desktop-light-focus.webp) |
| Description | click → true; label → false; Tab reaches it with a ring; Space → true | yes | 0px | 150ms; 100ms | [hover](evidence/switch/interaction-pairs/description-desktop-light-hover.webp), [toggled](evidence/switch/interaction-pairs/description-desktop-light-toggled.webp), [focus](evidence/switch/interaction-pairs/description-desktop-light-focus.webp) |
| Choice Card | click → true; Tab reaches it with a ring; Space → false | yes | 0px | 150ms; 100ms | [hover](evidence/switch/interaction-pairs/choice-card-desktop-light-hover.webp), [toggled](evidence/switch/interaction-pairs/choice-card-desktop-light-toggled.webp), [focus](evidence/switch/interaction-pairs/choice-card-desktop-light-focus.webp) |
| Disabled | disabled click changes nothing | yes | n/a | none; none |  |
| Invalid | click → true; label → false; Tab reaches it with a ring; Space → true | yes | 0px | 150ms; 100ms | [hover](evidence/switch/interaction-pairs/invalid-desktop-light-hover.webp), [toggled](evidence/switch/interaction-pairs/invalid-desktop-light-toggled.webp), [focus](evidence/switch/interaction-pairs/invalid-desktop-light-focus.webp) |
| Size | click → true; label → false; Tab reaches it with a ring; Space → true | yes | 0px | 150ms; 100ms | [hover](evidence/switch/interaction-pairs/size-desktop-light-hover.webp), [toggled](evidence/switch/interaction-pairs/size-desktop-light-toggled.webp), [focus](evidence/switch/interaction-pairs/size-desktop-light-focus.webp) |
| RTL | click → true; label → false; Tab reaches it with a ring; Space → true | yes | 0px | 150ms; 100ms | [hover](evidence/switch/interaction-pairs/rtl-desktop-light-hover.webp), [toggled](evidence/switch/interaction-pairs/rtl-desktop-light-toggled.webp), [focus](evidence/switch/interaction-pairs/rtl-desktop-light-focus.webp) |
| With label | click → false; label → true; Tab reaches it with a ring; Space → false | RemixCN only | 0px | n/a; 100ms | [hover](evidence/switch/interaction-pairs/with-label-desktop-light-hover.webp), [toggled](evidence/switch/interaction-pairs/with-label-desktop-light-toggled.webp), [focus](evidence/switch/interaction-pairs/with-label-desktop-light-focus.webp) |
| Controlled | click → false; label → true; Tab reaches it with a ring; Space → false | RemixCN only | 0px | n/a; 100ms | [hover](evidence/switch/interaction-pairs/controlled-desktop-light-hover.webp), [toggled](evidence/switch/interaction-pairs/controlled-desktop-light-toggled.webp), [focus](evidence/switch/interaction-pairs/controlled-desktop-light-focus.webp) |

"Moved" is the largest shift on either site: of the example after any toggle step, and of a select's trigger or the page after any select step. The baseline run, against the public sites, missed the reference's separate labels, which name a hidden input beside the control, and ran no select, slider or text steps; the after-fix run does both.

# Label

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its buttons keep no hover look since [#1633](batches/1633/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the payment form's working fields (row 46).

**Its own batch.** RemixCN's Label page now shows the reference's demo as its lead, then Label in Field and RTL in the reference's order, with the same content (#247). The label itself matches: 14px, medium weight, the same gap and line height. This comparison ran after [#232](https://github.com/janhesters/remixcn/issues/232)'s shared styles landed in [PR #260](https://github.com/janhesters/remixcn/pull/260), which gave the inputs and selects the reference's corners. What still differed then came from those shared styles: the theme's colors, the inputs' shadow, the checkbox's corner, and the field's spacing, which R-1228 keeps on Vega's measures. Each is recorded for the post-merge sweep in [#410](https://github.com/janhesters/remixcn/issues/410).

*Settled since:* The language picker and the note about the translations are there since [#1517](https://github.com/janhesters/remixcn/issues/1517). [#1499](https://github.com/janhesters/remixcn/issues/1499) gave Field Nova's gaps ([measurements](evidence/field/1499/live.md)), so what this page leaves open with it is done.

## What the comparison found and what changed

Before the fix, the public pages were compared on 2 December 2026. After it, the reference was compared with the Pages build of this PR's commit, as `bun run build:site` writes it.

1. **Examples: fixed.** The reference's lead is a checkbox with its label. Its examples are Label in Field, the whole payment form of the Field page, and RTL. RemixCN had neither, and its lead used other text. RemixCN now shows the same lead and both examples in that order, with the same text. Label in Field is a client entry, since its month and year are Selects, as in the reference. RemixCN's own With input, Disabled and With textarea examples follow.
2. **Structure: the same where it matters.** The lead's and RTL's accessibility trees are identical, and Tab reaches the same nine controls of the payment form in the same order. The only tree difference in Label in Field is the reference's check icon, which RemixCN hides as decoration.
3. **RTL: differs for Remix.** The reference's RTL example has a language picker that switches between Arabic, Hebrew and English. RemixCN shows the Arabic version only: the picker belongs to shadcn's docs site, not to Label.
4. **Inputs, selects and the checkbox: pending, shared.** #260 gave RemixCN's inputs and selects the reference's 10px corner. In Label in Field, they keep Vega's `shadow-xs`, where the reference draws none, and the lead's and RTL's checkbox has an 8px corner against 4px, which #260's radius scale changed, as the Checkbox page explains. Both are recorded for [#410](https://github.com/janhesters/remixcn/issues/410). The checkboxes have the 4px corner since [#1500](checkbox.md#nova-comparison).
5. **Theme colors and font: shared**, as on the Checkbox page: the theme's colors, and Inter's stack, as R-1228 sets it, against the docs page's Geist.
6. **Field spacing: pending, shared.** The form's fields put 12px between their label and control in RemixCN and 8px in the reference. These are the Vega measures `registry/ui/field.tsx` keeps under R-1228, which takes Nova's radii but not its spacing (`SOURCES.md`), so they're recorded for [#410](https://github.com/janhesters/remixcn/issues/410).
7. **Scripted steps: the same, apart from one explained difference.** A click on the checkbox or on its label, and typing into the card name, leave the same state on both sites, in both themes and windows, and nothing moves. The checkbox fades over the theme's 100ms where the reference takes 150ms, as the Checkbox page explains. The month and year selects open on a click and on ArrowDown, close on Escape, choose with ArrowDown and Enter, and give focus back to the trigger on both sites, and neither the trigger nor the page moves at any step, in either theme or window. While the list is open, focus stays on RemixCN's trigger, which points at the highlighted month with `aria-activedescendant`, where Base UI moves focus into the list: that is Select's select-only combobox, as [Select's behavior map](../components/select.md) records.
8. **Payment form: differs for privacy.** RemixCN's Label in Field form takes its own submit, sends nothing, and shows "Nothing was sent. This example keeps the payment details on the page." It never repeats a card detail, so a docs preview can't echo or announce a card number or CVV. Its card fields have no name, as upstream's, so no submission carries them, also when the example's script never loads: neither a native submit nor the docs preview's fallback status names them.

## Capture inputs

| Input | Baseline | After the fix |
| --- | --- | --- |
| Captured | `2026-12-02T22:35:22.880Z` | `2026-12-03T21:42:08.499Z` |
| Reference | https://ui.shadcn.com/docs/components/base/label, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3` | https://ui.shadcn.com/docs/components/base/label, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/label/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | The Pages build of commit `6e344452fcb8859c29725e26671b2d9c14b85fe1`, from `bun run build:site` and `bun run preview:site` at http://localhost:4441/docs/components/label/ |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 | Chromium 156.0.8078.4, headless, Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 | The same |
| Themes | `prefers-color-scheme` light and dark, read back from each preview | The same |
| Motion | `prefers-reduced-motion: no-preference` | The same |
| Reproduce | `bun run parity:capture label`, then `node docs/component-parity/batches/247/interactions.ts --only label --evidence docs/component-parity/evidence --phase baseline` | `bun run parity:capture label --remixcn http://localhost:4441 --ref <commit>`, then the interactions script with `--remixcn http://localhost:4441 --ref <commit> --phase fix` |

The evidence is in [`evidence/label/`](evidence/label/): [`summary.md`](evidence/label/summary.md) and [`capture.json`](evidence/label/capture.json) after the fix, [`baseline/summary.md`](evidence/label/baseline/summary.md) and [`baseline/capture.json`](evidence/label/baseline/capture.json) before it, and [`interactions.json`](evidence/label/interactions.json) for the scripted steps of both. Each capture holds the computed radius, padding, type, colors, borders, shadows, icon size and gap of the root, field, control, indicator, icon, label and description, the rendered tags, roles, ARIA, `data-slot` and state attributes, the accessibility tree and the focus order.

## Example inventory

Screenshot pairs put the reference on the left and RemixCN on the right. "As shipped" is each page as it loads; "Toggled", "Hover" and "Focus" come from the scripted steps below.

| Reference | RemixCN | Before: 1280 light, 390 dark | After: 1280 light, 390 dark | After: toggled, hover, focus at 1280 light |
| --- | --- | --- | --- | --- |
| Lead preview | Lead preview | [desktop](evidence/label/baseline/pairs/lead-desktop-light-rest.webp), [mobile](evidence/label/baseline/pairs/lead-mobile-dark-rest.webp) | [desktop](evidence/label/pairs/lead-desktop-light-rest.webp), [mobile](evidence/label/pairs/lead-mobile-dark-rest.webp) | [toggled](evidence/label/interaction-pairs/lead-desktop-light-toggled.webp), [hover](evidence/label/interaction-pairs/lead-desktop-light-hover.webp), [focus](evidence/label/interaction-pairs/lead-desktop-light-focus.webp) |
| Label in Field | `LabelInField` | **Missing on RemixCN**; the reference alone: [desktop](evidence/label/baseline/pairs/label-in-field-desktop-light-rest.webp), [mobile](evidence/label/baseline/pairs/label-in-field-mobile-dark-rest.webp) | [desktop](evidence/label/pairs/label-in-field-desktop-light-rest.webp), [mobile](evidence/label/pairs/label-in-field-mobile-dark-rest.webp) | [toggled](evidence/label/interaction-pairs/label-in-field-desktop-light-toggled.webp), [hover](evidence/label/interaction-pairs/label-in-field-desktop-light-hover.webp) |
| RTL | `LabelRtl` | **Missing on RemixCN**; the reference alone: [desktop](evidence/label/baseline/pairs/rtl-desktop-light-rest.webp), [mobile](evidence/label/baseline/pairs/rtl-mobile-dark-rest.webp) | [desktop](evidence/label/pairs/rtl-desktop-light-rest.webp), [mobile](evidence/label/pairs/rtl-mobile-dark-rest.webp) | [toggled](evidence/label/interaction-pairs/rtl-desktop-light-toggled.webp), [hover](evidence/label/interaction-pairs/rtl-desktop-light-hover.webp), [focus](evidence/label/interaction-pairs/rtl-desktop-light-focus.webp) |
| None | `LabelWithInput` (RemixCN only) | [desktop](evidence/label/baseline/pairs/with-input-desktop-light-rest.webp), [mobile](evidence/label/baseline/pairs/with-input-mobile-dark-rest.webp) | [desktop](evidence/label/pairs/with-input-desktop-light-rest.webp), [mobile](evidence/label/pairs/with-input-mobile-dark-rest.webp) |  |
| None | `LabelDisabled` (RemixCN only) | [desktop](evidence/label/baseline/pairs/disabled-desktop-light-rest.webp), [mobile](evidence/label/baseline/pairs/disabled-mobile-dark-rest.webp) | [desktop](evidence/label/pairs/disabled-desktop-light-rest.webp), [mobile](evidence/label/pairs/disabled-mobile-dark-rest.webp) |  |
| None | `LabelWithTextarea` (RemixCN only) | [desktop](evidence/label/baseline/pairs/with-textarea-desktop-light-rest.webp), [mobile](evidence/label/baseline/pairs/with-textarea-mobile-dark-rest.webp) | [desktop](evidence/label/pairs/with-textarea-desktop-light-rest.webp), [mobile](evidence/label/pairs/with-textarea-mobile-dark-rest.webp) |  |

The other combinations are in [the summary](evidence/label/summary.md) and [the baseline summary](evidence/label/baseline/summary.md).

## Accessibility tree and focus order

At 1280 in light. "Focus by role" compares the Tab stops by role and name, since the reference renders a `span` with a role where RemixCN renders the native input; the tags differ in every example, so "same structure" never holds.

| Example | Same tree, before | Same tree, after | Same focus by role, before | Same focus by role, after |
| --- | --- | --- | --- | --- |
| Lead preview | no | yes | yes | yes |
| Label in Field | n/a | no | n/a | no |
| RTL | n/a | yes | n/a | yes |

## Scripted steps

`interactions.ts` loads each page fresh in each theme and window and runs each group of steps on the example's first enabled control of its kind, on both sites:

- **Toggles:** it hovers the checkbox, radio or switch, clicks it, clicks its own label when it has one outside it, reaches it with Tab from just before the example and presses Space, presses ArrowDown in a radio group, and force-clicks the first disabled one.
- **Selects:** for every select of the example in turn, such as a form's Month and Year, it opens it with a click, closes it with Escape, then opens it with ArrowDown and chooses the next option with ArrowDown and Enter, reading after each step how far the trigger and the page moved. A native select takes ArrowDown alone.
- **Sliders:** it focuses the first thumb and presses ArrowRight, ArrowLeft, PageUp, Home and End.
- **Text fields:** it clicks the first one and types.

It records the state after each step, the transitions that ran, how far the example and the page moved, and the focus ring. [`interactions.json`](evidence/label/interactions.json) holds both phases, `baseline` and `fix`. The fix phase ran on 2026-12-03 against the Pages build of commit `6e344452fcb8859c29725e26671b2d9c14b85fe1`.

"Same steps" compares every group that ran on either site, in all four combinations. A group that ran on one site only counts as a difference, and a failed run as pending. ArrowDown in a radio group counts the same when it focuses and checks the next radio on both sites, since the names may differ, as the findings above explain for choice cards named by their title. Each select counts the same when it opens, closes, chooses, gives focus back and moves or stays still the same way as the reference's select in the same place.

RemixCN at 1280 in light:

| Example | RemixCN, after each step | Same steps as the reference | Moved | Transitions: reference, RemixCN | Pairs |
| --- | --- | --- | --- | --- | --- |
| Lead preview | click → true; label → false; Tab reaches it with a ring; Space → true | yes | 0px | 150ms; 100ms | [hover](evidence/label/interaction-pairs/lead-desktop-light-hover.webp), [toggled](evidence/label/interaction-pairs/lead-desktop-light-toggled.webp), [focus](evidence/label/interaction-pairs/lead-desktop-light-focus.webp) |
| Label in Field | click → false; label → true; Tab reaches a text field or button first; Month: a click opens 13 options, Escape closes it with focus back on the trigger, ArrowDown opens it and Enter chooses “01” and closes it with focus back, and neither the trigger nor the page moves; Year: a click opens 7 options, Escape closes it with focus back on the trigger, ArrowDown opens it and Enter chooses “2024” and closes it with focus back, and neither the trigger nor the page moves; typing fills the first text field, which keeps focus | no: select: focus stays on the trigger while open | 0px | 150ms; 100ms | [hover](evidence/label/interaction-pairs/label-in-field-desktop-light-hover.webp), [toggled](evidence/label/interaction-pairs/label-in-field-desktop-light-toggled.webp), [select-1-open](evidence/label/interaction-pairs/label-in-field-desktop-light-select-1-open.webp), [select-1-chosen](evidence/label/interaction-pairs/label-in-field-desktop-light-select-1-chosen.webp), [select-2-open](evidence/label/interaction-pairs/label-in-field-desktop-light-select-2-open.webp), [select-2-chosen](evidence/label/interaction-pairs/label-in-field-desktop-light-select-2-chosen.webp) |
| RTL | click → true; label → false; Tab reaches it with a ring; Space → true | yes | 0px | 150ms; 100ms | [hover](evidence/label/interaction-pairs/rtl-desktop-light-hover.webp), [toggled](evidence/label/interaction-pairs/rtl-desktop-light-toggled.webp), [focus](evidence/label/interaction-pairs/rtl-desktop-light-focus.webp) |
| With input | typing fills the first text field, which keeps focus | RemixCN only | n/a | n/a; none |  |
| Disabled | nothing to script | RemixCN only | n/a | n/a; none |  |
| With textarea | typing fills the first text field, which keeps focus | RemixCN only | n/a | n/a; none |  |

"Moved" is the largest shift on either site: of the example after any toggle step, and of a select's trigger or the page after any select step. The baseline run, against the public sites, missed the reference's separate labels, which name a hidden input beside the control, and ran no select, slider or text steps; the after-fix run does both.

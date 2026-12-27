# Field

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its buttons keep no hover look since [#1633](batches/1633/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the payment form's working fields (row 46), labels and spoken error messages (rows 90 and 91), and native disabled controls.

**Its own batch.** RemixCN's Field page now shows the reference's payment form as its lead, then the reference's twelve examples in its order, with the same content (#247). This comparison ran after [#232](https://github.com/janhesters/remixcn/issues/232)'s shared styles landed in [PR #260](https://github.com/janhesters/remixcn/pull/260), which gave the inputs, selects and choice cards the reference's corners. Since then, [#1499](#nova-comparison) gave Field Nova's gaps and its Select example RemixCN's Select. The findings below are those of December 3, with a note where a later issue changed one. The rest differs on purpose, for Remix or accessibility.

*Settled since:* The language picker and the note about the translations are there since [#1517](https://github.com/janhesters/remixcn/issues/1517).

## What the comparison found and what changed

Before the fix, the public pages were compared on 2 December 2026. After it, the reference was compared with the Pages build of this PR's commit, as `bun run build:site` writes it.

1. **Examples: fixed.** The reference's lead is a payment form. Its examples are Input, Textarea, Select, Slider, Fieldset, Checkbox, Radio, Switch, Choice Card, Field Group, RTL and Responsive Layout. RemixCN's lead was its Inputs example, it had no Fieldset, Choice Card, Field Group or RTL example, and its examples were its own: more fields per example, with required, invalid and disabled states. RemixCN now shows the same lead and the same twelve examples in that order, with the same text. Its own Horizontal, Sign in, Invoice form and Recipients examples follow. Every earlier example keeps its link, such as `#example-native-selects`. The states the Field browser tests check moved into the Field fixture, `test/fixtures/field/states.tsx`, so the tests still cover them.
2. **Structure: the same where the parts match.** Input, Textarea, Fieldset, Radio, Switch and Responsive Layout have identical accessibility trees, and Tab reaches the same controls in the same order in every example. The payment forms differ only in the check icon, which RemixCN hides as decoration.
3. **Select: fixed by [#1499](#nova-comparison).** The reference's Select example is a Select popup, and so is RemixCN's since #1499. Before that, it differed: RemixCN's was a Native Select with the same label, placeholder, eight departments and description, so it worked before any script ran. Select shows a native select there too until its script runs, with the same name and description.
4. **Slider: differs for accessibility.** Both draw a range from 200 to 800 of 1,000 in steps of 10, and the description follows the thumbs. The reference's thumbs have no name; RemixCN's are "Minimum price" and "Maximum price", under the "Price Range" title. axe-core's `target-size` rule flags the two thumb inputs, which span the track and take no pointer; the Slider docs record this known exception (`docs/components/slider.md`).
5. **Field Group: differs for accessibility.** The reference titles each field set with a `label` that names nothing. RemixCN uses a legend styled as a label, so "Responses" and "Tasks" name their groups. So the capture's label weight, 500 against 400, compares different elements: the reference's first field label is that title, and RemixCN's is the first option's label.
6. **Choice Card: differs for accessibility.** The reference's radio takes its whole card as its name. RemixCN names it by the title and describes it with the description.
7. **RTL: differs for Remix.** The reference's RTL example has a language picker that switches between Arabic, Hebrew and English. RemixCN shows the Arabic version only: the picker belongs to shadcn's docs site, not to Field. Its month items show as the reference's do.
8. **Spacing: fixed by [#1499](#nova-comparison).** RemixCN's Field kept Vega's gaps, where the reference uses Nova's. RemixCN had 12px between a label and its control, 28px between fields, 24px between a field set's parts and 12px choice-card padding. The reference has 8px, 20px, 16px and 10px. Now both have the same. Choice cards pad 10px since [#1500](checkbox.md#nova-comparison).
9. **Inputs, textareas, selects and checkboxes: pending, shared.** #260 gave RemixCN's inputs, textareas and selects the reference's 10px corner and its choice cards their 10px corner. The inputs, textareas and selects keep Vega's `shadow-xs`, where the reference draws none, and the checkboxes have an 8px corner against 4px, which #260's radius scale changed, as the Checkbox page explains. Both are recorded for [#410](https://github.com/janhesters/remixcn/issues/410). The checkboxes have the 4px corner since [#1500](checkbox.md#nova-comparison).
10. **Theme colors and font: shared.** RemixCN's foreground, muted text and control borders are the theme's, with the darker borders kept for 3:1 contrast (WCAG 2.2 1.4.11), and its font is Inter's stack, as R-1228 sets it, against the docs page's Geist.
11. **Scripted steps: the same, apart from one explained difference.** Toggles, text fields and the slider leave the same state on both sites, in both themes and windows, and nothing moves. Checkbox and Switch fade over the theme's 100ms where the reference takes 150ms, as their pages explain; radios change at once on both. The month and year selects open on a click and on ArrowDown, close on Escape, choose with ArrowDown and Enter, and give focus back to the trigger on both sites, and neither the trigger nor the page moves at any step, in either theme or window. While the list is open, focus stays on RemixCN's trigger, which points at the highlighted month with `aria-activedescendant`, where Base UI moves focus into the list: that is Select's select-only combobox, as [Select's behavior map](../components/select.md) records.
12. **Slider's Page Up: fixed.** Page Up moved RemixCN's thumb by 100, a tenth of the range, as Slider's `largeStep` defaults, and the reference's by 10, Base UI's default. The example now sets `largeStep={10}`, as its range of 0 to 1,000 needs.
13. **Payment form: differs for privacy.** RemixCN's lead and RTL payment forms each takes its own submit, sends nothing, and shows "Nothing was sent. This example keeps the payment details on the page." It never repeats a card detail, so a docs preview can't echo or announce a card number or CVV. Its card fields have no name, as upstream's, so no submission carries them, also when the example's script never loads: neither a native submit nor the docs preview's fallback status names them.

## Capture inputs

| Input | Baseline | After the fix |
| --- | --- | --- |
| Captured | `2026-12-02T22:36:45.899Z` | `2026-12-03T21:42:41.545Z` |
| Reference | https://ui.shadcn.com/docs/components/base/field, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3` | https://ui.shadcn.com/docs/components/base/field, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/field/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | The Pages build of commit `6e344452fcb8859c29725e26671b2d9c14b85fe1`, from `bun run build:site` and `bun run preview:site` at http://localhost:4441/docs/components/field/ |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 | Chromium 156.0.8078.4, headless, Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 | The same |
| Themes | `prefers-color-scheme` light and dark, read back from each preview | The same |
| Motion | `prefers-reduced-motion: no-preference` | The same |
| Reproduce | `bun run parity:capture field`, then `node docs/component-parity/batches/247/interactions.ts --only field --evidence docs/component-parity/evidence --phase baseline` | `bun run parity:capture field --remixcn http://localhost:4441 --ref <commit>`, then the interactions script with `--remixcn http://localhost:4441 --ref <commit> --phase fix` |

The evidence is in [`evidence/field/`](evidence/field/): [`summary.md`](evidence/field/summary.md) and [`capture.json`](evidence/field/capture.json) after the fix, [`baseline/summary.md`](evidence/field/baseline/summary.md) and [`baseline/capture.json`](evidence/field/baseline/capture.json) before it, and [`interactions.json`](evidence/field/interactions.json) for the scripted steps of both. Each capture holds the computed radius, padding, type, colors, borders, shadows, icon size and gap of the root, field, control, indicator, icon, label and description, the rendered tags, roles, ARIA, `data-slot` and state attributes, the accessibility tree and the focus order.

## Nova comparison

[#1499](https://github.com/janhesters/remixcn/issues/1499) compared Field with shadcn's page again, before and after its fix.

| Input | Value |
| --- | --- |
| Captured | 2026-12-23 |
| Reference | https://ui.shadcn.com/docs/components/base/field, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova |
| RemixCN | Static builds of `240986e79`, before, and `e0795bee9`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1499/`](batches/1499/README.md) |

[`live.md`](evidence/field/1499/live.md) lists the gaps, presses, taps and keys, [`records.md`](evidence/field/1499/records.md) every recorded difference, and [the batch's page](batches/1499/README.md#the-measured-differences) gives the result of each.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| Forms | [picture](evidence/field/1499/pairs/forms-desktop-light.webp) | [picture](evidence/field/1499/pairs/forms-desktop-dark.webp) | [picture](evidence/field/1499/pairs/forms-mobile-light.webp) | [picture](evidence/field/1499/pairs/forms-mobile-dark.webp) |
| Controls | [picture](evidence/field/1499/pairs/controls-desktop-light.webp) | [picture](evidence/field/1499/pairs/controls-desktop-dark.webp) | [picture](evidence/field/1499/pairs/controls-mobile-light.webp) | [picture](evidence/field/1499/pairs/controls-mobile-dark.webp) |
| Focused, open and chosen | [picture](evidence/field/1499/pairs/states-desktop-light.webp) | [picture](evidence/field/1499/pairs/states-desktop-dark.webp) | [picture](evidence/field/1499/pairs/states-mobile-light.webp) | [picture](evidence/field/1499/pairs/states-mobile-dark.webp) |

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 27 | Field, field group and field set: gap | 8px, 20px and 16px | 12px, 28px and 24px | 8px, 20px and 16px |
| 27 | Field content: gap | 2px | 4px | 2px |
| 27 | Choice card, at 1280 and 390 | 320×65px and 260×86px, padded 10px | 320×66.25px and 260×87.25px, padded 10px | 320×65px and 260×86px, padded 10px |
| 49 | Select example | Select, 320×32px | Native Select, 262×32px | Select, 320×32px |
| 153 | Radio: presses between two plans that choose the farther one | 4 of 22 | 0 of 22 | 0 of 22 |
| 23 | Description's link: room a press reaches | 91×18.5px | 93×17.5px | 93×21.5px |

What still differs, all kept: two radios share the gap between them, so a press chooses the nearer plan, where shadcn's later one wins ([`radios.md`](evidence/field/1499/radios.md), kept by [#1500](radio-group.md#nova-comparison)). Focus shows as an outline (row 5), and the fonts and the docs' text colors are the theme's (rows 8 and 9). Field Group's titles are legends that name their group, its disabled checkbox is a native one and takes no focus, and Responsive Layout's input takes half its row.

## Example inventory

Screenshot pairs put the reference on the left and RemixCN on the right. "As shipped" is each page as it loads; "Toggled", "Hover" and "Focus" come from the scripted steps below.

| Reference | RemixCN | Before: 1280 light, 390 dark | After: 1280 light, 390 dark | After: toggled, hover, focus at 1280 light |
| --- | --- | --- | --- | --- |
| Lead preview | Lead preview | [desktop](evidence/field/baseline/pairs/lead-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/lead-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/lead-desktop-light-rest.webp), [mobile](evidence/field/pairs/lead-mobile-dark-rest.webp) | [toggled](evidence/field/interaction-pairs/lead-desktop-light-toggled.webp), [hover](evidence/field/interaction-pairs/lead-desktop-light-hover.webp) |
| Input | `FieldInputs` | [desktop](evidence/field/baseline/pairs/input-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/input-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/input-desktop-light-rest.webp), [mobile](evidence/field/pairs/input-mobile-dark-rest.webp) |  |
| Textarea | `FieldTextareas` | [desktop](evidence/field/baseline/pairs/textarea-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/textarea-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/textarea-desktop-light-rest.webp), [mobile](evidence/field/pairs/textarea-mobile-dark-rest.webp) |  |
| Select | `FieldNativeSelects`, `FieldSelect` since #1499 | [desktop](evidence/field/baseline/pairs/select-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/select-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/select-desktop-light-rest.webp), [mobile](evidence/field/pairs/select-mobile-dark-rest.webp) |  |
| Slider | `FieldSliders` | [desktop](evidence/field/baseline/pairs/slider-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/slider-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/slider-desktop-light-rest.webp), [mobile](evidence/field/pairs/slider-mobile-dark-rest.webp) |  |
| Fieldset | `FieldFieldset` | **Missing on RemixCN**; the reference alone: [desktop](evidence/field/baseline/pairs/fieldset-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/fieldset-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/fieldset-desktop-light-rest.webp), [mobile](evidence/field/pairs/fieldset-mobile-dark-rest.webp) |  |
| Checkbox | `FieldCheckboxes` | [desktop](evidence/field/baseline/pairs/checkbox-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/checkbox-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/checkbox-desktop-light-rest.webp), [mobile](evidence/field/pairs/checkbox-mobile-dark-rest.webp) | [toggled](evidence/field/interaction-pairs/checkbox-desktop-light-toggled.webp), [hover](evidence/field/interaction-pairs/checkbox-desktop-light-hover.webp), [focus](evidence/field/interaction-pairs/checkbox-desktop-light-focus.webp) |
| Radio | `FieldRadios` | [desktop](evidence/field/baseline/pairs/radio-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/radio-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/radio-desktop-light-rest.webp), [mobile](evidence/field/pairs/radio-mobile-dark-rest.webp) | [toggled](evidence/field/interaction-pairs/radio-desktop-light-toggled.webp), [hover](evidence/field/interaction-pairs/radio-desktop-light-hover.webp), [focus](evidence/field/interaction-pairs/radio-desktop-light-focus.webp) |
| Switch | `FieldSwitches` | [desktop](evidence/field/baseline/pairs/switch-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/switch-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/switch-desktop-light-rest.webp), [mobile](evidence/field/pairs/switch-mobile-dark-rest.webp) | [toggled](evidence/field/interaction-pairs/switch-desktop-light-toggled.webp), [hover](evidence/field/interaction-pairs/switch-desktop-light-hover.webp), [focus](evidence/field/interaction-pairs/switch-desktop-light-focus.webp) |
| Choice Card | `FieldChoiceCard` | **Missing on RemixCN**; the reference alone: [desktop](evidence/field/baseline/pairs/choice-card-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/choice-card-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/choice-card-desktop-light-rest.webp), [mobile](evidence/field/pairs/choice-card-mobile-dark-rest.webp) | [toggled](evidence/field/interaction-pairs/choice-card-desktop-light-toggled.webp), [hover](evidence/field/interaction-pairs/choice-card-desktop-light-hover.webp), [focus](evidence/field/interaction-pairs/choice-card-desktop-light-focus.webp) |
| Field Group | `FieldGroupExample` | **Missing on RemixCN**; the reference alone: [desktop](evidence/field/baseline/pairs/field-group-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/field-group-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/field-group-desktop-light-rest.webp), [mobile](evidence/field/pairs/field-group-mobile-dark-rest.webp) | [toggled](evidence/field/interaction-pairs/field-group-desktop-light-toggled.webp), [hover](evidence/field/interaction-pairs/field-group-desktop-light-hover.webp) |
| RTL | `FieldRtl` | **Missing on RemixCN**; the reference alone: [desktop](evidence/field/baseline/pairs/rtl-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/rtl-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/rtl-desktop-light-rest.webp), [mobile](evidence/field/pairs/rtl-mobile-dark-rest.webp) | [toggled](evidence/field/interaction-pairs/rtl-desktop-light-toggled.webp), [hover](evidence/field/interaction-pairs/rtl-desktop-light-hover.webp) |
| Responsive Layout | `FieldResponsive` | [desktop](evidence/field/baseline/pairs/responsive-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/responsive-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/responsive-desktop-light-rest.webp), [mobile](evidence/field/pairs/responsive-mobile-dark-rest.webp) |  |
| None | `FieldHorizontal` (RemixCN only) | [desktop](evidence/field/baseline/pairs/horizontal-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/horizontal-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/horizontal-desktop-light-rest.webp), [mobile](evidence/field/pairs/horizontal-mobile-dark-rest.webp) | [toggled](evidence/field/interaction-pairs/horizontal-desktop-light-toggled.webp), [hover](evidence/field/interaction-pairs/horizontal-desktop-light-hover.webp) |
| None | `FieldSignIn` (RemixCN only) | [desktop](evidence/field/baseline/pairs/sign-in-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/sign-in-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/sign-in-desktop-light-rest.webp), [mobile](evidence/field/pairs/sign-in-mobile-dark-rest.webp) |  |
| None | `FieldInvoiceForm` (RemixCN only) | [desktop](evidence/field/baseline/pairs/invoice-form-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/invoice-form-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/invoice-form-desktop-light-rest.webp), [mobile](evidence/field/pairs/invoice-form-mobile-dark-rest.webp) |  |
| None | `FieldRecipients` (RemixCN only) | [desktop](evidence/field/baseline/pairs/recipients-desktop-light-rest.webp), [mobile](evidence/field/baseline/pairs/recipients-mobile-dark-rest.webp) | [desktop](evidence/field/pairs/recipients-desktop-light-rest.webp), [mobile](evidence/field/pairs/recipients-mobile-dark-rest.webp) |  |

The other combinations are in [the summary](evidence/field/summary.md) and [the baseline summary](evidence/field/baseline/summary.md).

## Accessibility tree and focus order

At 1280 in light. "Focus by role" compares the Tab stops by role and name, since the reference renders a `span` with a role where RemixCN renders the native input; the tags differ in every example, so "same structure" never holds.

| Example | Same tree, before | Same tree, after | Same focus by role, before | Same focus by role, after |
| --- | --- | --- | --- | --- |
| Lead preview | no | no | no | no |
| Input | no | yes | no | yes |
| Textarea | no | yes | no | yes |
| Select | no | no | no | no |
| Slider | no | no | no | no |
| Fieldset | n/a | yes | n/a | yes |
| Checkbox | no | no | no | yes |
| Radio | no | yes | no | yes |
| Switch | no | yes | no | yes |
| Choice Card | n/a | no | n/a | yes |
| Field Group | n/a | no | n/a | yes |
| RTL | n/a | no | n/a | no |
| Responsive Layout | no | yes | no | yes |

## Scripted steps

`interactions.ts` loads each page fresh in each theme and window and runs each group of steps on the example's first enabled control of its kind, on both sites:

- **Toggles:** it hovers the checkbox, radio or switch, clicks it, clicks its own label when it has one outside it, reaches it with Tab from just before the example and presses Space, presses ArrowDown in a radio group, and force-clicks the first disabled one.
- **Selects:** for every select of the example in turn, such as a form's Month and Year, it opens it with a click, closes it with Escape, then opens it with ArrowDown and chooses the next option with ArrowDown and Enter, reading after each step how far the trigger and the page moved. A native select takes ArrowDown alone.
- **Sliders:** it focuses the first thumb and presses ArrowRight, ArrowLeft, PageUp, Home and End.
- **Text fields:** it clicks the first one and types.

It records the state after each step, the transitions that ran, how far the example and the page moved, and the focus ring. [`interactions.json`](evidence/field/interactions.json) holds both phases, `baseline` and `fix`. The fix phase ran on 2026-12-03 against the Pages build of commit `6e344452fcb8859c29725e26671b2d9c14b85fe1`.

"Same steps" compares every group that ran on either site, in all four combinations. A group that ran on one site only counts as a difference, and a failed run as pending. ArrowDown in a radio group counts the same when it focuses and checks the next radio on both sites, since the names may differ, as the findings above explain for choice cards named by their title. Each select counts the same when it opens, closes, chooses, gives focus back and moves or stays still the same way as the reference's select in the same place.

RemixCN at 1280 in light:

| Example | RemixCN, after each step | Same steps as the reference | Moved | Transitions: reference, RemixCN | Pairs |
| --- | --- | --- | --- | --- | --- |
| Lead preview | click → false; label → true; Tab reaches a text field or button first; Month: a click opens 13 options, Escape closes it with focus back on the trigger, ArrowDown opens it and Enter chooses “01” and closes it with focus back, and neither the trigger nor the page moves; Year: a click opens 7 options, Escape closes it with focus back on the trigger, ArrowDown opens it and Enter chooses “2024” and closes it with focus back, and neither the trigger nor the page moves; typing fills the first text field, which keeps focus | no: select: focus stays on the trigger while open | 0px | 150ms; 100ms | [hover](evidence/field/interaction-pairs/lead-desktop-light-hover.webp), [toggled](evidence/field/interaction-pairs/lead-desktop-light-toggled.webp), [select-1-open](evidence/field/interaction-pairs/lead-desktop-light-select-1-open.webp), [select-1-chosen](evidence/field/interaction-pairs/lead-desktop-light-select-1-chosen.webp), [select-2-open](evidence/field/interaction-pairs/lead-desktop-light-select-2-open.webp), [select-2-chosen](evidence/field/interaction-pairs/lead-desktop-light-select-2-chosen.webp) |
| Input | typing fills the first text field, which keeps focus | yes | n/a | none; none |  |
| Textarea | typing fills the first text field, which keeps focus | yes | n/a | none; none |  |
| Select | Department, a native select: ArrowDown shows “Engineering” | no: select: popup against native select | 0px | none; none | [select-1-open](evidence/field/interaction-pairs/select-desktop-light-select-1-open.webp), [select-1-chosen](evidence/field/interaction-pairs/select-desktop-light-select-1-chosen.webp) |
| Slider | slider: 200, then ArrowRight 210, ArrowLeft 200, PageUp 210, Home 0, End 800 | yes | n/a | none; none | [slider-focus](evidence/field/interaction-pairs/slider-desktop-light-slider-focus.webp) |
| Fieldset | typing fills the first text field, which keeps focus | yes | n/a | none; none |  |
| Checkbox | click → true; label → false; Tab reaches it with a ring; Space → true | yes | 0px | 150ms; 100ms | [hover](evidence/field/interaction-pairs/checkbox-desktop-light-hover.webp), [toggled](evidence/field/interaction-pairs/checkbox-desktop-light-toggled.webp), [focus](evidence/field/interaction-pairs/checkbox-desktop-light-focus.webp) |
| Radio | click → true; label → true; Tab reaches it with a ring; Space → true; ArrowDown → Yearly ($99.99/year) focused and checked | yes | 0px | none; none | [hover](evidence/field/interaction-pairs/radio-desktop-light-hover.webp), [toggled](evidence/field/interaction-pairs/radio-desktop-light-toggled.webp), [focus](evidence/field/interaction-pairs/radio-desktop-light-focus.webp) |
| Switch | click → true; label → false; Tab reaches it with a ring; Space → true | yes | 0px | 150ms; 100ms | [hover](evidence/field/interaction-pairs/switch-desktop-light-hover.webp), [toggled](evidence/field/interaction-pairs/switch-desktop-light-toggled.webp), [focus](evidence/field/interaction-pairs/switch-desktop-light-focus.webp) |
| Choice Card | click → true; Tab reaches it with a ring; Space → true; ArrowDown → Virtual Machine focused and checked | yes | 0px | none; none | [hover](evidence/field/interaction-pairs/choice-card-desktop-light-hover.webp), [toggled](evidence/field/interaction-pairs/choice-card-desktop-light-toggled.webp), [focus](evidence/field/interaction-pairs/choice-card-desktop-light-focus.webp) |
| Field Group | click → true; label → false; Tab reaches a text field or button first; disabled click changes nothing | yes | 0px | 150ms; 100ms | [hover](evidence/field/interaction-pairs/field-group-desktop-light-hover.webp), [toggled](evidence/field/interaction-pairs/field-group-desktop-light-toggled.webp) |
| RTL | click → false; label → true; Tab reaches a text field or button first; الشهر: a click opens 13 options, Escape closes it with focus back on the trigger, ArrowDown opens it and Enter chooses “٠١” and closes it with focus back, and neither the trigger nor the page moves; السنة: a click opens 7 options, Escape closes it with focus back on the trigger, ArrowDown opens it and Enter chooses “2024” and closes it with focus back, and neither the trigger nor the page moves; typing fills the first text field, which keeps focus | no: select: focus stays on the trigger while open | 0px | 150ms; 100ms | [hover](evidence/field/interaction-pairs/rtl-desktop-light-hover.webp), [toggled](evidence/field/interaction-pairs/rtl-desktop-light-toggled.webp), [select-1-open](evidence/field/interaction-pairs/rtl-desktop-light-select-1-open.webp), [select-1-chosen](evidence/field/interaction-pairs/rtl-desktop-light-select-1-chosen.webp), [select-2-open](evidence/field/interaction-pairs/rtl-desktop-light-select-2-open.webp), [select-2-chosen](evidence/field/interaction-pairs/rtl-desktop-light-select-2-chosen.webp) |
| Responsive Layout | typing fills the first text field, which keeps focus | yes | n/a | none; none |  |
| Horizontal | click → true; label → false; Tab reaches a text field or button first; Country, a native select: ArrowDown shows “Austria”; typing fills the first text field, which keeps focus | RemixCN only | 0px | n/a; 100ms | [hover](evidence/field/interaction-pairs/horizontal-desktop-light-hover.webp), [toggled](evidence/field/interaction-pairs/horizontal-desktop-light-toggled.webp) |
| Sign in | typing fills the first text field, which keeps focus | RemixCN only | n/a | n/a; none |  |
| Invoice form | Currency, a native select: ArrowDown shows “EUR”; typing fills the first text field, which keeps focus | RemixCN only | 0px | n/a; none |  |
| Recipients | typing fills the first text field, which keeps focus | RemixCN only | n/a | n/a; none |  |

"Moved" is the largest shift on either site: of the example after any toggle step, and of a select's trigger or the page after any select step. The baseline run, against the public sites, missed the reference's separate labels, which name a hidden input beside the control, and ran no select, slider or text steps; the after-fix run does both.

# Checkbox

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: native inputs, which a disabled control takes out of the Tab order, and spoken error messages (rows 48 and 90).

**Its own batch.** RemixCN's Checkbox page now shows the reference's demo as its lead, then the reference's seven examples in its order, with the same content (#247). The control matches the reference's Nova look: no shadow, 16px, the same check icon and fill. This comparison ran after [#232](https://github.com/janhesters/remixcn/issues/232)'s shared styles landed in [PR #260](https://github.com/janhesters/remixcn/pull/260). What still differed then came from those shared styles: the box's corner, which #260's radius scale changed, the theme's colors, the invalid ring, and the field's spacing, which R-1228 keeps on Vega's measures. Each is recorded for the post-merge sweep in [#410](https://github.com/janhesters/remixcn/issues/410). The rest differs on purpose, for Remix or accessibility.

*Settled since:* [#1499](https://github.com/janhesters/remixcn/issues/1499) gave Field Nova's gaps ([measurements](evidence/field/1499/live.md)), so what this page leaves open with it is done.

**Colors since then:** [#1481](https://github.com/janhesters/remixcn/issues/1481) gave the checkbox shadcn's default colors, and the former, stronger ones to readers who ask for more contrast. [`colors.md`](colors.md) has the comparison, and replaces this page's findings about the darker border and muted text.

**Press area, corner and choice cards since then:** [#1500](#nova-comparison) gave the checkbox shadcn's press area, its 4px corner, the default cursor while disabled and the primary border while checked and invalid, and choice cards their 10px padding. It replaces this page's findings about them.

## What the comparison found and what changed

Before the fix, the public pages were compared on 2 December 2026. After it, the reference was compared with the Pages build of this PR's commit, as `bun run build:site` writes it.

1. **Examples: fixed.** The reference's lead is a demo with four checkboxes: plain, described, disabled and a choice card. Its examples are Invalid State, Basic, Description, Disabled, Group, Table and RTL. RemixCN's lead was Basic, it had no RTL example, and its examples showed other text and other parts. RemixCN now shows the same demo as its lead and the same seven examples in that order, with the same text. Its own With title example follows them. Every earlier example keeps its link, such as `#example-select-all`.
2. **Shadow: fixed.** RemixCN drew the box with `shadow-xs`, as shadcn's Vega style does. The reference uses Nova, which draws none. RemixCN now draws none (`box-shadow: none` on both sites, in every example).
3. **Native input: differs for Remix.** The reference renders a `span` with `role="checkbox"` beside a hidden input. RemixCN renders the native input, so labels, Space, forms, reset and validation work before any script runs. The accessibility tree is the same where the examples match: Basic and Disabled have identical trees. Tab reaches the same checkboxes in the same order in every example; only the tag differs.
4. **Decorative icon: differs for accessibility.** The reference's checked box exposes its check icon as an image. RemixCN hides it (`aria-hidden="true"`), since the checked state already says it. This is the only tree difference in Description and Group.
5. **Choice card name: differs for accessibility.** The reference's choice-card checkbox takes its whole card as its name, title and description run together. RemixCN names it by the title and points `aria-describedby` at the description, so a screen reader reads the name, then the description. Without that, axe-core's `label` rule fails on the control inside the card.
6. **Invalid message: differs for accessibility.** The reference's Invalid State marks the field red and shows no message. RemixCN does the same and adds a `FieldError` alert, "Accept the terms to continue.", so the state doesn't rest on color alone.
7. **Table: differs for accessibility.** The reference's row checkboxes have no name, and its header box stays unchecked while one row is checked. RemixCN names each box, such as "Select Sarah Chen" and "Select all", and marks the header box mixed while some rows are checked.
8. **Invalid ring: pending, shared.** The reference draws a 3px ring in the destructive color, at 20% in light and 40% in dark, around an invalid box at rest. RemixCN's `invalidState` in `registry/lib/styles.ts` colors the border only. That helper belongs to the shared styles, so the difference is recorded for [#410](https://github.com/janhesters/remixcn/issues/410).
9. **Theme colors and font: shared.** RemixCN's foreground is `rgb(10, 10, 10)` where the reference's is `rgb(0, 0, 0)`, and its muted text `rgb(110, 111, 111)` against `rgb(115, 115, 115)`. The box border is `rgb(134, 134, 134)` in light and `rgb(115, 115, 115)` in dark against the reference's `rgb(229, 229, 229)` and 15% white. RemixCN keeps the darker border on purpose: it gives the unchecked box 3:1 contrast against the page (WCAG 2.2 1.4.11), which the reference's doesn't. The font is Inter's stack, as R-1228 sets it, against the docs page's Geist, and the preview's text is 16px against the docs page's 15px.
10. **Field spacing: pending, shared.** A horizontal field puts 12px between the box and its label in RemixCN and 8px in the reference, a field group 28px against 20px between fields, and a choice card 12px padding against 10px. #260 gave the choice card Nova's 10px corner, so the corners now match. The gaps are the Vega measures `registry/ui/field.tsx` keeps under R-1228, which takes Nova's radii but not its spacing (`SOURCES.md`), so they're recorded for [#410](https://github.com/janhesters/remixcn/issues/410).
11. **Corner: pending, shared.** The box's corner is 8px in RemixCN and 4px in the reference. Both were 4px before #260. Checkbox reads `--radius-md`, which #260's radius scale, after shadcn's, makes 8px, so the change comes from the shared styles and is recorded for [#410](https://github.com/janhesters/remixcn/issues/410). The Label and Field pages show the same box.
12. **Focus ring: differs for accessibility.** The reference draws a 3px ring at 50% with a box shadow. RemixCN draws a 2px outline in `--ring`, which stays visible in forced colors, as the contributor guide decides.
13. **Transitions: shared.** Both sites fade the box's background and border colors when it toggles, without moving anything: the preview and the page didn't move in any step. The reference's take 150ms and RemixCN's take the theme's `--duration-fast`, 100ms, and 0s with reduced motion. The theme's motion tokens set that duration, not Checkbox.

## Nova comparison

[#1500](https://github.com/janhesters/remixcn/issues/1500) compared Checkbox with shadcn's Nova style, the style RemixCN installs, before and after its fix ([PR #1529](https://github.com/janhesters/remixcn/pull/1529)). The other sections date from the first batch.

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T08:44:36.577Z` |
| Reference | https://ui.shadcn.com/preview/base/checkbox-example?preset=b0, and the same for `radio-group` and `switch`, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova. The examples, presses and other pages come from shadcn's docs |
| RemixCN | Static builds of `ac6133cc5`, before, and `dfaaef289`, after, which a rebase made `08f6f2513` |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1500/`](batches/1500/README.md) |

[`summary.md`](evidence/controls/1500/summary.md) lists every value that changed or still differs, and [`controls.json`](evidence/controls/1500/controls.json) every reading. Each picture shows the reference, before and after side by side at one scale.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest | [picture](evidence/controls/1500/pairs/checkbox-rest-desktop-light.webp) | [picture](evidence/controls/1500/pairs/checkbox-rest-desktop-dark.webp) | [picture](evidence/controls/1500/pairs/checkbox-rest-mobile-light.webp) | [picture](evidence/controls/1500/pairs/checkbox-rest-mobile-dark.webp) |
| With keyboard focus | [picture](evidence/controls/1500/pairs/checkbox-focus-desktop-light.webp) | [picture](evidence/controls/1500/pairs/checkbox-focus-desktop-dark.webp) | [picture](evidence/controls/1500/pairs/checkbox-focus-mobile-light.webp) | [picture](evidence/controls/1500/pairs/checkbox-focus-mobile-dark.webp) |
| The docs page's examples | [picture](evidence/controls/1500/pairs/checkbox-docs-examples-desktop-light.webp) | [picture](evidence/controls/1500/pairs/checkbox-docs-examples-desktop-dark.webp) | [picture](evidence/controls/1500/pairs/checkbox-docs-examples-mobile-light.webp) | [picture](evidence/controls/1500/pairs/checkbox-docs-examples-mobile-dark.webp) |

### What changed

Every value reads the same at both sizes. Row numbers are those of the [earlier decisions](prior-decisions.md#decisions).

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 153 | Area that takes a press, in Chromium | 1,209px² | 241px² | 1,209px² |
| 153 | How far it reaches past the box, by style | 11px to each side, 7px above and below | 0 | 11px to each side, 7px above and below |
| 28 | Corner | 4px | 8px, which draws a circle | 4px |
| 11 | Border of a checked, invalid box, in light | Primary, `rgb(23, 23, 23)` | Red, `rgb(231, 0, 11)` | Primary, `rgb(23, 23, 23)` |
| 15 | Cursor over a disabled box | Default | Not allowed | Default |
| 27 | A choice card's padding | 10px | 12px | 10px |
| 27 | The box's place in its card | 12px down, 11px in | 14px down, 13px in | 12px down, 11px in |

The size stays 16px. At rest, an unchecked, checked, invalid, and checked and invalid box paint every pixel as Nova's do.

### Pointer, keyboard and touch

The area is the input's own `::before`, so it works without JavaScript and moves nothing.

- With its label hidden, so only its own area can answer, a click and a tap in the middle and a pixel inside each side of the area change the box, 5 of 5, as on shadcn's page. Before, 1 of 5 clicks and 3 of 5 taps did. A press on its label changes it too.
- A table's box has no visible label. It takes 4 of 5 clicks and taps, as shadcn's does, since the cell cuts the area at one side. Before, it took 1 click and 2 taps.
- Between two rows of the Group example, the upper box takes 7 of the 15 pixels and the lower one 8, by click, as in Nova. In the table, 6 pixels in the middle belong to neither. Every tap there changes the nearer box. No press changes both, or another one.
- A click past the area changes nothing, apart from one on the label. Chromium moves a tap that misses to a target close by, on all three.
- A disabled box takes no press anywhere, and Space changes a focused one.
- No two areas overlap, and the area covers no other button, link, field, label or control on any page [row 153](prior-decisions.md#decisions) names: Checkbox, Data Table, Drawer, Field, Label, Questionnaire, Radio Group, Select, Sidebar and Switch, also in the popups their examples open. No page scrolls sideways for it.
- On the home page, a box stands between a radio and a switch without visible labels, 12px apart. Each takes the 6 pixels on its side, by click and by tap. On shadcn's home page, whose gaps there are 8px, the later control takes all 8.
- In forced colors, where the system draws the box, the area stays.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| A disabled box on its own is dimmed, against not at all | shadcn dims it only inside a Field, as its page shows it, where both look the same. On its own, shadcn's looks enabled | Kept |
| Focus shows as a 2px outline, against a 3px ring | Forced colors keep outlines and drop shadows, and shadcn's focused control has no ring there (row 5) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| An invalid example shows its error in text, and a choice card's control takes its title as its name | A state can't rest on color alone, and a short name reads better (row 90) | Kept |
| Field's gap is 12px against 8px, a field group's 28px against 20px, and a card is 1px taller | Field sets them | [#1499](https://github.com/janhesters/remixcn/issues/1499) |
| Colors and font of shadcn's docs page | Its own theme and Geist (rows 8 and 9) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |

### The recorded catalog comparison

[Its record of the page](https://github.com/janhesters/remixcn/blob/72e95aaac3b8eda950bf144e5420bd6a1eced89c/docs/component-parity/styles/checkbox.json) ([#1476](https://github.com/janhesters/remixcn/issues/1476)) names each difference by its state, part and property.

| Measured difference | Disposition |
| --- | --- |
| `rest` / `control`, `checked`, `disabled` / `border-radius` | Fixed here |
| `rest` / `card` / `height` | 66.25px against 65px, from 70.25px before. The rest is Field's text, [#1499](https://github.com/janhesters/remixcn/issues/1499) |
| `rest` / `root`, `field` / `gap`, `height` | Field's gaps, [#1499](https://github.com/janhesters/remixcn/issues/1499) |
| `rest` / `border-color`, `background-color` of the unchecked, disabled control | Fixed in [#1481](colors.md) and equal in this capture |
| `focus` / `control`, `checked` / `border-color` | Fixed in [#1487](states.md) and equal in this capture |
| `rest` / `mark` / `background-color` | RemixCN paints the check as a mask in the input's `::after`. The pixels are the same |
| `focus` / `box-shadow`, `outline` | Row 5, [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Every `font-family` and `font-size`, and the primary fills and borders `rgb(23, 23, 23)` against black | shadcn's docs page has its own font, text size and theme (rows 8 and 9). In Nova the colors are equal |

## Capture inputs

| Input | Baseline | After the fix |
| --- | --- | --- |
| Captured | `2026-12-02T22:35:20.527Z` | `2026-12-03T21:39:57.879Z` |
| Reference | https://ui.shadcn.com/docs/components/base/checkbox, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3` | https://ui.shadcn.com/docs/components/base/checkbox, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/checkbox/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | The Pages build of commit `6e344452fcb8859c29725e26671b2d9c14b85fe1`, from `bun run build:site` and `bun run preview:site` at http://localhost:4441/docs/components/checkbox/ |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 | Chromium 156.0.8078.4, headless, Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 | The same |
| Themes | `prefers-color-scheme` light and dark, read back from each preview | The same |
| Motion | `prefers-reduced-motion: no-preference` | The same |
| Reproduce | `bun run parity:capture checkbox`, then `node docs/component-parity/batches/247/interactions.ts --only checkbox --evidence docs/component-parity/evidence --phase baseline` | `bun run parity:capture checkbox --remixcn http://localhost:4441 --ref <commit>`, then the interactions script with `--remixcn http://localhost:4441 --ref <commit> --phase fix` |

The evidence is in [`evidence/checkbox/`](evidence/checkbox/): [`summary.md`](evidence/checkbox/summary.md) and [`capture.json`](evidence/checkbox/capture.json) after the fix, [`baseline/summary.md`](evidence/checkbox/baseline/summary.md) and [`baseline/capture.json`](evidence/checkbox/baseline/capture.json) before it, and [`interactions.json`](evidence/checkbox/interactions.json) for the scripted steps of both. Each capture holds the computed radius, padding, type, colors, borders, shadows, icon size and gap of the root, field, control, indicator, icon, label and description, the rendered tags, roles, ARIA, `data-slot` and state attributes, the accessibility tree and the focus order.

## Example inventory

Screenshot pairs put the reference on the left and RemixCN on the right. "As shipped" is each page as it loads; "Toggled", "Hover" and "Focus" come from the scripted steps below.

| Reference | RemixCN | Before: 1280 light, 390 dark | After: 1280 light, 390 dark | After: toggled, hover, focus at 1280 light |
| --- | --- | --- | --- | --- |
| Lead preview | Lead preview | [desktop](evidence/checkbox/baseline/pairs/lead-desktop-light-rest.webp), [mobile](evidence/checkbox/baseline/pairs/lead-mobile-dark-rest.webp) | [desktop](evidence/checkbox/pairs/lead-desktop-light-rest.webp), [mobile](evidence/checkbox/pairs/lead-mobile-dark-rest.webp) | [toggled](evidence/checkbox/interaction-pairs/lead-desktop-light-toggled.webp), [hover](evidence/checkbox/interaction-pairs/lead-desktop-light-hover.webp), [focus](evidence/checkbox/interaction-pairs/lead-desktop-light-focus.webp) |
| Invalid State | `CheckboxInvalid` | [desktop](evidence/checkbox/baseline/pairs/invalid-desktop-light-rest.webp), [mobile](evidence/checkbox/baseline/pairs/invalid-mobile-dark-rest.webp) | [desktop](evidence/checkbox/pairs/invalid-desktop-light-rest.webp), [mobile](evidence/checkbox/pairs/invalid-mobile-dark-rest.webp) | [toggled](evidence/checkbox/interaction-pairs/invalid-desktop-light-toggled.webp), [hover](evidence/checkbox/interaction-pairs/invalid-desktop-light-hover.webp), [focus](evidence/checkbox/interaction-pairs/invalid-desktop-light-focus.webp) |
| Basic | `CheckboxBasic` | [desktop](evidence/checkbox/baseline/pairs/basic-desktop-light-rest.webp), [mobile](evidence/checkbox/baseline/pairs/basic-mobile-dark-rest.webp) | [desktop](evidence/checkbox/pairs/basic-desktop-light-rest.webp), [mobile](evidence/checkbox/pairs/basic-mobile-dark-rest.webp) | [toggled](evidence/checkbox/interaction-pairs/basic-desktop-light-toggled.webp), [hover](evidence/checkbox/interaction-pairs/basic-desktop-light-hover.webp), [focus](evidence/checkbox/interaction-pairs/basic-desktop-light-focus.webp) |
| Description | `CheckboxWithDescription` | [desktop](evidence/checkbox/baseline/pairs/description-desktop-light-rest.webp), [mobile](evidence/checkbox/baseline/pairs/description-mobile-dark-rest.webp) | [desktop](evidence/checkbox/pairs/description-desktop-light-rest.webp), [mobile](evidence/checkbox/pairs/description-mobile-dark-rest.webp) | [toggled](evidence/checkbox/interaction-pairs/description-desktop-light-toggled.webp), [hover](evidence/checkbox/interaction-pairs/description-desktop-light-hover.webp), [focus](evidence/checkbox/interaction-pairs/description-desktop-light-focus.webp) |
| Disabled | `CheckboxDisabled` | [desktop](evidence/checkbox/baseline/pairs/disabled-desktop-light-rest.webp), [mobile](evidence/checkbox/baseline/pairs/disabled-mobile-dark-rest.webp) | [desktop](evidence/checkbox/pairs/disabled-desktop-light-rest.webp), [mobile](evidence/checkbox/pairs/disabled-mobile-dark-rest.webp) |  |
| Group | `CheckboxGroup` | [desktop](evidence/checkbox/baseline/pairs/group-desktop-light-rest.webp), [mobile](evidence/checkbox/baseline/pairs/group-mobile-dark-rest.webp) | [desktop](evidence/checkbox/pairs/group-desktop-light-rest.webp), [mobile](evidence/checkbox/pairs/group-mobile-dark-rest.webp) | [toggled](evidence/checkbox/interaction-pairs/group-desktop-light-toggled.webp), [hover](evidence/checkbox/interaction-pairs/group-desktop-light-hover.webp), [focus](evidence/checkbox/interaction-pairs/group-desktop-light-focus.webp) |
| Table | `CheckboxSelectAll` | [desktop](evidence/checkbox/baseline/pairs/table-desktop-light-rest.webp), [mobile](evidence/checkbox/baseline/pairs/table-mobile-dark-rest.webp) | [desktop](evidence/checkbox/pairs/table-desktop-light-rest.webp), [mobile](evidence/checkbox/pairs/table-mobile-dark-rest.webp) | [toggled](evidence/checkbox/interaction-pairs/table-desktop-light-toggled.webp), [hover](evidence/checkbox/interaction-pairs/table-desktop-light-hover.webp), [focus](evidence/checkbox/interaction-pairs/table-desktop-light-focus.webp) |
| RTL | `CheckboxRtl` | **Missing on RemixCN**; the reference alone: [desktop](evidence/checkbox/baseline/pairs/rtl-desktop-light-rest.webp), [mobile](evidence/checkbox/baseline/pairs/rtl-mobile-dark-rest.webp) | [desktop](evidence/checkbox/pairs/rtl-desktop-light-rest.webp), [mobile](evidence/checkbox/pairs/rtl-mobile-dark-rest.webp) | [toggled](evidence/checkbox/interaction-pairs/rtl-desktop-light-toggled.webp), [hover](evidence/checkbox/interaction-pairs/rtl-desktop-light-hover.webp), [focus](evidence/checkbox/interaction-pairs/rtl-desktop-light-focus.webp) |
| None | `CheckboxWithTitle` (RemixCN only) | [desktop](evidence/checkbox/baseline/pairs/with-title-desktop-light-rest.webp), [mobile](evidence/checkbox/baseline/pairs/with-title-mobile-dark-rest.webp) | [desktop](evidence/checkbox/pairs/with-title-desktop-light-rest.webp), [mobile](evidence/checkbox/pairs/with-title-mobile-dark-rest.webp) | [toggled](evidence/checkbox/interaction-pairs/with-title-desktop-light-toggled.webp), [hover](evidence/checkbox/interaction-pairs/with-title-desktop-light-hover.webp), [focus](evidence/checkbox/interaction-pairs/with-title-desktop-light-focus.webp) |

The other combinations are in [the summary](evidence/checkbox/summary.md) and [the baseline summary](evidence/checkbox/baseline/summary.md).

## Accessibility tree and focus order

At 1280 in light. "Focus by role" compares the Tab stops by role and name, since the reference renders a `span` with a role where RemixCN renders the native input; the tags differ in every example, so "same structure" never holds.

| Example | Same tree, before | Same tree, after | Same focus by role, before | Same focus by role, after |
| --- | --- | --- | --- | --- |
| Lead preview | no | no | no | yes |
| Invalid State | no | no | yes | yes |
| Basic | no | yes | yes | yes |
| Description | no | no | yes | yes |
| Disabled | no | yes | yes | yes |
| Group | no | no | yes | yes |
| Table | no | no | no | no |
| RTL | n/a | no | n/a | yes |

## Scripted steps

`interactions.ts` loads each page fresh in each theme and window and runs each group of steps on the example's first enabled control of its kind, on both sites:

- **Toggles:** it hovers the checkbox, radio or switch, clicks it, clicks its own label when it has one outside it, reaches it with Tab from just before the example and presses Space, presses ArrowDown in a radio group, and force-clicks the first disabled one.
- **Selects:** for every select of the example in turn, such as a form's Month and Year, it opens it with a click, closes it with Escape, then opens it with ArrowDown and chooses the next option with ArrowDown and Enter, reading after each step how far the trigger and the page moved. A native select takes ArrowDown alone.
- **Sliders:** it focuses the first thumb and presses ArrowRight, ArrowLeft, PageUp, Home and End.
- **Text fields:** it clicks the first one and types.

It records the state after each step, the transitions that ran, how far the example and the page moved, and the focus ring. [`interactions.json`](evidence/checkbox/interactions.json) holds both phases, `baseline` and `fix`. The fix phase ran on 2026-12-03 against the Pages build of commit `6e344452fcb8859c29725e26671b2d9c14b85fe1`.

"Same steps" compares every group that ran on either site, in all four combinations. A group that ran on one site only counts as a difference, and a failed run as pending. ArrowDown in a radio group counts the same when it focuses and checks the next radio on both sites, since the names may differ, as the findings above explain for choice cards named by their title. Each select counts the same when it opens, closes, chooses, gives focus back and moves or stays still the same way as the reference's select in the same place.

RemixCN at 1280 in light:

| Example | RemixCN, after each step | Same steps as the reference | Moved | Transitions: reference, RemixCN | Pairs |
| --- | --- | --- | --- | --- | --- |
| Lead preview | click → true; label → false; Tab reaches it with a ring; Space → true; disabled click changes nothing | yes | 0px | 150ms; none | [hover](evidence/checkbox/interaction-pairs/lead-desktop-light-hover.webp), [toggled](evidence/checkbox/interaction-pairs/lead-desktop-light-toggled.webp), [focus](evidence/checkbox/interaction-pairs/lead-desktop-light-focus.webp) |
| Invalid State | click → true; label → false; Tab reaches it with a ring; Space → true | yes | 0px | 150ms; 100ms | [hover](evidence/checkbox/interaction-pairs/invalid-desktop-light-hover.webp), [toggled](evidence/checkbox/interaction-pairs/invalid-desktop-light-toggled.webp), [focus](evidence/checkbox/interaction-pairs/invalid-desktop-light-focus.webp) |
| Basic | click → true; label → false; Tab reaches it with a ring; Space → true | yes | 0px | 150ms; 100ms | [hover](evidence/checkbox/interaction-pairs/basic-desktop-light-hover.webp), [toggled](evidence/checkbox/interaction-pairs/basic-desktop-light-toggled.webp), [focus](evidence/checkbox/interaction-pairs/basic-desktop-light-focus.webp) |
| Description | click → false; label → true; Tab reaches it with a ring; Space → false | yes | 0px | 150ms; none | [hover](evidence/checkbox/interaction-pairs/description-desktop-light-hover.webp), [toggled](evidence/checkbox/interaction-pairs/description-desktop-light-toggled.webp), [focus](evidence/checkbox/interaction-pairs/description-desktop-light-focus.webp) |
| Disabled | disabled click changes nothing | yes | n/a | none; none |  |
| Group | click → false; label → true; Tab reaches it with a ring; Space → false | yes | 0px | 150ms; 100ms | [hover](evidence/checkbox/interaction-pairs/group-desktop-light-hover.webp), [toggled](evidence/checkbox/interaction-pairs/group-desktop-light-toggled.webp), [focus](evidence/checkbox/interaction-pairs/group-desktop-light-focus.webp) |
| Table | click → true; Tab reaches it with a ring; Space → false | yes | 0px | 150ms; 100ms | [hover](evidence/checkbox/interaction-pairs/table-desktop-light-hover.webp), [toggled](evidence/checkbox/interaction-pairs/table-desktop-light-toggled.webp), [focus](evidence/checkbox/interaction-pairs/table-desktop-light-focus.webp) |
| RTL | click → true; label → false; Tab reaches it with a ring; Space → true; disabled click changes nothing | yes | 0px | 150ms; none | [hover](evidence/checkbox/interaction-pairs/rtl-desktop-light-hover.webp), [toggled](evidence/checkbox/interaction-pairs/rtl-desktop-light-toggled.webp), [focus](evidence/checkbox/interaction-pairs/rtl-desktop-light-focus.webp) |
| With title | click → false; Tab reaches it with a ring; Space → true; disabled click changes nothing | RemixCN only | 0px | n/a; 100ms | [hover](evidence/checkbox/interaction-pairs/with-title-desktop-light-hover.webp), [toggled](evidence/checkbox/interaction-pairs/with-title-desktop-light-toggled.webp), [focus](evidence/checkbox/interaction-pairs/with-title-desktop-light-focus.webp) |

"Moved" is the largest shift on either site: of the example after any toggle step, and of a select's trigger or the page after any select step. The baseline run, against the public sites, missed the reference's separate labels, which name a hidden input beside the control, and ran no select, slider or text steps; the after-fix run does both.

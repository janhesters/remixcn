# Checkbox

**Result: Pending.** RemixCN's Checkbox page now shows the reference's demo as its lead, then the reference's seven examples in its order, with the same content (#247). The control matches the reference's Nova look: no shadow, 16px, the same check icon and fill. This comparison ran after [#232](https://github.com/janhesters/remixcn/issues/232)'s shared styles landed in [PR #260](https://github.com/janhesters/remixcn/pull/260). What still differs comes from those shared styles: the box's corner, which #260's radius scale changed, the theme's colors, the invalid ring, and the field's spacing, which R-1228 keeps on Vega's measures. Each is recorded for the post-merge sweep in [#410](https://github.com/janhesters/remixcn/issues/410). The rest differs on purpose, for Remix or accessibility.

**Colors since then:** [#1481](https://github.com/janhesters/remixcn/issues/1481) gave the checkbox shadcn's default colors, and the former, stronger ones to readers who ask for more contrast. [`colors.md`](colors.md) has the comparison, and replaces this page's findings about the darker border and muted text.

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

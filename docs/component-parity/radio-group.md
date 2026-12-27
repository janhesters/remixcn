# Radio Group

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: native inputs, which a disabled control takes out of the Tab order, its dimming, and spoken error messages (rows 48 and 90).

**Its own batch.** RemixCN's Radio Group page now shows the reference's demo as its lead, then the reference's six examples in its order, with the same content (#247). The radio matches the reference's Nova look: no shadow or color transition, 16px, round, with the same dot. This comparison ran after [#232](https://github.com/janhesters/remixcn/issues/232)'s shared styles landed in [PR #260](https://github.com/janhesters/remixcn/pull/260). What still differed then came from those shared styles: the theme's colors, the invalid ring, and the field's spacing, which R-1228 keeps on Vega's measures. Each is recorded for the post-merge sweep in [#410](https://github.com/janhesters/remixcn/issues/410). The rest differs on purpose, for Remix or accessibility.

*Settled since:* [#1499](https://github.com/janhesters/remixcn/issues/1499) gave Field Nova's gaps ([measurements](evidence/field/1499/live.md)), so what this page leaves open with it is done.

**Press area, spacing and focus since then:** [#1500](#nova-comparison) gave the radio shadcn's press area and focus border, the group its 8px gap, and choice cards their 10px padding. It replaces this page's findings about them.

## What the comparison found and what changed

Before the fix, the public pages were compared on 2 December 2026. After it, the reference was compared with the Pages build of this PR's commit, as `bun run build:site` writes it.

1. **Examples: fixed.** The reference's lead is three densities, Comfortable selected. Its examples are Description, Choice Card, Fieldset, Disabled, Invalid and RTL. RemixCN had no Choice Card or RTL example, and its examples showed other text. RemixCN now shows the same lead and the same six examples in that order, with the same text. Its own Grid and Controlled examples follow. Every earlier example keeps its link.
2. **Shadow and transition: fixed.** RemixCN drew each radio with `shadow-xs` and faded its colors over 100ms when it was chosen. The reference draws no shadow and changes the colors at once. RemixCN now does the same. The scripted steps below, on this head, show no transition on either site.
3. **Native input: differs for Remix.** The reference renders a `span` with `role="radio"` beside a hidden input. RemixCN renders native radios, so arrow keys, forms, reset and validation work before any script runs. Tab reaches the checked radio first on both sites, and the Fieldset example's accessibility tree is identical.
4. **Group name: differs for accessibility.** The reference's groups outside a field set have no name. RemixCN names each one, such as "Density", "Spacing", "Plan" and "Options", so a screen reader says what the choice is about. This is the only tree difference in the lead, Description, Disabled and RTL.
5. **Choice card name: differs for accessibility.** The reference's choice-card radio takes its whole card as its name. RemixCN names it by the title and describes it with the description.
6. **Invalid message: differs for accessibility.** The reference's Invalid marks the choices red and shows no message. RemixCN adds a `FieldError` alert, "Email can't reach you yet. Confirm your address or choose SMS.", which every radio points at, so the state doesn't rest on color alone.
7. **Invalid ring: pending, shared.** The reference rings each invalid radio in the destructive color at rest. RemixCN's shared `invalidState` colors the border only. That helper belongs to the shared styles, so the difference is recorded for [#410](https://github.com/janhesters/remixcn/issues/410).
8. **Theme colors and font: shared.** As on the Checkbox page: RemixCN's foreground, muted text and control border are the theme's, with the darker border kept for 3:1 contrast (WCAG 2.2 1.4.11), and its font is Inter's stack, as R-1228 sets it, against the docs page's Geist.
9. **Field spacing: pending, shared.** Each radio's field puts 12px between the radio and its label in RemixCN and 8px in the reference, and a choice card has 12px padding against 10px. #260 gave the choice card Nova's 10px corner, so the corners now match. The gaps are the Vega measures `registry/ui/field.tsx` keeps under R-1228, which takes Nova's radii but not its spacing (`SOURCES.md`), so they're recorded for [#410](https://github.com/janhesters/remixcn/issues/410).
10. **Focus ring: differs for accessibility.** A 2px outline that stays in forced colors, against the reference's 3px shadow ring.

## Nova comparison

[#1500](https://github.com/janhesters/remixcn/issues/1500) compared Radio Group with shadcn's Nova style, the style RemixCN installs, before and after its fix ([PR #1529](https://github.com/janhesters/remixcn/pull/1529)). The other sections date from the first batch.

The [capture inputs](checkbox.md#nova-comparison) are Checkbox's.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest | [picture](evidence/controls/1500/pairs/radio-group-rest-desktop-light.webp) | [picture](evidence/controls/1500/pairs/radio-group-rest-desktop-dark.webp) | [picture](evidence/controls/1500/pairs/radio-group-rest-mobile-light.webp) | [picture](evidence/controls/1500/pairs/radio-group-rest-mobile-dark.webp) |
| With keyboard focus | [picture](evidence/controls/1500/pairs/radio-group-focus-desktop-light.webp) | [picture](evidence/controls/1500/pairs/radio-group-focus-desktop-dark.webp) | [picture](evidence/controls/1500/pairs/radio-group-focus-mobile-light.webp) | [picture](evidence/controls/1500/pairs/radio-group-focus-mobile-dark.webp) |
| The docs page's examples | [picture](evidence/controls/1500/pairs/radio-group-docs-examples-desktop-light.webp) | [picture](evidence/controls/1500/pairs/radio-group-docs-examples-desktop-dark.webp) | [picture](evidence/controls/1500/pairs/radio-group-docs-examples-mobile-light.webp) | [picture](evidence/controls/1500/pairs/radio-group-docs-examples-mobile-dark.webp) |

### What changed

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 153 | Area that takes a press around a radio on its own, in Chromium | 1,209px² | 241px² | 1,209px² |
| 27 | Gap between choices | 8px | 12px | 8px |
| 27 | A choice card's padding | 10px | 12px | 10px |
| 27 | The radio's place in its card | 12px down, 11px in | 14px down, 13px in | 12px down, 11px in |
| 11 | Border of a checked, invalid radio, in light | Primary, `rgb(23, 23, 23)` | Red, `rgb(231, 0, 11)` | Primary, `rgb(23, 23, 23)` |
| `1487-focus-border` | Border with keyboard focus, in light | `rgb(161, 161, 161)` | `rgb(229, 229, 229)`, checked `rgb(23, 23, 23)` | `rgb(161, 161, 161)` |
| `1487-focus-border` | Border with keyboard focus, in dark | `rgb(115, 115, 115)` | 15% white, checked `rgb(229, 229, 229)` | `rgb(115, 115, 115)` |

The size stays 16px. At rest, an unchecked, checked, invalid, and checked and invalid radio paint every pixel as Nova's do. The Choice Card, Fieldset and Invalid examples also take shadcn's widths of 24rem and 20rem on a wide window.

### Pointer, keyboard and touch

[`summary.md`](evidence/controls/1500/summary.md#which-control-a-press-changes) says which control each real click at 1280×800 and each tap at 390×844 changed.

| Where | Input | Nova | Before | After |
| --- | --- | --- | --- | --- |
| The last radio with its label hidden, in the middle and at four sides | Click | It, 5 of 5 | It, 1 of 5 | It, 4 of 5, and the radio above from the strip they share |
| The same | Tap | It, 5 of 5 | It, 2 of 5 | It, 4 of 5, and the radio above from the strip they share |
| Each pixel between two rows, Basic | Click and tap | 0 upper, 8 lower | Clicks 1 of 12, taps 6 upper, 6 lower | 4 upper, 4 lower |
| Each pixel between two rows, Fieldset | Click and tap | 3 upper, 8 lower | Clicks 0 of 15, taps 8 upper, 7 lower | 6 upper, 5 lower |
| Pixels in two areas at once, Basic and Fieldset | | 7 of 8, 4 of 11 | 0 | 0 |
| Each pixel between two radios side by side without visible labels, on the home page | Click | 0 first, 12 second | 1 of 12 | 6 first, 6 second |
| The same | Tap | The row doesn't show on a phone | 6 first, 6 second | 6 first, 6 second |
| Each pixel between two radios in the group's own column, without rows | By the area on top | 0 upper, 8 lower | 1 of 12 | 4 upper, 4 lower |
| Pixels in two areas at once, side by side and in that column | | 11 of 12, 7 of 8 | 0 | 0 |
| A label | Click and tap | Its radio | Its radio | Its radio |
| A disabled radio, in the middle and at four sides | Click and tap | None | None | None |

- **The gap between two radios is better than the reference.** shadcn's areas overlap there and the later radio wins, so a press 1px under a radio of the Basic example selects the next one. RemixCN's areas meet in the middle and never overlap, so a press selects the nearer radio. The ones between keep 24px of height, as in Nova, the first radio's area is 4px taller than the part Nova's gets, and the last one's 3px shorter.
- **Radios without rows of their own share their gap too.** In the group's own column, `radioGroup()` does it. CSS can't tell that a caller laid the radios out side by side, so a row says so with `pressGap()` from `registry/lib/styles.ts`, as the home page and the Create editor's second canvas do. The outer sides keep the whole reach, 8px above, 7px below and 11px beside as Chromium counts it, the same as Nova's. A row without `pressGap()` behaves as in Nova: the later radio takes the gap.
- In the gap under a disabled radio, a click on its half does nothing, and Chromium moves a tap there to the enabled radio close by: 10 of 11, against 8 of 11 on shadcn's page and 10 of 15 before.
- The arrow keys select the next radio.
- Its area covers no other target on any page row 153 names, and no two areas on them overlap, as [Checkbox's section](checkbox.md#pointer-keyboard-and-touch) lists them.

### The starting choice (row 112)

A radio group no longer loses its starting choice when its page hydrates. On the Drawer, Field, Questionnaire and Radio Group pages, each choice the server's HTML checks is still checked once the examples run, 15 of 15, on the build before #1500 too: Radio Group's rebuild had fixed it. A browser test now keeps a starting choice, and one made before the script runs.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| Two radios' areas meet in the middle of their gap, against overlapping there, where the later one wins | A press selects the nearer radio, as above | Kept here |
| A disabled radio is dimmed to 50%, against not at all (`1487-disabled-radio`) | shadcn's disabled radio looks the same as an enabled one, while its label is dimmed. RemixCN's looks disabled | Kept here |
| Focus shows as a 2px outline, against a 3px ring | Forced colors keep outlines and drop shadows, and shadcn's focused control has no ring there (row 5) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| An invalid example shows its error in text, and a choice card's control takes its title as its name | A state can't rest on color alone, and a short name reads better (row 90) | Kept |
| Field's gap is 12px against 8px, a field group's 28px against 20px, and a card is 1px taller | Field sets them | [#1499](https://github.com/janhesters/remixcn/issues/1499) |
| Colors and font of shadcn's docs page | Its own theme and Geist (rows 8 and 9) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |

### The recorded catalog comparison

[Its record of the page](https://github.com/janhesters/remixcn/blob/72e95aaac3b8eda950bf144e5420bd6a1eced89c/docs/component-parity/styles/radio-group.json) ([#1476](https://github.com/janhesters/remixcn/issues/1476)) names each difference by its state, part and property.

| Measured difference | Disposition |
| --- | --- |
| `rest` / `root` / `gap`, `height` | Fixed here: 8px and 64px |
| `rest` / `border-color`, `background-color` of the unchecked, disabled control | Fixed in [#1481](colors.md) and equal in this capture |
| `focus` / `checked` / `border-color` | Fixed here |
| `focus` / `box-shadow`, `outline` | Row 5, [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Every `font-family` and `font-size`, and the primary fills and borders `rgb(23, 23, 23)` against black | shadcn's docs page has its own font, text size and theme (rows 8 and 9). In Nova the colors are equal |

## Capture inputs

| Input | Baseline | After the fix |
| --- | --- | --- |
| Captured | `2026-12-02T22:37:11.056Z` | `2026-12-03T21:40:46.208Z` |
| Reference | https://ui.shadcn.com/docs/components/base/radio-group, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3` | https://ui.shadcn.com/docs/components/base/radio-group, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/radio-group/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | The Pages build of commit `6e344452fcb8859c29725e26671b2d9c14b85fe1`, from `bun run build:site` and `bun run preview:site` at http://localhost:4441/docs/components/radio-group/ |
| Browser | Chromium 156.0.8078.4, headless, Playwright 1.64.1 | Chromium 156.0.8078.4, headless, Playwright 1.64.1 |
| Windows | 1280×800 and 390×844, device scale 1 | The same |
| Themes | `prefers-color-scheme` light and dark, read back from each preview | The same |
| Motion | `prefers-reduced-motion: no-preference` | The same |
| Reproduce | `bun run parity:capture radio-group`, then `node docs/component-parity/batches/247/interactions.ts --only radio-group --evidence docs/component-parity/evidence --phase baseline` | `bun run parity:capture radio-group --remixcn http://localhost:4441 --ref <commit>`, then the interactions script with `--remixcn http://localhost:4441 --ref <commit> --phase fix` |

The evidence is in [`evidence/radio-group/`](evidence/radio-group/): [`summary.md`](evidence/radio-group/summary.md) and [`capture.json`](evidence/radio-group/capture.json) after the fix, [`baseline/summary.md`](evidence/radio-group/baseline/summary.md) and [`baseline/capture.json`](evidence/radio-group/baseline/capture.json) before it, and [`interactions.json`](evidence/radio-group/interactions.json) for the scripted steps of both. Each capture holds the computed radius, padding, type, colors, borders, shadows, icon size and gap of the root, field, control, indicator, icon, label and description, the rendered tags, roles, ARIA, `data-slot` and state attributes, the accessibility tree and the focus order.

## Example inventory

Screenshot pairs put the reference on the left and RemixCN on the right. "As shipped" is each page as it loads; "Toggled", "Hover" and "Focus" come from the scripted steps below.

| Reference | RemixCN | Before: 1280 light, 390 dark | After: 1280 light, 390 dark | After: toggled, hover, focus at 1280 light |
| --- | --- | --- | --- | --- |
| Lead preview | Lead preview | [desktop](evidence/radio-group/baseline/pairs/lead-desktop-light-rest.webp), [mobile](evidence/radio-group/baseline/pairs/lead-mobile-dark-rest.webp) | [desktop](evidence/radio-group/pairs/lead-desktop-light-rest.webp), [mobile](evidence/radio-group/pairs/lead-mobile-dark-rest.webp) | [toggled](evidence/radio-group/interaction-pairs/lead-desktop-light-toggled.webp), [hover](evidence/radio-group/interaction-pairs/lead-desktop-light-hover.webp), [focus](evidence/radio-group/interaction-pairs/lead-desktop-light-focus.webp) |
| Description | `RadioGroupWithDescriptions` | [desktop](evidence/radio-group/baseline/pairs/description-desktop-light-rest.webp), [mobile](evidence/radio-group/baseline/pairs/description-mobile-dark-rest.webp) | [desktop](evidence/radio-group/pairs/description-desktop-light-rest.webp), [mobile](evidence/radio-group/pairs/description-mobile-dark-rest.webp) | [toggled](evidence/radio-group/interaction-pairs/description-desktop-light-toggled.webp), [hover](evidence/radio-group/interaction-pairs/description-desktop-light-hover.webp), [focus](evidence/radio-group/interaction-pairs/description-desktop-light-focus.webp) |
| Choice Card | `RadioGroupChoiceCard` | **Missing on RemixCN**; the reference alone: [desktop](evidence/radio-group/baseline/pairs/choice-card-desktop-light-rest.webp), [mobile](evidence/radio-group/baseline/pairs/choice-card-mobile-dark-rest.webp) | [desktop](evidence/radio-group/pairs/choice-card-desktop-light-rest.webp), [mobile](evidence/radio-group/pairs/choice-card-mobile-dark-rest.webp) | [toggled](evidence/radio-group/interaction-pairs/choice-card-desktop-light-toggled.webp), [hover](evidence/radio-group/interaction-pairs/choice-card-desktop-light-hover.webp), [focus](evidence/radio-group/interaction-pairs/choice-card-desktop-light-focus.webp) |
| Fieldset | `RadioGroupWithFieldset` | [desktop](evidence/radio-group/baseline/pairs/fieldset-desktop-light-rest.webp), [mobile](evidence/radio-group/baseline/pairs/fieldset-mobile-dark-rest.webp) | [desktop](evidence/radio-group/pairs/fieldset-desktop-light-rest.webp), [mobile](evidence/radio-group/pairs/fieldset-mobile-dark-rest.webp) | [toggled](evidence/radio-group/interaction-pairs/fieldset-desktop-light-toggled.webp), [hover](evidence/radio-group/interaction-pairs/fieldset-desktop-light-hover.webp), [focus](evidence/radio-group/interaction-pairs/fieldset-desktop-light-focus.webp) |
| Disabled | `RadioGroupDisabled` | [desktop](evidence/radio-group/baseline/pairs/disabled-desktop-light-rest.webp), [mobile](evidence/radio-group/baseline/pairs/disabled-mobile-dark-rest.webp) | [desktop](evidence/radio-group/pairs/disabled-desktop-light-rest.webp), [mobile](evidence/radio-group/pairs/disabled-mobile-dark-rest.webp) | [toggled](evidence/radio-group/interaction-pairs/disabled-desktop-light-toggled.webp), [hover](evidence/radio-group/interaction-pairs/disabled-desktop-light-hover.webp), [focus](evidence/radio-group/interaction-pairs/disabled-desktop-light-focus.webp) |
| Invalid | `RadioGroupInvalid` | [desktop](evidence/radio-group/baseline/pairs/invalid-desktop-light-rest.webp), [mobile](evidence/radio-group/baseline/pairs/invalid-mobile-dark-rest.webp) | [desktop](evidence/radio-group/pairs/invalid-desktop-light-rest.webp), [mobile](evidence/radio-group/pairs/invalid-mobile-dark-rest.webp) | [toggled](evidence/radio-group/interaction-pairs/invalid-desktop-light-toggled.webp), [hover](evidence/radio-group/interaction-pairs/invalid-desktop-light-hover.webp), [focus](evidence/radio-group/interaction-pairs/invalid-desktop-light-focus.webp) |
| RTL | `RadioGroupRtl` | **Missing on RemixCN**; the reference alone: [desktop](evidence/radio-group/baseline/pairs/rtl-desktop-light-rest.webp), [mobile](evidence/radio-group/baseline/pairs/rtl-mobile-dark-rest.webp) | [desktop](evidence/radio-group/pairs/rtl-desktop-light-rest.webp), [mobile](evidence/radio-group/pairs/rtl-mobile-dark-rest.webp) | [toggled](evidence/radio-group/interaction-pairs/rtl-desktop-light-toggled.webp), [hover](evidence/radio-group/interaction-pairs/rtl-desktop-light-hover.webp), [focus](evidence/radio-group/interaction-pairs/rtl-desktop-light-focus.webp) |
| None | `RadioGroupGrid` (RemixCN only) | [desktop](evidence/radio-group/baseline/pairs/grid-desktop-light-rest.webp), [mobile](evidence/radio-group/baseline/pairs/grid-mobile-dark-rest.webp) | [desktop](evidence/radio-group/pairs/grid-desktop-light-rest.webp), [mobile](evidence/radio-group/pairs/grid-mobile-dark-rest.webp) | [toggled](evidence/radio-group/interaction-pairs/grid-desktop-light-toggled.webp), [hover](evidence/radio-group/interaction-pairs/grid-desktop-light-hover.webp), [focus](evidence/radio-group/interaction-pairs/grid-desktop-light-focus.webp) |
| None | `RadioGroupControlled` (RemixCN only) | [desktop](evidence/radio-group/baseline/pairs/controlled-desktop-light-rest.webp), [mobile](evidence/radio-group/baseline/pairs/controlled-mobile-dark-rest.webp) | [desktop](evidence/radio-group/pairs/controlled-desktop-light-rest.webp), [mobile](evidence/radio-group/pairs/controlled-mobile-dark-rest.webp) | [toggled](evidence/radio-group/interaction-pairs/controlled-desktop-light-toggled.webp), [hover](evidence/radio-group/interaction-pairs/controlled-desktop-light-hover.webp), [focus](evidence/radio-group/interaction-pairs/controlled-desktop-light-focus.webp) |

The other combinations are in [the summary](evidence/radio-group/summary.md) and [the baseline summary](evidence/radio-group/baseline/summary.md).

## Accessibility tree and focus order

At 1280 in light. "Focus by role" compares the Tab stops by role and name, since the reference renders a `span` with a role where RemixCN renders the native input; the tags differ in every example, so "same structure" never holds.

| Example | Same tree, before | Same tree, after | Same focus by role, before | Same focus by role, after |
| --- | --- | --- | --- | --- |
| Lead preview | no | no | yes | yes |
| Description | no | no | yes | yes |
| Choice Card | n/a | no | n/a | yes |
| Fieldset | no | yes | yes | yes |
| Disabled | no | no | no | yes |
| Invalid | no | no | yes | yes |
| RTL | n/a | no | n/a | yes |

## Scripted steps

`interactions.ts` loads each page fresh in each theme and window and runs each group of steps on the example's first enabled control of its kind, on both sites:

- **Toggles:** it hovers the checkbox, radio or switch, clicks it, clicks its own label when it has one outside it, reaches it with Tab from just before the example and presses Space, presses ArrowDown in a radio group, and force-clicks the first disabled one.
- **Selects:** for every select of the example in turn, such as a form's Month and Year, it opens it with a click, closes it with Escape, then opens it with ArrowDown and chooses the next option with ArrowDown and Enter, reading after each step how far the trigger and the page moved. A native select takes ArrowDown alone.
- **Sliders:** it focuses the first thumb and presses ArrowRight, ArrowLeft, PageUp, Home and End.
- **Text fields:** it clicks the first one and types.

It records the state after each step, the transitions that ran, how far the example and the page moved, and the focus ring. [`interactions.json`](evidence/radio-group/interactions.json) holds both phases, `baseline` and `fix`. The fix phase ran on 2026-12-03 against the Pages build of commit `6e344452fcb8859c29725e26671b2d9c14b85fe1`.

"Same steps" compares every group that ran on either site, in all four combinations. A group that ran on one site only counts as a difference, and a failed run as pending. ArrowDown in a radio group counts the same when it focuses and checks the next radio on both sites, since the names may differ, as the findings above explain for choice cards named by their title. Each select counts the same when it opens, closes, chooses, gives focus back and moves or stays still the same way as the reference's select in the same place.

RemixCN at 1280 in light:

| Example | RemixCN, after each step | Same steps as the reference | Moved | Transitions: reference, RemixCN | Pairs |
| --- | --- | --- | --- | --- | --- |
| Lead preview | click → true; label → true; Tab reaches it with a ring; Space → true; ArrowDown → Comfortable focused and checked | yes | 0px | none; none | [hover](evidence/radio-group/interaction-pairs/lead-desktop-light-hover.webp), [toggled](evidence/radio-group/interaction-pairs/lead-desktop-light-toggled.webp), [focus](evidence/radio-group/interaction-pairs/lead-desktop-light-focus.webp) |
| Description | click → true; label → true; Tab reaches it with a ring; Space → true; ArrowDown → Comfortable focused and checked | yes | 0px | none; none | [hover](evidence/radio-group/interaction-pairs/description-desktop-light-hover.webp), [toggled](evidence/radio-group/interaction-pairs/description-desktop-light-toggled.webp), [focus](evidence/radio-group/interaction-pairs/description-desktop-light-focus.webp) |
| Choice Card | click → true; Tab reaches it with a ring; Space → true; ArrowDown → Pro focused and checked | yes | 0px | none; none | [hover](evidence/radio-group/interaction-pairs/choice-card-desktop-light-hover.webp), [toggled](evidence/radio-group/interaction-pairs/choice-card-desktop-light-toggled.webp), [focus](evidence/radio-group/interaction-pairs/choice-card-desktop-light-focus.webp) |
| Fieldset | click → true; label → true; Tab reaches it with a ring; Space → true; ArrowDown → Yearly ($99.99/year) focused and checked | yes | 0px | none; none | [hover](evidence/radio-group/interaction-pairs/fieldset-desktop-light-hover.webp), [toggled](evidence/radio-group/interaction-pairs/fieldset-desktop-light-toggled.webp), [focus](evidence/radio-group/interaction-pairs/fieldset-desktop-light-focus.webp) |
| Disabled | click → true; label → true; Tab reaches it with a ring; Space → true; ArrowDown → Option 3 focused and checked; disabled click changes nothing | yes | 0px | none; none | [hover](evidence/radio-group/interaction-pairs/disabled-desktop-light-hover.webp), [toggled](evidence/radio-group/interaction-pairs/disabled-desktop-light-toggled.webp), [focus](evidence/radio-group/interaction-pairs/disabled-desktop-light-focus.webp) |
| Invalid | click → true; label → true; Tab reaches it with a ring; Space → true; ArrowDown → SMS only focused and checked | yes | 0px | none; none | [hover](evidence/radio-group/interaction-pairs/invalid-desktop-light-hover.webp), [toggled](evidence/radio-group/interaction-pairs/invalid-desktop-light-toggled.webp), [focus](evidence/radio-group/interaction-pairs/invalid-desktop-light-focus.webp) |
| RTL | click → true; label → true; Tab reaches it with a ring; Space → true; ArrowDown → مريح focused and checked | yes | 0px | none; none | [hover](evidence/radio-group/interaction-pairs/rtl-desktop-light-hover.webp), [toggled](evidence/radio-group/interaction-pairs/rtl-desktop-light-toggled.webp), [focus](evidence/radio-group/interaction-pairs/rtl-desktop-light-focus.webp) |
| Grid | click → true; Tab reaches it with a ring; Space → true; ArrowDown → Medium focused and checked | RemixCN only | 0px | n/a; 100ms | [hover](evidence/radio-group/interaction-pairs/grid-desktop-light-hover.webp), [toggled](evidence/radio-group/interaction-pairs/grid-desktop-light-toggled.webp), [focus](evidence/radio-group/interaction-pairs/grid-desktop-light-focus.webp) |
| Controlled | click → true; label → true; Tab reaches it with a ring; Space → true; ArrowDown → Yearly, two months free focused and checked | RemixCN only | 0px | n/a; none | [hover](evidence/radio-group/interaction-pairs/controlled-desktop-light-hover.webp), [toggled](evidence/radio-group/interaction-pairs/controlled-desktop-light-toggled.webp), [focus](evidence/radio-group/interaction-pairs/controlled-desktop-light-focus.webp) |

"Moved" is the largest shift on either site: of the example after any toggle step, and of a select's trigger or the page after any select step. The baseline run, against the public sites, missed the reference's separate labels, which name a hidden input beside the control, and ran no select, slider or text steps; the after-fix run does both.

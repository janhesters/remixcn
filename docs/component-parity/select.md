# Select

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. [#1635](#an-invalid-selects-border-1635) keeps an invalid select's border red while its list is open. A tap outside the open list leaves the control at rest, as shadcn's does, since [#1659](batches/1659/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: focus stays on the control while the list is open, the select is native without a script, and a list opened and closed by presses alone leaves the control at rest, where shadcn's shows its focus ring if a key was used earlier on the page ([What still differs](batches/1659/README.md#what-still-differs)).

**Its own batch.** [#249](https://github.com/janhesters/remixcn/issues/249) puts the reference's seven examples first on RemixCN's page, in the same order, with the same data and widths. The triggers now have the same widths, and the popups open, scroll, close and give focus back as the reference's do. A pointer now opens each list on the item the reference highlights, so the keys land on the same items. What's left is the control's size, which [#410](https://github.com/janhesters/remixcn/issues/410) checks once the shared styles land:

**Colors since then:** [#1481](https://github.com/janhesters/remixcn/issues/1481) gave the select shadcn's default colors, and the former, stronger ones to readers who ask for more contrast. [`colors.md`](colors.md) has the comparison, and replaces this page's findings about the darker border, fill and muted text.

- the 36px trigger with its shadow, and the 32px items: Vega's measures, which R-1228 keeps for Select, against the reference's Nova measures.

**Size, items and focus since then:** [#1494](https://github.com/janhesters/remixcn/issues/1494) gave Select the sizes of Nova's trigger, items and labels, and shows its focus ring and highlight when shadcn's does. [Nova measures](#nova-measures-1494) has the comparison, and replaces findings 4, 6 and 9's sizes below.

## Nova measures (#1494)

[#1494](https://github.com/janhesters/remixcn/issues/1494) settles rows 24 and 70 of the [earlier decisions](prior-decisions.md#decisions) for Select, with its own share of rows 15, 16 and 23, and the differences the [style comparison](style-differences.md) gave this issue.

| Input | Value |
| --- | --- |
| Captured | 2026-12-23, by [`batches/1494/select.ts`](batches/1494/select.ts) |
| Reference | https://ui.shadcn.com/docs/components/base/select, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, style `base-nova`, and for the small trigger https://ui.shadcn.com/preview/base/select-example?preset=b0 |
| Before | `36cbe1784`, main's commit this change started from |
| After | `efdd7586b` of [#1559](https://github.com/janhesters/remixcn/pull/1559) |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 with a mouse and 390×844 with touch, light and dark, and Firefox for the focus ring |

Pictures of shadcn, before and after at one scale, at rest, under the pointer, focused, open and chosen: [desktop light](evidence/select/1494/pairs/desktop-light.webp), [desktop dark](evidence/select/1494/pairs/desktop-dark.webp), [phone light](evidence/select/1494/pairs/mobile-light.webp), [phone dark](evidence/select/1494/pairs/mobile-dark.webp).

| Measure | shadcn | Before | After | Differences settled |
| --- | --- | --- | --- | --- |
| Trigger's height, and the height that takes a press | 32px | 36px | 32px | `select-f1815`, `select-a8efc` |
| Small trigger's height | 28px | 32px | 28px | row 24 |
| Trigger's shadow | none | 0 1px 2px at 5% black | none | `select-81fda` |
| Item's height, and the height that takes a press | 28px | 32px | 28px | `select-447bc` |
| Item's padding | 4px 32px 4px 6px | 6px 32px 6px 8px | 4px 32px 4px 6px | `select-911f8` |
| Label's height and padding | 24px, 4px 6px | 28px, 6px 8px | 24px, 4px 6px | `select-5a215`, `select-1ac83` |
| Separator | runs to the list's edges | stops 4px before them | runs to the list's edges | |
| Lead's list, without its edge | 200px | 228px | 200px | `select-317da` |
| Border while open, light | rgb(229, 229, 229) | rgb(161, 161, 161) | rgb(229, 229, 229) | `select-0c4b0` |
| Border while open, dark | white at 15% | rgb(115, 115, 115) | white at 15% | `select-8920a` |
| Disabled trigger under the pointer, dark | white at 7% | white at 4% | white at 7% | `select-9eb62` |

- **Presses.** On both windows, a click or tap just inside each of the trigger's four edges opens the list, and one just inside each of an item's four edges chooses it, on all three sites.
- **The focus ring.** RemixCN drew it after every press and while the list was open. Now it shows for the keyboard, and not after a press on the trigger, a choice with the mouse, a press outside, or while an option is highlighted, as on shadcn's page. [`rings.md`](evidence/select/1494/rings.md) has each way in and out, in Chromium and Firefox. After a key closes a list the mouse opened, RemixCN shows the ring in both browsers, where shadcn's shows it in Chromium only.
- **Leaving the list.** The highlight now goes when the mouse leaves the list, and the arrow keys start from the first or last option again, as on shadcn's page.
- **A tap with nothing chosen.** It no longer highlights the first option, as on shadcn's page.
- **More contrast and forced colors.** Both keep the ring on the trigger beside the highlighted option.

### Focus while the list is open

shadcn's focus moves to the option. RemixCN's stays on the trigger, a combobox that names the option with `aria-activedescendant`. [`keys.md`](evidence/select/1494/keys.md) compares what Chromium's accessibility tree says after 41 key sequences in three examples:

- With the list open, every arrow, Home, End, Page Up, Page Down and letter lands on the same option on both sites, with the same name and selected state.
- RemixCN's focus keeps the control's name, value and open state, such as “Fruit”, “Select a fruit”, expanded, and the list is named “Fruit” too. shadcn's trigger and list have no name in these examples.
- Three sequences differ. On a closed trigger, Home and End open the list, where shadcn's do nothing. Alt+Arrow Up chooses the option and closes, where shadcn's moves the highlight.
- Shift+Tab from the open list goes on to the control before the trigger. On shadcn's page it stops at the trigger.

Nothing is missing against shadcn's list, and the control stays named, so RemixCN keeps its focus on the trigger. The tree is what a browser gives a screen reader; no screen reader ran.

What still differs:

| Difference | shadcn | RemixCN | Why | Owner |
| --- | --- | --- | --- | --- |
| Trigger's padding (`select-dfa97`, `select-ce17e`) | 8px, 8px and 10px around the text and the chevron | 4px block, 30px where the chevron sits | The same look. The trigger has a minimum height, so a long value or large text wraps instead of being cut off, and it draws its own chevron in the end padding | None: kept |
| Item's gap (`select-f8cfa`) | 6px, and 8px inside its text | 8px | The same look: shadcn's 6px is before the check, which sits outside the row, and an icon is 8px from its text on both | None: kept |
| List's edge | 1px shadow | 1px border, so the list is 2px taller and its options 2px narrower | Forced colors drop a shadow | None: kept |
| Focus ring | 3px, at 50% | 2px outline | The shared ring | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Highlighted option in dark | rgb(64, 64, 64) | rgb(38, 38, 38) | shadcn's site sets its own `--accent`. The Neutral theme it installs has RemixCN's value ([row 8](prior-decisions.md#decisions)) | None: kept |
| Enter once the mouse left the list | nothing | closes the list, without a change | A key that does nothing helps nobody | None: kept |
| Scrollable's list | 256px wide | 261px wide | RemixCN's list is as wide as its longest option, and wraps one only at the window's edge | None: kept |
| The Switch in Align Item (`select-c8a1e`, `select-fcaae`, `select-8b6fb`, `select-1f9f9`) | larger press area | the Switch's own | Switch's measures | [#1500](https://github.com/janhesters/remixcn/issues/1500) |
| Align Item's width on the phone (`select-9f2cf`) | 260px | 308px | The docs preview's width | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

[`looks.md`](evidence/select/1494/looks.md) has every measured value, and [`pages.md`](evidence/select/1494/pages.md) the selects on the Button Group, Combobox, Field, Input, Label and Message Scroller pages: each trigger there is 32px now, and so is the input beside one.

## An invalid select's border (#1635)

[#1635](https://github.com/janhesters/remixcn/issues/1635) keeps the border red while the select is pressed or tapped open and while a key highlights an option. It turned gray, since the rule that hides the focus outline then also set the normal border.

| Border while the list is open | shadcn | Before | After |
| --- | --- | --- | --- |
| Light | `rgb(231, 0, 11)` | `rgb(229, 229, 229)` | `rgb(231, 0, 11)` |
| Dark | `rgb(255, 100, 102)` at 50% | White at 15% | `rgb(255, 100, 102)` at 50% |

[The batch](batches/1635/README.md) has the other states, the pictures and what still differs.

## The comparison of 3 December

This page compares the public sites before the fix with this branch's Pages build after it.

## Capture inputs

| Input | Before | After |
| --- | --- | --- |
| Captured | `2026-12-02T22:39:42Z` | `2026-12-03T20:29:08Z` at commit `163d861b`, and the scripted steps from `2026-12-03T20:29:56Z` at the same commit |
| Reference | https://ui.shadcn.com/docs/components/base/select, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, uncustomized Base UI view (Nova, Neutral, Lucide), in a fresh context | The same page, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/select/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | This branch's `bun run build:site`, served by `preview:site` |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 | The same |
| Windows | 1280×800 and 390×844, device scale 1, light and dark, motion on | The same |
| Reproduce | [`batches/249/README.md`](batches/249/README.md) | The same |

The evidence is in [`evidence/select/`](evidence/select/):

- [`summary.md`](evidence/select/summary.md) and [`capture.json`](evidence/select/capture.json) hold the capture after the fix: computed styles, structure, accessibility tree, focus order and pairs for every example, theme and window. [`baseline/`](evidence/select/baseline/summary.md) holds the same before the fix.
- [`interactions.json`](evidence/select/interactions.json) holds the popup steps of [`interactions.ts`](batches/249/interactions.ts), before (`baseline`) and after (`fix`). After each open and after the keys, `openParts` and `keyboardParts` record the opened popup on both sites: the computed styles of its list, label, item, highlighted item, indicator and separator, its markup, and its accessibility tree. The steps after the fix ran at commit `163d861b`, with each trigger scrolled toward 200px below the window's top on both sites, and its resulting position recorded. Their pairs are in [`interaction-pairs/`](evidence/select/interaction-pairs/) and [`baseline/interaction-pairs/`](evidence/select/baseline/interaction-pairs/).

## Example inventory

The reference has a lead preview and six examples. Before the fix, RemixCN had a counterpart for each, but in another order, with other data, and only as wide as its text. Now the reference's seven come first, in its order, and RemixCN's own examples follow.

| Reference | RemixCN | After, 1280×800 light | After, 390×844 dark | Before, 1280×800 light |
| --- | --- | --- | --- | --- |
| Lead preview | `SelectBasic` | [pair](evidence/select/pairs/lead-desktop-light-rest.webp) | [pair](evidence/select/pairs/lead-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/lead-desktop-light-rest.webp) |
| Align Item With Trigger | `SelectItemAligned` | [pair](evidence/select/pairs/align-item-desktop-light-rest.webp) | [pair](evidence/select/pairs/align-item-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/align-item-desktop-light-rest.webp) |
| Groups | `SelectWithGroups` | [pair](evidence/select/pairs/groups-desktop-light-rest.webp) | [pair](evidence/select/pairs/groups-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/groups-desktop-light-rest.webp) |
| Scrollable | `SelectLargeList` | [pair](evidence/select/pairs/scrollable-desktop-light-rest.webp) | [pair](evidence/select/pairs/scrollable-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/scrollable-desktop-light-rest.webp) |
| Disabled | `SelectDisabled` | [pair](evidence/select/pairs/disabled-desktop-light-rest.webp) | [pair](evidence/select/pairs/disabled-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/disabled-desktop-light-rest.webp) |
| Invalid | `SelectInvalid` | [pair](evidence/select/pairs/invalid-desktop-light-rest.webp) | [pair](evidence/select/pairs/invalid-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/invalid-desktop-light-rest.webp) |
| RTL | `SelectRtl` | [pair](evidence/select/pairs/rtl-desktop-light-rest.webp) | [pair](evidence/select/pairs/rtl-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/rtl-desktop-light-rest.webp) |
| None | `SelectSides` (RemixCN only) | [pair](evidence/select/pairs/sides-desktop-light-rest.webp) | [pair](evidence/select/pairs/sides-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/sides-desktop-light-rest.webp) |
| None | `SelectWithIcons` (RemixCN only) | [pair](evidence/select/pairs/icons-desktop-light-rest.webp) | [pair](evidence/select/pairs/icons-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/icons-desktop-light-rest.webp) |
| None | `SelectMultiple` (RemixCN only) | [pair](evidence/select/pairs/multiple-desktop-light-rest.webp) | [pair](evidence/select/pairs/multiple-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/multiple-desktop-light-rest.webp) |
| None | `SelectSizes` (RemixCN only) | [pair](evidence/select/pairs/sizes-desktop-light-rest.webp) | [pair](evidence/select/pairs/sizes-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/sizes-desktop-light-rest.webp) |
| None | `SelectPlan` (RemixCN only) | [pair](evidence/select/pairs/plan-desktop-light-rest.webp) | [pair](evidence/select/pairs/plan-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/plan-desktop-light-rest.webp) |
| None | `SelectWithButton` (RemixCN only) | [pair](evidence/select/pairs/button-desktop-light-rest.webp) | [pair](evidence/select/pairs/button-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/button-desktop-light-rest.webp) |
| None | `SelectWithField` (RemixCN only) | [pair](evidence/select/pairs/field-desktop-light-rest.webp) | [pair](evidence/select/pairs/field-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/field-desktop-light-rest.webp) |
| None | `SelectInline` (RemixCN only) | [pair](evidence/select/pairs/inline-desktop-light-rest.webp) | [pair](evidence/select/pairs/inline-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/inline-desktop-light-rest.webp) |
| None | `SelectInDialog` (RemixCN only) | [pair](evidence/select/pairs/dialog-desktop-light-rest.webp) | [pair](evidence/select/pairs/dialog-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/dialog-desktop-light-rest.webp) |
| None | `SelectControlled` (RemixCN only) | [pair](evidence/select/pairs/controlled-desktop-light-rest.webp) | [pair](evidence/select/pairs/controlled-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/controlled-desktop-light-rest.webp) |
| None | `SelectForm` (RemixCN only) | [pair](evidence/select/pairs/form-desktop-light-rest.webp) | [pair](evidence/select/pairs/form-mobile-dark-rest.webp) | [pair](evidence/select/baseline/pairs/form-desktop-light-rest.webp) |

The other two combinations, 1280 in dark and 390 in light, are in [the summary](evidence/select/summary.md).

## Changed states

The script opens each shared popup on both sites, at 1280×800 and 390×844 in light. Each pair shows the open popup beside its preview, after the step it names:

| Example | Opened by pointer | Two Arrow Down presses | Hover on the third item | End | Chosen, closed |
| --- | --- | --- | --- | --- | --- |
| Lead preview | [after](evidence/select/interaction-pairs/lead-desktop-open.webp), [before](evidence/select/baseline/interaction-pairs/lead-desktop-open.webp) | [after](evidence/select/interaction-pairs/lead-desktop-keyboard.webp) | [after](evidence/select/interaction-pairs/lead-desktop-hover.webp) | [after](evidence/select/interaction-pairs/lead-desktop-end.webp) | [after](evidence/select/interaction-pairs/lead-desktop-chosen.webp), [before](evidence/select/baseline/interaction-pairs/lead-desktop-chosen.webp) |
| Align Item With Trigger | [after](evidence/select/interaction-pairs/align-item-desktop-open.webp), [before](evidence/select/baseline/interaction-pairs/align-item-desktop-open.webp) | [after](evidence/select/interaction-pairs/align-item-desktop-keyboard.webp) | [after](evidence/select/interaction-pairs/align-item-desktop-hover.webp) | [after](evidence/select/interaction-pairs/align-item-desktop-end.webp) | [after](evidence/select/interaction-pairs/align-item-desktop-chosen.webp) |
| Groups | [after](evidence/select/interaction-pairs/groups-desktop-open.webp), [before](evidence/select/baseline/interaction-pairs/groups-desktop-open.webp) | [after](evidence/select/interaction-pairs/groups-desktop-keyboard.webp) | [after](evidence/select/interaction-pairs/groups-desktop-hover.webp) | [after](evidence/select/interaction-pairs/groups-desktop-end.webp) | [after](evidence/select/interaction-pairs/groups-desktop-chosen.webp) |
| Scrollable | [after](evidence/select/interaction-pairs/scrollable-desktop-open.webp), [before](evidence/select/baseline/interaction-pairs/scrollable-desktop-open.webp) | [after](evidence/select/interaction-pairs/scrollable-desktop-keyboard.webp) | [after](evidence/select/interaction-pairs/scrollable-desktop-hover.webp) | [after](evidence/select/interaction-pairs/scrollable-desktop-end.webp), [before](evidence/select/baseline/interaction-pairs/scrollable-desktop-end.webp) | [after](evidence/select/interaction-pairs/scrollable-desktop-chosen.webp) |
| RTL | [after](evidence/select/interaction-pairs/rtl-desktop-open.webp), [before](evidence/select/baseline/interaction-pairs/rtl-desktop-open.webp) | [after](evidence/select/interaction-pairs/rtl-desktop-keyboard.webp) | [after](evidence/select/interaction-pairs/rtl-desktop-hover.webp) | [after](evidence/select/interaction-pairs/rtl-desktop-end.webp) | [after](evidence/select/interaction-pairs/rtl-desktop-chosen.webp) |

The pairs at 390 are in the same folders, named `-mobile-` in place of `-desktop-`.

## Findings

Each finding is a measurement in the capture or the scripted steps. It held in all four theme and window combinations unless it says otherwise.

1. **Examples (fixed).** Before, RemixCN's page opened with Basic, Sides and With icons, and its 18 examples held the reference's seven in another order, with other data. The Scrollable counterpart listed 100 numbered items, and the RTL counterpart had 3 fruits and a chosen value. Now the first seven examples are the reference's, with its fruits, its five time zone groups, its placeholders, and its eight Arabic items in two groups. RemixCN's other eleven examples follow them.
2. **Widths (fixed).** Before, each trigger was only as wide as its text: 120px against the reference's 192px for the lead, 102px against 320px for Align Item, 131px against 256px for Scrollable, and 60px against 128px for RTL. Choosing a longer value then moved the trigger sideways in the scripted choose step: by 21px in the lead, 12px in Align Item, 23px in Groups and 25px in Scrollable. Now every shared trigger is as wide as the reference's at 1280, in both themes, and no choice moves it (0px in every example). The page module gives each preview the example's width, as the reference's classes do.
3. **Width at 390.** Align Item With Trigger is 308px wide on RemixCN against 260px on the reference. Both use the preview's full width (`w-full max-w-xs`), and RemixCN's preview is wider at that window. The docs renderer owns the preview's padding.
4. **The control's size ([#410](https://github.com/janhesters/remixcn/issues/410)).** The trigger is 36px tall against 32px, with a `shadow-xs` the reference doesn't draw. Items are 32px tall against 28px, so the list is taller: 230px against 200px for the lead, and 627px against 559px for Scrollable. These are Vega's measures, which [R-1228](../../AGENTS.md#accepted-decisions) keeps for Select, where the reference shows Nova's. #410 checks them once the shared styles land. Since [#232](https://github.com/janhesters/remixcn/issues/232) landed, the corner radius matches, 10px on both. The trigger's block padding is 4px against 8px: RemixCN's trigger has a minimum height and lets a long value wrap, so a narrow screen with large text shows all of it, and 4px centers one line in 36px as Vega's 8px does inside its fixed 36px. In light, the border is `rgb(134, 134, 134)` against `rgb(229, 229, 229)`: RemixCN's theme darkens control borders to 3:1 for accessibility. The text is `rgb(10, 10, 10)` against `rgb(0, 0, 0)`, and the font is Inter's stack, since RemixCN loads no font, against the reference's Geist (R-1228).
5. **Highlight on pointer open (fixed).** Base UI lines the list up with the trigger and, with nothing chosen, starts it on its first item. Before, RemixCN highlighted nothing there until the pointer moved, so in Groups, Scrollable and RTL two Arrow Down presses landed one item earlier than on the reference. Now a pointer open highlights the same item on both sites in every scripted example, at both windows: Select a fruit in the lead, Banana in Align Item, Apple in Groups, Eastern Standard Time in Scrollable and تفاح in RTL. Two Arrow Down presses, the hover, End and Home then land on the same items on both sites. A list that opens beside its trigger with nothing chosen, as in RemixCN's own Sides example, still starts with no highlight, as Base UI's does. [`test/parity-249.test.e2e.ts`](../../test/parity-249.test.e2e.ts) checks both.
6. **Focus (decided).** RemixCN keeps focus on the trigger and names the highlighted item with `aria-activedescendant`. Base UI moves focus to the item. `docs/components/select.md` records this. Escape, End, Home and a choice behave the same on both sites, and focus ends on the trigger after each close.
7. **Names (decided).** Each RemixCN trigger has its own accessible name, such as `"Fruit"`. The reference's triggers have none, so a screen reader reads only their value. The trees match otherwise, with the same placeholders, disabled and invalid states. The focus order matches in every shared example: one stop, and none for Disabled.
8. **Motion (fixed by [#1489](https://github.com/janhesters/remixcn/issues/1489)).** The reference fades and zooms the list in 100ms. RemixCN fades it in, with no zoom, since a transform would move the box the positioning measures. Both lists show at full opacity in their first frame when they cover the trigger. That was before [#1489](https://github.com/janhesters/remixcn/issues/1489). Now a list beside its trigger fades in, grows from 95% and slides 8px in 100ms, and fades and shrinks out, as the reference's does ([Popups](popups.md#what-changed)).
9. **The opened list (measured, [#410](https://github.com/janhesters/remixcn/issues/410)).** `openParts` measures the open popup in every scripted example. The highlighted item paints the same colors on both sites, `oklch(0.97 0 0)` behind `oklch(0.205 0 0)`, which the reference writes in `lab()`, and the popup's radius is 10px on both. The separator is 1px of the same border color on both: the reference paints its background, RemixCN its top border, which forced colors keep. RemixCN draws the popup's edge as a 1px border, which forced colors keep, where the reference draws a 1px ring, a shadow that forced colors drop, so RemixCN's popup is 2px wider, 194px against 192px in the lead. These differ from finding 4's measures: items are 32px tall against 28px, with 6px 8px padding against 4px 6px and an 8px gap against 6px, and the group label is 28px tall against 24px, with the same padding difference. The text inside the items is 14px on both.
10. **The opened markup (decided).** Both popups hold a `listbox` of `option`s in the same groups, with the same `aria-selected` and `data-highlighted` states. RemixCN names its listbox, such as `"Fruit"`, and keeps focus on the trigger, so its options carry no `tabindex`. The reference's options take `tabindex`, since Base UI moves focus to them (finding 6). RemixCN wraps each item's text in a `select-item-text` span and renders the indicator's span on every item, empty until it's chosen, where the reference renders it only on the chosen item. Both hide the indicator from assistive technology, so the trees match apart from the listbox's name.

## Checks that don't apply

- The eleven RemixCN-only examples have no reference counterpart, so they're measured on RemixCN only.
- The scripted steps run only on the shared examples with an enabled trigger. Disabled and Invalid aren't scripted: Disabled can't open, and Invalid opens like the lead.
- Hover on a phone-sized window uses the mouse. The script doesn't emulate touch.

## What completes this row

Nothing: every difference is settled in [the shared records](README.md#outstanding-differences), fixed or kept with its reason.

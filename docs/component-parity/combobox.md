# Combobox

**Result: Differs, for Remix or accessibility.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its controls keep no hover look since [#1633](batches/1633/README.md#results) and [#1653](batches/1653/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the list opens below while it fits there, focus stays in the field, and disabled chips are dimmed.

**Its own batch.** [#249](https://github.com/janhesters/remixcn/issues/249) puts the reference's lead and eleven examples first on RemixCN's page, in the same order, with the same data and widths. The examples gain the separators between groups, the right-to-left chips, and the popup's first item. The popups now open, move their highlight, close and give focus back as the reference's do. A press or an arrow key now opens each list on the item the reference highlights, Popup keeps Select country as its value, and Popup's trigger and list take the reference's look, width and place. The chevron, the clear icon and the input's padding match too. [#1496](https://github.com/janhesters/remixcn/issues/1496) then matched the control's sizes, its cursors, and the keys and taps on the chevron, the chips and Popup. What's left is the shared ring, colors and font, which [#1477](https://github.com/janhesters/remixcn/issues/1477) records.

## Nova measures (#1496)

[#1496](https://github.com/janhesters/remixcn/issues/1496) settles rows 15, 16, 23, 24 and 71 of the [earlier decisions](prior-decisions.md#decisions) for Combobox, and the differences the [style comparison](style-differences.md) gave this issue. It replaces findings 4, 8, 11 and 13 below where they disagree.

| Input | Value |
| --- | --- |
| Captured | 2026-12-23, by [`batches/1496/combobox.ts`](batches/1496/combobox.ts) |
| Reference | https://ui.shadcn.com/docs/components/base/combobox, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, style `base-nova` |
| Before | `ee05e9d85`, the last commit of [#1570](https://github.com/janhesters/remixcn/pull/1570), which this change started from. Main has it as `2b9599cfb`, with the same Combobox. Input Group ([#1492](https://github.com/janhesters/remixcn/issues/1492)), Select's options ([#1494](https://github.com/janhesters/remixcn/issues/1494)) and Item ([#1509](https://github.com/janhesters/remixcn/issues/1509)) had Nova's sizes there |
| After | `9b56c39da` of [#1579](https://github.com/janhesters/remixcn/pull/1579) |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 with a mouse and 390×844 with touch, light and dark |

Pictures of shadcn, before and after at one scale:

| Window and theme | At rest and focused | Open |
| --- | --- | --- |
| 1280×800 light | [states](evidence/combobox/1496/pairs/desktop-light-states.webp) | [lists](evidence/combobox/1496/pairs/desktop-light-lists.webp) |
| 1280×800 dark | [states](evidence/combobox/1496/pairs/desktop-dark-states.webp) | [lists](evidence/combobox/1496/pairs/desktop-dark-lists.webp) |
| 390×844 light | [states](evidence/combobox/1496/pairs/mobile-light-states.webp) | [lists](evidence/combobox/1496/pairs/mobile-light-lists.webp) |
| 390×844 dark | [states](evidence/combobox/1496/pairs/mobile-dark-states.webp) | [lists](evidence/combobox/1496/pairs/mobile-dark-lists.webp) |

| Measure | shadcn | Before | After |
| --- | --- | --- | --- |
| Input's group and Popup's trigger, height | 32px | 32px | 32px |
| Chips box, height | 32px | 36px | 32px |
| Chips box, padding and gap | 4px, 4px | 6px, 6px | 4px, 4px |
| Chips box, shadow | none | 0 1px 2px at 5% black | none |
| Chip, height | 21px | 22px | 21px |
| Chip's place, from the box's top and start | 5.5px, 5px | 7px, 7px | 5.5px, 5px |
| Chip's remove icon, opacity | 50% | 70% | 50% |
| Cursor over a chip | default | text | default |
| Cursor over a disabled combobox's chevron | text | default | text |
| Chevron's fill while the list is open, under the pointer, in light | none | rgb(245, 245, 245) | none |
| The same in dark | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% | rgb(38, 38, 38) at 50% |
| Option's height, and one with two lines | 28px, 47.25px | the same | the same |
| Highlighted option's second line, light and dark | rgb(23, 23, 23), rgb(250, 250, 250) | rgb(115, 115, 115), rgb(161, 161, 161) | rgb(23, 23, 23), rgb(250, 250, 250) |
| Popup's trigger in dark, border while focused | white at 15% | rgb(115, 115, 115) | white at 15% |
| Popup's trigger in dark, fill while open | white at 4% | rgb(38, 38, 38) | white at 4% |

**Presses.** Real clicks, and taps on the phone, just inside each of the four edges open the list from the input, the chevron and Popup's trigger, and choose an option, on all three. The areas are equal too, apart from the font's widths: 32.5px tall for the controls, 28px for an option and 24.5px square for the chevron, the clear button and a chip's remove button.

**Keys, clicks and taps.** [`moves.md`](evidence/combobox/1496/moves.md) compares 92 sequences. 44 ended as on shadcn's page before, and 83 do now:

- In Popup's search, Home and End highlight the first and the last option. In every other input they still move the caret.
- The chevron keeps the focus after a tap or a key, so no on-screen keyboard covers the list. Arrow Down and Arrow Up on it open the list and go on in the input. A mouse press still goes to the input.
- A tap on Popup's trigger moves focus to the popup, not to its search.
- Alt+Arrow Down opens the list with the same option highlighted as Arrow Down.
- A press outside Popup gives focus back to its trigger, however long the button is down. A press or tap outside an input's list leaves the input, so the on-screen keyboard stays away.
- The highlight goes once the mouse leaves the options, so Enter then chooses nothing.
- A chip's remove button takes the chip's arrow keys, Backspace and Delete.

**One Tab stop (row 71).** shadcn's chevron is a second Tab stop. RemixCN's isn't: from the input, Arrow Down and Arrow Up open the same list with the same option highlighted, so the second stop adds a key press and no function.

What still differs:

| Difference | shadcn | RemixCN | Why | Owner |
| --- | --- | --- | --- | --- |
| Tab from the input (`combobox-08327`, row 71) | stops at the chevron | goes on to the next control | The arrow keys open the same list from the input | None: kept |
| The list's side (`1489-list-placement`) | above, where a list of 252px has room below | below | shadcn's list asks for more room than it takes. RemixCN's opens where the reader's eye goes next while it fits whole. Its size, start and 6px gap match | None: kept |
| Disabled chips (`1487-disabled-chips`) | look enabled | dimmed to 50% with a muted fill | They can't be used, and now they look like every other disabled field | None: kept |
| When the chevron opens the list | as the mouse goes down | as it comes up | Sliding off the button still cancels the press ([WCAG 2.5.2](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html)) | None: kept |
| Space pressed twice on the chevron | leaves the list open | closes it, as a second click does on both | A key that opens the list should close it | None: kept |
| Home in Popup's search, after typing | also moves the caret to the start | leaves the caret, so typing goes on | The highlight is what the key moves there | None: kept |
| Shift+Home and Ctrl+Home in Popup's search | move the highlight | select the text, or move the caret | They edit the text, as in every text field | None: kept |
| Keys after a tap on Popup's trigger | an arrow, Home, End or a letter does nothing | goes on in the search | A dead key helps nobody | None: kept |
| A choice by tap, where a clear button replaces the chevron | focus is lost | focus moves to the clear button | The keyboard goes on from there | None: kept |
| Cursor over the chips box | default | text | A press on it focuses its input | None: kept |
| The list's edge, and the separator | a 1px shadow, a fill | a 1px border each, so the list is 2px taller and its options 2px narrower | Forced colors drop shadows and fills | None: kept |
| Input Group's list | starts 3px before its group | starts at its group's edge | The edges line up | None: kept |
| Padding of the input, the addon and the remove button | 4px, 8px, none | none, 3.2px, 4px | The same places and press areas; [Input Group](input-group.md#what-stays-different) explains the first two | None: kept |
| Hidden inputs (`combobox-ff30c`) | an extra hidden text input | a native select | It holds the form value, and is the control without JavaScript | None: kept |
| Names (`combobox-91eb3`) | the chips' input and the buttons have none | each has its own | A screen reader says what each does. The script paired controls by name, so it called these missing | None: kept |
| Focus ring | 3px, at 50% | 2px outline | The shared ring | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Highlighted option in dark; text in light | rgb(64, 64, 64); black | rgb(38, 38, 38); rgb(10, 10, 10) | shadcn's site sets its own colors. The Neutral theme it installs has RemixCN's ([row 8](prior-decisions.md#decisions)) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Widths of texts, and what grows with them | Geist | Inter's stack | RemixCN loads no font ([row 9](prior-decisions.md#decisions)) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |

With more contrast, the remove icon is 70% opaque, and the search and the dark chips box take lighter tints, so their text stays readable on the stronger colors. Forced colors draw the list's edge, the separator and the focus outline. Reduced motion changes no measure. [`looks.md`](evidence/combobox/1496/looks.md) has every value and each setting, and shows them in pictures.

## The comparison of 3 December

This page compares the public sites before the fix with this branch's Pages build after it.

## Capture inputs

| Input | Before | After |
| --- | --- | --- |
| Captured | `2026-12-02T22:43:01Z`, steps from `2026-12-02T22:52:09Z` | `2026-12-03T20:46:12Z` at commit `81fdbb4b`, and the scripted steps from `2026-12-03T20:48:05Z` at the same commit |
| Reference | https://ui.shadcn.com/docs/components/base/combobox, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, uncustomized Base UI view (Nova, Neutral, Lucide), in a fresh context | The same page, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/combobox/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | This branch's `bun run build:site`, served by `preview:site` |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 | The same |
| Windows | 1280×800 and 390×844, device scale 1, light and dark, motion on | The same |
| Reproduce | [`batches/249/README.md`](batches/249/README.md) | The same |

The evidence is in [`evidence/combobox/`](evidence/combobox/):

- [`summary.md`](evidence/combobox/summary.md) and [`capture.json`](evidence/combobox/capture.json) hold the capture after the fix: computed styles, structure, accessibility tree, focus order and pairs for every example, theme and window. [`baseline/`](evidence/combobox/baseline/summary.md) holds the same before the fix.
- [`interactions.json`](evidence/combobox/interactions.json) holds the popup steps of [`interactions.ts`](batches/249/interactions.ts), before (`baseline`) and after (`fix`). Their pairs are in [`interaction-pairs/`](evidence/combobox/interaction-pairs/) and [`baseline/interaction-pairs/`](evidence/combobox/baseline/interaction-pairs/). After each open and after the keys, `openParts` and `keyboardParts` record the opened popup on both sites: the computed styles of its search input, list, label, item, highlighted item, indicator and separator, its markup, and its accessibility tree. The steps after the fix scroll each control toward 200px below the window's top on both sites and record where it ends up.

## Example inventory

The reference has a lead preview and eleven examples. Before the fix, RemixCN had a counterpart for each but RTL's chips, in another order, with other data. Now the reference's examples come first, in its order, and RemixCN's own follow. RemixCN's Groups example now draws the separators, so its separate Groups and separator example is gone.

| Reference | RemixCN | After, 1280×800 light | After, 390×844 dark | Before, 1280×800 light |
| --- | --- | --- | --- | --- |
| Lead preview | `ComboboxBasic` | [pair](evidence/combobox/pairs/lead-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/lead-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/lead-desktop-light-rest.webp) |
| Basic | `ComboboxBasic` | [pair](evidence/combobox/pairs/basic-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/basic-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/basic-desktop-light-rest.webp) |
| Multiple | `ComboboxMultiple` | [pair](evidence/combobox/pairs/multiple-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/multiple-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/multiple-desktop-light-rest.webp) |
| Clear Button | `ComboboxWithClear` | [pair](evidence/combobox/pairs/clear-button-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/clear-button-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/clear-button-desktop-light-rest.webp) |
| Groups | `ComboboxWithGroups` | [pair](evidence/combobox/pairs/groups-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/groups-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/groups-desktop-light-rest.webp) |
| Custom Items | `ComboboxWithCustomItems` | [pair](evidence/combobox/pairs/custom-items-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/custom-items-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/custom-items-desktop-light-rest.webp) |
| Invalid | `ComboboxInvalid` | [pair](evidence/combobox/pairs/invalid-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/invalid-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/invalid-desktop-light-rest.webp) |
| Disabled | `ComboboxDisabled` | [pair](evidence/combobox/pairs/disabled-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/disabled-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/disabled-desktop-light-rest.webp) |
| Auto Highlight | `ComboboxAutoHighlight` | [pair](evidence/combobox/pairs/auto-highlight-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/auto-highlight-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/auto-highlight-desktop-light-rest.webp) |
| Popup | `ComboboxInPopup` | [pair](evidence/combobox/pairs/popup-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/popup-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/popup-desktop-light-rest.webp) |
| Input Group | `ComboboxInputAddon` | [pair](evidence/combobox/pairs/input-group-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/input-group-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/input-group-desktop-light-rest.webp) |
| RTL | `ComboboxRtl` | [pair](evidence/combobox/pairs/rtl-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/rtl-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/rtl-desktop-light-rest.webp) |
| None | `ComboboxSides` (RemixCN only) | [pair](evidence/combobox/pairs/sides-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/sides-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/sides-desktop-light-rest.webp) |
| None | `ComboboxLargeList` (RemixCN only) | [pair](evidence/combobox/pairs/large-list-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/large-list-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/large-list-desktop-light-rest.webp) |
| None | `ComboboxWithForm` (RemixCN only) | [pair](evidence/combobox/pairs/form-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/form-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/form-desktop-light-rest.webp) |
| None | `ComboboxMultipleDisabled` (RemixCN only) | [pair](evidence/combobox/pairs/multiple-disabled-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/multiple-disabled-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/multiple-disabled-desktop-light-rest.webp) |
| None | `ComboboxMultipleInvalid` (RemixCN only) | [pair](evidence/combobox/pairs/multiple-invalid-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/multiple-invalid-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/multiple-invalid-desktop-light-rest.webp) |
| None | `ComboboxMultipleNoRemove` (RemixCN only) | [pair](evidence/combobox/pairs/multiple-no-remove-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/multiple-no-remove-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/multiple-no-remove-desktop-light-rest.webp) |
| None | `ComboboxInDialog` (RemixCN only) | [pair](evidence/combobox/pairs/dialog-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/dialog-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/dialog-desktop-light-rest.webp) |
| None | `ComboboxWithOtherInputs` (RemixCN only) | [pair](evidence/combobox/pairs/other-inputs-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/other-inputs-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/other-inputs-desktop-light-rest.webp) |
| None | `ComboboxDisabledItems` (RemixCN only) | [pair](evidence/combobox/pairs/disabled-items-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/disabled-items-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/disabled-items-desktop-light-rest.webp) |
| None | `ComboboxControlled` (RemixCN only) | [pair](evidence/combobox/pairs/controlled-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/controlled-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/controlled-desktop-light-rest.webp) |
| None | `ComboboxAsync` (RemixCN only) | [pair](evidence/combobox/pairs/async-desktop-light-rest.webp) | [pair](evidence/combobox/pairs/async-mobile-dark-rest.webp) | [pair](evidence/combobox/baseline/pairs/async-desktop-light-rest.webp) |

The other two combinations, 1280 in dark and 390 in light, are in [the summary](evidence/combobox/summary.md).

## Changed states

The script opens each shared popup on both sites, at 1280×800 and 390×844 in light. Each pair shows the open popup beside its preview, after the step it names:

| Example | Opened by pointer | Two Arrow Down presses | Hover on the third item | End | Chosen, closed |
| --- | --- | --- | --- | --- | --- |
| Lead preview | [after](evidence/combobox/interaction-pairs/lead-desktop-open.webp), [before](evidence/combobox/baseline/interaction-pairs/lead-desktop-open.webp) | [after](evidence/combobox/interaction-pairs/lead-desktop-keyboard.webp), [before](evidence/combobox/baseline/interaction-pairs/lead-desktop-keyboard.webp) | [after](evidence/combobox/interaction-pairs/lead-desktop-hover.webp) | [after](evidence/combobox/interaction-pairs/lead-desktop-end.webp) | [after](evidence/combobox/interaction-pairs/lead-desktop-chosen.webp), [before](evidence/combobox/baseline/interaction-pairs/lead-desktop-chosen.webp) |
| Multiple | [after](evidence/combobox/interaction-pairs/multiple-desktop-open.webp), [before](evidence/combobox/baseline/interaction-pairs/multiple-desktop-open.webp) | [after](evidence/combobox/interaction-pairs/multiple-desktop-keyboard.webp), [before](evidence/combobox/baseline/interaction-pairs/multiple-desktop-keyboard.webp) | [after](evidence/combobox/interaction-pairs/multiple-desktop-hover.webp) | [after](evidence/combobox/interaction-pairs/multiple-desktop-end.webp) | [after](evidence/combobox/interaction-pairs/multiple-desktop-chosen.webp), [before](evidence/combobox/baseline/interaction-pairs/multiple-desktop-chosen.webp) |
| Groups | [after](evidence/combobox/interaction-pairs/groups-desktop-open.webp), [before](evidence/combobox/baseline/interaction-pairs/groups-desktop-open.webp) | [after](evidence/combobox/interaction-pairs/groups-desktop-keyboard.webp), [before](evidence/combobox/baseline/interaction-pairs/groups-desktop-keyboard.webp) | [after](evidence/combobox/interaction-pairs/groups-desktop-hover.webp) | [after](evidence/combobox/interaction-pairs/groups-desktop-end.webp) | [after](evidence/combobox/interaction-pairs/groups-desktop-chosen.webp), [before](evidence/combobox/baseline/interaction-pairs/groups-desktop-chosen.webp) |
| Custom Items | [after](evidence/combobox/interaction-pairs/custom-items-desktop-open.webp) | [after](evidence/combobox/interaction-pairs/custom-items-desktop-keyboard.webp) | [after](evidence/combobox/interaction-pairs/custom-items-desktop-hover.webp) | [after](evidence/combobox/interaction-pairs/custom-items-desktop-end.webp) | [after](evidence/combobox/interaction-pairs/custom-items-desktop-chosen.webp) |
| Popup | [after](evidence/combobox/interaction-pairs/popup-desktop-open.webp), [before](evidence/combobox/baseline/interaction-pairs/popup-desktop-open.webp) | [after](evidence/combobox/interaction-pairs/popup-desktop-keyboard.webp), [before](evidence/combobox/baseline/interaction-pairs/popup-desktop-keyboard.webp) | [after](evidence/combobox/interaction-pairs/popup-desktop-hover.webp) | [after](evidence/combobox/interaction-pairs/popup-desktop-end.webp) | [after](evidence/combobox/interaction-pairs/popup-desktop-chosen.webp), [before](evidence/combobox/baseline/interaction-pairs/popup-desktop-chosen.webp) |
| Input Group | [after](evidence/combobox/interaction-pairs/input-group-desktop-open.webp), [before](evidence/combobox/baseline/interaction-pairs/input-group-desktop-open.webp) | [after](evidence/combobox/interaction-pairs/input-group-desktop-keyboard.webp), [before](evidence/combobox/baseline/interaction-pairs/input-group-desktop-keyboard.webp) | [after](evidence/combobox/interaction-pairs/input-group-desktop-hover.webp) | [after](evidence/combobox/interaction-pairs/input-group-desktop-end.webp) | [after](evidence/combobox/interaction-pairs/input-group-desktop-chosen.webp), [before](evidence/combobox/baseline/interaction-pairs/input-group-desktop-chosen.webp) |
| RTL | [after](evidence/combobox/interaction-pairs/rtl-desktop-open.webp), [before](evidence/combobox/baseline/interaction-pairs/rtl-desktop-open.webp) | [after](evidence/combobox/interaction-pairs/rtl-desktop-keyboard.webp), [before](evidence/combobox/baseline/interaction-pairs/rtl-desktop-keyboard.webp) | [after](evidence/combobox/interaction-pairs/rtl-desktop-hover.webp) | [after](evidence/combobox/interaction-pairs/rtl-desktop-end.webp) | [after](evidence/combobox/interaction-pairs/rtl-desktop-chosen.webp), [before](evidence/combobox/baseline/interaction-pairs/rtl-desktop-chosen.webp) |

The pairs at 390 are in the same folders, named `-mobile-` in place of `-desktop-`. Auto Highlight opens like the lead, so the script leaves it out; RTL uses `autoHighlight` too.

## Findings

Each finding is a measurement in the capture or the scripted steps. It held in all four theme and window combinations unless it says otherwise.

1. **Examples (fixed).** Before, RemixCN's examples held the reference's in another order, with other data. Its RTL counterpart was a single fruit combobox, where the reference shows chips of Arabic categories. Its Popup listed 34 countries with Switzerland chosen, and its Groups drew no separators. Now each shared example has the reference's frameworks, time zones, countries and categories. That covers Popup's first item, Select country, and RTL's chips with a highlighted first match. Groups draws a separator between groups.
2. **Widths (fixed).** Before, Multiple was 268px wide against the reference's 320px, and Popup's trigger 114px against 256px, so choosing a country moved Popup's trigger 9px sideways. Now Multiple, Popup and RTL match the reference's widths at 1280 (320px, 256px and 320px), and no single choice moves its control. Choosing in Multiple moves the chips' input on both sites, by 88px and 83px, since a new chip takes its place. The input combobox is 227px wide against 236px: its input is 20 characters wide on both sites, so its width comes from the font, Inter's stack against the reference's Geist (R-1228).
3. **Width at 390.** Multiple and RTL are 308px wide on RemixCN against 260px on the reference. Both fill the preview's width up to 20rem, and RemixCN's preview is wider at that window. The docs renderer owns the preview's padding.
4. **The control's size (fixed by [#1496](#nova-measures-1496)).** This is how it was on 3 December. The input group is 36px tall against 32px, with a `shadow-xs` the reference doesn't draw. The chips box has 6px padding and gap against 4px, and its chips are 22px tall against 21px. A disabled group stays transparent, where the reference fills it with gray. These are Vega's measures, which [R-1228](../../AGENTS.md#accepted-decisions) keeps for Combobox and Input Group, where the reference shows Nova's. #410 checks them once the shared styles land. Since [#232](https://github.com/janhesters/remixcn/issues/232) landed, the corner radius matches, 10px on both. This batch fixed the rest of the control: the chevron and the clear icon are 16px, as on the reference, where they were 12px; the input keeps 6px beside its buttons, as the reference's does, where the group's `combobox-input` slot kept InputGroup's rule from it; and the chips' remove button overhangs its chip, as the reference's does, so the chip keeps its own height. The chevron and the clear button show a pointer cursor, as RemixCN's Button does (`docs/components/button.md`), and the chips box a text cursor, since a press on it focuses its input. In light, the control borders are `rgb(134, 134, 134)` against `rgb(229, 229, 229)`: RemixCN's theme darkens them to 3:1 for accessibility.
5. **Highlight on opening (fixed).** Base UI highlights the chosen item when a list opens, in a multiple combobox the last one chosen. Before, RemixCN highlighted nothing until a key or the pointer moved, so in Multiple, Popup and RTL two Arrow Down presses landed one item earlier than on the reference. Now a pointer open and a key open highlight the same item on both sites in every scripted example, at both windows: Next.js in Multiple, Select country in Popup and التكنولوجيا in RTL, and none where nothing is chosen. Two Arrow Down presses and the hover then land on the same items on both sites: Nuxt.js, Australia and الأعمال. [`test/parity-249.test.e2e.ts`](../../test/parity-249.test.e2e.ts) checks that a multiple combobox opens on the item chosen last.
6. **Popup (fixed).** Popup starts on the item Select country, whose value is empty. Before, RemixCN showed it as a placeholder, in `rgb(110, 111, 111)`, and dropped it as the value once the script ran, since the server marked two empty options selected. Now both sites show it as the chosen value, in the foreground color, and open the list with it highlighted. The trigger is the reference's outline button: 32px tall with 10px padding, a white background in light and no shadow, where it was 36px, transparent and shadowed. The list is 284px wide on both, 1.75rem wider than the trigger, and opens at the same place below it, 238px from the window's top at both windows. [`test/parity-249.test.e2e.ts`](../../test/parity-249.test.e2e.ts) checks the value, the highlight and the width.
7. **The side the list opens on (same).** With each control scrolled toward 200px below the window's top, both sites open every list below it, at both windows. Every control lands within 1px of 200px, apart from the reference's RTL, the last example on its page, which lands at 208px at 1280 and 233px at 390. Its list still opens below. In the first steps, the reference opened the lists of Groups, Input Group and Popup above the control at 1280. Its page had scrolled each control to another height, and the script now lines both sites up first.
8. **Focus (decided, and the chevron's taps and keys changed by [#1496](#nova-measures-1496)).** RemixCN keeps focus in the input, or in the popup's search, and names the highlighted item with `aria-activedescendant`, as Base UI does. The chevron beside an input isn't a tab stop on RemixCN, as in the ARIA Authoring Practices' combobox, and `docs/components/combobox.md` records it. On the reference, Tab stops on it too, so its input combobox has two stops against one. Escape closes every list on both sites. A choice closes the single comboboxes' lists on both sites, and leaves the lists of Multiple and RTL open on both, so more chips can follow. Focus stays in the input, or goes back to Popup's trigger once its list closes.
9. **Names (decided).** Each RemixCN combobox has its own accessible name, such as `"Framework"`, and its chevron and clear buttons are named `"Show suggestions"` and `"Clear"`. On the reference, the input is named by its placeholder, the chips' inputs and the buttons have no name, and the chevron is an image in the tree. The trees match otherwise, with the same disabled and invalid states.
10. **Motion (fixed by [#1489](https://github.com/janhesters/remixcn/issues/1489)).** The reference fades and zooms the list in 100ms. RemixCN fades it in, with no zoom, since a transform would move the box the positioning measures. That was before [#1489](https://github.com/janhesters/remixcn/issues/1489). Now the list fades in, grows from 95% and slides 8px in 100ms, and fades and shrinks out, as the reference's does ([Popups](popups.md#what-changed)).
11. **The opened list (options fixed by [#1494](https://github.com/janhesters/remixcn/issues/1494)).** This is how it was on 3 December. `openParts` measures the open popup in every scripted example. The highlighted item paints the same colors on both sites, `oklch(0.97 0 0)` behind `oklch(0.205 0 0)`, which the reference writes in `lab()`, and the popup's radius is 10px on both. The group labels match in height, padding and color. The separator is 1px of the same border color on both: the reference paints its background, RemixCN its top border, which forced colors keep. RemixCN draws the popup's edge as a 1px border, which forced colors keep, where the reference draws a 1px ring, a shadow that forced colors drop. Each list is as wide as the reference's but for the font: RemixCN's takes its group's width, 227px in the lead, and the reference's its input's plus 1.75rem, 235px. Input Group's list is 240px on both and starts at its group's start on both. These differ from finding 4's measures: items are 32px tall against 28px, with 6px 8px padding against 4px 6px, so the lead's list is 170px tall against 148px. Popup's search is 34px tall against 32px, and the reference keeps an empty addon at its end, so its text stops 4px earlier. The text inside the items is 14px on both.
12. **The opened markup (decided).** Both popups hold a `listbox` of `option`s in the same groups, with the same `aria-selected` and `data-highlighted` states, and Custom Items renders the same Item title and description in each option. RemixCN names each listbox, such as `"Framework"`, adds a polite status that announces the number of results, and renders the indicator's span on every item, empty until it's chosen. The reference's listbox has no name, and renders the indicator only on the chosen item. Popup's dialog is named `"Country"` on RemixCN and has no name on the reference. On both, its Select country option starts selected (finding 6).
13. **Home and End in Popup's search (fixed by [#1496](#nova-measures-1496)).** They move the highlight now, as the reference's do. On 3 December, in Popup, the reference's Home and End move the highlight to the first and the last item, United States, since Base UI lines that list up with the trigger, not the search. RemixCN's search keeps Home and End for the caret, as every RemixCN combobox input does and as the ARIA Authoring Practices' editable combobox does, and `docs/components/combobox.md` lists them. In the other examples, Home and End move the caret on both sites.

## Checks that don't apply

- The eleven RemixCN-only examples have no reference counterpart, so they're measured on RemixCN only.
- Basic is the lead on both sites, so the steps run on the lead only. Clear Button and Invalid open like it. Disabled can't open.
- Hover on a phone-sized window uses the mouse. The script doesn't emulate touch.

## What completes this row

Nothing: every difference is settled in [the shared records](README.md#outstanding-differences), fixed or kept with its reason.

## After a tap (#1653)

[#1653](batches/1653/README.md) compared these controls with shadcn's live page, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, on two builds of 27 December 2026: `77bbf33b8` before and `68cefa951` after. This is the hover look each keeps on a phone's screen once a tap left the pointer on it:

| Control | shadcn | Before | After |
| --- | --- | --- | --- |
| The Popup trigger | Nothing | Fill `rgb(245, 245, 245)`; dark: fill `rgba(255, 255, 255, 0.07)` | **Nothing** |
| A chip's remove button | Nothing | Opacity `1` | **Nothing** |

Each tap still does what it did. The mouse's hover and press, the keyboard's focus and Enter read the same before and after. The pictures show each control and state at one scale, shadcn, before and after:

| 390×844, light | 390×844, dark | 1280×800, light | 1280×800, dark |
| --- | --- | --- | --- |
| [picture](evidence/family/1653/pairs/combobox-phone-light.webp) | [picture](evidence/family/1653/pairs/combobox-phone-dark.webp) | [picture](evidence/family/1653/pairs/combobox-desktop-light.webp) | [picture](evidence/family/1653/pairs/combobox-desktop-dark.webp) |

# Command

**Result: Pending.** [#1477's comparison](batches/1477/README.md#results) measured it beside shadcn's live page after the move to Nova. Still open: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)), and a press on a command before the search has focus leaves focus on nothing ([#1634](https://github.com/janhesters/remixcn/issues/1634)). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the match order (row 55), and focus after a choice (row 72).

**Its own batch.** [#249](https://github.com/janhesters/remixcn/issues/249) makes RemixCN's lead the reference's menu: bordered, 24rem wide, with Calculator disabled. The arrow keys now skip Calculator as the reference's do. The dialog examples use the reference's items and icons, and the RTL example matches the lead. The input row is 2rem tall, as the reference's is. A choice now leaves the dialog open, as the reference's does. Since [#232](https://github.com/janhesters/remixcn/issues/232) landed, the corners, the 384px dialog and the 32px Open Menu button match too. What's left:

- the docs preview's size: at 390 RemixCN's preview is wider, and while a search filters the lead, the reference's preview keeps the lead's height where RemixCN's fits it to the results. The site's preview owns both, so [#410](https://github.com/janhesters/remixcn/issues/410) checks them with the shared styles;
- the order of an equal match next to a disabled item, which follows from how cmdk sorts.

This page compares the public sites before the fix with this branch's Pages build after it.

## Capture inputs

| Input | Before | After |
| --- | --- | --- |
| Captured | `2026-12-02T22:41:35Z`, steps rerun from `2026-12-02T22:59:49Z` | `2026-12-03T20:26:19Z` at commit `163d861b`, and the scripted steps from `2026-12-03T20:27:00Z` at the same commit |
| Reference | https://ui.shadcn.com/docs/components/base/command, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, uncustomized Base UI view (Nova, Neutral, Lucide), in a fresh context | The same page, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/command/, the deployed site, last modified Wed, 02 Dec 2026 21:04:25 GMT | This branch's `bun run build:site`, served by `preview:site` |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 | The same |
| Windows | 1280×800 and 390×844, device scale 1, light and dark, motion on | The same |
| Reproduce | [`batches/249/README.md`](batches/249/README.md) | The same |

The evidence is in [`evidence/command/`](evidence/command/):

- [`summary.md`](evidence/command/summary.md) and [`capture.json`](evidence/command/capture.json) hold the capture after the fix: computed styles, structure, accessibility tree, focus order and pairs for every example, theme and window. [`baseline/`](evidence/command/baseline/summary.md) holds the same before the fix.
- [`interactions.json`](evidence/command/interactions.json) holds the steps of [`interactions.ts`](batches/249/interactions.ts), before (`baseline`) and after (`fix`). Their pairs are in [`interaction-pairs/`](evidence/command/interaction-pairs/) and [`baseline/interaction-pairs/`](evidence/command/baseline/interaction-pairs/). After the lead takes focus, after each dialog opens and after the keys, `openParts` and `keyboardParts` record the command on both sites: the computed styles of its input, list, group heading, item, highlighted item, disabled item, separator and shortcut, its markup, and its accessibility tree. The steps after the fix scroll each opener toward 200px below the window's top on both sites and record where it ends up.

## Example inventory

The reference has a lead preview and five examples. Four of them open a Command in a dialog from an Open Menu button, so the capture measures the button at rest and the script opens the dialog. Before the fix, RemixCN had a counterpart for each, with other items. Now the reference's come first, in its order, and RemixCN's own follow.

| Reference | RemixCN | After, 1280×800 light | After, 390×844 dark | Before, 1280×800 light |
| --- | --- | --- | --- | --- |
| Lead preview | `CommandInline` | [pair](evidence/command/pairs/lead-desktop-light-rest.webp) | [pair](evidence/command/pairs/lead-mobile-dark-rest.webp) | [pair](evidence/command/baseline/pairs/lead-desktop-light-rest.webp) |
| Basic | `CommandBasic` | [pair](evidence/command/pairs/basic-desktop-light-rest.webp) | [pair](evidence/command/pairs/basic-mobile-dark-rest.webp) | [pair](evidence/command/baseline/pairs/basic-desktop-light-rest.webp) |
| Shortcuts | `CommandWithShortcuts` | [pair](evidence/command/pairs/shortcuts-desktop-light-rest.webp) | [pair](evidence/command/pairs/shortcuts-mobile-dark-rest.webp) | [pair](evidence/command/baseline/pairs/shortcuts-desktop-light-rest.webp) |
| Groups | `CommandWithGroups` | [pair](evidence/command/pairs/groups-desktop-light-rest.webp) | [pair](evidence/command/pairs/groups-mobile-dark-rest.webp) | [pair](evidence/command/baseline/pairs/groups-desktop-light-rest.webp) |
| Scrollable | `CommandManyItems` | [pair](evidence/command/pairs/scrollable-desktop-light-rest.webp) | [pair](evidence/command/pairs/scrollable-mobile-dark-rest.webp) | [pair](evidence/command/baseline/pairs/scrollable-desktop-light-rest.webp) |
| RTL | `CommandRtl` | [pair](evidence/command/pairs/rtl-desktop-light-rest.webp) | [pair](evidence/command/pairs/rtl-mobile-dark-rest.webp) | [pair](evidence/command/baseline/pairs/rtl-desktop-light-rest.webp) |
| None | `CommandWithKeyboardShortcut` (RemixCN only) | [pair](evidence/command/pairs/keyboard-shortcut-desktop-light-rest.webp) | [pair](evidence/command/pairs/keyboard-shortcut-mobile-dark-rest.webp) | [pair](evidence/command/baseline/pairs/keyboard-shortcut-desktop-light-rest.webp) |
| None | `CommandYourFilter` (RemixCN only) | [pair](evidence/command/pairs/your-filter-desktop-light-rest.webp) | [pair](evidence/command/pairs/your-filter-mobile-dark-rest.webp) | [pair](evidence/command/baseline/pairs/your-filter-desktop-light-rest.webp) |
| None | `CommandChecked` (RemixCN only) | [pair](evidence/command/pairs/checked-desktop-light-rest.webp) | [pair](evidence/command/pairs/checked-mobile-dark-rest.webp) | [pair](evidence/command/baseline/pairs/checked-desktop-light-rest.webp) |

The other two combinations, 1280 in dark and 390 in light, are in [the summary](evidence/command/summary.md).

## Changed states

The script drives the lead in place: two Arrow Down presses, a hover on the third enabled item, End and Home, and typing "cal". It opens the Basic, Shortcuts, Groups and Scrollable dialogs by pointer and by key, moves the highlight, closes them with Escape, and clicks the second enabled item. Each pair shows the result beside its preview, at 1280×800 in light:

| Example | Opened | Two Arrow Down presses | Hover on the third item | End | Typed "cal", or chosen |
| --- | --- | --- | --- | --- | --- |
| Lead preview | In place | [after](evidence/command/interaction-pairs/lead-desktop-keyboard.webp), [before](evidence/command/baseline/interaction-pairs/lead-desktop-keyboard.webp) | [after](evidence/command/interaction-pairs/lead-desktop-hover.webp), [before](evidence/command/baseline/interaction-pairs/lead-desktop-hover.webp) | In the steps | [after](evidence/command/interaction-pairs/lead-desktop-filtered.webp), [before](evidence/command/baseline/interaction-pairs/lead-desktop-filtered.webp) |
| Basic | [after](evidence/command/interaction-pairs/basic-desktop-open.webp), [before](evidence/command/baseline/interaction-pairs/basic-desktop-open.webp) | [after](evidence/command/interaction-pairs/basic-desktop-keyboard.webp) | [after](evidence/command/interaction-pairs/basic-desktop-hover.webp) | [after](evidence/command/interaction-pairs/basic-desktop-end.webp) | [after](evidence/command/interaction-pairs/basic-desktop-chosen.webp), [before](evidence/command/baseline/interaction-pairs/basic-desktop-chosen.webp) |
| Shortcuts | [after](evidence/command/interaction-pairs/shortcuts-desktop-open.webp) | [after](evidence/command/interaction-pairs/shortcuts-desktop-keyboard.webp) | [after](evidence/command/interaction-pairs/shortcuts-desktop-hover.webp) | [after](evidence/command/interaction-pairs/shortcuts-desktop-end.webp) | [after](evidence/command/interaction-pairs/shortcuts-desktop-chosen.webp) |
| Groups | [after](evidence/command/interaction-pairs/groups-desktop-open.webp) | [after](evidence/command/interaction-pairs/groups-desktop-keyboard.webp) | [after](evidence/command/interaction-pairs/groups-desktop-hover.webp) | [after](evidence/command/interaction-pairs/groups-desktop-end.webp) | [after](evidence/command/interaction-pairs/groups-desktop-chosen.webp) |
| Scrollable | [after](evidence/command/interaction-pairs/scrollable-desktop-open.webp), [before](evidence/command/baseline/interaction-pairs/scrollable-desktop-open.webp) | [after](evidence/command/interaction-pairs/scrollable-desktop-keyboard.webp) | [after](evidence/command/interaction-pairs/scrollable-desktop-hover.webp) | [after](evidence/command/interaction-pairs/scrollable-desktop-end.webp) | [after](evidence/command/interaction-pairs/scrollable-desktop-chosen.webp) |

The pairs at 390 are in the same folders, named `-mobile-` in place of `-desktop-`.

## Findings

Each finding is a measurement in the capture or the scripted steps. It held in all four theme and window combinations unless it says otherwise.

1. **The lead and RTL (fixed).** Before, RemixCN's lead and RTL were 237px and 239px wide against the reference's 384px, and their Calculator was enabled, or checked in RTL. Two Arrow Down presses and the hover then landed on Calculator, where the reference skips its disabled Calculator for Profile. Now both are 384px wide and 311px tall against 312px at 1280, with a border. Calculator is disabled, and the keys and the hover land on Profile on both sites. End and Home reach Settings and Calendar on both.
2. **The dialog examples (fixed).** Basic, Shortcuts, Groups and Scrollable now list the reference's items with its icons: three suggestions, the Settings group with its shortcuts, and Scrollable's 23 items. Before, a choice moved the Open Menu button 10px up, and in Basic also 25px sideways. Now no choice moves it.
3. **Width at 390.** The lead and RTL are 308px wide on RemixCN against 260px on the reference. Both fill the preview's width up to 24rem, and RemixCN's preview is wider at that window. The docs renderer owns the preview's padding.
4. **The default look (fixed by [#232](https://github.com/janhesters/remixcn/issues/232), decided).** Before, the command's corner was 10px against 14px, an item's 2px against 6px, the Open Menu button 36px tall against 32px, and the dialog 448px wide against 384px. Now the corners, the items' radius, the button's 32px height and the 384px dialog match. The Open Menu button keeps a 4px block padding against 0px and a pointer cursor: RemixCN's Button has a minimum height and lets a label wrap, so a narrow screen never scrolls sideways, and it shows the pointer cursor, as `docs/components/button.md` records. Its height is the same. The text is `rgb(10, 10, 10)` against `rgb(0, 0, 0)`, and the font is Inter's stack, since RemixCN loads no font, against the reference's Geist (R-1228), so the button is 95px wide against 99px.
5. **Typing "cal".** Both sites show Calendar and Calculator, and highlight Calendar. The reference lists Calculator first, RemixCN Calendar first. Both names start with "cal", so both rank them equally, and RemixCN keeps the order the example gives them. cmdk sorts by moving the enabled items to the end of their group and leaves disabled ones in place, so the reference's disabled Calculator ends up first. `docs/components/command.md` records that RemixCN keeps the caller's order among equal matches.
6. **A choice in a dialog (fixed, focus decided).** Before, a choice closed RemixCN's dialog and gave focus back to the Open Menu button, where the reference's dialog stays open. Now Basic, Shortcuts, Groups and Scrollable stay open after a click on an item on both sites, at both windows, and Escape closes them and gives focus back to the button on both. The ⌘J example, which the reference doesn't have, still closes on a choice. After the click, the reference's list holds focus, since cmdk's list is focusable and takes the click's focus. RemixCN keeps focus in the input and names the highlighted item with `aria-activedescendant`, so typing and the arrow keys go on, as in the ARIA Authoring Practices' combobox.
7. **Parts that measure differently but look the same.** RemixCN's input filled its 2rem row, 30px tall, where the reference's is 20px tall in the same row. [#1533](#nova-comparison) made it 20px too. RemixCN draws the separator as a top border, which forced colors keep, where the reference fills a 1px box. The reference's separator box is 8px wider, but its list hides the overflow, so the line shows at the same width. The shortcut's text alignment differs, and its auto margin puts it at the end on both sites.
8. **Names (decided).** RemixCN names each input, such as `"Search commands"`, hides its icons from assistive technology, and says what was picked in a status. On the reference, the input has no name, it sits in a group with its icon, each option holds its icons as images, and the separator is in the tree. The groups, options, shortcuts and disabled state match. The focus order matches: one stop for the lead and for each Open Menu button.
9. **Motion (decided).** The reference fades and zooms its dialog in 100ms. RemixCN's Dialog fades and scales in 100ms, as Dialog does elsewhere.
10. **The opened command (measured).** `openParts` and `keyboardParts` measure the lead once it has focus and each dialog once it opens and after the keys. Items are 32px tall with 6px 8px padding, an 8px gap and the same radius on both sites, in 14px text, and group headings and shortcuts match in size and color. The highlighted item has the same `oklch(0.97 0 0)` background on both, which the reference writes in `lab()`. Each dialog is 384px wide on both. RemixCN draws the dialog's edge as a 1px border, which forced colors keep, where the reference draws a 1px ring, a shadow that forced colors drop, so RemixCN's dialog is 2px taller, 178px against 176px in Basic, and its items 2px narrower, 366px against 368px. The reference's dialog has a 16px gap that changes nothing, since the command is its only child. RemixCN draws the highlighted item's focus outline, which `theme.css` gives every focused part. The input and the separator measure differently but look the same (finding 7). The markup holds the same listbox, groups and options, with the highlighted option marked `aria-selected="true"` on both. Both dialogs are named "Command Palette". RemixCN's also holds its title and description, hidden from view, as a heading and a paragraph in the tree, where the reference's tree has neither, and RemixCN adds two statuses inside the dialog: the empty state's, and the example's, which says what ran (finding 8).
11. **Height while filtering ([#410](https://github.com/janhesters/remixcn/issues/410)).** At rest, the lead is 312px tall on the reference and 311px on RemixCN. After typing "cal", the reference's stays 312px, with empty room below the two results, and RemixCN's fits them, 146px, so the docs preview centers it again ([pair](evidence/command/interaction-pairs/lead-desktop-filtered.webp)). Both commands are `height: 100%`. The reference's preview gives its example a fixed height to fill, and RemixCN's centers it at its own height, so the difference is the site's preview, as in finding 3.

## Checks that don't apply

- The three RemixCN-only examples have no reference counterpart, so they're measured on RemixCN only.
- Hover on a phone-sized window uses the mouse. The script doesn't emulate touch.

## What completes this row

[#1633](https://github.com/janhesters/remixcn/issues/1633), and [#1634](https://github.com/janhesters/remixcn/issues/1634). [Still open](batches/1547/README.md#still-open) says what each fixes. Every other difference is settled in [the shared records](README.md#outstanding-differences): fixed, or kept with its reason.

## Nova comparison

[#1533](https://github.com/janhesters/remixcn/issues/1533) compared Command with shadcn's page before and after its fix.

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T12:25:28.401Z` |
| Reference | https://ui.shadcn.com/docs/components/base/command, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova |
| RemixCN | Static builds of `22aa0ef44`, before, and `e27b663ca`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1533/`](batches/1533/README.md) |

[`summary.md`](evidence/command/1533/summary.md) lists every value, and [`command.json`](evidence/command/1533/command.json) every reading. Each picture shows the reference, before and after side by side at one scale.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| The lead | [picture](evidence/command/1533/pairs/lead-desktop-light.webp) | [picture](evidence/command/1533/pairs/lead-desktop-dark.webp) | [picture](evidence/command/1533/pairs/lead-phone-light.webp) | [picture](evidence/command/1533/pairs/lead-phone-dark.webp) |
| The lead after a typed space | [picture](evidence/command/1533/pairs/lead-space-desktop-light.webp) | [picture](evidence/command/1533/pairs/lead-space-desktop-dark.webp) | [picture](evidence/command/1533/pairs/lead-space-phone-light.webp) | [picture](evidence/command/1533/pairs/lead-space-phone-dark.webp) |
| Right to left | [picture](evidence/command/1533/pairs/rtl-desktop-light.webp) | [picture](evidence/command/1533/pairs/rtl-desktop-dark.webp) | [picture](evidence/command/1533/pairs/rtl-phone-light.webp) | [picture](evidence/command/1533/pairs/rtl-phone-dark.webp) |
| Right to left after a typed space | [picture](evidence/command/1533/pairs/rtl-space-desktop-light.webp) | [picture](evidence/command/1533/pairs/rtl-space-desktop-dark.webp) | [picture](evidence/command/1533/pairs/rtl-space-phone-light.webp) | [picture](evidence/command/1533/pairs/rtl-space-phone-dark.webp) |
| Basic, open | [picture](evidence/command/1533/pairs/basic-dialog-desktop-light.webp) | [picture](evidence/command/1533/pairs/basic-dialog-desktop-dark.webp) | [picture](evidence/command/1533/pairs/basic-dialog-phone-light.webp) | [picture](evidence/command/1533/pairs/basic-dialog-phone-dark.webp) |
| Shortcuts, open | [picture](evidence/command/1533/pairs/shortcuts-dialog-desktop-light.webp) | [picture](evidence/command/1533/pairs/shortcuts-dialog-desktop-dark.webp) | [picture](evidence/command/1533/pairs/shortcuts-dialog-phone-light.webp) | [picture](evidence/command/1533/pairs/shortcuts-dialog-phone-dark.webp) |
| Groups, open | [picture](evidence/command/1533/pairs/groups-dialog-desktop-light.webp) | [picture](evidence/command/1533/pairs/groups-dialog-desktop-dark.webp) | [picture](evidence/command/1533/pairs/groups-dialog-phone-light.webp) | [picture](evidence/command/1533/pairs/groups-dialog-phone-dark.webp) |
| Scrollable, open | [picture](evidence/command/1533/pairs/scrollable-dialog-desktop-light.webp) | [picture](evidence/command/1533/pairs/scrollable-dialog-desktop-dark.webp) | [picture](evidence/command/1533/pairs/scrollable-dialog-phone-light.webp) | [picture](evidence/command/1533/pairs/scrollable-dialog-phone-dark.webp) |
| Open Menu, pressed | [picture](evidence/command/1533/pairs/pressed-desktop-light.webp) | [picture](evidence/command/1533/pairs/pressed-desktop-dark.webp) | - | - |

### What it measured

The values are the same at both sizes and in both themes, unless a row says otherwise.

| ID | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| `command-8303e`, `command-1d9eb` | Input's height, in a 32px field | 20px | 30px | 20px |
| `command-74667` | Input's padding | 0 0 0 6px | 0 8px 0 6px | 0 0 0 6px |
| `command-6bb75` | Input's padding, right to left | 0 6px 0 0 | 0 6px 0 8px | 0 6px 0 0 |
| `command-35d5c` | A typed space in the lead | Search Emoji | All six commands | Search Emoji |
| The same | In Basic, Shortcuts, Groups and Scrollable | 1, 0, 1 and 9 commands | Every command | 1, 0, 1 and 9 commands |
| `command-c2760` | Open Menu while pressed, by mouse | 1px down | Still | 1px down |
| - | Icons drawn with shadcn's shapes, lead and Scrollable | 6 of 6, 23 of 23 | 0 of 6, 1 of 23 | 6 of 6, 23 of 23 |
| - | Focus once a tap opens a dialog | The input | The dialog | The input |
| - | A tap 3px above the field's bottom | Focuses the input | Focuses nothing | Focuses the input |
| `command-2c20b` | Cursor over Open Menu ([#1490](https://github.com/janhesters/remixcn/issues/1490)) | Default | Default | Default |

These matched before and still do: the field's 32px height, its 1px border, fill and 10px corners, the 16px search icon 9px from the start, the 28px headings in 12px text, the 32px items with 6px 8px padding and an 8px gap, their corners, the highlight's color and the separator's color in both themes. The arrow keys, Home, typing after the space, and Escape, which gives focus back to the button, act the same on all three.

### What the records missed

- **`command-31155`, three icons.** shadcn puts a check mark in every item and never shows it here: it's transparent, or not displayed beside a shortcut. The recorder counted those of the three items without a shortcut. Both sites show six icons. RemixCN draws a check only in an item that can be checked. The six icons did look different, since they were drawn by hand, and are Lucide's now.
- **`command-67250`, the right-to-left heading.** RemixCN draws a group's heading as the group's `::before`, so the recorder found no element. It's 28px tall, with shadcn's text, padding and color, before and after.

### What stays different

- **A press at the field's edge.** The input is 20px tall in a 32px field on both. With a mouse, a press 3px from the field's top or bottom focuses the box around the command on shadcn, and the input on RemixCN.
- **A space after a word.** On shadcn, "cal" with a space after it finds nothing. RemixCN still finds Calendar and Calculator, since the next word may follow.
- **Order.** RemixCN keeps the example's order among equal matches (row 55 of the [earlier decisions](prior-decisions.md#decisions)). After a space, shadcn moves the disabled Calculator first in the right-to-left example, and Zoom Out before Grid View in Scrollable.
- **Focus after a pick.** It stays in the input, by mouse and by touch, where shadcn's list takes it (row 72).
- **More contrast and forced colors.** Readers who ask for more contrast get a stronger field, and the separator stays visible in forced colors, where shadcn's disappears.
- **Text color in light, the font and the focus outline.** They're shared (rows 5, 8 and 9), and [#1477](https://github.com/janhesters/remixcn/issues/1477) owns them.
- **The preview's width on a phone (`command-52508`, `command-d8dd2`) and the lead's height while filtering (row 56).** [#1482](https://github.com/janhesters/remixcn/issues/1482) owns them.

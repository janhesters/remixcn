# Sidebar

**Result: Differs, for Remix or accessibility.** [#1478's comparison](batches/1478/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: initials for the photo (row 111), long labels wrap (row 89), and the search field's type.

**Its own batch.** Sidebar's rows, rail, sub-lists, search field, team menu and narrow layout match shadcn's Nova style since [#1507](https://github.com/janhesters/remixcn/issues/1507). What's left is listed under [What still differs](#what-still-differs), some of it owned by other issues. [The earlier record](rows/251-dialog-drawer-sheet-sidebar.md#sidebar) compares the examples, and [the block records](../block-parity/) each block.

## Nova comparison

| Input | Value |
| --- | --- |
| Reference | shadcn's Base blocks in Nova, such as [Sidebar 07](https://ui.shadcn.com/preview/base/sidebar-07?preset=b0), and [the Sidebar page's demo](https://ui.shadcn.com/view/base-nova/sidebar-demo), read on 23 December 2026 |
| Before | `606910411` |
| After | `c06b9740e` ([PR #1551](https://github.com/janhesters/remixcn/pull/1551)) |
| Windows | 1280×800 with a mouse, 718×817 with a mouse and by touch, 390×844 by touch, each in light and dark |
| Reproduce | [`batches/1507/`](batches/1507/README.md) |

[`summary.md`](evidence/sidebar/1507/summary.md) lists every value, and [`sidebar.json`](evidence/sidebar/1507/sidebar.json) every reading. Each picture shows shadcn, before and after at one scale.

| State | Window | Light | Dark |
| --- | --- | --- | --- |
| Sidebar 07, at rest | 1280×800 | [picture](evidence/sidebar/1507/pairs/sidebar-07-at-rest-desktop-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-07-at-rest-desktop-dark.webp) |
| Sidebar 07, rail hovered | 1280×800 | [picture](evidence/sidebar/1507/pairs/sidebar-07-rail-hovered-desktop-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-07-rail-hovered-desktop-dark.webp) |
| Sidebar 07, a row focused | 1280×800 | [picture](evidence/sidebar/1507/pairs/sidebar-07-a-row-focused-desktop-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-07-a-row-focused-desktop-dark.webp) |
| Sidebar 10, workspace row focused | 1280×800 | [picture](evidence/sidebar/1507/pairs/sidebar-10-workspace-row-focused-desktop-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-10-workspace-row-focused-desktop-dark.webp) |
| Demo, team menu open | 1280×800 | [picture](evidence/sidebar/1507/pairs/demo-team-menu-open-desktop-light.webp) | [picture](evidence/sidebar/1507/pairs/demo-team-menu-open-desktop-dark.webp) |
| Demo, team menu open | 390×844 | [picture](evidence/sidebar/1507/pairs/demo-team-menu-open-phone-light.webp) | [picture](evidence/sidebar/1507/pairs/demo-team-menu-open-phone-dark.webp) |
| Sidebar 01, drawer | 390×844 | [picture](evidence/sidebar/1507/pairs/sidebar-01-phone-drawer-phone-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-01-phone-drawer-phone-dark.webp) |
| Sidebar 01, search focused | 390×844 | [picture](evidence/sidebar/1507/pairs/sidebar-01-field-focused-phone-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-01-field-focused-phone-dark.webp) |
| Sidebar 02, drawer | 390×844 | [picture](evidence/sidebar/1507/pairs/sidebar-02-phone-drawer-phone-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-02-phone-drawer-phone-dark.webp) |
| Sidebar 02, search focused | 390×844 | [picture](evidence/sidebar/1507/pairs/sidebar-02-field-focused-phone-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-02-field-focused-phone-dark.webp) |
| Sidebar 06, drawer | 390×844 | [picture](evidence/sidebar/1507/pairs/sidebar-06-phone-drawer-phone-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-06-phone-drawer-phone-dark.webp) |
| Sidebar 06, field focused | 390×844 | [picture](evidence/sidebar/1507/pairs/sidebar-06-field-focused-phone-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-06-field-focused-phone-dark.webp) |
| Sidebar 08, drawer | 390×844 | [picture](evidence/sidebar/1507/pairs/sidebar-08-phone-drawer-phone-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-08-phone-drawer-phone-dark.webp) |
| Sidebar 10, page | 390×844 | [picture](evidence/sidebar/1507/pairs/sidebar-10-phone-page-phone-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-10-phone-page-phone-dark.webp) |
| Sidebar 11, drawer edge hovered | 718×817 | [picture](evidence/sidebar/1507/pairs/sidebar-11-drawer-edge-hovered-drawer-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-11-drawer-edge-hovered-drawer-dark.webp) |
| Sidebar 14, drawer edge hovered | 718×817 | [picture](evidence/sidebar/1507/pairs/sidebar-14-drawer-edge-hovered-drawer-light.webp) | [picture](evidence/sidebar/1507/pairs/sidebar-14-drawer-edge-hovered-drawer-dark.webp) |

### What changed

Values hold in both themes. Numbers are the rows of [the earlier decisions](prior-decisions.md#decisions), and IDs those of [the recorded comparison](style-differences.md).

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 33, `sidebar-b171a` | Sidebar 07, first group's height | 272px | 284px | 272px |
| 33, `sidebar-28d12` | Sidebar 07, second group's height and top | 176px, 336px | 188px, 356px | 176px, 336px |
| 33 | Gap between menu rows | 0px | 4px | 0px |
| 33 | Pixels between a column's rows that reach no row: Sidebar 07, 08 on a phone, 01 and 02, 06 | 1px, 1px, 0px, 0px | 20px, 20px, 36px, 9px | 1px, 1px, 0px, 0px |
| 33, `sidebar-4fed5` | Group label's gap | 0px | 8px | 0px |
| 33 | Gap between a block's groups (07, 08, 16, Dashboard 01) | 0px | 8px | 0px |
| 12 | Colors of rows and sub-list links | change at once | fade over 150ms | change at once |
| 12 | Rail's motion | 150ms, `linear` | 150ms, `cubic-bezier(0.4, 0, 0.2, 1)` | 150ms, `linear` |
| Found here | Rail's hovered line, from the rail's start | 8px, 2px wide | 7px, 2px wide | 8px, 2px wide |
| 15, `sidebar-d318f`, `sidebar-576c0` | Cursor over buttons. Links keep the pointer | default | pointer | default |
| 22 | Demo's and examples' icons | Lucide | some drawn by hand | Lucide 0.474.0 |
| 133 | Sidebar 10, Tab from a workspace's link | its toggle, then its add button | its add button, then its toggle | its toggle, then its add button |
| 137 | Drawer's rail from 640px, on a right drawer from 430 to 718px | 423 to 439px | none | 423 to 439px |
| 138 | Sub-list's left edge | 23px | 22px | 23px |
| 139 | Search field on a phone, 01 and 02: height | 32px | 32px, by a rule in each block | 32px, by the shared Sidebar |
| 139 | Search field's fill in dark, 01 and 02 | white at 4% | rgb(10, 10, 10) | white at 4% |
| 141 | Sidebar 10's tiles at 390px | 82.63px, 609.38px | 96px, 596px | 82.63px, 609.38px |
| 142 | Room beside a row's action, inside a disclosure | the row's own | a rule in each block | the row's own |
| 157 | Demo's team menu | ⌘1 to ⌘3 | no labels | ⌘1 to ⌘3 |
| 157 | Demo's email line | 12px on 16px | 12px on 15px | 12px on 16px |

Some recorded rows needed no change, or read another element than they named:

- **The dark trigger's hover** (`sidebar-62dc7`): rgb(38, 38, 38) at 50% with rgb(250, 250, 250) text on all three.
- **The account's text** (`sidebar-abfda`, `sidebar-dc557`, `sidebar-9a940`, `sidebar-ebb99`): the recorder read RemixCN's CN initials, which stand where shadcn's has a photo. The name is 14px on 17.5px at weight 500 on all three, and the email line now matches too.
- **Sidebar 13's focus** (row 136): the gallery no longer opens its dialog as the page loads, and `test/site-blocks.test.e2e.ts` checks that focus stays on the page.

### Pointer, keyboard and touch

- **Between rows.** Before, a mouse between two rows reached neither. Now the rows touch, as shadcn's do. Taps found a row before and after, since Chromium moves a tap to the nearest control.
- **A right drawer's edge**, Sidebar 14 at 718px. A press 4px outside and 1px and 8px inside closes the drawer by mouse and by touch, as at shadcn. 12px inside, a mouse press leaves it open on all three, and a tap closes it on all three.
- **A left drawer's edge**, Sidebar 11. The same three presses close it. 12px inside, both a press and a tap reach the row and leave it open.
- **Below 640px** the rail doesn't show, as at shadcn.
- **Escape** closes the drawer and returns focus to the trigger on all three. The rail isn't a Tab stop on either site.
- **Team labels.** No key backs ⌘1 to ⌘3 on either site. They're the reference's sample text, in the demo and in the Sidebar 07 block alike.
- **Below 768px** the page is a row only while a sidebar stands in it. A wide table still scrolls inside its own box, and at 320px with text at 200% no example scrolls sideways.

## What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| Rows pad 6px above and below, against 8px (`sidebar-6010b`) | Both are 32px tall. A long label wraps to a second line inside its row, where shadcn's cuts it off | Row 33, kept |
| A left drawer's rail sits on its inner edge, against the window's edge | At shadcn it covers -8 to 8px, so a press at the drawer's inner edge does nothing. RemixCN's covers 279 to 295px of a 288px drawer and closes it | Row 137, better |
| The teams say which one is picked | A screen reader hears it, and nothing shows it on screen | Row 157, kept |
| Sidebar 10's open popover doesn't take focus inside the gallery | A frame that loads later would pull the reader away | Row 133, kept |
| The team menu is 203px tall, against 201px | Dropdown Menu's border takes room, where shadcn's ring takes none | [#1478](https://github.com/janhesters/remixcn/issues/1478), row 10 |
| Focus is a 2px outline, against a 3px ring | It stays visible in forced colors | [#1478](https://github.com/janhesters/remixcn/issues/1478), row 5 |
| Text is in the system's font | RemixCN loads no font | [#1478](https://github.com/janhesters/remixcn/issues/1478), row 9 |
| Sidebar 06's email field is 237px wide, against 231px | Card pads 12px here, against 16px | [#1477](https://github.com/janhesters/remixcn/issues/1477), row 23 |
| Row actions are 24px, against 20px | They meet the target size of WCAG 2.5.8 | [#1478](https://github.com/janhesters/remixcn/issues/1478), row 127 |
| Sidebar 11's current file, `button.tsx`, has no highlight | shadcn's block asks for a clear fill with `data-[active=true]`, but its Base row writes an empty `data-active`, so the highlight shows. Found here, in no earlier row. Fixed since in [#1588](batches/1588/README.md) | None |

# Changes for the shared records

[#1507](https://github.com/janhesters/remixcn/issues/1507) leaves the records that several components share as they are. This page lists what they should say once [PR #1551](https://github.com/janhesters/remixcn/pull/1551) is on main, for [#1547](https://github.com/janhesters/remixcn/issues/1547) to apply. Every proposal is about Sidebar and its blocks only.

The evidence is [the Nova comparison](../../sidebar.md#nova-comparison), with its [summary](../../evidence/sidebar/1507/summary.md). [`resolved/1507.json`](../../resolved/1507.json) already settles each row that #1507 owns in `outstanding.json`, so that file needs no change for them.

## `rows/251.json`

**Sidebar's row stays Pending.** It still waits for its open findings with other owners, below.

- **`summary`:** "The page leads with shadcn's demo, the Sidebar 07 layout: it collapses to icons with the team switcher a 32px icon and opens as a sheet on a phone. Since #1507 its rows touch, and its groups, rail, sub-lists, cursors and ⌘1 to ⌘3 team labels match Nova, as do the blocks' phone search field, drawer rail and narrow layout. What's left is shared with other components or kept on purpose."
- **`evidence`:** add `sidebar.md#nova-comparison` and `evidence/sidebar/1507/summary.md` before the others.
- **`findings`:** add `sidebar.md#what-still-differs`.
- **`fix`:** `https://github.com/janhesters/remixcn/pull/1551`.

## `rows/251-dialog-drawer-sheet-sidebar.md`

Two points of [Sidebar's list](../../rows/251-dialog-drawer-sheet-sidebar.md#sidebar) under "Still different" change:

| Point | Finding | New text |
| --- | --- | --- |
| Team menu | 157 | The labels are fixed in #1507: the teams show ⌘1 to ⌘3 as shadcn's do. They stay radio items that say which is picked (accessibility, kept) |
| Rows | 33 | Fixed in #1507. They sat 4px apart, so Platform and Projects were 12px taller. Now they touch, as Nova's do |

## `states.md`

Three rows of the table with owner #1507 are fixed. Their component cell becomes "Sidebar, until [#1507](sidebar.md#nova-comparison) fixed it":

| Difference | Finding | Now |
| --- | --- | --- |
| The pointer shows over a control that works, against the default cursor | 15 | The default cursor over buttons. Links keep the pointer, as at shadcn |
| Its buttons' colors change over 150ms, against at once | 12 | At once |
| Its rail moves on `cubic-bezier(0.4, 0, 0.2, 1)`, against `linear` | 12 | `linear`, over 150ms |

## `outstanding.json`

### The recorded comparison's rows

These have an ID in [the recorded comparison](../../style-differences.md) and #1507 as their owner, but no finding of their own. If #1547 adds them, each concerns `sidebar`, and the outcome is:

| ID | Part | Outcome | Settled with |
| --- | --- | --- | --- |
| `sidebar-b171a` | First group's height | Fixed: 272px, was 284px | Row 33 |
| `sidebar-28d12` | Second group's height | Fixed: 176px, was 188px | Row 33 |
| `sidebar-4fed5` | Group label's gap | Fixed: 0px, was 8px | Row 33 |
| `sidebar-d318f`, `sidebar-576c0` | Cursor over buttons | Fixed: default, was pointer | Row 15 |
| `sidebar-6010b` | Rows' padding | Kept: 6px above and below, against 8px. Rows are 32px tall on both, and a long label wraps inside its row | Row 33 |
| `sidebar-62dc7` | Dark trigger's hover | Same: rgb(38, 38, 38) at 50% with rgb(250, 250, 250) text on both | The comparison |
| `sidebar-abfda`, `sidebar-dc557`, `sidebar-9a940`, `sidebar-ebb99` | The account's text | Same. The recorder read the CN initials, which stand where shadcn has a photo | Row 111 |

### Findings no row has yet

| Finding | Components | Proposal | Owner |
| --- | --- | --- | --- |
| The rail's hovered line sat 7px into the rail, against 8px | `sidebar` | Nothing to add. #1507 fixed it | [#1507](https://github.com/janhesters/remixcn/issues/1507) |
| Sidebar 11's current file, `button.tsx`, has no highlight, and shadcn's has one ([light](../../evidence/sidebar/1507/pairs/sidebar-11-drawer-edge-hovered-drawer-light.webp), [dark](../../evidence/sidebar/1507/pairs/sidebar-11-drawer-edge-hovered-drawer-dark.webp)) | None of the 66: Blocks | Add as a fix. Open | None yet. Proposed: [#1478](https://github.com/janhesters/remixcn/issues/1478), which owns the other block rows |

### Rows that stay open with their owner

#1507 changes none of these, and they keep Sidebar Pending:

| Row | Part | What #1507 measured | Owner |
| --- | --- | --- | --- |
| 5 | Focus outline | A 2px outline, against a 3px ring | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| 9 | Font | The system's, against Inter | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| 10 | Edges and lines | The team menu's border makes it 203px tall, against 201px | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| 23 | Vega measures | In Sidebar's own parts, only the kept row padding (row 33). Sidebar 06's field is 237px wide, against 231px, from Card's 12px padding ([#1477](https://github.com/janhesters/remixcn/issues/1477)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| 89 | Long labels | They still wrap inside their row | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| 127 | 24px row actions | Unchanged, 24px against 20px | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| 128 | Drawer and collapsed sidebar | Escape still returns focus to the trigger. The drawer's rail (row 137) adds a way to close it | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| 131 | Scrollbar | Still shown. The drawer's rail covers most of a thin one on a left drawer, as it does beside a wide page | [#1478](https://github.com/janhesters/remixcn/issues/1478) |

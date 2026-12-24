# Batch #1478: overlays, disclosure and navigation beside Nova

[#1478](https://github.com/janhesters/remixcn/issues/1478) compares the 19 components of this family with shadcn's live pages again, once their repairs are all on main: Accordion, Alert Dialog, Breadcrumb, Collapsible, Context Menu, Dialog, Drawer, Dropdown Menu, Hover Card, Menubar, Navigation Menu, Pagination, Popover, Scroll Area, Sheet, Sidebar, Tabs, Toast and Tooltip. It changes no component.

**Result.** Of the 128 differences [the recorded comparison](../../style-differences.md#to-fix) wanted fixed in this family, 89 now measure the same on both sites. Of the other 39, 3 are fixed too, but the capture reads them another way, 4 are fixed apart from the focus outline, 31 are kept with a reason, and one, `pagination-8f755`, is still open. [Eight differences still need a repair](#what-needs-a-repair), and each has an open issue. No component counts as identical, since the text color, the font and the focus outline differ on purpose everywhere.

## Evidence

Main at [`cc7b3a12b`](https://github.com/janhesters/remixcn/tree/cc7b3a12b) and shadcn's deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, on 24 December 2026 in Chromium 156, at 1280×800 with a mouse and 390×844 with touch, in light and dark.

| Page | What it holds |
| --- | --- |
| [`rows.md`](../../evidence/family/1478/rows.md) | Every recorded Fix and Keep row of the 19 components, measured again: its value now, what becomes of it and why. Also the 77 differences no row records |
| [`family.md`](../../evidence/family/1478/family.md) | The [earlier decisions](../../prior-decisions.md#decisions) about these components, one step at a time on both sites: focus, edges and motion in usual colors, forced colors and reduced motion, what more contrast changes, keyboard paths, and the focus after a press outside |
| [`blocks.md`](../../evidence/family/1478/blocks.md) | The decisions about the Sidebar blocks |

## Results by component

"Fix rows" counts the recorded comparison's rows: the same now, out of all. [`rows.md`](../../evidence/family/1478/rows.md) names the issue that repaired each row, or will. Every component also keeps rows 5, 8, 9, 18 to 21, 43, 44 and 63, which are [below](#kept-on-every-page). The proposed result is for [#1547](https://github.com/janhesters/remixcn/issues/1547).

| Component | Fix rows | Repairs | What still differs, besides the shared rows | Proposed |
| --- | --- | --- | --- | --- |
| Accordion | 13 of 20 | [#1567](https://github.com/janhesters/remixcn/pull/1567), [#1552](https://github.com/janhesters/remixcn/pull/1552) | One drawn chevron with room before it (row 54), so a question can wrap one word sooner | Justified |
| Alert Dialog | 1 of 1 | [#1526](https://github.com/janhesters/remixcn/pull/1526) | 2px for its border (row 10), the first focus (row 66). **Open:** row 12 ([#1585](https://github.com/janhesters/remixcn/issues/1585)). Row 14 is [#1477](https://github.com/janhesters/remixcn/issues/1477)'s | Pending |
| Breadcrumb | 3 of 3 | [#1569](https://github.com/janhesters/remixcn/pull/1569) | The dots open the hidden level (row 92), links stay on the page (row 45) | Justified |
| Collapsible | 4 of 5 | [#1572](https://github.com/janhesters/remixcn/pull/1572), [#1526](https://github.com/janhesters/remixcn/pull/1526) | The File Tree's files are links with the pointer | Justified |
| Context Menu | 4 of 4 | [#1567](https://github.com/janhesters/remixcn/pull/1567), [#1532](https://github.com/janhesters/remixcn/pull/1532) | 2px for its border, the keyboard opens it (row 78). **Open:** finding 7 ([#1591](https://github.com/janhesters/remixcn/issues/1591)) | Pending |
| Dialog | 4 of 4 | [#1558](https://github.com/janhesters/remixcn/pull/1558), [#1527](https://github.com/janhesters/remixcn/pull/1527), [#1581](https://github.com/janhesters/remixcn/pull/1581) | A named scroll area (row 69), an edge in forced colors. **Open:** row 12 ([#1585](https://github.com/janhesters/remixcn/issues/1585)) | Pending |
| Drawer | 1 of 1 | [#1526](https://github.com/janhesters/remixcn/pull/1526) | shadcn's page draws its Rhea style (rows 38 and 152), buttons for snap points (row 107). **Open:** rows 12 and 23 ([#1586](https://github.com/janhesters/remixcn/issues/1586)) | Pending |
| Dropdown Menu | 3 of 5 | [#1567](https://github.com/janhesters/remixcn/pull/1567), [#1526](https://github.com/janhesters/remixcn/pull/1526) | 2px for its border. **Open:** finding 3, the page's ([#1587](https://github.com/janhesters/remixcn/issues/1587)) | Pending |
| Hover Card | 2 of 3 | [#1532](https://github.com/janhesters/remixcn/pull/1532), [#1526](https://github.com/janhesters/remixcn/pull/1526) | 2px for its border | Justified |
| Menubar | 13 of 15 | [#1567](https://github.com/janhesters/remixcn/pull/1567) | 2px for its menus' border. **Open:** finding 3, the page's ([#1587](https://github.com/janhesters/remixcn/issues/1587)) | Pending |
| Navigation Menu | 10 of 11 | [#1573](https://github.com/janhesters/remixcn/pull/1573) | An edge in forced colors. Row 45's links to headings are [#1515](https://github.com/janhesters/remixcn/issues/1515)'s | Pending |
| Pagination | 9 of 19 | [#1582](https://github.com/janhesters/remixcn/pull/1582), [#1559](https://github.com/janhesters/remixcn/pull/1559), [#1552](https://github.com/janhesters/remixcn/pull/1552) | Focus stays on the control (row 70), real page links (row 51), Previous is off on page 1. **Open:** finding 3, the page's ([#1587](https://github.com/janhesters/remixcn/issues/1587)), and finding 6 ([#1590](https://github.com/janhesters/remixcn/issues/1590)) | Pending |
| Popover | 5 of 6 | [#1532](https://github.com/janhesters/remixcn/pull/1532), [#1527](https://github.com/janhesters/remixcn/pull/1527) | 2px for its border. **Open:** finding 3, the page's ([#1587](https://github.com/janhesters/remixcn/issues/1587)) | Pending |
| Scroll Area | No Fix row | None needed | Nothing else | Justified |
| Sheet | 4 of 4 | [#1530](https://github.com/janhesters/remixcn/pull/1530), [#1527](https://github.com/janhesters/remixcn/pull/1527) | A named scroll area (row 69), a real form (row 50) | Justified |
| Sidebar | 5 of 11 | [#1551](https://github.com/janhesters/remixcn/pull/1551) | Initials for the photo (row 111), long labels wrap (row 89) | Justified. Its blocks have findings 4 ([#1588](https://github.com/janhesters/remixcn/issues/1588)), 5 ([#1589](https://github.com/janhesters/remixcn/issues/1589)) and 8 ([#1592](https://github.com/janhesters/remixcn/issues/1592)) |
| Tabs | 6 of 13 | [#1567](https://github.com/janhesters/remixcn/pull/1567) | 2px for the border of the Card inside, a list that wraps on a phone, the arrow keys (row 82) | Justified |
| Toast | 1 of 1 | [#1526](https://github.com/janhesters/remixcn/pull/1526) | F6 goes to the toast itself (row 84) | Justified |
| Tooltip | 1 of 2 | [#1532](https://github.com/janhesters/remixcn/pull/1532), [#1526](https://github.com/janhesters/remixcn/pull/1526) | Tab reaches a disabled button's tooltip (row 81) | Justified |

**Dialog's lead**, with [Field's repair](https://github.com/janhesters/remixcn/pull/1581) on main: the open form is 384×305px at 1280 and 358×345px at 390 on both sites, so `dialog-7af5b` and `dialog-dc674` are gone.

## What needs a repair

Each is a Fix with an open issue. The affected results stay pending until it lands, and each repair measures its own result for [#1547](https://github.com/janhesters/remixcn/issues/1547).

| # | Finding | Components | shadcn | RemixCN | Kind | Where it is | Repair |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Row 12: how dialogs and drawers move | alert-dialog, dialog, drawer | Dialog and Alert Dialog: 100ms on `ease`. Drawer: 450ms, the backdrop on `cubic-bezier(0.32, 0.72, 0, 1)` and the panel on `cubic-bezier(0.22, 1, 0.36, 1)` | 100ms and 400ms, all on `cubic-bezier(0, 0, 0.2, 1)` | Fix. Keep the stop with reduced motion | `registry/ui/dialog.tsx`, `registry/ui/drawer.tsx` | [#1585](https://github.com/janhesters/remixcn/issues/1585) for Dialog and Alert Dialog, [#1586](https://github.com/janhesters/remixcn/issues/1586) for Drawer |
| 2 | Row 23: Drawer keeps two of Vega's measures. shadcn's page draws Rhea, so no comparison showed it | drawer | In Nova's source, the swipe handle is 96×4px and the header's gap 2px at every width | 100×6px, and 6px from 768px up | Fix | `registry/ui/drawer.tsx` | [#1586](https://github.com/janhesters/remixcn/issues/1586) |
| 3 | Focus after a press outside an open list, menu or popover. See [below](#focus-after-a-press-outside) | select, pagination, popover, dropdown-menu, menubar | Back on the control. Tab goes on from there | On the page's `<main>`. Tab starts at the breadcrumb | Fix, in the docs page | `apps/docs/app/document.tsx` | [#1587](https://github.com/janhesters/remixcn/issues/1587) |
| 4 | Sidebar 11's current file, `button.tsx` | Blocks | Filled with `oklch(0.97 0 0)` | No fill | Fix | `registry/blocks/sidebar-11/app-sidebar.tsx` | [#1588](https://github.com/janhesters/remixcn/issues/1588) |
| 5 | How Sidebar 02's section chevron turns | Blocks | 150ms on `cubic-bezier(0.4, 0, 0.2, 1)` | 150ms on `cubic-bezier(0, 0, 0.2, 1)` | Fix | `registry/blocks/sidebar-02/app-sidebar.tsx` | [#1589](https://github.com/janhesters/remixcn/issues/1589) |
| 6 | The list's height on a phone, with `pagination-8f755` | pagination | 34.08px in the lead, 35.08px in the right-to-left example | 39px in both. Previous and Next hide their words with a text size of 0, which moves the links' baseline | Fix | `registry/ui/pagination.tsx` | [#1590](https://github.com/janhesters/remixcn/issues/1590) |
| 7 | A context menu opened less than its width from the right edge of a phone | context-menu | Moves just far enough left to fit, so it stays under the pointer | Opens to the pointer's left | Fix | `registry/ui/context-menu.tsx` | [#1591](https://github.com/janhesters/remixcn/issues/1591) |
| 8 | Row 145: a second press on a link to the `#` the page is already on | Blocks | Focus stays on the link | Focus falls to the page, and Tab starts at its top. The row is only kept if focus isn't lost, and it is | Fix | Remix's in-place navigation | [#1592](https://github.com/janhesters/remixcn/issues/1592) |

### Focus after a press outside

[PR #1582](https://github.com/janhesters/remixcn/pull/1582) left this question. At 1280, with the list open:

| Press | shadcn: focus, then Tab | RemixCN: focus, then Tab |
| --- | --- | --- |
| On the article's text | The control, then what follows it | `<main>`, then the breadcrumb's first link |
| On the preview around the control | The same | The same |
| Beside the article | The same | The same |
| Outside `<main>` | There's no such place: it fills the window | The control, then what follows it |

It's the same for Select, Pagination, Popover, Dropdown Menu and Menubar. The cause is the docs page, not the components. Its `<main>` has `tabindex="-1"` for the skip link, so a press inside it moves focus there before the popup closes, and the popup rightly leaves focus where the reader put it.

- **With `tabindex="-1"` added to shadcn's `<main>`**, its focus goes to `<main>` in the same way.
- **With it taken off RemixCN's `<main>`**, focus returns to the control.

An app with such a `<main>` would see the same with either library. So the repair belongs to the docs page: [#1587](https://github.com/janhesters/remixcn/issues/1587) owns it for all five. **Select's part goes to [#1477](https://github.com/janhesters/remixcn/issues/1477)**, whose evidence can link this section.

## Kept on every page

| Row | What differs | Why it stays |
| --- | --- | --- |
| 5 | Focus is a 2px outline, against a 3px ring | In forced colors shadcn's ring is gone on every page but Breadcrumb, Menubar and Tabs, which show an outline there too. RemixCN's outline stays |
| 8 | Text is `rgb(10, 10, 10)` in light, against black | shadcn's docs site paints its own theme over Neutral. Dark is the same |
| 9 | Inter, against Geist | RemixCN loads no font. These measurements load Inter, so they compare it at its best |
| 18 | Icons are hidden from screen readers, against up to 21 unnamed images | The text beside them says it |
| 19 | Controls and lists have names | shadcn leaves some unnamed on Navigation Menu, Pagination, Tabs and Tooltip. What RemixCN leaves unnamed are menu bars, as shadcn does, and native `details`, which their summary names |
| 20 | Arabic text says it's Arabic, against English | A screen reader picks the right voice |
| 21 | Invented people and drawn pictures | The repository is public. Only shadcn's Dropdown Menu page loads a real account's picture |
| 43, 44 | More examples after shadcn's, each with a sentence | shadcn's come first and in its order |
| 63 | Native dialogs and buttons | Same look and roles, less markup |

### More contrast

A reader can ask the system for more contrast. **On shadcn's 19 pages nothing changes.** On RemixCN's, borders, secondary text and see-through fills change on all 19, and the rest where a page shows it:

| Part | Usual | More contrast |
| --- | --- | --- |
| Borders, light and dark | `oklch(0.922 0 0)`, white at 15% | `oklch(0.62 0 0)`, `oklch(0.556 0 0)` |
| Secondary text, light | `oklch(0.556 0 0)` | `oklch(0.54 0 0)` |
| Focus outline, light | `oklch(0.708 0 0)` | `oklch(0.556 0 0)` |
| Destructive text, light | `oklch(0.577 0.245 27)` | Darker |
| See-through fills | Half or less | Mostly solid |

The usual colors are shadcn's, so only readers who ask see a difference ([row 1](../../prior-decisions.md#decisions)).

### Forced colors

Forced colors drop shadows. shadcn draws the edge of its menus and dialogs as one, so there it has no edge, apart from Hover Card and Popover, which get a 2px outline.

| Part | What RemixCN does | What it costs |
| --- | --- | --- |
| Menus, Popover, Hover Card, Alert Dialog | A real 1px border, which stays (row 10) | 2px of height |
| Dialog, Navigation Menu, Tooltip | A 1px outline, which shows only there | Nothing |
| Sheet, Sidebar | The same border on both | Nothing |

## Rerun it

```sh
bun run build:site
PORT=4478 node apps/docs/preview.ts dist/site
bun run parity:styles --local --out <folder> accordion alert-dialog breadcrumb collapsible context-menu dialog drawer dropdown-menu hover-card menubar navigation-menu pagination popover scroll-area sheet sidebar tabs toast tooltip
node docs/component-parity/batches/1478/dispositions.ts --from <folder> --ref <commit> --out <folder>
node docs/component-parity/batches/1478/family.ts --remixcn http://localhost:4478 --ref <commit> --out <folder>
node docs/component-parity/batches/1478/blocks.ts --remixcn http://localhost:4478 --ref <commit> --out <folder>
```

They reach ui.shadcn.com, so no check lane runs them. `parity:styles` measures both sites and exits with 1 here, as it should: it compares with the records of 23 December, which still list what has been fixed since. `dispositions.ts` needs both of its files for all 19. `family.ts --list` names its steps, and `--only <step>` runs one.

## Changes to the shared records

[#1547](https://github.com/janhesters/remixcn/issues/1547) edits the shared parity records once for all the batches, so this batch leaves them as they are. [`resolved/1478.json`](../../resolved/1478.json) settles what `outstanding.json` gives #1478, apart from the open rows below.

| Record | ID | Components | Proposed | Evidence | Owner until then |
| --- | --- | --- | --- | --- | --- |
| `outstanding.json` | 12 | alert-dialog, dialog, drawer | Stays open. Move to the repairs' issues | [Finding 1](#what-needs-a-repair) | [#1585](https://github.com/janhesters/remixcn/issues/1585) for alert-dialog and dialog, [#1586](https://github.com/janhesters/remixcn/issues/1586) for drawer |
| `outstanding.json` | 23 | drawer, pagination | Stays open for these two. Move to the repairs' issues | [Findings 2 and 6](#what-needs-a-repair) | [#1586](https://github.com/janhesters/remixcn/issues/1586) for drawer, [#1590](https://github.com/janhesters/remixcn/issues/1590) for pagination |
| `outstanding.json` | 145 | Blocks | Stays open, as a Fix. The row is only kept if focus isn't lost, and it is. Move to the repair's issue | [Finding 8](#what-needs-a-repair) | [#1592](https://github.com/janhesters/remixcn/issues/1592) |
| `outstanding.json` | New: focus after a press outside | dropdown-menu, menubar, pagination, popover, select | Add as a Fix of the docs page | [Focus after a press outside](#focus-after-a-press-outside) | [#1587](https://github.com/janhesters/remixcn/issues/1587). [#1477](https://github.com/janhesters/remixcn/issues/1477) records Select's evidence |
| `outstanding.json` | New: the menu near a phone's edge | context-menu | Add as a Fix | [Finding 7](#what-needs-a-repair) | [#1591](https://github.com/janhesters/remixcn/issues/1591) |
| `outstanding.json` | New: Sidebar 11's file, Sidebar 02's chevron | Blocks | Add as Fixes | [Findings 4 and 5](#what-needs-a-repair) | [#1588](https://github.com/janhesters/remixcn/issues/1588) for Sidebar 11, [#1589](https://github.com/janhesters/remixcn/issues/1589) for Sidebar 02 |
| `prior-decisions.md` | 5, 8, 9, 10, 18 to 21, 38, 41, 43 to 45, 50, 51, 54, 63, 66, 68, 69, 78, 79, 81, 82, 84, 89, 92, 107, 111, 152 | the ones each lists | Kept, measured again | [`family.md`](../../evidence/family/1478/family.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | 10 | dialog, navigation-menu | The edge is a ring now, as shadcn's, with an outline in forced colors | [`family.md`](../../evidence/family/1478/family.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | 68, 81, 84 | dialog; hover-card; toast | shadcn has caught up: Tab stays inside its Dialog, its card opens at once on focus, and its toast has a name and gives focus back | [`family.md`](../../evidence/family/1478/family.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | 125 to 132, 134, 135 | Blocks | Kept, measured again. In 125, Sidebar 10 uses buttons now, not `details`. In 128, first focus, Escape and a press outside are the same on both sites now | [`blocks.md`](../../evidence/family/1478/blocks.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and its `styles/*.json` | The 128 Fix rows of this family | the 19 | As [`rows.md`](../../evidence/family/1478/rows.md) says for each. `pagination-8f755` stays open and moves to [#1590](https://github.com/janhesters/remixcn/issues/1590). The Repair column names the issue that did the work, where the record still names #1478 or a component's owner | [`rows.md`](../../evidence/family/1478/rows.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and its `styles/*.json` | Its Keep and reference rows of this family | the 19 | Drop the 41 that match now, and keep the rest with the values in `rows.md` | [`rows.md`](../../evidence/family/1478/rows.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `rows/*.json` | The rows of the 19 | the 19 | The results [above](#results-by-component), once the open findings of each are settled | [Results](#results-by-component) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `accordion.md`, `tabs.md` | `accordion-a13f2`, `-99b80`; `tabs-afab7`, `-c9330`, `-2f4af`, `-bd9d9` | accordion, tabs | Kept. In Inter, Accordion's Borders answer takes one more line than in Geist, which that page measured without Inter. Tabs' 2px are Card's border, which [#1575](https://github.com/janhesters/remixcn/pull/1575) keeps | [`rows.md`](../../evidence/family/1478/rows.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `AGENTS.md` | "Its other components still have Vega's measures" | drawer in this family | Leave it until [#1477](https://github.com/janhesters/remixcn/issues/1477), [#1479](https://github.com/janhesters/remixcn/issues/1479) and Drawer's repair, [#1586](https://github.com/janhesters/remixcn/issues/1586), land | [Finding 2](#what-needs-a-repair) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `SOURCES.md` | "Rows that name `style-vega.css` keep Vega's measures" | drawer in this family | Leave it until then. This batch corrects the credits of Accordion, Breadcrumb, Context Menu, Pagination, Scroll Area, Tabs and Toast in `sources/entries/`, which named Vega for measures that are Nova's | [`sources/entries/`](../../../../sources/entries/) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |

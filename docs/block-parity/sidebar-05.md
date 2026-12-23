# Sidebar 05

**Result: Fixed, with recorded differences.** Sidebar 05 lays out, opens and closes like shadcn's at every compared width and theme, on its own page and in the gallery. The one difference that came from this block's own files was the search field: it was a browser search field, which draws its own clear button once it holds text. It's a plain text field now, as shadcn's is ([#387](https://github.com/janhesters/remixcn/issues/387)). What still differs comes from the shared components, the default look R-1228 chose, or the fonts, and is listed below with its reason.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-05 02:14 to 02:16 Europe/Zurich (`2026-12-05T01:14:06Z` to `01:15:49Z`) |
| Reference, standalone | https://ui.shadcn.com/view/new-york-v4/sidebar-05, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`, the page shadcn's gallery frames |
| Reference, gallery | https://ui.shadcn.com/blocks/sidebar#sidebar-05 |
| Reference source | [`apps/v4/registry/bases/base/blocks/sidebar-05/`](https://github.com/shadcn-ui/ui/tree/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/blocks/sidebar-05) at the pinned shadcn commit |
| RemixCN before | `bun run build:site` of main at `b62b3d4b`, where this PR starts, served by `bun run preview:site` |
| RemixCN after | The same build of `3d259701`, the head that brought this capture's request. Its registry and site files are those of `9bf0e5c4`, this PR's block change on `b62b3d4b`; later commits change only this record and its scripts |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1, device scale 1, motion on |
| Windows | 1280×800, 768×1024 and 390×844, `prefers-color-scheme` light and dark |
| Frames | Gallery at 1280: both frames are 1186px wide. At 768 and 390, shadcn's gallery shows a picture of the block, 720px and 342px wide, and no frame; RemixCN's shows the block live in a frame 718px and 340px wide |
| Reproduce | See [`sidebar-05/README.md`](sidebar-05/README.md); [`sidebar-05/parts.ts`](sidebar-05/parts.ts) names the measured parts |

The public reference page is shadcn's new-york-v4 style. RemixCN follows the pinned Base UI source in the Nova style (R-1191, R-1228), so where they differ, the pinned source decides, and the difference is listed.

## Evidence

[`evidence/sidebar-05/`](evidence/sidebar-05/) holds:

- [`summary.md`](evidence/sidebar-05/summary.md): every measured difference between shadcn and the RemixCN after build, by view, window and theme, with the open drawer's two accessibility trees. The before build's list differs only in the field's role, `searchbox` against `textbox`, and the `type` its submission records: the change shows once the field holds text.
- [`shadcn.json`](evidence/sidebar-05/shadcn.json), [`before.json`](evidence/sidebar-05/before.json) and [`after.json`](evidence/sidebar-05/after.json): each capture's computed styles and boxes of 41 parts, rendered structure, accessibility tree, every Tab stop and each step's result. On a phone they add the open drawer's structure and accessibility tree, and for every movement each frame's boxes, opacity and backdrop.
- `pairs/`: 72 images, each with shadcn, RemixCN before and RemixCN after side by side.

| View | Window | Theme | Pairs |
| --- | --- | --- | --- |
| Standalone | desktop | light | [rest](evidence/sidebar-05/pairs/standalone-desktop-light-rest.webp), [search](evidence/sidebar-05/pairs/standalone-desktop-light-search.webp), [pointer](evidence/sidebar-05/pairs/standalone-desktop-light-pointer.webp), [keyboard](evidence/sidebar-05/pairs/standalone-desktop-light-keyboard.webp), [overflow](evidence/sidebar-05/pairs/standalone-desktop-light-overflow.webp), [collapsed](evidence/sidebar-05/pairs/standalone-desktop-light-collapsed.webp) |
| Standalone | desktop | dark | [rest](evidence/sidebar-05/pairs/standalone-desktop-dark-rest.webp), [search](evidence/sidebar-05/pairs/standalone-desktop-dark-search.webp), [pointer](evidence/sidebar-05/pairs/standalone-desktop-dark-pointer.webp), [keyboard](evidence/sidebar-05/pairs/standalone-desktop-dark-keyboard.webp), [overflow](evidence/sidebar-05/pairs/standalone-desktop-dark-overflow.webp), [collapsed](evidence/sidebar-05/pairs/standalone-desktop-dark-collapsed.webp) |
| Standalone | tablet | light | [rest](evidence/sidebar-05/pairs/standalone-tablet-light-rest.webp), [search](evidence/sidebar-05/pairs/standalone-tablet-light-search.webp), [pointer](evidence/sidebar-05/pairs/standalone-tablet-light-pointer.webp), [keyboard](evidence/sidebar-05/pairs/standalone-tablet-light-keyboard.webp), [overflow](evidence/sidebar-05/pairs/standalone-tablet-light-overflow.webp), [collapsed](evidence/sidebar-05/pairs/standalone-tablet-light-collapsed.webp) |
| Standalone | tablet | dark | [rest](evidence/sidebar-05/pairs/standalone-tablet-dark-rest.webp), [search](evidence/sidebar-05/pairs/standalone-tablet-dark-search.webp), [pointer](evidence/sidebar-05/pairs/standalone-tablet-dark-pointer.webp), [keyboard](evidence/sidebar-05/pairs/standalone-tablet-dark-keyboard.webp), [overflow](evidence/sidebar-05/pairs/standalone-tablet-dark-overflow.webp), [collapsed](evidence/sidebar-05/pairs/standalone-tablet-dark-collapsed.webp) |
| Standalone | phone | light | [rest](evidence/sidebar-05/pairs/standalone-phone-light-rest.webp), [drawer](evidence/sidebar-05/pairs/standalone-phone-light-drawer.webp), [drawer-search](evidence/sidebar-05/pairs/standalone-phone-light-drawer-search.webp), [drawer-pointer](evidence/sidebar-05/pairs/standalone-phone-light-drawer-pointer.webp), [drawer-keyboard](evidence/sidebar-05/pairs/standalone-phone-light-drawer-keyboard.webp), [drawer-overflow](evidence/sidebar-05/pairs/standalone-phone-light-drawer-overflow.webp) |
| Standalone | phone | dark | [rest](evidence/sidebar-05/pairs/standalone-phone-dark-rest.webp), [drawer](evidence/sidebar-05/pairs/standalone-phone-dark-drawer.webp), [drawer-search](evidence/sidebar-05/pairs/standalone-phone-dark-drawer-search.webp), [drawer-pointer](evidence/sidebar-05/pairs/standalone-phone-dark-drawer-pointer.webp), [drawer-keyboard](evidence/sidebar-05/pairs/standalone-phone-dark-drawer-keyboard.webp), [drawer-overflow](evidence/sidebar-05/pairs/standalone-phone-dark-drawer-overflow.webp) |
| Gallery | desktop | light | [rest](evidence/sidebar-05/pairs/gallery-desktop-light-rest.webp), [search](evidence/sidebar-05/pairs/gallery-desktop-light-search.webp), [pointer](evidence/sidebar-05/pairs/gallery-desktop-light-pointer.webp), [keyboard](evidence/sidebar-05/pairs/gallery-desktop-light-keyboard.webp), [overflow](evidence/sidebar-05/pairs/gallery-desktop-light-overflow.webp), [collapsed](evidence/sidebar-05/pairs/gallery-desktop-light-collapsed.webp) |
| Gallery | desktop | dark | [rest](evidence/sidebar-05/pairs/gallery-desktop-dark-rest.webp), [search](evidence/sidebar-05/pairs/gallery-desktop-dark-search.webp), [pointer](evidence/sidebar-05/pairs/gallery-desktop-dark-pointer.webp), [keyboard](evidence/sidebar-05/pairs/gallery-desktop-dark-keyboard.webp), [overflow](evidence/sidebar-05/pairs/gallery-desktop-dark-overflow.webp), [collapsed](evidence/sidebar-05/pairs/gallery-desktop-dark-collapsed.webp) |
| Gallery | tablet | light | [rest](evidence/sidebar-05/pairs/gallery-tablet-light-rest.webp), [drawer](evidence/sidebar-05/pairs/gallery-tablet-light-drawer.webp), [drawer-search](evidence/sidebar-05/pairs/gallery-tablet-light-drawer-search.webp), [drawer-pointer](evidence/sidebar-05/pairs/gallery-tablet-light-drawer-pointer.webp), [drawer-keyboard](evidence/sidebar-05/pairs/gallery-tablet-light-drawer-keyboard.webp), [drawer-overflow](evidence/sidebar-05/pairs/gallery-tablet-light-drawer-overflow.webp) |
| Gallery | tablet | dark | [rest](evidence/sidebar-05/pairs/gallery-tablet-dark-rest.webp), [drawer](evidence/sidebar-05/pairs/gallery-tablet-dark-drawer.webp), [drawer-search](evidence/sidebar-05/pairs/gallery-tablet-dark-drawer-search.webp), [drawer-pointer](evidence/sidebar-05/pairs/gallery-tablet-dark-drawer-pointer.webp), [drawer-keyboard](evidence/sidebar-05/pairs/gallery-tablet-dark-drawer-keyboard.webp), [drawer-overflow](evidence/sidebar-05/pairs/gallery-tablet-dark-drawer-overflow.webp) |
| Gallery | phone | light | [rest](evidence/sidebar-05/pairs/gallery-phone-light-rest.webp), [drawer](evidence/sidebar-05/pairs/gallery-phone-light-drawer.webp), [drawer-search](evidence/sidebar-05/pairs/gallery-phone-light-drawer-search.webp), [drawer-pointer](evidence/sidebar-05/pairs/gallery-phone-light-drawer-pointer.webp), [drawer-keyboard](evidence/sidebar-05/pairs/gallery-phone-light-drawer-keyboard.webp), [drawer-overflow](evidence/sidebar-05/pairs/gallery-phone-light-drawer-overflow.webp) |
| Gallery | phone | dark | [rest](evidence/sidebar-05/pairs/gallery-phone-dark-rest.webp), [drawer](evidence/sidebar-05/pairs/gallery-phone-dark-drawer.webp), [drawer-search](evidence/sidebar-05/pairs/gallery-phone-dark-drawer-search.webp), [drawer-pointer](evidence/sidebar-05/pairs/gallery-phone-dark-drawer-pointer.webp), [drawer-keyboard](evidence/sidebar-05/pairs/gallery-phone-dark-drawer-keyboard.webp), [drawer-overflow](evidence/sidebar-05/pairs/gallery-phone-dark-drawer-overflow.webp) |

The states:

- **rest**: the page as it loads. Both open the second section, Build Your Application, and mark Data Fetching as the current page.
- **search**: the pointer focuses the search field and types "Rout". Before the fix, RemixCN drew Chromium's blue clear button in the field. Neither site filters the menu as you type. The capture then presses Enter, as [Search and Enter](#search-and-enter) describes; the record has no picture of it.
- **pointer**: the pointer opens Getting Started and closes Build Your Application.
- **keyboard**: Tab reaches Architecture and Enter opens it, with its focus ring. Space closes it again, as both captures record.
- **overflow**: the pointer opens every section, so the menu holds 1024px, and the mouse wheel scrolls the sidebar's content from its top to its end.
- **collapsed**: the header's trigger collapses the sidebar off the canvas. Ctrl+B opens it again on both. Both movements are recorded frame by frame.
- **drawer**: below 768px, the trigger opens the sidebar as a drawer. Its structure, accessibility tree and every Tab stop are recorded.
- **drawer-search**, **drawer-pointer**, **drawer-keyboard** and **drawer-overflow**: the same search, pointer, keyboard and overflow steps inside the open drawer. Escape then closes it, and the trigger opens it again for Enter in its search field.

## What matches

Measured in every compared view, window and theme unless it says otherwise:

1. **Layout.** The sidebar is 256px wide, and the drawer 288px, on both. Every part of the block sits at the same place and size within half a pixel, apart from the sub-menu's 1px offset and the text widths that differences 6 and 7 explain. The tiles, the content panel, the header's 64px height, the trigger and the separator line up. The breadcrumb starts at the same place; its chevron and current page sit about 8px and 12px further left, from Nova's tighter gaps and the fonts (differences 6 and 7).
2. **Sections.** Both start with the second section open. The pointer and the keyboard open and close the same sections, and each shows a plus while closed and a minus while open, 16×16, at the row's end. Enter and Space both toggle a section. Focus stays on the section's row.
3. **Focus order.** Every Tab stop until focus leaves the page, on the standalone page and in the gallery's frame: logo, search field, each section's row with the open section's pages after it, the trigger, the breadcrumb's link. All 21 stops come in the same order on both.
4. **Collapse.** The trigger collapses the sidebar to `data-state="collapsed"` with `data-collapsible="offcanvas"`: the sidebar moves to x −256 and the content takes the whole 1280px. Focus stays on the trigger, and Ctrl+B expands it again. Both move it in a straight line over 200ms, `linear`, in 13 or 14 sampled frames, starting and ending at the same boxes, with the gap's width shrinking beside it.
5. **Overflow.** With every section open, the menu holds 1024px. The sidebar's content scrolls on its own, `overflow-y: auto`, and the page doesn't move. One wheel turn reaches the end at the same place on both: 328px down in a 696px view at 1280×800, 104px in 920px at 768×1024, 198px in 826px in the gallery's frame, and 284px against 286px in the phone's drawer, where RemixCN's field is 2px taller.
6. **The drawer's states.** In the drawer, the search field takes focus and text, and neither site filters the menu. The pointer and the keyboard open and close the same sections, with the same plus and minus: Enter opens Architecture and Space closes it, in the 390px window and RemixCN's 340px and 718px gallery frames. Tab cycles through the same 19 stops in the same order, logo and search field before the sections, and stays in the drawer. Escape closes both.
7. **Colors and radii.** Backgrounds, the logo's tile (10px radius, `--sidebar-primary`, blue in dark), the current page's highlight, the hover color of a row and a page (`rgb(245, 245, 245)` light, `rgb(38, 38, 38)` dark), the borders and the tiles' 14px radius match.
8. **Icons.** Both draw Lucide's icons at Lucide's paths: Gallery Vertical End in the logo, Search, Plus, Minus, Panel Left in the trigger and Chevron Right in the breadcrumb, each 16×16. RemixCN draws Lucide 0.474.0, the version shadcn pins, credits it in each file's header and carries its ISC license in `THIRD_PARTY_NOTICES.md`, as #260 set up. The block ships no other asset.

## Differences and why

[#1507](../component-parity/sidebar.md#nova-comparison) has since matched the shared Sidebar to Nova: its spacing, rail, sub-lists, search field, cursors and layout below 768px. Where a row below names one of these, that record has the current values.

1. **Fixed: the search field's clear button.** The field was `type="search"`, so Chromium and WebKit drew their own clear button once it held text, and its role was `searchbox`. shadcn's is a plain text field, so RemixCN's is too: compare the [before and after](evidence/sidebar-05/pairs/standalone-desktop-light-search.webp) and the [drawer's](evidence/sidebar-05/pairs/standalone-phone-light-drawer-search.webp).
2. **Remix: what Enter sends.** See [Search and Enter](#search-and-enter).
3. **Remix: sections are native disclosures.** shadcn renders each section as Base UI's collapsible: a `button` with `aria-expanded` and a panel it removes while closed. RemixCN renders `<details>` with its `<summary>`, so a section opens before the script runs and without it, as in Sidebar 07, 08 and 11. Chromium exposes each summary as a disclosure with its expanded state (`DisclosureTriangle`, `expanded: false` or `true` in the accessibility tree), and Tab, Enter and Space work alike. A closed section's pages stay in the document, hidden.
4. **Accessibility: decorative icons.** RemixCN marks every icon `aria-hidden="true"`, since the text beside it names the control. shadcn's icons stay in the accessibility tree as unnamed images.
5. **Accessibility: a navigation landmark.** RemixCN wraps the sections in `<nav aria-label="Documentation">`, as Sidebar 01 to 04 and 06 do, so screen readers can jump to the docs' navigation. shadcn has no landmark there. It adds no box and moves nothing.
6. **Fonts.** shadcn's site loads Geist. RemixCN loads no font and names Inter first (R-1228), so text widths differ by a few pixels, such as Documentation at 104px against 94px, and the icons at a row's end with them.
7. **The default look's tokens and the shared components (R-1228).** These come from Nova, which RemixCN follows, against the reference's new-york-v4, or from RemixCN's contrast and focus rules, in shared files this block doesn't own:
   - Text is `rgb(10, 10, 10)` against `rgb(0, 0, 0)` in light, and `rgb(250, 250, 250)` against white in dark; the breadcrumb's muted text is `rgb(110, 111, 111)` against `rgb(115, 115, 115)`.
   - The search field's border is `rgb(134, 134, 134)` against `rgb(229, 229, 229)` in light, and `rgb(115, 115, 115)` against white at 15% in dark, since RemixCN keeps control borders at 3:1 or more. Its radius is 10px against 8px, its inline padding 10px against 12px.
   - Focus shows as a 2px outline 2px outside the row or field on RemixCN, which stays visible in forced colors. shadcn draws a 2px ring with a box shadow on a row and only darkens the field's border. RemixCN's field also moves its border to `--ring`, `rgb(115, 115, 115)`, over 100ms, and the capture reads it at once, so the focused border it records is a step of that change, such as `rgb(134, 134, 134)` in light, the border it starts from.
   - The cursor over a section, a page and the trigger is `pointer` against `default`.
   - Rows have 6px 8px padding against 8px, pages 4px 8px against 0 8px; their heights match. The sub-menu and its pages start 1px further left (22px against 23px), from the shared Sidebar's offsets.
   - The breadcrumb's list keeps 6px between its items against 10px, Nova's gap in the shared Breadcrumb, so on the wide windows the list is 247.84px wide against 263px.
   - The trigger is 28px with a transparent 1px border against none; the separator is a border against a background; the breadcrumb's link is a block 20px tall against inline text.
   - The drawer: see [The phone drawer](#the-phone-drawer).
   - Movement: see [Movement](#movement).
   - The sidebar's scrollbar is `scrollbar-width: thin` against `auto`. Nova's pinned `cn-sidebar-content` hides it (`no-scrollbar`), and RemixCN's shared Sidebar keeps a thin one, so a long menu still shows that it scrolls.
8. **Sample data.** RemixCN's pages name no Next.js product: Configuration Options, Compiler and Bundler stand where shadcn has next.config.js Options, Next.js Compiler and Turbopack, as in Sidebar 01 to 04, 06 and 14. The [keyboard pairs](evidence/sidebar-05/pairs/standalone-desktop-light-keyboard.webp) show them. The search's placeholder ends in an ellipsis character, "…", where shadcn types three dots.
9. **The gallery below 768px.** shadcn's gallery shows a picture of the block at 768×1024 and 390×844, so only RemixCN can be used there; the [rest pairs](evidence/sidebar-05/pairs/gallery-tablet-light-rest.webp) put the picture beside RemixCN's frame. In its 718px and 340px frames, RemixCN's block shows its drawer, as its standalone page does on a phone.

## Search and Enter

Typing "Rout" and pressing Enter, measured on every window, theme and view where the block runs ([`summary.md`](evidence/sidebar-05/summary.md), rows `searchSubmit` and `drawerSubmit`):

| | shadcn | RemixCN |
| --- | --- | --- |
| Form | `<form>`, no role, no `action`, method GET | `<form role="search">`, no `action`, method GET |
| Field | `type="text"`, no `name`, named "Search" by its hidden label | `type="text"`, `name="q"`, named "Search" by its hidden label |
| As you type | Nothing filters; the menu stays as it is | The same |
| Request on Enter | `GET /view/new-york-v4/sidebar-05?`: a document navigation with an empty query, since a field without a name sends nothing | `GET /blocks/view/sidebar-05/?q=Rout`: Remix's runtime fetches the same page with the search and updates it in place |
| After | The page reloads: the field empties, the sections go back to their first state, and on a phone the drawer closes | No reload: the address keeps `?q=Rout`, the field keeps "Rout", open sections stay open, and on a phone the drawer stays open |

Why RemixCN keeps the difference, though the pinned source has no `name` and no role: a Remix app answers a form on the server, so the field needs a name for the search to reach the route at all. With `name="q"`, an app filters by reading `q` from the request, and the query in the address lets a reader share or reload the search. The block itself, like shadcn's, filters nothing and shows the same sample links. `role="search"` gives screen readers a search landmark to jump to, as the [accessibility trees](#the-phone-drawer) show. The in-place update is how Remix's runtime handles a same-page GET form, not a choice of this block. Without scripting, the browser does a full GET with the same query.

## The phone drawer

Captured in the 390×844 window on both sites, and in RemixCN's 340px and 718px gallery frames, where shadcn's gallery shows only a picture (difference 9). shadcn's live page decides here, since its gallery has no drawer to compare.

| | shadcn | RemixCN |
| --- | --- | --- |
| Element | Radix `div role="dialog"`, `data-slot="sidebar"`, named "Sidebar" with a hidden heading and description | Native `<dialog>` opened as a modal, `data-slot="sidebar"`, named "Sidebar" with the same hidden heading and description |
| The page behind | `aria-hidden="true"` | Outside the modal dialog, which the browser makes inert |
| Backdrop | An overlay element, black at 50% | `::backdrop`, black at 10% with a slight blur, as the pinned Nova style's `cn-sheet-overlay` (`bg-black/10 backdrop-blur-xs`) |
| First focus | The search field | The logo's link |
| Tab order | Getting Started, Build Your Application, its 12 pages, API Reference, Architecture, Community, logo, search field, then back to Getting Started | Search field, the same sections and pages, logo, then back to the search field. It's the same cycle of 19 stops, starting one stop earlier |
| Escape | Closes it; focus goes to the page's `body` | Closes it; focus goes back to the trigger |
| Sections in the tree | `button "Getting Started"` with `[expanded]`, and an unnamed `img` for each icon | `<details>` groups named by their summary, which Chromium exposes as a disclosure with its expanded state (difference 3); icons hidden (difference 4) |
| Landmarks | None | `search`, and `navigation "Documentation"` (difference 5) |
| At rest, closed | Nothing rendered | The closed dialog stays in the document, hidden, so its parts exist before the trigger runs |

Both trees are in [`summary.md`](evidence/sidebar-05/summary.md), under each phone view. The drawer, its parts and the focus return come from the shared Sheet and Sidebar, not this block's files. RemixCN's Dialog first focuses the drawer's first control, and on Escape gives focus back to the control that opened it, so a keyboard reader keeps their place. Inside the drawer, both fields show 16px text, and RemixCN's shared Input grows to 34px with it where shadcn's stays 32px.

## Movement

Every animation and transition that ran, sampled each frame for a second ([`summary.md`](evidence/sidebar-05/summary.md), rows ending in `Motion`; each frame in the JSON files):

| Movement | shadcn | RemixCN |
| --- | --- | --- |
| Collapse and reopen, wide windows | The container's `left` and the gap's `width`, 200ms `linear`; the rail 150ms | The container's `translate` and the gap's `width`, 200ms `linear`, and the inner part's `visibility` at the end, so a collapsed sidebar takes no focus; the rail 100ms |
| The drawer opens | A keyframe animation slides it in from x −288, over 500ms; the overlay fades in over 150ms | It slides in from x −40 (2.5rem) while it fades in, over 200ms, `ease-in-out`; the backdrop fades in over 100ms |
| The drawer closes | It slides out to x −288 over 300ms; the overlay fades out over 150ms | It slides 2.5rem and fades out over 200ms, `ease-in-out`; the backdrop goes at once and the dialog leaves the top layer when the fade ends |
| A section opens or closes | No movement: the panel appears and goes at once | The same |

Both collapses cover the same path in the same time and easing, and end at the same boxes, so the different property is invisible. How many frames a capture samples varies from run to run with the browser's frame timing, 10 to 14 across this record's captures on either site, so the record compares the duration, easing and end boxes, not the count. It comes from the shared Sidebar. The drawer follows the pinned Nova source: its `cn-sheet-content` transitions over `duration-200 ease-in-out` and its base Sheet slides 2.5rem. The live reference page is new-york-v4, whose sheet slides the whole width for longer. RemixCN's durations come from `--duration-normal` and `--duration-fast`, so reduced motion turns them off. The hover color transitions that run as the pointer moves, 150ms on shadcn and 100ms on RemixCN, come from the tokens too.

## Checks

- `test/blocks/sidebar-05.ts`, which `test/blocks.test.e2e.ts` runs, gains a Sidebar 05 case: a plain text search field, and sections opened and closed by pointer and keyboard with their plus and minus. It failed on the `type="search"` field and passes after the change in Chromium and Firefox, with the existing Sidebar 05 render, sheet and collapse tests. WebKit couldn't start on the capture machine, which lacks its system libraries; CI runs it.
- `bun run build:site` builds the registry's 131 items, Sidebar 05 among them, and `bun run check:components` passes. `test/shadcn.test.e2e.ts` installs every block into a fresh app and renders it in CI.

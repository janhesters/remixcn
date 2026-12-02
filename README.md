# RemixCN docs vs shadcn's Base UI docs: parity audit

**Revision 2** (2026-12-02), for remo-i's [review](https://github.com/janhesters/remixcn/issues/172#issuecomment-7330053827): corrected the [Sonner and Typography mapping](#sonner-and-typography-mapping), added the [before and after JavaScript](#before-and-after-javascript) check and the [checks behind the missing rows](#checks-behind-the-missing-rows), and updated the counts. Revision 1 is [a2307ea](https://github.com/janhesters/remixcn/blob/a2307ea1d3c5253961fe421135896156135cac49/README.md).

Audit for [#172](https://github.com/janhesters/remixcn/issues/172) (R-1203). Read-only: nothing here changes the site or main.

## What was compared

- **Upstream:** the live site, https://ui.shadcn.com, read on 2026-12-01 23:44 UTC (2 Dec 2026, just before 01:00 in Zurich) from its [sitemap](https://ui.shadcn.com/sitemap.xml) (405 URLs), its docs sidebar (adds `/llms.txt`) and its Components index. Base UI pages wherever shadcn offers them.
- **RemixCN:** `bun run build:site` at main commit [`4f06b0d`](https://github.com/janhesters/remixcn/commit/4f06b0ddc66296ad2973a8458095991f18f5ab52), served with `bun run preview:site` (the same static files the hosting workflow publishes) at `http://localhost:4741/remixcn/`. Links in the tables point to the page's source at that commit.
- **Why not the deployed site:** `https://janhesters.github.io/remixcn/` answered 404 ("Site not found"), and `/remixcn/docs/` answered 301 to `http://remixcn.com/docs/`, which answered 404. Rechecked at 23:56 UTC; same answers, and `https://remixcn.com/` also answered 404. The hosting work is still open in [#170](https://github.com/janhesters/remixcn/issues/170) / [PR #171](https://github.com/janhesters/remixcn/pull/171), so no serving build could be identified.
- **Fetch errors:** none. All 108 compared page loads answered 200 on the first attempt (the table read also loaded the retired Typography pair, which answered 200 after its redirect); every upstream route in the inventory was read from the sitemap, sidebar or index, and the 25 non-component routes checked by hand answered 200.
- **How:** headless Chromium (Playwright, as in [`apps/docs/capture.ts`](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/capture.ts)), scratch output only. Each page loaded until the network was idle and fonts were ready, then the script read landmarks, headings in order, On this page, controls, example titles and computed sizes. Controls were exercised on the Dialog pair (search, theme, copy, View Code, the first example, the mobile menu).
- **In-flight work:** [PR #168](https://github.com/janhesters/remixcn/pull/168) (open) adds the 21 remaining component pages, Sonner, Form, `llms.txt` and longer Registry, CLI and MCP guides. [#126](https://github.com/janhesters/remixcn/issues/126) (open) adds AI Elements. Gaps they cover are marked so; no new ticket needed.

## Totals

### Upstream routes (406)

| Category | Routes | Meaning |
| --- | ---: | --- |
| Compared | 54 | A RemixCN page exists and has a table below |
| Missing | 48 | A supported feature without a RemixCN page on main (23 covered by PR #168, 22 by #126, 3 by nothing yet) |
| Alias | 10 | Same topic as a RemixCN page or section; not counted again |
| Redirect | 3 | Answers 308 to another upstream route that is counted there; not counted again |
| Alternate library | 171 | Radix UI or React Aria variant of a Base UI page; not counted again |
| Not supported yet | 120 | Blocks, Create, other frameworks, changelog and similar |
| **Total** | **406** | |

Canonical pages (compared + missing, without aliases and alternates): **102**. Of those, 54 match a RemixCN page (53%).

RemixCN-only pages, with no upstream page: [Remix components](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/remix-components.tsx), [Browser support](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/browser-support.tsx), [Contributing](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/contributing.tsx), [Accessibility](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/accessibility.tsx), [Licenses and credits](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/licenses.tsx), and [Typography](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/typography.tsx), whose upstream page now redirects to Typeset (see below).

### Comparison cells (54 page tables × 17 rows)

| Result | Cells |
| --- | ---: |
| same | 99 |
| differs | 629 |
| missing | 98 |
| n/a | 32 |
| RemixCN only | 60 |

Rows that repeat on every page (header, sidebar, search, theme, typography) link one shared finding instead of repeating it.

## Findings, ranked by effect on reading and browsing

| Rank | Finding | Pages | Open work | Proposed ticket group |
| ---: | --- | --- | --- | --- |
| 1 | [F1](#f1) No preview at the top of component pages | all component pages | none | A. Component page template |
| 2 | Missing component pages (19 Base, Sonner, Form) | 21 routes | [PR #168](https://github.com/janhesters/remixcn/pull/168) | covered |
| 3 | Missing AI Elements section | 22 routes | [#126](https://github.com/janhesters/remixcn/issues/126) | covered |
| 4 | [F2](#f2) Examples: no tall centered preview, source always expanded, not in On this page | all component pages | none | A. Component page template |
| 5 | [F3](#f3) Installation: one npx block and a file list instead of Command/Manual tabs | all component pages, Installation | none | B. Installation block |
| 6 | [F4](#f4) Site chrome: header, sidebar placement and active item | all pages | none | C. Site chrome |
| 7 | [F5](#f5) No previous and next links | all docs pages | none | D. Previous and next links |
| 8 | [F6](#f6) Mobile: On this page sits above the content | all pages at 390px | none | C. Site chrome |
| 9 | [F7](#f7) Typography and spacing | all pages | none | E. Typography and spacing (font: Jan, C-977) |
| 10 | [F8](#f8) Search finds titles only and has no / shortcut | all pages | none | F. Search |
| 11 | [F9](#f9) No Copy Page menu | all docs pages | [PR #168](https://github.com/janhesters/remixcn/pull/168) (llms.txt) | G. Copy Page |
| 12 | Missing RTL guide (/docs/rtl) | 1 route | none | H. RTL guide |
| 13 | Missing registry getting-started, examples and FAQ | 3 routes | [PR #168](https://github.com/janhesters/remixcn/pull/168) (getting started only) | I. Registry guide pages |
| 14 | [F10](#f10) Theme switching: sidebar radios instead of a header toggle | all pages | none | C. Site chrome |
| 15 | [F11](#f11) Library tabs and API reference (framework difference, not a gap) | component pages | [#167](https://github.com/janhesters/remixcn/issues/167) | no ticket |
| 16 | [F12](#f12) Breadcrumbs and RemixCN-only sections (RemixCN adds, not a gap) | all pages | none | no ticket |

Every proposed group changes the site's screens, so each needs the UI label, screenshots and Jan's review.

<a id="f1"></a>

### F1. No preview at the top of component pages

**Affects:** 45 of the 46 compared component pages (Direction has no upstream preview), and the 19 more from PR #168. **Evidence:** [Button 1280 light: shadcn](images/button-1280-light-shadcn.png) · [RemixCN](images/button-1280-light-remixcn.png); [Dialog 1280 dark: shadcn](images/dialog-1280-dark-shadcn.png) · [RemixCN](images/dialog-1280-dark-remixcn.png).

shadcn: title, description, library tabs, then a 290px centered live preview with the first lines of code faded under a View Code button, all on the first screen. RemixCN: title and description, then Installation prose and a file list. A reader sees no component until they scroll to Examples (Dialog: about two screens down).

Effect: the biggest difference in look and feel. Open work: none. Ticket: component page template (with F2).


<a id="f2"></a>

### F2. Examples: no tall centered preview, source always expanded, not in On this page

**Affects:** every component page. **Evidence:** example and On this page rows below; Dialog example section read at 1280px.

shadcn: each example is its own H2 with one sentence, a tall centered preview (rounded, about 290px), and code collapsed behind View Code, syntax-highlighted with line numbers. Each example is listed in On This Page, which highlights the section in view. RemixCN: examples are H3s under one "Examples" H2; each has a small left-aligned preview and its full source always open below, unhighlighted, without line numbers, and running past the column. On this page lists only the H2s and never highlights.

Example names and order differ on almost every page (see each table). RemixCN examples come from its example files; matching upstream names is a content choice for the PM, not a template change.

Open work: none ([#167](https://github.com/janhesters/remixcn/issues/167) touches example descriptions only). Ticket: component page template (with F1).


<a id="f3"></a>

### F3. Installation: one npx block and a file list instead of Command/Manual tabs

**Affects:** every component page and Installation. **Evidence:** Dialog pair; copy test copied `pnpm dlx shadcn@latest add dialog` upstream and `npx remixcn add dialog` on RemixCN.

shadcn: Command and Manual tabs. Command has pnpm/npm/yarn/bun tabs with a copy button. Manual lists the dependencies and shows the full component source inline, collapsed with Expand. RemixCN: one "Terminal" block with `npx remixcn add <name>`, then prose and a list of files that link to GitHub with their install paths.

Framework note: RemixCN needs no npm dependency, so "Install the following dependencies" has no equivalent; the file list is RemixCN's manual path. Package-manager tabs (`npx`, `pnpm dlx`, `yarn dlx`, `bunx`) and inline source would still apply.

Open work: none. Ticket: installation block.


<a id="f4"></a>

### F4. Site chrome: header, sidebar placement and active item

**Affects:** every page. **Evidence:** all 1280px pairs; sidebar and menu reads.

Header: shadcn's header spans the full width and stays fixed while scrolling (64px): Home, Docs, Components, Blocks, Charts, Directory, Typeset, Create on the left; search, GitHub stars, theme toggle and New on the right. RemixCN's header (56px) sits right of the sidebar and scrolls away; it has the sidebar toggle, search, Docs, Components, GitHub. The RemixCN logo is at the top of the sidebar, not in the header.

Sidebar (desktop): shadcn's starts under the header, has no background, and opens scrolled so the current page shows (Dialog at y≈392). Groups: Sections, Components, AI Elements, Get Started, @shadcn/react, @shadcn/helpers, Forms, Utilities, Registry. RemixCN's is a full-height gray panel with Getting started, Components, Tools, Project, and theme radios at the bottom, and it opens at the top: on the Dialog page, Dialog is at y=852, below the window.

Sidebar (mobile, 390px): shadcn's "Menu" button opens a full-screen list of the same groups (167 links), without search or theme. RemixCN's sidebar toggle opens a sheet with the same four groups (60 links), plus search and the theme radios.

Not to copy: shadcn's Vercel advert under On This Page, and the Blocks/Charts/Create/Directory/Typeset links, which are unsupported features.

Open work: none. Ticket: site chrome (with F6 and F10).


<a id="f5"></a>

### F5. No previous and next links

**Affects:** every page except the home page. **Evidence:** "Previous and next" rows.

shadcn shows ← → buttons beside the title and named Previous/Next links at the bottom, in sidebar order. RemixCN has neither; the footer holds only the license line.

Open work: none. Ticket: previous and next links.


<a id="f6"></a>

### F6. Mobile: On this page sits above the content

**Affects:** every page with On this page, at 390px. **Evidence:** [Button 390 light: shadcn](images/button-390-light-shadcn.png) · [RemixCN](images/button-390-light-remixcn.png), [Installation 390 light: shadcn](images/installation-390-light-shadcn.png) · [RemixCN](images/installation-390-light-remixcn.png).

shadcn hides On This Page on narrow screens; content starts right after the description. RemixCN shows a boxed On this page list before the content, which pushes Installation about 280px down. RemixCN also shows breadcrumbs and the search button on mobile; shadcn shows neither.

Open work: none. Ticket: site chrome.


<a id="f7"></a>

### F7. Typography and spacing

**Affects:** every page. **Evidence:** computed styles on the Dialog pair at 1280px; every table's last row.

| | shadcn | RemixCN |
| --- | --- | --- |
| Font | Geist, Geist Mono (web fonts) | system sans and mono stacks |
| H1 | 30px/36px, 600, -0.75px | 30px/36px, 600, -0.6px |
| Description | 16px/24px | 18px/28px |
| H2 | 18.75px/26.25px, no rule | 20px/28px, rule below |
| Body text | 16px/24px | 16px/28px |
| Header height | 64px | 56px |
| Sidebar width | 288px | 256px |
| Content column | 640px | 704px |
| On this page | 224px, 12.8px text | 224px, 16px text |
| Inline code | Geist Mono, regular | system mono, bold |


Decision note: system fonts are Jan's choice in C-977, and AGENTS.md forbids loading a font in registry and docs CSS. Matching Geist needs Jan's decision first; sizes, line heights, widths and the heading rule don't.

Open work: none. Ticket: docs typography and spacing (font family only after Jan decides).


<a id="f8"></a>

### F8. Search finds titles only and has no / shortcut

**Affects:** every page. **Evidence:** search typed "dial" on both.

Both open search with Cmd+K and Ctrl+K. shadcn also opens it with `/`, searches page text as well as titles (results grouped into Components and Search Results with matched snippets), and shows the install command of the highlighted component in its footer. RemixCN searches titles and keywords only (4 results: Alert Dialog, Dialog, Drawer, Popover) and has no `/` shortcut. On mobile shadcn has no header search; RemixCN keeps a search button.

Open work: none. Ticket: search.


<a id="f9"></a>

### F9. No Copy Page menu

**Affects:** every docs page. **Evidence:** Copy Page menu read on Dialog.

shadcn has a Copy Page button beside the title (copies the page as Markdown) with a menu: View as Markdown, Open in v0, Open in ChatGPT, Open in Claude, Open in Scira. RemixCN has no page-level copy. Copy buttons for install, usage and example source exist on both.

Open work: [PR #168](https://github.com/janhesters/remixcn/pull/168) adds `llms.txt`, which a per-page Markdown copy could build on. Open in v0 is unsupported. Ticket: Copy Page (after #168).


<a id="f10"></a>

### F10. Theme switching: sidebar radios instead of a header toggle

**Affects:** every page. **Evidence:** both theme controls exercised; both switched the page to dark.

shadcn: one icon button in the header toggles light and dark. RemixCN: Light / Dark / System radios at the bottom of the sidebar (in the menu on mobile). RemixCN offers System, which shadcn's toggle doesn't.

Open work: none. Ticket: site chrome.


<a id="f11"></a>

### F11. Library tabs and API reference (framework difference, not a gap)

**Affects:** every component page. Framework difference, counted as "differs", not a gap.

shadcn shows Base UI / React Aria / Radix UI tabs under the description; RemixCN has one implementation, so the tabs don't apply. shadcn's API reference is short and links to Base UI's docs (${ex.results.filter((r) => isComp(r) && !r.shadcn.headings.some((h) => /^API Reference$/i.test(h.text))).length} of the compared pages have none). RemixCN generates full tables from the source: parts, props, events, exports. RemixCN's is the more complete one. Its Remix events (such as `DialogOpenChangeEvent`) and `mix` props are Remix API, not differences to fix.

Open work: [#167](https://github.com/janhesters/remixcn/issues/167) explains inherited props. No ticket.


<a id="f12"></a>

### F12. Breadcrumbs and RemixCN-only sections (RemixCN adds, not a gap)

**Affects:** every page. RemixCN adds; not a gap.

RemixCN shows breadcrumbs (Docs › Components › Dialog) and adds Keyboard and focus, Forms, Without JavaScript and Source and credits sections to component pages. shadcn has none of these. Keep them unless Jan wants them removed.

No ticket.


## Screenshot pairs (16)

Captured 2026-12-01 23:44 UTC. Each pair: same width, height (1280×800 or 390×844), theme, and the top of the page; viewport only. Both sites had their stylesheets and fonts loaded (`document.fonts.status` = loaded; shadcn rendered Geist, RemixCN its system stack). The theme was set through the browser's color scheme and each site's saved choice, then read back from the page: shadcn's `<html class>`, RemixCN's `data-theme`. All 32 matched.

| Page | Width | Theme | shadcn | RemixCN | Checked | Differences |
| --- | ---: | --- | --- | --- | --- | --- |
| Docs home | 1280 | light | [shadcn](images/docs-home-1280-light-shadcn.png) | [RemixCN](images/docs-home-1280-light-remixcn.png) | route, theme, width, styles ✓ | Same H1 "Introduction". shadcn: header nav, prev/next arrows, Copy Page, Vercel card. RemixCN: full-height sidebar with theme radios, header scrolls, larger description (F4, F5, F7). |
| Docs home | 1280 | dark | [shadcn](images/docs-home-1280-dark-shadcn.png) | [RemixCN](images/docs-home-1280-dark-remixcn.png) | route, theme, width, styles ✓ | Same H1 "Introduction". shadcn: header nav, prev/next arrows, Copy Page, Vercel card. RemixCN: full-height sidebar with theme radios, header scrolls, larger description (F4, F5, F7). |
| Docs home | 390 | light | [shadcn](images/docs-home-390-light-shadcn.png) | [RemixCN](images/docs-home-390-light-remixcn.png) | route, theme, width, styles ✓ | RemixCN shows a boxed On this page before the text; shadcn shows prev/next arrows and no TOC (F6). shadcn body text is larger on mobile. |
| Docs home | 390 | dark | [shadcn](images/docs-home-390-dark-shadcn.png) | [RemixCN](images/docs-home-390-dark-remixcn.png) | route, theme, width, styles ✓ | RemixCN shows a boxed On this page before the text; shadcn shows prev/next arrows and no TOC (F6). shadcn body text is larger on mobile. |
| Installation | 1280 | light | [shadcn](images/installation-1280-light-shadcn.png) | [RemixCN](images/installation-1280-light-remixcn.png) | route, theme, width, styles ✓ | shadcn: green shadcn/create note, three setup cards, framework links. RemixCN: one Remix 3 path with a Terminal block (F3). Breadcrumbs only on RemixCN. |
| Installation | 1280 | dark | [shadcn](images/installation-1280-dark-shadcn.png) | [RemixCN](images/installation-1280-dark-remixcn.png) | route, theme, width, styles ✓ | shadcn: green shadcn/create note, three setup cards, framework links. RemixCN: one Remix 3 path with a Terminal block (F3). Breadcrumbs only on RemixCN. |
| Installation | 390 | light | [shadcn](images/installation-390-light-shadcn.png) | [RemixCN](images/installation-390-light-remixcn.png) | route, theme, width, styles ✓ | RemixCN TOC box pushes content down (F6); shadcn cards stack. |
| Installation | 390 | dark | [shadcn](images/installation-390-dark-shadcn.png) | [RemixCN](images/installation-390-dark-remixcn.png) | route, theme, width, styles ✓ | RemixCN TOC box pushes content down (F6); shadcn cards stack. |
| Button | 1280 | light | [shadcn](images/button-1280-light-shadcn.png) | [RemixCN](images/button-1280-light-remixcn.png) | route, theme, width, styles ✓ | shadcn: library tabs and a live preview on the first screen. RemixCN: no preview, install prose and file list (F1, F3). shadcn sidebar scrolled to Button; RemixCN Button visible because it is early in the list. |
| Button | 1280 | dark | [shadcn](images/button-1280-dark-shadcn.png) | [RemixCN](images/button-1280-dark-remixcn.png) | route, theme, width, styles ✓ | shadcn: library tabs and a live preview on the first screen. RemixCN: no preview, install prose and file list (F1, F3). shadcn sidebar scrolled to Button; RemixCN Button visible because it is early in the list. |
| Button | 390 | light | [shadcn](images/button-390-light-shadcn.png) | [RemixCN](images/button-390-light-remixcn.png) | route, theme, width, styles ✓ | shadcn: preview card first. RemixCN: breadcrumbs and TOC box first (F1, F6). |
| Button | 390 | dark | [shadcn](images/button-390-dark-shadcn.png) | [RemixCN](images/button-390-dark-remixcn.png) | route, theme, width, styles ✓ | shadcn: preview card first. RemixCN: breadcrumbs and TOC box first (F1, F6). |
| Dialog | 1280 | light | [shadcn](images/dialog-1280-light-shadcn.png) | [RemixCN](images/dialog-1280-light-remixcn.png) | route, theme, width, styles ✓ | Same as Button: no top preview on RemixCN (F1). RemixCN sidebar doesn't show Dialog (below the window); shadcn's does (F4). |
| Dialog | 1280 | dark | [shadcn](images/dialog-1280-dark-shadcn.png) | [RemixCN](images/dialog-1280-dark-remixcn.png) | route, theme, width, styles ✓ | Same as Button: no top preview on RemixCN (F1). RemixCN sidebar doesn't show Dialog (below the window); shadcn's does (F4). |
| Dialog | 390 | light | [shadcn](images/dialog-390-light-shadcn.png) | [RemixCN](images/dialog-390-light-remixcn.png) | route, theme, width, styles ✓ | Same as Button at 390 (F1, F6). |
| Dialog | 390 | dark | [shadcn](images/dialog-390-dark-shadcn.png) | [RemixCN](images/dialog-390-dark-remixcn.png) | route, theme, width, styles ✓ | Same as Button at 390 (F1, F6). |

<details><summary>All 16 pairs inline</summary>

**docs-home 1280 light**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/docs-home-1280-light-shadcn.png" width="420"> | <img src="images/docs-home-1280-light-remixcn.png" width="420"> |

**docs-home 1280 dark**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/docs-home-1280-dark-shadcn.png" width="420"> | <img src="images/docs-home-1280-dark-remixcn.png" width="420"> |

**docs-home 390 light**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/docs-home-390-light-shadcn.png" width="260"> | <img src="images/docs-home-390-light-remixcn.png" width="260"> |

**docs-home 390 dark**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/docs-home-390-dark-shadcn.png" width="260"> | <img src="images/docs-home-390-dark-remixcn.png" width="260"> |

**installation 1280 light**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/installation-1280-light-shadcn.png" width="420"> | <img src="images/installation-1280-light-remixcn.png" width="420"> |

**installation 1280 dark**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/installation-1280-dark-shadcn.png" width="420"> | <img src="images/installation-1280-dark-remixcn.png" width="420"> |

**installation 390 light**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/installation-390-light-shadcn.png" width="260"> | <img src="images/installation-390-light-remixcn.png" width="260"> |

**installation 390 dark**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/installation-390-dark-shadcn.png" width="260"> | <img src="images/installation-390-dark-remixcn.png" width="260"> |

**button 1280 light**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/button-1280-light-shadcn.png" width="420"> | <img src="images/button-1280-light-remixcn.png" width="420"> |

**button 1280 dark**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/button-1280-dark-shadcn.png" width="420"> | <img src="images/button-1280-dark-remixcn.png" width="420"> |

**button 390 light**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/button-390-light-shadcn.png" width="260"> | <img src="images/button-390-light-remixcn.png" width="260"> |

**button 390 dark**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/button-390-dark-shadcn.png" width="260"> | <img src="images/button-390-dark-remixcn.png" width="260"> |

**dialog 1280 light**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/dialog-1280-light-shadcn.png" width="420"> | <img src="images/dialog-1280-light-remixcn.png" width="420"> |

**dialog 1280 dark**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/dialog-1280-dark-shadcn.png" width="420"> | <img src="images/dialog-1280-dark-remixcn.png" width="420"> |

**dialog 390 light**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/dialog-390-light-shadcn.png" width="260"> | <img src="images/dialog-390-light-remixcn.png" width="260"> |

**dialog 390 dark**

| shadcn | RemixCN |
| --- | --- |
| <img src="images/dialog-390-dark-shadcn.png" width="260"> | <img src="images/dialog-390-dark-remixcn.png" width="260"> |

</details>

## Controls exercised (Dialog pair, 1280px unless noted)

| Control | shadcn | RemixCN |
| --- | --- | --- |
| Cmd+K / Ctrl+K | opens "Search documentation..." | opens "Search the docs" |
| `/` | opens search | nothing |
| Type "dial" | Alert Dialog, Dialog, then page-text matches | Alert Dialog, Dialog, Drawer, Popover |
| Theme control | header "Toggle theme" → `<html class="dark">` | sidebar radio Dark → `data-theme="dark"` |
| Copy install | copied `pnpm dlx shadcn@latest add dialog` | copied `npx remixcn add dialog` |
| Manual tab | dependencies (`@base-ui/react`) and full source with Expand | no tab; file list |
| View Code | expands the collapsed example code | no toggle; source always open |
| First example | "Open Dialog" → dialog "Edit profile", 384px, focus in first input; Escape closes, focus back on trigger | "Edit customer" → native modal `<dialog>` "Edit customer", 448px, focus in first input; Escape closes, focus back on trigger |
| Current page in sidebar | scrolled into view | below the window (y=852) |
| Mobile menu (390px) | "Menu": 167 links, no search, no theme | "Toggle Sidebar": 60 links, search and theme radios |

## Sonner and Typography mapping

| Upstream URL | Answer | Mapping in this report |
| --- | --- | --- |
| [/docs/components/base/sonner](https://ui.shadcn.com/docs/components/base/sonner) | 308 to /docs/components/base/toast (not in the sitemap, so outside the 406) | Not a Sonner page. Base UI Toast is the reference for RemixCN Toast (missing on main, PR #168). The catalog's Sonner entry already links base/toast as its docs. |
| [/docs/components/radix/sonner](https://ui.shadcn.com/docs/components/radix/sonner) | 200 "Sonner" | **Chosen Sonner reference** (the brief: no Base UI variant, so the canonical page). Missing on main; PR #168 adds docs/components/sonner/. |
| [/docs/components/aria/sonner](https://ui.shadcn.com/docs/components/aria/sonner) | 200 "Sonner" | Alternate library of the Radix Sonner page. Before, it pointed at the Base UI URL by mistake. |
| [/docs/components/base/typography](https://ui.shadcn.com/docs/components/base/typography) | 308 to /docs/typeset | Redirect. No longer compared. |
| [/docs/components/radix/typography](https://ui.shadcn.com/docs/components/radix/typography) | 308 to /docs/typeset | Redirect. Before, it was counted as an alternate library. |
| [/docs/components/aria/typography](https://ui.shadcn.com/docs/components/aria/typography) | 308 to /docs/typeset | Redirect. Before, it was counted as an alternate library. |
| [/docs/typeset](https://ui.shadcn.com/docs/typeset) | 200 "Typeset" | Not supported yet, as before. |

**Why Typeset is not compared with RemixCN Typography.** Typeset is a styling system: one CSS file that styles rendered HTML and Markdown. Its sections are Principles, Features, Building Your Typeset, Custom Typesets, Custom Themes, Accessibility and Dark Mode, Responsive Table, Overrides, Opting Out, Streaming, Prior Art. RemixCN Typography is a reference page for styled text elements: Installation, Usage, 14 examples (H1, H2, H3, H4, P, Blockquote, List, Inline code, Lead, Large, Small, Muted, Table, Demo) and an API reference. The two pages share no section, example or API, so a table would compare different things. RemixCN Typography follows shadcn's earlier Typography page at the pinned commit, which the catalog names as its source ([typography.mdx at 96da9cc](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/content/docs/components/base/typography.mdx)). It now counts among the RemixCN-only pages. Whether RemixCN should port Typeset is a product question for Jan, not a gap.

**What changed:** compared 55 → 54, alternate 173 → 171, new Redirect 3. Page tables 55 → 54. F1 now counts 45 of 46 component pages. No finding's rank changes.

## Before and after JavaScript

Read 2026-12-02 00:12 UTC for all 54 compared pairs (108 pages, both sites) at 1280×800. **Before:** a Chromium context with JavaScript off, read at `load`, which is the HTML the server sends. **After:** JavaScript on, read at network idle with fonts ready, the same point the page tables use. Landmarks are `header`, `nav`, `main`, `aside`, `footer`, `dialog` and their ARIA roles, with their labels. Headings are H1 to H3 with their text. Every load answered on the first try.

| | shadcn | RemixCN |
| --- | --- | --- |
| Landmarks in the HTML, all pages | 230 | 579 |
| Headings in the HTML, all pages | 707 | 1201 |
| Landmarks added or removed by scripts | 0 | 0 |
| Headings added, removed or renamed by scripts | 0 | 0 |
| Landmarks or headings shown or hidden by scripts | 0 | 0 |

Result: on both sites, every landmark and heading the tables report is already in the server HTML, in the same order and with the same text and visibility. Scripts add none and change none. The search dialogs open only on demand; RemixCN's search title is in the HTML and stays hidden until opened.

What scripts do change, read on the four screenshot pages ([data](data/prejs-controls.json)):

| Page | shadcn: HTML → after scripts | RemixCN: HTML → after scripts |
| --- | --- | --- |
| docs-home | sidebar scroll 0 → 0px; buttons shown 4 → 4 | theme radios shown 0 → 3; inert examples 0 → 0; "runs with JavaScript" notes 0 → 0; buttons shown 1 → 1 |
| installation | sidebar scroll 0 → 0px; buttons shown 8 → 8 | theme radios shown 0 → 3; inert examples 0 → 0; "runs with JavaScript" notes 0 → 0; buttons shown 6 → 6 |
| button | sidebar scroll 0 → 455px; buttons shown 63 → 63 | theme radios shown 0 → 3; inert examples 9 → 0; "runs with JavaScript" notes 9 → 0; buttons shown 61 → 61 |
| dialog | sidebar scroll 0 → 903px; buttons shown 27 → 27 | theme radios shown 0 → 3; inert examples 8 → 0; "runs with JavaScript" notes 8 → 0; buttons shown 19 → 19 |

So shadcn's server HTML opens the sidebar at the top, and a script then scrolls it to the current page. That is the script behind F4's "current page in view". RemixCN's HTML hides the theme radios and locks each example (`inert`, with a note). Its scripts show the radios and unlock the examples. Neither changes the reading structure.

## Checks behind the missing rows

Each of the 48 rows was checked against the pinned build (`4f06b0d`, 60 built pages in `dist/site`). **HTTP:** the answer of the preview server for each candidate RemixCN route. **Build:** whether the built route list contains it. **Nav:** whether the docs sidebar (59 links) links it or names its title. **Catalog:** the matching `registry/catalog.json` entry or pattern, and whether `registry.json` ships its item. **#168:** whether PR #168's head (`68a4f08`) has its page module. A page is called missing only when every candidate answered 404, isn't built and isn't in the navigation. That holds for all 48 rows. [Data](data/missing-checks.json).

**Components (20)**

| Upstream | Candidate route: HTTP / build / nav | Nav title | Catalog | PR #168 page |
| --- | --- | --- | --- | --- |
| /docs/components/base/attachment | `docs/components/attachment/`: 404 / not built / not linked | absent | catalog entry `attachment` (component, batch 8, target `registry/ui/attachment.tsx`); registry.json item ships | yes |
| /docs/components/base/bubble | `docs/components/bubble/`: 404 / not built / not linked | absent | catalog entry `bubble` (component, batch 8, target `registry/ui/bubble.tsx`); registry.json item ships | yes |
| /docs/components/base/calendar | `docs/components/calendar/`: 404 / not built / not linked | absent | catalog entry `calendar` (component, batch 6, target `registry/ui/calendar.tsx`); registry.json item ships | yes |
| /docs/components/base/carousel | `docs/components/carousel/`: 404 / not built / not linked | absent | catalog entry `carousel` (component, batch 7, target `registry/ui/carousel.tsx`); registry.json item ships | yes |
| /docs/components/base/chart | `docs/components/chart/`: 404 / not built / not linked | absent | catalog entry `chart` (component, batch 7, target `registry/ui/chart.tsx`); registry.json item ships | yes |
| /docs/components/base/code-block | `docs/components/code-block/`: 404 / not built / not linked | absent | catalog entry `code-block` (component, batch 8, target `registry/ui/code-block.tsx`); registry.json item ships | yes |
| /docs/components/base/command | `docs/components/command/`: 404 / not built / not linked | absent | catalog entry `command` (component, batch 6, target `registry/ui/command.tsx`); registry.json item ships | yes |
| /docs/components/base/data-table | `docs/components/data-table/`: 404 / not built / not linked | absent | catalog entry `data-table` (recipe, batch 7, target `registry/examples/data-table.tsx`); registry.json item ships | yes |
| /docs/components/base/date-picker | `docs/components/date-picker/`: 404 / not built / not linked | absent | catalog entry `date-picker` (recipe, batch 6, target `registry/examples/date-picker.tsx`); registry.json item ships | yes |
| /docs/components/base/marker | `docs/components/marker/`: 404 / not built / not linked | absent | catalog entry `marker` (component, batch 8, target `registry/ui/marker.tsx`); registry.json item ships | yes |
| /docs/components/base/message-scroller | `docs/components/message-scroller/`: 404 / not built / not linked | absent | catalog entry `message-scroller` (component, batch 8, target `registry/ui/message-scroller.tsx`); registry.json item ships | yes |
| /docs/components/base/message | `docs/components/message/`: 404 / not built / not linked | absent | catalog entry `message` (component, batch 8, target `registry/ui/message.tsx`); registry.json item ships | yes |
| /docs/components/base/questionnaire | `docs/components/questionnaire/`: 404 / not built / not linked | absent | catalog entry `questionnaire` (component, batch 8, target `registry/ui/questionnaire.tsx`); registry.json item ships | yes |
| /docs/components/base/resizable | `docs/components/resizable/`: 404 / not built / not linked | absent | catalog entry `resizable` (component, batch 7, target `registry/ui/resizable.tsx`); registry.json item ships | yes |
| /docs/components/base/scroll-area | `docs/components/scroll-area/`: 404 / not built / not linked | absent | catalog entry `scroll-area` (component, batch 3, target `registry/ui/scroll-area.tsx`); registry.json item ships | yes |
| /docs/components/base/sidebar | `docs/components/sidebar/`: 404 / not built / not linked | absent | catalog entry `sidebar` (component, batch 5, target `registry/ui/sidebar.tsx`); registry.json item ships | yes |
| /docs/components/base/table | `docs/components/table/`: 404 / not built / not linked | absent | catalog entry `table` (component, batch 1, target `registry/ui/table.tsx`); registry.json item ships | yes |
| /docs/components/base/toast | `docs/components/toast/`: 404 / not built / not linked | absent | catalog entry `toast` (component, batch 7, target `registry/ui/toast.tsx`); registry.json item ships | yes |
| /docs/components/base/trace | `docs/components/trace/`: 404 / not built / not linked | absent | catalog entry `trace` (component, batch 8, target `registry/ui/trace.tsx`); registry.json item ships | yes |
| /docs/components/radix/sonner | `docs/components/sonner/`: 404 / not built / not linked | absent | catalog entry `sonner` (component, batch 7, target `registry/ui/sonner.tsx`); registry.json item ships | yes |

**AI Elements (22)**

| Upstream | Candidate route: HTTP / build / nav | Nav title | Catalog | PR #168 page |
| --- | --- | --- | --- | --- |
| /docs/ai-elements | `docs/ai-elements/`: 404 / not built / not linked | absent | catalog `aiElements` index lists 21 pages, `patterns` has 21 | no |
| /docs/ai-elements/base/chain-of-thought | `docs/components/chain-of-thought/`: 404 / not built / not linked<br>`docs/ai-elements/chain-of-thought/`: 404 / not built / not linked | absent | catalog pattern `chain-of-thought` (batch 9, target `registry/examples/chain-of-thought.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/chat | `docs/components/chat/`: 404 / not built / not linked<br>`docs/ai-elements/chat/`: 404 / not built / not linked | absent | catalog pattern `chat` (batch 16, target `registry/examples/chat.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/checkpoint | `docs/components/checkpoint/`: 404 / not built / not linked<br>`docs/ai-elements/checkpoint/`: 404 / not built / not linked | absent | catalog pattern `checkpoint` (batch 15, target `registry/examples/checkpoint.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/confirmation | `docs/components/confirmation/`: 404 / not built / not linked<br>`docs/ai-elements/confirmation/`: 404 / not built / not linked | absent | catalog pattern `confirmation` (batch 11, target `registry/examples/confirmation.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/context | `docs/components/context/`: 404 / not built / not linked<br>`docs/ai-elements/context/`: 404 / not built / not linked | absent | catalog pattern `context` (batch 14, target `registry/examples/context.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/file-tree | `docs/components/file-tree/`: 404 / not built / not linked<br>`docs/ai-elements/file-tree/`: 404 / not built / not linked | absent | catalog pattern `file-tree` (batch 13, target `registry/examples/file-tree.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/inline-citation | `docs/components/inline-citation/`: 404 / not built / not linked<br>`docs/ai-elements/inline-citation/`: 404 / not built / not linked | absent | catalog pattern `inline-citation` (batch 13, target `registry/examples/inline-citation.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/message | `docs/components/ai-message/`: 404 / not built / not linked<br>`docs/ai-elements/message/`: 404 / not built / not linked | absent | catalog pattern `ai-message` (batch 15, target `registry/examples/ai-message.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/model-selector | `docs/components/model-selector/`: 404 / not built / not linked<br>`docs/ai-elements/model-selector/`: 404 / not built / not linked | absent | catalog pattern `model-selector` (batch 14, target `registry/examples/model-selector.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/plan | `docs/components/plan/`: 404 / not built / not linked<br>`docs/ai-elements/plan/`: 404 / not built / not linked | absent | catalog pattern `plan` (batch 9, target `registry/examples/plan.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/prompt-input | `docs/components/prompt-input/`: 404 / not built / not linked<br>`docs/ai-elements/prompt-input/`: 404 / not built / not linked | absent | catalog pattern `prompt-input` (batch 14, target `registry/examples/prompt-input.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/queue | `docs/components/queue/`: 404 / not built / not linked<br>`docs/ai-elements/queue/`: 404 / not built / not linked | absent | catalog pattern `queue` (batch 10, target `registry/examples/queue.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/reasoning | `docs/components/reasoning/`: 404 / not built / not linked<br>`docs/ai-elements/reasoning/`: 404 / not built / not linked | absent | catalog pattern `reasoning` (batch 9, target `registry/examples/reasoning.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/sources | `docs/components/sources/`: 404 / not built / not linked<br>`docs/ai-elements/sources/`: 404 / not built / not linked | absent | catalog pattern `sources` (batch 13, target `registry/examples/sources.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/stack-trace | `docs/components/stack-trace/`: 404 / not built / not linked<br>`docs/ai-elements/stack-trace/`: 404 / not built / not linked | absent | catalog pattern `stack-trace` (batch 11, target `registry/examples/stack-trace.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/subagent | `docs/components/subagent/`: 404 / not built / not linked<br>`docs/ai-elements/subagent/`: 404 / not built / not linked | absent | catalog pattern `subagent` (batch 10, target `registry/examples/subagent.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/suggestion | `docs/components/suggestion/`: 404 / not built / not linked<br>`docs/ai-elements/suggestion/`: 404 / not built / not linked | absent | catalog pattern `suggestion` (batch 15, target `registry/examples/suggestion.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/task | `docs/components/task/`: 404 / not built / not linked<br>`docs/ai-elements/task/`: 404 / not built / not linked | absent | catalog pattern `task` (batch 10, target `registry/examples/task.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/terminal | `docs/components/terminal/`: 404 / not built / not linked<br>`docs/ai-elements/terminal/`: 404 / not built / not linked | absent | catalog pattern `terminal` (batch 12, target `registry/examples/terminal.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/test-results | `docs/components/test-results/`: 404 / not built / not linked<br>`docs/ai-elements/test-results/`: 404 / not built / not linked | absent | catalog pattern `test-results` (batch 12, target `registry/examples/test-results.tsx`); registry.json item ships | no |
| /docs/ai-elements/base/tool | `docs/components/tool/`: 404 / not built / not linked<br>`docs/ai-elements/tool/`: 404 / not built / not linked | absent | catalog pattern `tool` (batch 11, target `registry/examples/tool.tsx`); registry.json item ships | no |

**Guides and files (6)**

| Upstream | Candidate route: HTTP / build / nav | Nav title | Catalog | PR #168 page |
| --- | --- | --- | --- | --- |
| /docs/forms | `docs/components/form/`: 404 / not built / not linked<br>`docs/forms/`: 404 / not built / not linked | absent | catalog entry `form` (recipe, docs https://ui.shadcn.com/docs/forms/react-hook-form); registry.json item ships | yes |
| /docs/registry/examples | `docs/registry/examples/`: 404 / not built / not linked | absent | not a catalog item; Registry page sections at the pinned build: where-it-lives, format, with-shadcn | no |
| /docs/registry/faq | `docs/registry/faq/`: 404 / not built / not linked | absent | not a catalog item; Registry page sections at the pinned build: where-it-lives, format, with-shadcn | no |
| /docs/registry/getting-started | `docs/registry/getting-started/`: 404 / not built / not linked | absent | not a catalog item; Registry page sections at the pinned build: where-it-lives, format, with-shadcn | section "Build a registry" |
| /docs/rtl | `docs/rtl/`: 404 / not built / not linked | absent | no RTL guide in the catalog; related entry `direction` exists and has its page | no |
| /llms.txt | `llms.txt`: 404 / not built / not linked | absent | not a catalog item | build writes it |

## Route inventory

Every upstream route, once. RemixCN paths are relative to the site root `/remixcn/`.

<details><summary><b>Compared</b> (54)</summary>

| Upstream | RemixCN | Note |
| --- | --- | --- |
| [/](https://ui.shadcn.com/) | `` |  |
| [/docs/cli](https://ui.shadcn.com/docs/cli) | `docs/cli/` |  |
| [/docs](https://ui.shadcn.com/docs) | `docs/` |  |
| [/docs/mcp](https://ui.shadcn.com/docs/mcp) | `docs/mcp/` |  |
| [/docs/theming](https://ui.shadcn.com/docs/theming) | `docs/theming/` |  |
| [/docs/components](https://ui.shadcn.com/docs/components) | `docs/components/` |  |
| [/docs/installation](https://ui.shadcn.com/docs/installation) | `docs/installation/` |  |
| [/docs/registry](https://ui.shadcn.com/docs/registry) | `docs/registry/` |  |
| [/docs/components/base/accordion](https://ui.shadcn.com/docs/components/base/accordion) | `docs/components/accordion/` |  |
| [/docs/components/base/alert-dialog](https://ui.shadcn.com/docs/components/base/alert-dialog) | `docs/components/alert-dialog/` |  |
| [/docs/components/base/alert](https://ui.shadcn.com/docs/components/base/alert) | `docs/components/alert/` |  |
| [/docs/components/base/aspect-ratio](https://ui.shadcn.com/docs/components/base/aspect-ratio) | `docs/components/aspect-ratio/` |  |
| [/docs/components/base/avatar](https://ui.shadcn.com/docs/components/base/avatar) | `docs/components/avatar/` |  |
| [/docs/components/base/badge](https://ui.shadcn.com/docs/components/base/badge) | `docs/components/badge/` |  |
| [/docs/components/base/breadcrumb](https://ui.shadcn.com/docs/components/base/breadcrumb) | `docs/components/breadcrumb/` |  |
| [/docs/components/base/button-group](https://ui.shadcn.com/docs/components/base/button-group) | `docs/components/button-group/` |  |
| [/docs/components/base/button](https://ui.shadcn.com/docs/components/base/button) | `docs/components/button/` |  |
| [/docs/components/base/card](https://ui.shadcn.com/docs/components/base/card) | `docs/components/card/` |  |
| [/docs/components/base/checkbox](https://ui.shadcn.com/docs/components/base/checkbox) | `docs/components/checkbox/` |  |
| [/docs/components/base/collapsible](https://ui.shadcn.com/docs/components/base/collapsible) | `docs/components/collapsible/` |  |
| [/docs/components/base/combobox](https://ui.shadcn.com/docs/components/base/combobox) | `docs/components/combobox/` |  |
| [/docs/components/base/context-menu](https://ui.shadcn.com/docs/components/base/context-menu) | `docs/components/context-menu/` |  |
| [/docs/components/base/dialog](https://ui.shadcn.com/docs/components/base/dialog) | `docs/components/dialog/` |  |
| [/docs/components/base/direction](https://ui.shadcn.com/docs/components/base/direction) | `docs/components/direction/` |  |
| [/docs/components/base/drawer](https://ui.shadcn.com/docs/components/base/drawer) | `docs/components/drawer/` |  |
| [/docs/components/base/dropdown-menu](https://ui.shadcn.com/docs/components/base/dropdown-menu) | `docs/components/dropdown-menu/` |  |
| [/docs/components/base/empty](https://ui.shadcn.com/docs/components/base/empty) | `docs/components/empty/` |  |
| [/docs/components/base/field](https://ui.shadcn.com/docs/components/base/field) | `docs/components/field/` |  |
| [/docs/components/base/hover-card](https://ui.shadcn.com/docs/components/base/hover-card) | `docs/components/hover-card/` |  |
| [/docs/components/base/input-group](https://ui.shadcn.com/docs/components/base/input-group) | `docs/components/input-group/` |  |
| [/docs/components/base/input-otp](https://ui.shadcn.com/docs/components/base/input-otp) | `docs/components/input-otp/` |  |
| [/docs/components/base/input](https://ui.shadcn.com/docs/components/base/input) | `docs/components/input/` |  |
| [/docs/components/base/item](https://ui.shadcn.com/docs/components/base/item) | `docs/components/item/` |  |
| [/docs/components/base/kbd](https://ui.shadcn.com/docs/components/base/kbd) | `docs/components/kbd/` |  |
| [/docs/components/base/label](https://ui.shadcn.com/docs/components/base/label) | `docs/components/label/` |  |
| [/docs/components/base/menubar](https://ui.shadcn.com/docs/components/base/menubar) | `docs/components/menubar/` |  |
| [/docs/components/base/native-select](https://ui.shadcn.com/docs/components/base/native-select) | `docs/components/native-select/` |  |
| [/docs/components/base/navigation-menu](https://ui.shadcn.com/docs/components/base/navigation-menu) | `docs/components/navigation-menu/` |  |
| [/docs/components/base/pagination](https://ui.shadcn.com/docs/components/base/pagination) | `docs/components/pagination/` |  |
| [/docs/components/base/popover](https://ui.shadcn.com/docs/components/base/popover) | `docs/components/popover/` |  |
| [/docs/components/base/progress](https://ui.shadcn.com/docs/components/base/progress) | `docs/components/progress/` |  |
| [/docs/components/base/radio-group](https://ui.shadcn.com/docs/components/base/radio-group) | `docs/components/radio-group/` |  |
| [/docs/components/base/select](https://ui.shadcn.com/docs/components/base/select) | `docs/components/select/` |  |
| [/docs/components/base/separator](https://ui.shadcn.com/docs/components/base/separator) | `docs/components/separator/` |  |
| [/docs/components/base/sheet](https://ui.shadcn.com/docs/components/base/sheet) | `docs/components/sheet/` |  |
| [/docs/components/base/skeleton](https://ui.shadcn.com/docs/components/base/skeleton) | `docs/components/skeleton/` |  |
| [/docs/components/base/slider](https://ui.shadcn.com/docs/components/base/slider) | `docs/components/slider/` |  |
| [/docs/components/base/spinner](https://ui.shadcn.com/docs/components/base/spinner) | `docs/components/spinner/` |  |
| [/docs/components/base/switch](https://ui.shadcn.com/docs/components/base/switch) | `docs/components/switch/` |  |
| [/docs/components/base/tabs](https://ui.shadcn.com/docs/components/base/tabs) | `docs/components/tabs/` |  |
| [/docs/components/base/textarea](https://ui.shadcn.com/docs/components/base/textarea) | `docs/components/textarea/` |  |
| [/docs/components/base/toggle-group](https://ui.shadcn.com/docs/components/base/toggle-group) | `docs/components/toggle-group/` |  |
| [/docs/components/base/toggle](https://ui.shadcn.com/docs/components/base/toggle) | `docs/components/toggle/` |  |
| [/docs/components/base/tooltip](https://ui.shadcn.com/docs/components/base/tooltip) | `docs/components/tooltip/` |  |

</details>

<details open><summary><b>Missing</b> (48)</summary>

| Upstream | RemixCN | Note |
| --- | --- | --- |
| [/docs/ai-elements](https://ui.shadcn.com/docs/ai-elements) | `AI Elements index (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds the AI Elements section. |
| [/docs/forms](https://ui.shadcn.com/docs/forms) | `docs/components/form/` | RemixCN's Form recipe is the companion to this guide. Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/registry/examples](https://ui.shadcn.com/docs/registry/examples) | — | Registry is supported, but RemixCN has no registry examples or FAQ, and no open work adds them. |
| [/docs/registry/faq](https://ui.shadcn.com/docs/registry/faq) | — | Registry is supported, but RemixCN has no registry examples or FAQ, and no open work adds them. |
| [/docs/registry/getting-started](https://ui.shadcn.com/docs/registry/getting-started) | `docs/registry/` | How to build your own registry: `remixcn build` exists but main has no guide. [PR #168](https://github.com/janhesters/remixcn/pull/168) adds a "Build a registry" section. |
| [/docs/rtl](https://ui.shadcn.com/docs/rtl) | `docs/components/direction/ (partial)` | RTL is supported (logical properties, DirectionProvider). RemixCN has no RTL guide; the Direction page covers part of it. No open work. |
| [/docs/ai-elements/base/chain-of-thought](https://ui.shadcn.com/docs/ai-elements/base/chain-of-thought) | `docs/components/ai-chain-of-thought/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/chat](https://ui.shadcn.com/docs/ai-elements/base/chat) | `docs/components/ai-chat/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/checkpoint](https://ui.shadcn.com/docs/ai-elements/base/checkpoint) | `docs/components/ai-checkpoint/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/confirmation](https://ui.shadcn.com/docs/ai-elements/base/confirmation) | `docs/components/ai-confirmation/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/context](https://ui.shadcn.com/docs/ai-elements/base/context) | `docs/components/ai-context/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/file-tree](https://ui.shadcn.com/docs/ai-elements/base/file-tree) | `docs/components/ai-file-tree/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/inline-citation](https://ui.shadcn.com/docs/ai-elements/base/inline-citation) | `docs/components/ai-inline-citation/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/message](https://ui.shadcn.com/docs/ai-elements/base/message) | `docs/components/ai-message/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/model-selector](https://ui.shadcn.com/docs/ai-elements/base/model-selector) | `docs/components/ai-model-selector/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/plan](https://ui.shadcn.com/docs/ai-elements/base/plan) | `docs/components/ai-plan/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/prompt-input](https://ui.shadcn.com/docs/ai-elements/base/prompt-input) | `docs/components/ai-prompt-input/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/queue](https://ui.shadcn.com/docs/ai-elements/base/queue) | `docs/components/ai-queue/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/reasoning](https://ui.shadcn.com/docs/ai-elements/base/reasoning) | `docs/components/ai-reasoning/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/sources](https://ui.shadcn.com/docs/ai-elements/base/sources) | `docs/components/ai-sources/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/stack-trace](https://ui.shadcn.com/docs/ai-elements/base/stack-trace) | `docs/components/ai-stack-trace/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/subagent](https://ui.shadcn.com/docs/ai-elements/base/subagent) | `docs/components/ai-subagent/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/suggestion](https://ui.shadcn.com/docs/ai-elements/base/suggestion) | `docs/components/ai-suggestion/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/task](https://ui.shadcn.com/docs/ai-elements/base/task) | `docs/components/ai-task/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/terminal](https://ui.shadcn.com/docs/ai-elements/base/terminal) | `docs/components/ai-terminal/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/test-results](https://ui.shadcn.com/docs/ai-elements/base/test-results) | `docs/components/ai-test-results/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/ai-elements/base/tool](https://ui.shadcn.com/docs/ai-elements/base/tool) | `docs/components/ai-tool/ (planned)` | Missing; [#126](https://github.com/janhesters/remixcn/issues/126) adds every AI Element page. |
| [/docs/components/base/attachment](https://ui.shadcn.com/docs/components/base/attachment) | `docs/components/attachment/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/bubble](https://ui.shadcn.com/docs/components/base/bubble) | `docs/components/bubble/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/calendar](https://ui.shadcn.com/docs/components/base/calendar) | `docs/components/calendar/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/carousel](https://ui.shadcn.com/docs/components/base/carousel) | `docs/components/carousel/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/chart](https://ui.shadcn.com/docs/components/base/chart) | `docs/components/chart/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/code-block](https://ui.shadcn.com/docs/components/base/code-block) | `docs/components/code-block/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/command](https://ui.shadcn.com/docs/components/base/command) | `docs/components/command/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/data-table](https://ui.shadcn.com/docs/components/base/data-table) | `docs/components/data-table/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/date-picker](https://ui.shadcn.com/docs/components/base/date-picker) | `docs/components/date-picker/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/marker](https://ui.shadcn.com/docs/components/base/marker) | `docs/components/marker/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/message-scroller](https://ui.shadcn.com/docs/components/base/message-scroller) | `docs/components/message-scroller/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/message](https://ui.shadcn.com/docs/components/base/message) | `docs/components/message/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/questionnaire](https://ui.shadcn.com/docs/components/base/questionnaire) | `docs/components/questionnaire/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/resizable](https://ui.shadcn.com/docs/components/base/resizable) | `docs/components/resizable/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/scroll-area](https://ui.shadcn.com/docs/components/base/scroll-area) | `docs/components/scroll-area/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/sidebar](https://ui.shadcn.com/docs/components/base/sidebar) | `docs/components/sidebar/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/table](https://ui.shadcn.com/docs/components/base/table) | `docs/components/table/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/toast](https://ui.shadcn.com/docs/components/base/toast) | `docs/components/toast/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/base/trace](https://ui.shadcn.com/docs/components/base/trace) | `docs/components/trace/` | Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/docs/components/radix/sonner](https://ui.shadcn.com/docs/components/radix/sonner) | `docs/components/sonner/` | The chosen Sonner reference. Upstream has no Base UI Sonner page: /docs/components/base/sonner answers 308 to /docs/components/base/toast. Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |
| [/llms.txt](https://ui.shadcn.com/llms.txt) | `llms.txt` | In shadcn's sidebar, not its sitemap. Missing on main; [PR #168](https://github.com/janhesters/remixcn/pull/168) adds it. |

</details>

<details><summary><b>Alias</b> (10)</summary>

| Upstream | RemixCN | Note |
| --- | --- | --- |
| [/docs/components-json](https://ui.shadcn.com/docs/components-json) | `docs/installation/#components-json` | Covered by the "components.json and the registry" section of Installation. |
| [/docs/package-imports](https://ui.shadcn.com/docs/package-imports) | `docs/installation/#cli` | RemixCN always uses package.json `#remixcn/` imports; Installation explains them. |
| [/docs/dark-mode](https://ui.shadcn.com/docs/dark-mode) | `docs/theming/#light-and-dark` | Covered by the "Light and dark" section of Theming (theme keeper). |
| [/docs/dark-mode/remix](https://ui.shadcn.com/docs/dark-mode/remix) | `docs/theming/#light-and-dark` | Remix-specific dark mode lives in Theming. Framework difference: theme keeper instead of remix-themes. |
| [/docs/installation/manual](https://ui.shadcn.com/docs/installation/manual) | `docs/installation/#manual` | Covered by the "Copy by hand" section of Installation. |
| [/docs/installation/remix](https://ui.shadcn.com/docs/installation/remix) | `docs/installation/` | shadcn's Remix guide sets up a React Router (Remix 2) app; RemixCN's Installation is the Remix 3 equivalent. Framework difference. |
| [/docs/registry/mcp](https://ui.shadcn.com/docs/registry/mcp) | `docs/mcp/` | Same topic as RemixCN's MCP server page. |
| [/docs/registry/namespace](https://ui.shadcn.com/docs/registry/namespace) | `docs/registry/#where-it-lives` | The `@remixcn` namespace is explained in "Where it lives". |
| [/docs/registry/registry-item-json](https://ui.shadcn.com/docs/registry/registry-item-json) | `docs/registry/#format` | Covered by the "Format" section of Registry. |
| [/docs/registry/registry-json](https://ui.shadcn.com/docs/registry/registry-json) | `docs/registry/#format` | Covered by the "Format" section of Registry. |

</details>

<details><summary><b>Redirect</b> (3)</summary>

| Upstream | RemixCN | Note |
| --- | --- | --- |
| [/docs/components/base/typography](https://ui.shadcn.com/docs/components/base/typography) | `/docs/typeset` | Answers 308 to /docs/typeset, which is counted under Not supported yet. Not compared: see [Sonner and Typography mapping](#sonner-and-typography-mapping). |
| [/docs/components/aria/typography](https://ui.shadcn.com/docs/components/aria/typography) | `/docs/typeset` | Answers 308 to /docs/typeset, which is counted under Not supported yet. Not compared: see [Sonner and Typography mapping](#sonner-and-typography-mapping). |
| [/docs/components/radix/typography](https://ui.shadcn.com/docs/components/radix/typography) | `/docs/typeset` | Answers 308 to /docs/typeset, which is counted under Not supported yet. Not compared: see [Sonner and Typography mapping](#sonner-and-typography-mapping). |

</details>

<details><summary><b>Alternate library</b> (171)</summary>

| Upstream | RemixCN | Note |
| --- | --- | --- |
| [/docs/ai-elements/aria/chain-of-thought](https://ui.shadcn.com/docs/ai-elements/aria/chain-of-thought) | `/docs/ai-elements/base/chain-of-thought` | React Aria variant. |
| [/docs/ai-elements/aria/chat](https://ui.shadcn.com/docs/ai-elements/aria/chat) | `/docs/ai-elements/base/chat` | React Aria variant. |
| [/docs/ai-elements/aria/checkpoint](https://ui.shadcn.com/docs/ai-elements/aria/checkpoint) | `/docs/ai-elements/base/checkpoint` | React Aria variant. |
| [/docs/ai-elements/aria/confirmation](https://ui.shadcn.com/docs/ai-elements/aria/confirmation) | `/docs/ai-elements/base/confirmation` | React Aria variant. |
| [/docs/ai-elements/aria/context](https://ui.shadcn.com/docs/ai-elements/aria/context) | `/docs/ai-elements/base/context` | React Aria variant. |
| [/docs/ai-elements/aria/file-tree](https://ui.shadcn.com/docs/ai-elements/aria/file-tree) | `/docs/ai-elements/base/file-tree` | React Aria variant. |
| [/docs/ai-elements/aria/inline-citation](https://ui.shadcn.com/docs/ai-elements/aria/inline-citation) | `/docs/ai-elements/base/inline-citation` | React Aria variant. |
| [/docs/ai-elements/aria/message](https://ui.shadcn.com/docs/ai-elements/aria/message) | `/docs/ai-elements/base/message` | React Aria variant. |
| [/docs/ai-elements/aria/model-selector](https://ui.shadcn.com/docs/ai-elements/aria/model-selector) | `/docs/ai-elements/base/model-selector` | React Aria variant. |
| [/docs/ai-elements/aria/plan](https://ui.shadcn.com/docs/ai-elements/aria/plan) | `/docs/ai-elements/base/plan` | React Aria variant. |
| [/docs/ai-elements/aria/prompt-input](https://ui.shadcn.com/docs/ai-elements/aria/prompt-input) | `/docs/ai-elements/base/prompt-input` | React Aria variant. |
| [/docs/ai-elements/aria/queue](https://ui.shadcn.com/docs/ai-elements/aria/queue) | `/docs/ai-elements/base/queue` | React Aria variant. |
| [/docs/ai-elements/aria/reasoning](https://ui.shadcn.com/docs/ai-elements/aria/reasoning) | `/docs/ai-elements/base/reasoning` | React Aria variant. |
| [/docs/ai-elements/aria/sources](https://ui.shadcn.com/docs/ai-elements/aria/sources) | `/docs/ai-elements/base/sources` | React Aria variant. |
| [/docs/ai-elements/aria/stack-trace](https://ui.shadcn.com/docs/ai-elements/aria/stack-trace) | `/docs/ai-elements/base/stack-trace` | React Aria variant. |
| [/docs/ai-elements/aria/subagent](https://ui.shadcn.com/docs/ai-elements/aria/subagent) | `/docs/ai-elements/base/subagent` | React Aria variant. |
| [/docs/ai-elements/aria/suggestion](https://ui.shadcn.com/docs/ai-elements/aria/suggestion) | `/docs/ai-elements/base/suggestion` | React Aria variant. |
| [/docs/ai-elements/aria/task](https://ui.shadcn.com/docs/ai-elements/aria/task) | `/docs/ai-elements/base/task` | React Aria variant. |
| [/docs/ai-elements/aria/terminal](https://ui.shadcn.com/docs/ai-elements/aria/terminal) | `/docs/ai-elements/base/terminal` | React Aria variant. |
| [/docs/ai-elements/aria/test-results](https://ui.shadcn.com/docs/ai-elements/aria/test-results) | `/docs/ai-elements/base/test-results` | React Aria variant. |
| [/docs/ai-elements/aria/tool](https://ui.shadcn.com/docs/ai-elements/aria/tool) | `/docs/ai-elements/base/tool` | React Aria variant. |
| [/docs/ai-elements/radix/chain-of-thought](https://ui.shadcn.com/docs/ai-elements/radix/chain-of-thought) | `/docs/ai-elements/base/chain-of-thought` | Radix UI variant. |
| [/docs/ai-elements/radix/chat](https://ui.shadcn.com/docs/ai-elements/radix/chat) | `/docs/ai-elements/base/chat` | Radix UI variant. |
| [/docs/ai-elements/radix/checkpoint](https://ui.shadcn.com/docs/ai-elements/radix/checkpoint) | `/docs/ai-elements/base/checkpoint` | Radix UI variant. |
| [/docs/ai-elements/radix/confirmation](https://ui.shadcn.com/docs/ai-elements/radix/confirmation) | `/docs/ai-elements/base/confirmation` | Radix UI variant. |
| [/docs/ai-elements/radix/context](https://ui.shadcn.com/docs/ai-elements/radix/context) | `/docs/ai-elements/base/context` | Radix UI variant. |
| [/docs/ai-elements/radix/file-tree](https://ui.shadcn.com/docs/ai-elements/radix/file-tree) | `/docs/ai-elements/base/file-tree` | Radix UI variant. |
| [/docs/ai-elements/radix/inline-citation](https://ui.shadcn.com/docs/ai-elements/radix/inline-citation) | `/docs/ai-elements/base/inline-citation` | Radix UI variant. |
| [/docs/ai-elements/radix/message](https://ui.shadcn.com/docs/ai-elements/radix/message) | `/docs/ai-elements/base/message` | Radix UI variant. |
| [/docs/ai-elements/radix/model-selector](https://ui.shadcn.com/docs/ai-elements/radix/model-selector) | `/docs/ai-elements/base/model-selector` | Radix UI variant. |
| [/docs/ai-elements/radix/plan](https://ui.shadcn.com/docs/ai-elements/radix/plan) | `/docs/ai-elements/base/plan` | Radix UI variant. |
| [/docs/ai-elements/radix/prompt-input](https://ui.shadcn.com/docs/ai-elements/radix/prompt-input) | `/docs/ai-elements/base/prompt-input` | Radix UI variant. |
| [/docs/ai-elements/radix/queue](https://ui.shadcn.com/docs/ai-elements/radix/queue) | `/docs/ai-elements/base/queue` | Radix UI variant. |
| [/docs/ai-elements/radix/reasoning](https://ui.shadcn.com/docs/ai-elements/radix/reasoning) | `/docs/ai-elements/base/reasoning` | Radix UI variant. |
| [/docs/ai-elements/radix/sources](https://ui.shadcn.com/docs/ai-elements/radix/sources) | `/docs/ai-elements/base/sources` | Radix UI variant. |
| [/docs/ai-elements/radix/stack-trace](https://ui.shadcn.com/docs/ai-elements/radix/stack-trace) | `/docs/ai-elements/base/stack-trace` | Radix UI variant. |
| [/docs/ai-elements/radix/subagent](https://ui.shadcn.com/docs/ai-elements/radix/subagent) | `/docs/ai-elements/base/subagent` | Radix UI variant. |
| [/docs/ai-elements/radix/suggestion](https://ui.shadcn.com/docs/ai-elements/radix/suggestion) | `/docs/ai-elements/base/suggestion` | Radix UI variant. |
| [/docs/ai-elements/radix/task](https://ui.shadcn.com/docs/ai-elements/radix/task) | `/docs/ai-elements/base/task` | Radix UI variant. |
| [/docs/ai-elements/radix/terminal](https://ui.shadcn.com/docs/ai-elements/radix/terminal) | `/docs/ai-elements/base/terminal` | Radix UI variant. |
| [/docs/ai-elements/radix/test-results](https://ui.shadcn.com/docs/ai-elements/radix/test-results) | `/docs/ai-elements/base/test-results` | Radix UI variant. |
| [/docs/ai-elements/radix/tool](https://ui.shadcn.com/docs/ai-elements/radix/tool) | `/docs/ai-elements/base/tool` | Radix UI variant. |
| [/docs/components/aria/accordion](https://ui.shadcn.com/docs/components/aria/accordion) | `/docs/components/base/accordion` | React Aria variant of the Base UI page. |
| [/docs/components/aria/alert-dialog](https://ui.shadcn.com/docs/components/aria/alert-dialog) | `/docs/components/base/alert-dialog` | React Aria variant of the Base UI page. |
| [/docs/components/aria/alert](https://ui.shadcn.com/docs/components/aria/alert) | `/docs/components/base/alert` | React Aria variant of the Base UI page. |
| [/docs/components/aria/aspect-ratio](https://ui.shadcn.com/docs/components/aria/aspect-ratio) | `/docs/components/base/aspect-ratio` | React Aria variant of the Base UI page. |
| [/docs/components/aria/attachment](https://ui.shadcn.com/docs/components/aria/attachment) | `/docs/components/base/attachment` | React Aria variant of the Base UI page. |
| [/docs/components/aria/avatar](https://ui.shadcn.com/docs/components/aria/avatar) | `/docs/components/base/avatar` | React Aria variant of the Base UI page. |
| [/docs/components/aria/badge](https://ui.shadcn.com/docs/components/aria/badge) | `/docs/components/base/badge` | React Aria variant of the Base UI page. |
| [/docs/components/aria/breadcrumb](https://ui.shadcn.com/docs/components/aria/breadcrumb) | `/docs/components/base/breadcrumb` | React Aria variant of the Base UI page. |
| [/docs/components/aria/bubble](https://ui.shadcn.com/docs/components/aria/bubble) | `/docs/components/base/bubble` | React Aria variant of the Base UI page. |
| [/docs/components/aria/button-group](https://ui.shadcn.com/docs/components/aria/button-group) | `/docs/components/base/button-group` | React Aria variant of the Base UI page. |
| [/docs/components/aria/button](https://ui.shadcn.com/docs/components/aria/button) | `/docs/components/base/button` | React Aria variant of the Base UI page. |
| [/docs/components/aria/calendar](https://ui.shadcn.com/docs/components/aria/calendar) | `/docs/components/base/calendar` | React Aria variant of the Base UI page. |
| [/docs/components/aria/card](https://ui.shadcn.com/docs/components/aria/card) | `/docs/components/base/card` | React Aria variant of the Base UI page. |
| [/docs/components/aria/carousel](https://ui.shadcn.com/docs/components/aria/carousel) | `/docs/components/base/carousel` | React Aria variant of the Base UI page. |
| [/docs/components/aria/chart](https://ui.shadcn.com/docs/components/aria/chart) | `/docs/components/base/chart` | React Aria variant of the Base UI page. |
| [/docs/components/aria/checkbox](https://ui.shadcn.com/docs/components/aria/checkbox) | `/docs/components/base/checkbox` | React Aria variant of the Base UI page. |
| [/docs/components/aria/code-block](https://ui.shadcn.com/docs/components/aria/code-block) | `/docs/components/base/code-block` | React Aria variant of the Base UI page. |
| [/docs/components/aria/collapsible](https://ui.shadcn.com/docs/components/aria/collapsible) | `/docs/components/base/collapsible` | React Aria variant of the Base UI page. |
| [/docs/components/aria/combobox](https://ui.shadcn.com/docs/components/aria/combobox) | `/docs/components/base/combobox` | React Aria variant of the Base UI page. |
| [/docs/components/aria/command](https://ui.shadcn.com/docs/components/aria/command) | `/docs/components/base/command` | React Aria variant of the Base UI page. |
| [/docs/components/aria/context-menu](https://ui.shadcn.com/docs/components/aria/context-menu) | `/docs/components/base/context-menu` | React Aria variant of the Base UI page. |
| [/docs/components/aria/data-table](https://ui.shadcn.com/docs/components/aria/data-table) | `/docs/components/base/data-table` | React Aria variant of the Base UI page. |
| [/docs/components/aria/date-picker](https://ui.shadcn.com/docs/components/aria/date-picker) | `/docs/components/base/date-picker` | React Aria variant of the Base UI page. |
| [/docs/components/aria/dialog](https://ui.shadcn.com/docs/components/aria/dialog) | `/docs/components/base/dialog` | React Aria variant of the Base UI page. |
| [/docs/components/aria/direction](https://ui.shadcn.com/docs/components/aria/direction) | `/docs/components/base/direction` | React Aria variant of the Base UI page. |
| [/docs/components/aria/drawer](https://ui.shadcn.com/docs/components/aria/drawer) | `/docs/components/base/drawer` | React Aria variant of the Base UI page. |
| [/docs/components/aria/dropdown-menu](https://ui.shadcn.com/docs/components/aria/dropdown-menu) | `/docs/components/base/dropdown-menu` | React Aria variant of the Base UI page. |
| [/docs/components/aria/empty](https://ui.shadcn.com/docs/components/aria/empty) | `/docs/components/base/empty` | React Aria variant of the Base UI page. |
| [/docs/components/aria/field](https://ui.shadcn.com/docs/components/aria/field) | `/docs/components/base/field` | React Aria variant of the Base UI page. |
| [/docs/components/aria/hover-card](https://ui.shadcn.com/docs/components/aria/hover-card) | `/docs/components/base/hover-card` | React Aria variant of the Base UI page. |
| [/docs/components/aria/input-group](https://ui.shadcn.com/docs/components/aria/input-group) | `/docs/components/base/input-group` | React Aria variant of the Base UI page. |
| [/docs/components/aria/input-otp](https://ui.shadcn.com/docs/components/aria/input-otp) | `/docs/components/base/input-otp` | React Aria variant of the Base UI page. |
| [/docs/components/aria/input](https://ui.shadcn.com/docs/components/aria/input) | `/docs/components/base/input` | React Aria variant of the Base UI page. |
| [/docs/components/aria/item](https://ui.shadcn.com/docs/components/aria/item) | `/docs/components/base/item` | React Aria variant of the Base UI page. |
| [/docs/components/aria/kbd](https://ui.shadcn.com/docs/components/aria/kbd) | `/docs/components/base/kbd` | React Aria variant of the Base UI page. |
| [/docs/components/aria/label](https://ui.shadcn.com/docs/components/aria/label) | `/docs/components/base/label` | React Aria variant of the Base UI page. |
| [/docs/components/aria/marker](https://ui.shadcn.com/docs/components/aria/marker) | `/docs/components/base/marker` | React Aria variant of the Base UI page. |
| [/docs/components/aria/message-scroller](https://ui.shadcn.com/docs/components/aria/message-scroller) | `/docs/components/base/message-scroller` | React Aria variant of the Base UI page. |
| [/docs/components/aria/message](https://ui.shadcn.com/docs/components/aria/message) | `/docs/components/base/message` | React Aria variant of the Base UI page. |
| [/docs/components/aria/native-select](https://ui.shadcn.com/docs/components/aria/native-select) | `/docs/components/base/native-select` | React Aria variant of the Base UI page. |
| [/docs/components/aria/pagination](https://ui.shadcn.com/docs/components/aria/pagination) | `/docs/components/base/pagination` | React Aria variant of the Base UI page. |
| [/docs/components/aria/popover](https://ui.shadcn.com/docs/components/aria/popover) | `/docs/components/base/popover` | React Aria variant of the Base UI page. |
| [/docs/components/aria/progress](https://ui.shadcn.com/docs/components/aria/progress) | `/docs/components/base/progress` | React Aria variant of the Base UI page. |
| [/docs/components/aria/questionnaire](https://ui.shadcn.com/docs/components/aria/questionnaire) | `/docs/components/base/questionnaire` | React Aria variant of the Base UI page. |
| [/docs/components/aria/radio-group](https://ui.shadcn.com/docs/components/aria/radio-group) | `/docs/components/base/radio-group` | React Aria variant of the Base UI page. |
| [/docs/components/aria/resizable](https://ui.shadcn.com/docs/components/aria/resizable) | `/docs/components/base/resizable` | React Aria variant of the Base UI page. |
| [/docs/components/aria/scroll-area](https://ui.shadcn.com/docs/components/aria/scroll-area) | `/docs/components/base/scroll-area` | React Aria variant of the Base UI page. |
| [/docs/components/aria/select](https://ui.shadcn.com/docs/components/aria/select) | `/docs/components/base/select` | React Aria variant of the Base UI page. |
| [/docs/components/aria/separator](https://ui.shadcn.com/docs/components/aria/separator) | `/docs/components/base/separator` | React Aria variant of the Base UI page. |
| [/docs/components/aria/sheet](https://ui.shadcn.com/docs/components/aria/sheet) | `/docs/components/base/sheet` | React Aria variant of the Base UI page. |
| [/docs/components/aria/sidebar](https://ui.shadcn.com/docs/components/aria/sidebar) | `/docs/components/base/sidebar` | React Aria variant of the Base UI page. |
| [/docs/components/aria/skeleton](https://ui.shadcn.com/docs/components/aria/skeleton) | `/docs/components/base/skeleton` | React Aria variant of the Base UI page. |
| [/docs/components/aria/slider](https://ui.shadcn.com/docs/components/aria/slider) | `/docs/components/base/slider` | React Aria variant of the Base UI page. |
| [/docs/components/aria/sonner](https://ui.shadcn.com/docs/components/aria/sonner) | `/docs/components/radix/sonner` | React Aria variant of the chosen Sonner reference (the Radix page). |
| [/docs/components/aria/spinner](https://ui.shadcn.com/docs/components/aria/spinner) | `/docs/components/base/spinner` | React Aria variant of the Base UI page. |
| [/docs/components/aria/switch](https://ui.shadcn.com/docs/components/aria/switch) | `/docs/components/base/switch` | React Aria variant of the Base UI page. |
| [/docs/components/aria/table](https://ui.shadcn.com/docs/components/aria/table) | `/docs/components/base/table` | React Aria variant of the Base UI page. |
| [/docs/components/aria/tabs](https://ui.shadcn.com/docs/components/aria/tabs) | `/docs/components/base/tabs` | React Aria variant of the Base UI page. |
| [/docs/components/aria/textarea](https://ui.shadcn.com/docs/components/aria/textarea) | `/docs/components/base/textarea` | React Aria variant of the Base UI page. |
| [/docs/components/aria/toast](https://ui.shadcn.com/docs/components/aria/toast) | `/docs/components/base/toast` | React Aria variant of the Base UI page. |
| [/docs/components/aria/toggle-group](https://ui.shadcn.com/docs/components/aria/toggle-group) | `/docs/components/base/toggle-group` | React Aria variant of the Base UI page. |
| [/docs/components/aria/toggle](https://ui.shadcn.com/docs/components/aria/toggle) | `/docs/components/base/toggle` | React Aria variant of the Base UI page. |
| [/docs/components/aria/tooltip](https://ui.shadcn.com/docs/components/aria/tooltip) | `/docs/components/base/tooltip` | React Aria variant of the Base UI page. |
| [/docs/components/aria/trace](https://ui.shadcn.com/docs/components/aria/trace) | `/docs/components/base/trace` | React Aria variant of the Base UI page. |
| [/docs/components/radix/accordion](https://ui.shadcn.com/docs/components/radix/accordion) | `/docs/components/base/accordion` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/alert-dialog](https://ui.shadcn.com/docs/components/radix/alert-dialog) | `/docs/components/base/alert-dialog` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/alert](https://ui.shadcn.com/docs/components/radix/alert) | `/docs/components/base/alert` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/aspect-ratio](https://ui.shadcn.com/docs/components/radix/aspect-ratio) | `/docs/components/base/aspect-ratio` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/attachment](https://ui.shadcn.com/docs/components/radix/attachment) | `/docs/components/base/attachment` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/avatar](https://ui.shadcn.com/docs/components/radix/avatar) | `/docs/components/base/avatar` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/badge](https://ui.shadcn.com/docs/components/radix/badge) | `/docs/components/base/badge` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/breadcrumb](https://ui.shadcn.com/docs/components/radix/breadcrumb) | `/docs/components/base/breadcrumb` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/bubble](https://ui.shadcn.com/docs/components/radix/bubble) | `/docs/components/base/bubble` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/button-group](https://ui.shadcn.com/docs/components/radix/button-group) | `/docs/components/base/button-group` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/button](https://ui.shadcn.com/docs/components/radix/button) | `/docs/components/base/button` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/calendar](https://ui.shadcn.com/docs/components/radix/calendar) | `/docs/components/base/calendar` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/card](https://ui.shadcn.com/docs/components/radix/card) | `/docs/components/base/card` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/carousel](https://ui.shadcn.com/docs/components/radix/carousel) | `/docs/components/base/carousel` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/chart](https://ui.shadcn.com/docs/components/radix/chart) | `/docs/components/base/chart` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/checkbox](https://ui.shadcn.com/docs/components/radix/checkbox) | `/docs/components/base/checkbox` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/code-block](https://ui.shadcn.com/docs/components/radix/code-block) | `/docs/components/base/code-block` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/collapsible](https://ui.shadcn.com/docs/components/radix/collapsible) | `/docs/components/base/collapsible` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/combobox](https://ui.shadcn.com/docs/components/radix/combobox) | `/docs/components/base/combobox` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/command](https://ui.shadcn.com/docs/components/radix/command) | `/docs/components/base/command` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/context-menu](https://ui.shadcn.com/docs/components/radix/context-menu) | `/docs/components/base/context-menu` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/data-table](https://ui.shadcn.com/docs/components/radix/data-table) | `/docs/components/base/data-table` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/date-picker](https://ui.shadcn.com/docs/components/radix/date-picker) | `/docs/components/base/date-picker` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/dialog](https://ui.shadcn.com/docs/components/radix/dialog) | `/docs/components/base/dialog` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/direction](https://ui.shadcn.com/docs/components/radix/direction) | `/docs/components/base/direction` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/drawer](https://ui.shadcn.com/docs/components/radix/drawer) | `/docs/components/base/drawer` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/dropdown-menu](https://ui.shadcn.com/docs/components/radix/dropdown-menu) | `/docs/components/base/dropdown-menu` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/empty](https://ui.shadcn.com/docs/components/radix/empty) | `/docs/components/base/empty` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/field](https://ui.shadcn.com/docs/components/radix/field) | `/docs/components/base/field` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/hover-card](https://ui.shadcn.com/docs/components/radix/hover-card) | `/docs/components/base/hover-card` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/input-group](https://ui.shadcn.com/docs/components/radix/input-group) | `/docs/components/base/input-group` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/input-otp](https://ui.shadcn.com/docs/components/radix/input-otp) | `/docs/components/base/input-otp` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/input](https://ui.shadcn.com/docs/components/radix/input) | `/docs/components/base/input` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/item](https://ui.shadcn.com/docs/components/radix/item) | `/docs/components/base/item` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/kbd](https://ui.shadcn.com/docs/components/radix/kbd) | `/docs/components/base/kbd` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/label](https://ui.shadcn.com/docs/components/radix/label) | `/docs/components/base/label` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/marker](https://ui.shadcn.com/docs/components/radix/marker) | `/docs/components/base/marker` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/menubar](https://ui.shadcn.com/docs/components/radix/menubar) | `/docs/components/base/menubar` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/message-scroller](https://ui.shadcn.com/docs/components/radix/message-scroller) | `/docs/components/base/message-scroller` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/message](https://ui.shadcn.com/docs/components/radix/message) | `/docs/components/base/message` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/native-select](https://ui.shadcn.com/docs/components/radix/native-select) | `/docs/components/base/native-select` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/navigation-menu](https://ui.shadcn.com/docs/components/radix/navigation-menu) | `/docs/components/base/navigation-menu` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/pagination](https://ui.shadcn.com/docs/components/radix/pagination) | `/docs/components/base/pagination` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/popover](https://ui.shadcn.com/docs/components/radix/popover) | `/docs/components/base/popover` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/progress](https://ui.shadcn.com/docs/components/radix/progress) | `/docs/components/base/progress` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/questionnaire](https://ui.shadcn.com/docs/components/radix/questionnaire) | `/docs/components/base/questionnaire` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/radio-group](https://ui.shadcn.com/docs/components/radix/radio-group) | `/docs/components/base/radio-group` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/resizable](https://ui.shadcn.com/docs/components/radix/resizable) | `/docs/components/base/resizable` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/scroll-area](https://ui.shadcn.com/docs/components/radix/scroll-area) | `/docs/components/base/scroll-area` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/select](https://ui.shadcn.com/docs/components/radix/select) | `/docs/components/base/select` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/separator](https://ui.shadcn.com/docs/components/radix/separator) | `/docs/components/base/separator` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/sheet](https://ui.shadcn.com/docs/components/radix/sheet) | `/docs/components/base/sheet` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/sidebar](https://ui.shadcn.com/docs/components/radix/sidebar) | `/docs/components/base/sidebar` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/skeleton](https://ui.shadcn.com/docs/components/radix/skeleton) | `/docs/components/base/skeleton` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/slider](https://ui.shadcn.com/docs/components/radix/slider) | `/docs/components/base/slider` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/spinner](https://ui.shadcn.com/docs/components/radix/spinner) | `/docs/components/base/spinner` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/switch](https://ui.shadcn.com/docs/components/radix/switch) | `/docs/components/base/switch` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/table](https://ui.shadcn.com/docs/components/radix/table) | `/docs/components/base/table` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/tabs](https://ui.shadcn.com/docs/components/radix/tabs) | `/docs/components/base/tabs` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/textarea](https://ui.shadcn.com/docs/components/radix/textarea) | `/docs/components/base/textarea` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/toast](https://ui.shadcn.com/docs/components/radix/toast) | `/docs/components/base/toast` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/toggle-group](https://ui.shadcn.com/docs/components/radix/toggle-group) | `/docs/components/base/toggle-group` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/toggle](https://ui.shadcn.com/docs/components/radix/toggle) | `/docs/components/base/toggle` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/tooltip](https://ui.shadcn.com/docs/components/radix/tooltip) | `/docs/components/base/tooltip` | Radix UI variant of the Base UI page. |
| [/docs/components/radix/trace](https://ui.shadcn.com/docs/components/radix/trace) | `/docs/components/base/trace` | Radix UI variant of the Base UI page. |

</details>

<details><summary><b>Not supported yet</b> (120)</summary>

| Upstream | RemixCN | Note |
| --- | --- | --- |
| [/blocks](https://ui.shadcn.com/blocks) | — | Blocks (out of scope by C-978) |
| [/colors](https://ui.shadcn.com/colors) | — | Colors palette page (Tailwind colors) |
| [/create](https://ui.shadcn.com/create) | — | shadcn Create and its project-ready page |
| [/sera](https://ui.shadcn.com/sera) | — | Typeset and Sera styling systems |
| [/typeset](https://ui.shadcn.com/typeset) | — | Typeset and Sera styling systems |
| [/docs/_blocks](https://ui.shadcn.com/docs/_blocks) | — | Blocks (out of scope by C-978) |
| [/docs/_v0](https://ui.shadcn.com/docs/_v0) | — | Registry services RemixCN doesn't offer: v0, the public registry directory and index, health checks, dynamic search, the registry API, authenticated and GitHub registries (the installer sends no credentials) |
| [/docs/directory](https://ui.shadcn.com/docs/directory) | — | Registry services RemixCN doesn't offer: v0, the public registry directory and index, health checks, dynamic search, the registry API, authenticated and GitHub registries (the installer sends no credentials) |
| [/docs/figma](https://ui.shadcn.com/docs/figma) | — | Figma kit |
| [/docs/javascript](https://ui.shadcn.com/docs/javascript) | — | React, Tailwind, JavaScript-only and monorepo guides (not applicable to a Remix 3 TypeScript port) |
| [/docs/legacy](https://ui.shadcn.com/docs/legacy) | — | React, Tailwind, JavaScript-only and monorepo guides (not applicable to a Remix 3 TypeScript port) |
| [/docs/monorepo](https://ui.shadcn.com/docs/monorepo) | — | React, Tailwind, JavaScript-only and monorepo guides (not applicable to a Remix 3 TypeScript port) |
| [/docs/new](https://ui.shadcn.com/docs/new) | — | shadcn Create and its project-ready page |
| [/docs/official](https://ui.shadcn.com/docs/official) | — | shadcn's official-website notice |
| [/docs/react-19](https://ui.shadcn.com/docs/react-19) | — | React, Tailwind, JavaScript-only and monorepo guides (not applicable to a Remix 3 TypeScript port) |
| [/docs/skills](https://ui.shadcn.com/docs/skills) | — | shadcn Skills for AI assistants |
| [/docs/tailwind-v4](https://ui.shadcn.com/docs/tailwind-v4) | — | React, Tailwind, JavaScript-only and monorepo guides (not applicable to a Remix 3 TypeScript port) |
| [/docs/typeset](https://ui.shadcn.com/docs/typeset) | — | Typeset and Sera styling systems |
| [/docs/dark-mode/astro](https://ui.shadcn.com/docs/dark-mode/astro) | — | Guide for another framework or form library |
| [/docs/dark-mode/next](https://ui.shadcn.com/docs/dark-mode/next) | — | Guide for another framework or form library |
| [/docs/dark-mode/tanstack-start](https://ui.shadcn.com/docs/dark-mode/tanstack-start) | — | Guide for another framework or form library |
| [/docs/dark-mode/vite](https://ui.shadcn.com/docs/dark-mode/vite) | — | Guide for another framework or form library |
| [/docs/forms/formisch](https://ui.shadcn.com/docs/forms/formisch) | — | Guide for another framework or form library |
| [/docs/forms/next](https://ui.shadcn.com/docs/forms/next) | — | Guide for another framework or form library |
| [/docs/forms/react-hook-form](https://ui.shadcn.com/docs/forms/react-hook-form) | — | Guide for another framework or form library |
| [/docs/forms/tanstack-form](https://ui.shadcn.com/docs/forms/tanstack-form) | — | Guide for another framework or form library |
| [/docs/helpers/ai-sdk](https://ui.shadcn.com/docs/helpers/ai-sdk) | — | @shadcn/helpers for AI SDK and TanStack AI (React) |
| [/docs/helpers/tanstack-ai](https://ui.shadcn.com/docs/helpers/tanstack-ai) | — | @shadcn/helpers for AI SDK and TanStack AI (React) |
| [/docs/changelog/2023-06-new-cli](https://ui.shadcn.com/docs/changelog/2023-06-new-cli) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2023-07-javascript](https://ui.shadcn.com/docs/changelog/2023-07-javascript) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2023-12-new-components](https://ui.shadcn.com/docs/changelog/2023-12-new-components) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2024-03-blocks](https://ui.shadcn.com/docs/changelog/2024-03-blocks) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2024-03-breadcrumb-otp](https://ui.shadcn.com/docs/changelog/2024-03-breadcrumb-otp) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2024-04-lift-mode](https://ui.shadcn.com/docs/changelog/2024-04-lift-mode) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2024-08-npx-shadcn-init](https://ui.shadcn.com/docs/changelog/2024-08-npx-shadcn-init) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2024-10-react-19](https://ui.shadcn.com/docs/changelog/2024-10-react-19) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2024-10-sidebar](https://ui.shadcn.com/docs/changelog/2024-10-sidebar) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2024-11-icons](https://ui.shadcn.com/docs/changelog/2024-11-icons) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2024-12-monorepo](https://ui.shadcn.com/docs/changelog/2024-12-monorepo) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-01-blocks](https://ui.shadcn.com/docs/changelog/2025-01-blocks) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-02-registry-schema](https://ui.shadcn.com/docs/changelog/2025-02-registry-schema) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-02-tailwind-v4](https://ui.shadcn.com/docs/changelog/2025-02-tailwind-v4) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-04-cross-framework](https://ui.shadcn.com/docs/changelog/2025-04-cross-framework) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-04-mcp](https://ui.shadcn.com/docs/changelog/2025-04-mcp) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-04-shadcn-2-5](https://ui.shadcn.com/docs/changelog/2025-04-shadcn-2-5) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-05-new-site](https://ui.shadcn.com/docs/changelog/2025-05-new-site) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-06-calendar](https://ui.shadcn.com/docs/changelog/2025-06-calendar) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-06-radix-ui](https://ui.shadcn.com/docs/changelog/2025-06-radix-ui) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-07-local-file-support](https://ui.shadcn.com/docs/changelog/2025-07-local-file-support) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-07-universal-registry](https://ui.shadcn.com/docs/changelog/2025-07-universal-registry) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-08-cli-3-mcp](https://ui.shadcn.com/docs/changelog/2025-08-cli-3-mcp) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-09-registry-index](https://ui.shadcn.com/docs/changelog/2025-09-registry-index) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-10-new-components](https://ui.shadcn.com/docs/changelog/2025-10-new-components) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-10-registry-directory](https://ui.shadcn.com/docs/changelog/2025-10-registry-directory) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2025-12-shadcn-create](https://ui.shadcn.com/docs/changelog/2025-12-shadcn-create) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-01-base-ui](https://ui.shadcn.com/docs/changelog/2026-01-base-ui) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-01-inline-side-styles](https://ui.shadcn.com/docs/changelog/2026-01-inline-side-styles) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-01-rtl](https://ui.shadcn.com/docs/changelog/2026-01-rtl) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-02-blocks](https://ui.shadcn.com/docs/changelog/2026-02-blocks) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-02-radix-ui](https://ui.shadcn.com/docs/changelog/2026-02-radix-ui) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-03-cli-v4](https://ui.shadcn.com/docs/changelog/2026-03-cli-v4) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-03-luma](https://ui.shadcn.com/docs/changelog/2026-03-luma) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-04-component-composition](https://ui.shadcn.com/docs/changelog/2026-04-component-composition) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-04-partial-preset-apply](https://ui.shadcn.com/docs/changelog/2026-04-partial-preset-apply) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-04-pointer-cursor](https://ui.shadcn.com/docs/changelog/2026-04-pointer-cursor) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-04-preset-commands](https://ui.shadcn.com/docs/changelog/2026-04-preset-commands) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-04-sera](https://ui.shadcn.com/docs/changelog/2026-04-sera) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-04-shadcn-apply](https://ui.shadcn.com/docs/changelog/2026-04-shadcn-apply) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-05-package-imports-target-aliases](https://ui.shadcn.com/docs/changelog/2026-05-package-imports-target-aliases) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-05-registry-include](https://ui.shadcn.com/docs/changelog/2026-05-registry-include) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-05-rhea](https://ui.shadcn.com/docs/changelog/2026-05-rhea) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-05-shadcn-eject](https://ui.shadcn.com/docs/changelog/2026-05-shadcn-eject) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-06-chat-components](https://ui.shadcn.com/docs/changelog/2026-06-chat-components) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-06-github-registries](https://ui.shadcn.com/docs/changelog/2026-06-github-registries) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-07-base-ui-default](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-07-dynamic-search](https://ui.shadcn.com/docs/changelog/2026-07-dynamic-search) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-07-helpers](https://ui.shadcn.com/docs/changelog/2026-07-helpers) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-07-react-aria](https://ui.shadcn.com/docs/changelog/2026-07-react-aria) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-07-toast](https://ui.shadcn.com/docs/changelog/2026-07-toast) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-07-typeset](https://ui.shadcn.com/docs/changelog/2026-07-typeset) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-08-helpers-human-in-the-loop](https://ui.shadcn.com/docs/changelog/2026-08-helpers-human-in-the-loop) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-08-private-github-registries](https://ui.shadcn.com/docs/changelog/2026-08-private-github-registries) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-08-questionnaire](https://ui.shadcn.com/docs/changelog/2026-08-questionnaire) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-09-cn](https://ui.shadcn.com/docs/changelog/2026-09-cn) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog/2026-10-ai-elements](https://ui.shadcn.com/docs/changelog/2026-10-ai-elements) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/changelog](https://ui.shadcn.com/docs/changelog) | — | Changelog (RemixCN has no release yet; release prep is #39) |
| [/docs/installation/astro](https://ui.shadcn.com/docs/installation/astro) | — | Guide for another framework or form library |
| [/docs/installation/gatsby](https://ui.shadcn.com/docs/installation/gatsby) | — | Guide for another framework or form library |
| [/docs/installation/laravel](https://ui.shadcn.com/docs/installation/laravel) | — | Guide for another framework or form library |
| [/docs/installation/next](https://ui.shadcn.com/docs/installation/next) | — | Guide for another framework or form library |
| [/docs/installation/react-router](https://ui.shadcn.com/docs/installation/react-router) | — | Guide for another framework or form library |
| [/docs/installation/tanstack-router](https://ui.shadcn.com/docs/installation/tanstack-router) | — | Guide for another framework or form library |
| [/docs/installation/tanstack](https://ui.shadcn.com/docs/installation/tanstack) | — | Guide for another framework or form library |
| [/docs/installation/vite](https://ui.shadcn.com/docs/installation/vite) | — | Guide for another framework or form library |
| [/docs/react/message-scroller](https://ui.shadcn.com/docs/react/message-scroller) | — | @shadcn/react headless packages (RemixCN ships source, no package) |
| [/docs/react/questionnaire](https://ui.shadcn.com/docs/react/questionnaire) | — | @shadcn/react headless packages (RemixCN ships source, no package) |
| [/docs/registry/api-reference](https://ui.shadcn.com/docs/registry/api-reference) | — | Registry services RemixCN doesn't offer: v0, the public registry directory and index, health checks, dynamic search, the registry API, authenticated and GitHub registries (the installer sends no credentials) |
| [/docs/registry/authentication](https://ui.shadcn.com/docs/registry/authentication) | — | Registry services RemixCN doesn't offer: v0, the public registry directory and index, health checks, dynamic search, the registry API, authenticated and GitHub registries (the installer sends no credentials) |
| [/docs/registry/dynamic-search](https://ui.shadcn.com/docs/registry/dynamic-search) | — | Registry services RemixCN doesn't offer: v0, the public registry directory and index, health checks, dynamic search, the registry API, authenticated and GitHub registries (the installer sends no credentials) |
| [/docs/registry/github](https://ui.shadcn.com/docs/registry/github) | — | Registry services RemixCN doesn't offer: v0, the public registry directory and index, health checks, dynamic search, the registry API, authenticated and GitHub registries (the installer sends no credentials) |
| [/docs/registry/health](https://ui.shadcn.com/docs/registry/health) | — | Registry services RemixCN doesn't offer: v0, the public registry directory and index, health checks, dynamic search, the registry API, authenticated and GitHub registries (the installer sends no credentials) |
| [/docs/registry/open-in-v0](https://ui.shadcn.com/docs/registry/open-in-v0) | — | Registry services RemixCN doesn't offer: v0, the public registry directory and index, health checks, dynamic search, the registry API, authenticated and GitHub registries (the installer sends no credentials) |
| [/docs/registry/registry-index](https://ui.shadcn.com/docs/registry/registry-index) | — | Registry services RemixCN doesn't offer: v0, the public registry directory and index, health checks, dynamic search, the registry API, authenticated and GitHub registries (the installer sends no credentials) |
| [/docs/rtl/next](https://ui.shadcn.com/docs/rtl/next) | — | Guide for another framework or form library |
| [/docs/rtl/start](https://ui.shadcn.com/docs/rtl/start) | — | Guide for another framework or form library |
| [/docs/rtl/vite](https://ui.shadcn.com/docs/rtl/vite) | — | Guide for another framework or form library |
| [/docs/utils/scroll-fade](https://ui.shadcn.com/docs/utils/scroll-fade) | — | Tailwind utility pages scroll-fade and shimmer (RemixCN keeps `shimmer()` inside styles.ts, not as a documented utility) |
| [/docs/utils/shimmer](https://ui.shadcn.com/docs/utils/shimmer) | — | Tailwind utility pages scroll-fade and shimmer (RemixCN keeps `shimmer()` inside styles.ts, not as a documented utility) |
| [/blocks/sidebar](https://ui.shadcn.com/blocks/sidebar) | — | Blocks (out of scope by C-978) |
| [/blocks/dashboard](https://ui.shadcn.com/blocks/dashboard) | — | Blocks (out of scope by C-978) |
| [/blocks/authentication](https://ui.shadcn.com/blocks/authentication) | — | Blocks (out of scope by C-978) |
| [/blocks/login](https://ui.shadcn.com/blocks/login) | — | Blocks (out of scope by C-978) |
| [/blocks/signup](https://ui.shadcn.com/blocks/signup) | — | Blocks (out of scope by C-978) |
| [/charts/area](https://ui.shadcn.com/charts/area) | — | Charts gallery (Chart component page comes with PR #168; the gallery is a Blocks-style showcase) |
| [/charts/bar](https://ui.shadcn.com/charts/bar) | — | Charts gallery (Chart component page comes with PR #168; the gallery is a Blocks-style showcase) |
| [/charts/line](https://ui.shadcn.com/charts/line) | — | Charts gallery (Chart component page comes with PR #168; the gallery is a Blocks-style showcase) |
| [/charts/pie](https://ui.shadcn.com/charts/pie) | — | Charts gallery (Chart component page comes with PR #168; the gallery is a Blocks-style showcase) |
| [/charts/radar](https://ui.shadcn.com/charts/radar) | — | Charts gallery (Chart component page comes with PR #168; the gallery is a Blocks-style showcase) |
| [/charts/radial](https://ui.shadcn.com/charts/radial) | — | Charts gallery (Chart component page comes with PR #168; the gallery is a Blocks-style showcase) |
| [/charts/tooltip](https://ui.shadcn.com/charts/tooltip) | — | Charts gallery (Chart component page comes with PR #168; the gallery is a Blocks-style showcase) |

</details>

## Page tables

One table per compared pair. Status values: same, differs, missing (upstream has it, RemixCN doesn't), RemixCN only, n/a.

### shadcn components for Remix V3

[shadcn](https://ui.shadcn.com/) · RemixCN `/remixcn/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/home.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | shadcn's home has no docs sidebar; RemixCN's home shows the full docs sidebar. [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | same | Neither shows breadcrumbs. |
| Title | differs | shadcn "The Foundation for your Design System", RemixCN "shadcn components for Remix V3" |
| Description | differs | shadcn: "Composable, accessible components with thoughtful defaults. Build your own component library with code you can customize, extend, and make y" — RemixCN: "RemixCN ports shadcn/ui to Remix 3. Copy accessible components into your app and own their source: they need nothing but remix." |
| Preview/Code | n/a | Guide page. |
| Installation CLI and Manual | n/a | Guide page. |
| Usage | n/a | Guide page. |
| Sections and order | differs | shadcn: —. RemixCN: Try them here, What you get, Add them your way. |
| API reference | n/a | Guide page. |
| On this page | same | Neither landing page has one. |
| Previous and next links | same | Neither (shadcn's "View Components" is a call to action, not a pager). |
| Copy buttons | differs | shadcn 0 (incl. Copy Page). RemixCN 3. [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 48px/52.8px vs 36px/40px; body undefined/undefined vs 18px/28px; content 1264px vs 976px. [F7](#f7) |

### Introduction

[shadcn](https://ui.shadcn.com/docs) · RemixCN `/remixcn/docs/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/introduction.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | same | Neither shows breadcrumbs on the docs root. |
| Title | same | "Introduction" |
| Description | differs | shadcn: "shadcn/ui is a set of beautifully-designed, accessible components and a code distribution platform. Works with your favorite frameworks and " — RemixCN: "RemixCN ports the shadcn/ui components to Remix 3. You copy their source into your app and own it." |
| Preview/Code | n/a | Guide page. |
| Installation CLI and Manual | n/a | Guide page. |
| Usage | n/a | Guide page. |
| Sections and order | differs | shadcn: Open Code, Composition, Distribution, Beautiful Defaults, AI-Ready. RemixCN: What it is, How it works, What your app needs, These docs. |
| API reference | n/a | Guide page. |
| On this page | differs | shadcn 5 entries: Open Code, Composition, Distribution, Beautiful Defaults, AI-Ready. RemixCN 4: What it is, How it works, What your app needs, These docs. |
| Previous and next links | missing | shadcn: /docs/ai-elements/aria/tool / /docs/installation (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 1 (incl. Copy Page). RemixCN 1. [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Installation

[shadcn](https://ui.shadcn.com/docs/installation) · RemixCN `/remixcn/docs/installation/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/installation.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Installation. shadcn has none. [F12](#f12) |
| Title | same | "Installation" |
| Description | differs | shadcn: "How to install dependencies and structure your app." — RemixCN: "Set up a Remix 3 app for RemixCN with the CLI or by hand, link the theme, and start the browser runtime." |
| Preview/Code | n/a | Guide page. |
| Installation CLI and Manual | differs | shadcn: three cards (shadcn/create, CLI, existing project) and a framework grid. RemixCN: one Remix 3 path, CLI then by hand. Framework difference plus [F3](#f3). |
| Usage | n/a | Guide page. |
| Sections and order | differs | shadcn: Use shadcn/create, Use the CLI, Existing Project, Choose Your Framework. RemixCN: What you need, Set up with the CLI, Link the theme, Start the browser runtime, Copy by hand, components.json and the registry, When something goes wrong. |
| API reference | n/a | Guide page. |
| On this page | differs | shadcn 4 entries: Use shadcn/create, Use the CLI, Existing Project, Choose Your Framework. RemixCN 7: What you need, Set up with the CLI, Link the theme, Start the browser runtime, Copy by hand, components.json and the registry, When something goes wrong. |
| Previous and next links | missing | shadcn: /docs / /docs/components-json (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 2 (incl. Copy Page). RemixCN 6. [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 14px/22.75px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Theming and style overrides

[shadcn](https://ui.shadcn.com/docs/theming) · RemixCN `/remixcn/docs/theming/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/theming.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Theming and style overrides. shadcn has none. [F12](#f12) |
| Title | differs | shadcn "Theming", RemixCN "Theming and style overrides" |
| Description | differs | shadcn: "Using CSS variables and theme tokens." — RemixCN: "Change the tokens every component reads, switch between light and dark, and override a style with cascade layers." |
| Preview/Code | n/a | Guide page. |
| Installation CLI and Manual | n/a | Guide page. |
| Usage | n/a | Guide page. |
| Sections and order | differs | shadcn: Token Convention, Theme Tokens, Radius Scale, Adding New Tokens, Base Colors, Default Theme CSS, Without CSS Variables. RemixCN: Tokens, Light and dark, Change a token, Cascade layers, Override a style, Keep the user's choice. |
| API reference | n/a | Guide page. |
| On this page | differs | shadcn 7 entries: Token Convention, Theme Tokens, Radius Scale, Adding New Tokens, Base Colors, Default Theme CSS, Without CSS Variables. RemixCN 6: Tokens, Light and dark, Change a token, Cascade layers, Override a style, Keep the user's choice. |
| Previous and next links | missing | shadcn: /docs/package-imports / /docs/typeset (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 11 (incl. Copy Page). RemixCN 3. [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 14px/22.75px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Components

[shadcn](https://ui.shadcn.com/docs/components) · RemixCN `/remixcn/docs/components/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components. shadcn has none. [F12](#f12) |
| Title | same | "Components" |
| Description | differs | shadcn: "Here you can find all the components available in the library. We are working on adding more components." — RemixCN: "Every component with a reference page, in alphabetical order." |
| Preview/Code | n/a | Guide page. |
| Installation CLI and Manual | n/a | Guide page. |
| Usage | n/a | Guide page. |
| Sections and order | differs | shadcn: New Components, All Components. RemixCN: Components, Install one. |
| API reference | n/a | Guide page. |
| On this page | differs | shadcn 2 entries: New Components, All Components. RemixCN 2: Components, Install one. |
| Previous and next links | missing | shadcn: /docs/components/aria/accordion (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 1 (incl. Copy Page). RemixCN 1. [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### CLI

[shadcn](https://ui.shadcn.com/docs/cli) · RemixCN `/remixcn/docs/cli/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/cli.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › CLI. shadcn has none. [F12](#f12) |
| Title | differs | shadcn "shadcn", RemixCN "CLI" |
| Description | differs | shadcn: "Use the shadcn CLI to add components to your project." — RemixCN: "remixcn sets up a Remix 3 app and copies components into it, with everything they depend on." |
| Preview/Code | n/a | Guide page. |
| Installation CLI and Manual | n/a | Guide page. |
| Usage | n/a | Guide page. |
| Sections and order | differs | shadcn: init, add, apply, preset, view, search, build, docs, info, migrate, eject. RemixCN: Set up an app, Add components, Find items, Safe by default. |
| API reference | n/a | Guide page. |
| On this page | differs | shadcn 20 entries: init, add, apply, preset, preset decode, preset resolve, preset url, preset open, …. RemixCN 4: Set up an app, Add components, Find items, Safe by default. |
| Previous and next links | missing | shadcn: /docs/rtl / /docs/monorepo (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 60 (incl. Copy Page). RemixCN 3. [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### MCP server

[shadcn](https://ui.shadcn.com/docs/mcp) · RemixCN `/remixcn/docs/mcp/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/mcp.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › MCP server. shadcn has none. [F12](#f12) |
| Title | differs | shadcn "MCP Server", RemixCN "MCP server" |
| Description | differs | shadcn: "Use the shadcn MCP server to browse, search, and install components from registries." — RemixCN: "remixcn mcp lets an AI client find RemixCN components and the command that installs them." |
| Preview/Code | n/a | Guide page. |
| Installation CLI and Manual | n/a | Guide page. |
| Usage | n/a | Guide page. |
| Sections and order | differs | shadcn: Quick Start, What is MCP?, How It Works, Supported Registries, Configuration, Configuring Registries, Authentication, Example Prompts, Troubleshooting, Learn More. RemixCN: Set up a client, Tools, What it never does. |
| API reference | n/a | Guide page. |
| On this page | differs | shadcn 21 entries: Quick Start, What is MCP?, How It Works, Supported Registries, Configuration, Claude Code, Cursor, VS Code, …. RemixCN 3: Set up a client, Tools, What it never does. |
| Previous and next links | missing | shadcn: /docs/directory / /docs/new (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 9 (incl. Copy Page). RemixCN 1. [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Registry

[shadcn](https://ui.shadcn.com/docs/registry) · RemixCN `/remixcn/docs/registry/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/registry.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Registry. shadcn has none. [F12](#f12) |
| Title | differs | shadcn "Introduction", RemixCN "Registry" |
| Description | differs | shadcn: "Run your own code registry." — RemixCN: "RemixCN serves its components as a registry in shadcn's format, so tools find them as @remixcn items." |
| Preview/Code | n/a | Guide page. |
| Installation CLI and Manual | n/a | Guide page. |
| Usage | n/a | Guide page. |
| Sections and order | differs | shadcn: —. RemixCN: Where it lives, Format, With shadcn's tools. |
| API reference | n/a | Guide page. |
| On this page | RemixCN only | shadcn 0 entries. RemixCN 3: Where it lives, Format, With shadcn's tools. |
| Previous and next links | missing | shadcn: /docs/utils/shimmer / /docs/registry/getting-started (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 1 (incl. Copy Page). RemixCN 1. [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Accordion

[shadcn](https://ui.shadcn.com/docs/components/base/accordion) · RemixCN `/remixcn/docs/components/accordion/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/accordion.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Accordion. shadcn has none. [F12](#f12) |
| Title | same | "Accordion" |
| Description | differs | shadcn: "A vertically stacked set of interactive headings that each reveal a section of content." — RemixCN: "Headings with native buttons that open and close their panels, one at a time or several, with disabled items and a cancelable change event." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 6: Basic, Multiple, Disabled, Borders, Card, RTL. RemixCN 7: Basic, Multiple, With borders, Rich content, With disabled, Controlled, Hidden until found. Same name: 4; only upstream: Card, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 7 generated tables (Accordion, AccordionItem, AccordionTrigger, AccordionContent, AccordionChangeEvent, Functions and values, …). [F11](#f11) |
| On this page | differs | shadcn 10 entries: Installation, Usage, Composition, Basic, Multiple, Disabled, Borders, Card, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/aria/typography / /docs/components/base/alert (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 12 (incl. Copy Page, each example and install tab). RemixCN 9 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Alert

[shadcn](https://ui.shadcn.com/docs/components/base/alert) · RemixCN `/remixcn/docs/components/alert/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/alert.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Alert. shadcn has none. [F12](#f12) |
| Title | same | "Alert" |
| Description | differs | shadcn: "Displays a callout for user attention." — RemixCN: "A callout with an optional icon, title, description and action, whose live role follows the message's urgency." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 5: Basic, Destructive, Action, Custom Colors, RTL. RemixCN 6: Basic, With icons, Destructive, With actions, Custom colors, Live status. Same name: 4; only upstream: RTL. [F2](#f2) |
| API reference | differs | shadcn: Alert, AlertTitle, AlertDescription, AlertAction. RemixCN: 5 generated tables (Alert, AlertTitle, AlertDescription, AlertAction, Types). [F11](#f11) |
| On this page | differs | shadcn 13 entries: Installation, Usage, Composition, Basic, Destructive, Action, Custom Colors, RTL, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/accordion / /docs/components/base/alert-dialog (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 11 (incl. Copy Page, each example and install tab). RemixCN 8 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Alert Dialog

[shadcn](https://ui.shadcn.com/docs/components/base/alert-dialog) · RemixCN `/remixcn/docs/components/alert-dialog/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/alert-dialog.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Alert Dialog. shadcn has none. [F12](#f12) |
| Title | same | "Alert Dialog" |
| Description | differs | shadcn: "A modal dialog that interrupts the user with important content and expects a response." — RemixCN: "A modal native dialog with the alertdialog role that waits for an answer: a cancel and a confirming action, no dismissal by outside presses," |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 6: Basic, Small, Media, Small with Media, Destructive, RTL. RemixCN 7: Basic, Small, With media, Small with media, Destructive, With form, In dialog. Same name: 5; only upstream: RTL. [F2](#f2) |
| API reference | differs | shadcn: size, links to Base UI's API reference. RemixCN: 11 generated tables (AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogFooter, AlertDialogMedia, …). [F11](#f11) |
| On this page | differs | shadcn 11 entries: Installation, Usage, Composition, Basic, Small, Media, Small with Media, Destructive, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/alert / /docs/components/base/aspect-ratio (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 12 (incl. Copy Page, each example and install tab). RemixCN 9 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Aspect Ratio

[shadcn](https://ui.shadcn.com/docs/components/base/aspect-ratio) · RemixCN `/remixcn/docs/components/aspect-ratio/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/aspect-ratio.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Aspect Ratio. shadcn has none. [F12](#f12) |
| Title | same | "Aspect Ratio" |
| Description | differs | shadcn: "Displays content within a desired ratio." — RemixCN: "Keeps its content at a width-to-height ratio with the native aspect-ratio property." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 3: Square, Portrait, RTL. RemixCN 2: Ratios, Video. Same name: 0; only upstream: Square, Portrait, RTL. [F2](#f2) |
| API reference | differs | shadcn: AspectRatio, links to Base UI's API reference. RemixCN: 1 generated tables (AspectRatio). [F11](#f11) |
| On this page | differs | shadcn 7 entries: Installation, Usage, Square, Portrait, RTL, API Reference, AspectRatio. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/alert-dialog / /docs/components/base/attachment (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 8 (incl. Copy Page, each example and install tab). RemixCN 4 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Avatar

[shadcn](https://ui.shadcn.com/docs/components/base/avatar) · RemixCN `/remixcn/docs/components/avatar/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/avatar.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Avatar. shadcn has none. [F12](#f12) |
| Title | same | "Avatar" |
| Description | differs | shadcn: "An image element with a fallback for representing the user." — RemixCN: "An image with a fallback while it loads or when it fails, plus a corner badge, groups and a count." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 9: Basic, Badge, Badge with Icon, Avatar Group, Avatar Group Count, Avatar Group with Icon, Sizes, Dropdown, RTL. RemixCN 5: Sizes, With badge, Group example, Fallbacks, Picker. Same name: 2; only upstream: Basic, Badge with Icon, Avatar Group, Avatar Group Count, Avatar Group with Icon, Dropdown, RTL. [F2](#f2) |
| API reference | differs | shadcn: Avatar, AvatarImage, AvatarFallback, AvatarBadge, AvatarGroup, AvatarGroupCount, links to Base UI's API reference. RemixCN: 7 generated tables (Avatar, AvatarImage, AvatarFallback, AvatarBadge, AvatarGroup, AvatarGroupCount, …). [F11](#f11) |
| On this page | differs | shadcn 19 entries: Installation, Usage, Composition, Basic, Badge, Badge with Icon, Avatar Group, Avatar Group Count, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/attachment / /docs/components/base/badge (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 17 (incl. Copy Page, each example and install tab). RemixCN 7 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Badge

[shadcn](https://ui.shadcn.com/docs/components/base/badge) · RemixCN `/remixcn/docs/components/badge/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/badge.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Badge. shadcn has none. [F12](#f12) |
| Title | same | "Badge" |
| Description | differs | shadcn: "Displays a badge or a component that looks like a badge." — RemixCN: "A small label in six variants, and badgeVariants() for links that look like badges." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 6: Variants, With Icon, With Spinner, Link, Custom Colors, RTL. RemixCN 7: Variants, With icons, With spinner, As link, Long text, Invalid, Custom colors. Same name: 4; only upstream: Link, RTL. [F2](#f2) |
| API reference | differs | shadcn: Badge. RemixCN: 3 generated tables (Badge, Functions and values, Types). [F11](#f11) |
| On this page | differs | shadcn 10 entries: Installation, Usage, Variants, With Icon, With Spinner, Link, Custom Colors, RTL, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/avatar / /docs/components/base/breadcrumb (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 11 (incl. Copy Page, each example and install tab). RemixCN 9 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Breadcrumb

[shadcn](https://ui.shadcn.com/docs/components/base/breadcrumb) · RemixCN `/remixcn/docs/components/breadcrumb/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/breadcrumb.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Breadcrumb. shadcn has none. [F12](#f12) |
| Title | same | "Breadcrumb" |
| Description | differs | shadcn: "Displays the path to the current resource using a hierarchy of links." — RemixCN: "A navigation landmark with an ordered list of native links, separators, the current page and an ellipsis." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 6: Basic, Custom separator, Dropdown, Collapsed, Link component, RTL. RemixCN 4: Basic, Custom separator, Collapsed, With link variants. Same name: 3; only upstream: Dropdown, Link component, RTL. [F2](#f2) |
| API reference | differs | shadcn: Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis. RemixCN: 8 generated tables (Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, …). [F11](#f11) |
| On this page | differs | shadcn 17 entries: Installation, Usage, Composition, Basic, Custom separator, Dropdown, Collapsed, Link component, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/badge / /docs/components/base/bubble (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 12 (incl. Copy Page, each example and install tab). RemixCN 6 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Button

[shadcn](https://ui.shadcn.com/docs/components/base/button) · RemixCN `/remixcn/docs/components/button/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/button.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Button. shadcn has none. [F12](#f12) |
| Title | same | "Button" |
| Description | differs | shadcn: "Displays a button or a component that looks like a button." — RemixCN: "A native button in six variants and eight sizes, and buttonVariants() for links that look like buttons." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 14: Size, Default, Outline, Secondary, Ghost, Destructive, Link, Icon, With Icon, Rounded, Spinner, Button Group, As Link, RTL. RemixCN 9: Variants and sizes, With icons, Icon only, As link, Invalid, Disabled, Form, Loading, Overrides. Same name: 3; only upstream: Size, Default, Outline, Secondary, Ghost, Destructive, Link, Rounded, Spinner, Button Group, RTL. [F2](#f2) |
| API reference | differs | shadcn: Button. RemixCN: 3 generated tables (Button, Functions and values, Types). [F11](#f11) |
| On this page | differs | shadcn 19 entries: Installation, Usage, Cursor, Size, Default, Outline, Secondary, Ghost, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/bubble / /docs/components/base/button-group (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 20 (incl. Copy Page, each example and install tab). RemixCN 11 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Button Group

[shadcn](https://ui.shadcn.com/docs/components/base/button-group) · RemixCN `/remixcn/docs/components/button-group/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/button-group.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Button Group. shadcn has none. [F12](#f12) |
| Title | same | "Button Group" |
| Description | differs | shadcn: "A container that groups related buttons together with consistent styling." — RemixCN: "Joins buttons, inputs, text and separators into one control, in a row or a column." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 11: Orientation, Size, Nested, Separator, Split, Input, Input Group, Dropdown Menu, Select, Popover, RTL. RemixCN 12: Basic, With input, With text, With icons, Split, With count, Nested, Pagination, Labelled, Vertical, Sizes, Stepper. Same name: 4; only upstream: Orientation, Separator, Input Group, Dropdown Menu, Select, Popover, RTL. [F2](#f2) |
| API reference | differs | shadcn: ButtonGroup, ButtonGroupSeparator, ButtonGroupText. RemixCN: 5 generated tables (ButtonGroup, ButtonGroupText, ButtonGroupSeparator, Functions and values, Types). [F11](#f11) |
| On this page | differs | shadcn 20 entries: Installation, Usage, Composition, Accessibility, ButtonGroup vs ToggleGroup, Orientation, Size, Nested, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/button / /docs/components/base/calendar (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 24 (incl. Copy Page, each example and install tab). RemixCN 16 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Card

[shadcn](https://ui.shadcn.com/docs/components/base/card) · RemixCN `/remixcn/docs/components/card/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/card.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Card. shadcn has none. [F12](#f12) |
| Title | same | "Card" |
| Description | differs | shadcn: "Displays a card with header, content, and footer." — RemixCN: "A surface with a header, title, description, action, content and footer, in two sizes." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 4: Size, Spacing, Image, RTL. RemixCN 5: With form, Sizes, With image, Edge to edge, Custom spacing. Same name: 2; only upstream: Spacing, RTL. [F2](#f2) |
| API reference | differs | shadcn: Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter, Spacing Variable, Update the Card root spacing classes., Update CardHeader spacing classes., Update CardContent and CardFooter spacing classes.. RemixCN: 8 generated tables (Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, …). [F11](#f11) |
| On this page | differs | shadcn 17 entries: Installation, Usage, Composition, Size, Spacing, Image, RTL, API Reference, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/calendar / /docs/components/base/carousel (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 16 (incl. Copy Page, each example and install tab). RemixCN 7 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Checkbox

[shadcn](https://ui.shadcn.com/docs/components/base/checkbox) · RemixCN `/remixcn/docs/components/checkbox/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/checkbox.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Checkbox. shadcn has none. [F12](#f12) |
| Title | same | "Checkbox" |
| Description | differs | shadcn: "A control that allows the user to toggle between checked and not checked." — RemixCN: "A native checkbox in shadcn's style, with a mixed state for partial selections." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 7: Invalid State, Basic, Description, Disabled, Group, Table, RTL. RemixCN 7: Basic, With description, Invalid, Disabled, With title, Group, Select all. Same name: 4; only upstream: Invalid State, Table, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 1 generated tables (Checkbox). [F11](#f11) |
| On this page | differs | shadcn 11 entries: Installation, Usage, Checked State, Invalid State, Basic, Description, Disabled, Group, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/chart / /docs/components/base/code-block (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 13 (incl. Copy Page, each example and install tab). RemixCN 9 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Collapsible

[shadcn](https://ui.shadcn.com/docs/components/base/collapsible) · RemixCN `/remixcn/docs/components/collapsible/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/collapsible.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Collapsible. shadcn has none. [F12](#f12) |
| Title | same | "Collapsible" |
| Description | differs | shadcn: "An interactive component which expands/collapses a panel." — RemixCN: "A native button that shows and hides a panel, open by default or controlled, with transitions that reduced motion turns off." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 4: Basic, Settings Panel, File Tree, RTL. RemixCN 3: File tree, Settings, Recovery keys. Same name: 1; only upstream: Basic, Settings Panel, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 6 generated tables (Collapsible, CollapsibleTrigger, CollapsibleContent, CollapsibleChangeEvent, Functions and values, Types). [F11](#f11) |
| On this page | differs | shadcn 9 entries: Installation, Usage, Composition, Controlled State, Basic, Settings Panel, File Tree, RTL, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/code-block / /docs/components/base/combobox (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 11 (incl. Copy Page, each example and install tab). RemixCN 5 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Combobox

[shadcn](https://ui.shadcn.com/docs/components/base/combobox) · RemixCN `/remixcn/docs/components/combobox/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/combobox.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Combobox. shadcn has none. [F12](#f12) |
| Title | same | "Combobox" |
| Description | differs | shadcn: "Autocomplete input with a list of suggestions." — RemixCN: "A text input that filters a list of items, with one value or several as chips, keys that keep focus in the input, results you load, and a na" |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 11: Basic, Multiple, Clear Button, Groups, Custom Items, Invalid, Disabled, Auto Highlight, Popup, Input Group, RTL. RemixCN 23: Basic, Disabled, Sides, Invalid, With clear, Auto highlight, With groups, With groups and separator, Large list, Input addon, In popup, With form, Multiple, Multiple disabled, Multiple invalid, Multiple no remove, With custom items, In dialog, With other inputs, Disabled items, Controlled, Async, Right to left. Same name: 8; only upstream: Clear Button, Popup, Input Group. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 17 generated tables (Combobox, ComboboxInput, ComboboxTrigger, ComboboxValue, ComboboxContent, ComboboxList, …). [F11](#f11) |
| On this page | differs | shadcn 20 entries: Installation, Usage, Composition, Simple, With chips, With groups and collection, Custom Items, Multiple Selection, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/collapsible / /docs/components/base/command (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 21 (incl. Copy Page, each example and install tab). RemixCN 25 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Context Menu

[shadcn](https://ui.shadcn.com/docs/components/base/context-menu) · RemixCN `/remixcn/docs/components/context-menu/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/context-menu.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Context Menu. shadcn has none. [F12](#f12) |
| Title | same | "Context Menu" |
| Description | differs | shadcn: "Displays a menu of actions triggered by a right click." — RemixCN: "A menu at the pointer on a right click, at the focused element with Shift+F10 or the Context Menu key, and on a held touch that a scroll can" |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 10: Basic, Submenu, Shortcuts, Groups, Icons, Checkboxes, Radio, Destructive, Sides, RTL. RemixCN 5: Basic, With icons, With groups, Sides, On rows. Same name: 4; only upstream: Submenu, Shortcuts, Checkboxes, Radio, Destructive, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 4 generated tables (ContextMenu, ContextMenuTrigger, From Dropdown Menu, Functions and values). [F11](#f11) |
| On this page | differs | shadcn 14 entries: Installation, Usage, Composition, Basic, Submenu, Shortcuts, Groups, Icons, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/command / /docs/components/base/data-table (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 17 (incl. Copy Page, each example and install tab). RemixCN 8 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Dialog

[shadcn](https://ui.shadcn.com/docs/components/base/dialog) · RemixCN `/remixcn/docs/components/dialog/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/dialog.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Dialog. shadcn has none. [F12](#f12) |
| Title | same | "Dialog" |
| Description | differs | shadcn: "A window overlaid on either the primary window or another dialog window, rendering the content underneath inert." — RemixCN: "A native dialog over a dimmed page, modal or not, controlled or not, with triggers, close buttons, a title, a description, a header and a fo" |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 5: Custom Close Button, No Close Button, Sticky Footer, Scrollable Content, RTL. RemixCN 8: With form, Scrollable content, With sticky footer, No close button, Custom close button, With choices, Non modal, Controlled. Same name: 4; only upstream: RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 11 generated tables (Dialog, DialogTrigger, DialogClose, DialogPopup, DialogContent, DialogHeader, …). [F11](#f11) |
| On this page | differs | shadcn 9 entries: Installation, Usage, Composition, Custom Close Button, No Close Button, Sticky Footer, Scrollable Content, RTL, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/date-picker / /docs/components/base/direction (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 11 (incl. Copy Page, each example and install tab). RemixCN 11 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Direction

[shadcn](https://ui.shadcn.com/docs/components/base/direction) · RemixCN `/remixcn/docs/components/direction/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/direction.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Direction. shadcn has none. [F12](#f12) |
| Title | same | "Direction" |
| Description | differs | shadcn: "A provider component that sets the text direction for your application." — RemixCN: "Sets the text direction of a subtree with the native dir attribute, and reads it while rendering or in the browser." |
| Preview/Code | n/a | The upstream page has no live preview either. |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | RemixCN only | shadcn 0: —. RemixCN 2: Nested, Switch. Same name: 0. [F2](#f2) |
| API reference | RemixCN only | shadcn: none. RemixCN: 3 generated tables (DirectionProvider, Functions and values, Types). [F11](#f11) |
| On this page | differs | shadcn 3 entries: Installation, Usage, useDirection. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/dialog / /docs/components/base/drawer (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 5 (incl. Copy Page, each example and install tab). RemixCN 4 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Drawer

[shadcn](https://ui.shadcn.com/docs/components/base/drawer) · RemixCN `/remixcn/docs/components/drawer/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/drawer.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Drawer. shadcn has none. [F12](#f12) |
| Title | same | "Drawer" |
| Description | differs | shadcn: "A drawer component for React." — RemixCN: "A native dialog on any edge of the screen that follows mouse, touch and pen drags: swipe it closed or between snap points, with buttons that" |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 6: Position, Swipe Handle, Nested, Non Modal, Snap Points, Responsive. RemixCN 11: Demo, Sides, With swipe handle, Scrollable content, Custom size, Snap points, Nested, Non modal, With form, Controlled, Responsive. Same name: 5; only upstream: Position. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 13 generated tables (Drawer, DrawerTrigger, DrawerClose, DrawerPortal, DrawerSwipeHandle, DrawerContent, …). [F11](#f11) |
| On this page | differs | shadcn 13 entries: Installation, Usage, Composition, Custom Sizes, Styling, Position, Swipe Handle, Nested, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/direction / /docs/components/base/dropdown-menu (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 27 (incl. Copy Page, each example and install tab). RemixCN 13 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 14px/22.75px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Dropdown Menu

[shadcn](https://ui.shadcn.com/docs/components/base/dropdown-menu) · RemixCN `/remixcn/docs/components/dropdown-menu/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/dropdown-menu.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Dropdown Menu. shadcn has none. [F12](#f12) |
| Title | same | "Dropdown Menu" |
| Description | differs | shadcn: "Displays a menu to the user — such as a set of actions or functions — triggered by a button." — RemixCN: "A button that opens a menu of actions or choices: items, links, groups, labels, separators, shortcuts, checkbox and radio items and submenus" |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 12: Basic, Submenu, Shortcuts, Icons, Checkboxes, Checkboxes Icons, Radio Group, Radio Icons, Destructive, Avatar, Complex, RTL. RemixCN 1: Theme picker. Same name: 0; only upstream: Basic, Submenu, Shortcuts, Icons, Checkboxes, Checkboxes Icons, Radio Group, Radio Icons, Destructive, Avatar, Complex, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 22 generated tables (MenuRoot, DropdownMenu, DropdownMenuPortal, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuSubContent, …). [F11](#f11) |
| On this page | differs | shadcn 16 entries: Installation, Usage, Composition, Basic, Submenu, Shortcuts, Icons, Checkboxes, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/drawer / /docs/components/base/empty (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 18 (incl. Copy Page, each example and install tab). RemixCN 3 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Empty

[shadcn](https://ui.shadcn.com/docs/components/base/empty) · RemixCN `/remixcn/docs/components/empty/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/empty.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Empty. shadcn has none. [F12](#f12) |
| Title | same | "Empty" |
| Description | differs | shadcn: "Use the Empty component to display an empty state." — RemixCN: "Shows that there is nothing here yet, with media, a title, a description and actions." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 6: Outline, Background, Avatar, Avatar Group, InputGroup, RTL. RemixCN 5: Basic, Outline and background, With avatars, With search, Loading. Same name: 1; only upstream: Outline, Background, Avatar Group, InputGroup, RTL. [F2](#f2) |
| API reference | differs | shadcn: Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent. RemixCN: 7 generated tables (Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent, …). [F11](#f11) |
| On this page | differs | shadcn 16 entries: Installation, Usage, Composition, Outline, Background, Avatar, Avatar Group, InputGroup, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/dropdown-menu / /docs/components/base/field (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 19 (incl. Copy Page, each example and install tab). RemixCN 7 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Field

[shadcn](https://ui.shadcn.com/docs/components/base/field) · RemixCN `/remixcn/docs/components/field/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/field.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Field. shadcn has none. [F12](#f12) |
| Title | same | "Field" |
| Description | differs | shadcn: "Combine labels, controls, and help text to compose accessible form fields and grouped inputs." — RemixCN: "Native fieldsets, legends, labels, descriptions, separators and error alerts that lay out a form control in three orientations." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 12: Input, Textarea, Select, Slider, Fieldset, Checkbox, Radio, Switch, Choice Card, Field Group, RTL, Responsive Layout. RemixCN 12: Inputs, Textareas, Native selects, Checkboxes, Radios, Switches, Sliders, Horizontal, Responsive, Sign in, Invoice form, Recipients. Same name: 4; only upstream: Select, Fieldset, Checkbox, Switch, Choice Card, Field Group, RTL, Responsive Layout. [F2](#f2) |
| API reference | differs | shadcn: FieldSet, FieldLegend, FieldGroup, Field, FieldContent, FieldLabel, FieldTitle, FieldDescription, FieldSeparator, FieldError. RemixCN: 12 generated tables (FieldSet, FieldLegend, FieldGroup, Field, FieldContent, FieldLabel, …). [F11](#f11) |
| On this page | differs | shadcn 33 entries: Installation, Usage, Composition, Field, FieldGroup, FieldSet, Anatomy, Form, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/empty / /docs/components/base/hover-card (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 32 (incl. Copy Page, each example and install tab). RemixCN 14 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Hover Card

[shadcn](https://ui.shadcn.com/docs/components/base/hover-card) · RemixCN `/remixcn/docs/components/hover-card/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/hover-card.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Hover Card. shadcn has none. [F12](#f12) |
| Title | same | "Hover Card" |
| Description | differs | shadcn: "For sighted users to preview content available behind a link." — RemixCN: "Previews what's behind a link while the pointer rests on it or it has keyboard focus. The card can be hovered, and touch follows the link." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 3: Basic, Sides, RTL. RemixCN 3: Basic, Sides, Delays. Same name: 2; only upstream: RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 6 generated tables (HoverCard, HoverCardTrigger, HoverCardContent, HoverCardOpenChangeEvent, Functions and values, Types). [F11](#f11) |
| On this page | differs | shadcn 9 entries: Installation, Usage, Composition, Trigger Delays, Positioning, Basic, Sides, RTL, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/field / /docs/components/base/input (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 11 (incl. Copy Page, each example and install tab). RemixCN 5 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Input

[shadcn](https://ui.shadcn.com/docs/components/base/input) · RemixCN `/remixcn/docs/components/input/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/input.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Input. shadcn has none. [F12](#f12) |
| Title | same | "Input" |
| Description | differs | shadcn: "A text input component for forms and user data entry with built-in styling and accessibility features." — RemixCN: "A native input for text, email, numbers, dates, times, files and colors, with literal ARIA states." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 14: Basic, Field, Field Group, Disabled, Invalid, File, Inline, Grid, Required, Badge, Input Group, Button Group, Form, RTL. RemixCN 11: Basic, Invalid, With label, With description, Disabled, Read only, Types, With datalist, With button, With native select, Form. Same name: 4; only upstream: Field, Field Group, File, Inline, Grid, Required, Badge, Input Group, Button Group, RTL. [F2](#f2) |
| API reference | RemixCN only | shadcn: none. RemixCN: 2 generated tables (Input, Types). [F11](#f11) |
| On this page | differs | shadcn 16 entries: Installation, Usage, Basic, Field, Field Group, Disabled, Invalid, File, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/hover-card / /docs/components/base/input-group (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 19 (incl. Copy Page, each example and install tab). RemixCN 13 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Input Group

[shadcn](https://ui.shadcn.com/docs/components/base/input-group) · RemixCN `/remixcn/docs/components/input-group/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/input-group.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Input Group. shadcn has none. [F12](#f12) |
| Title | same | "Input Group" |
| Description | differs | shadcn: "Add addons, buttons, and helper content to inputs." — RemixCN: "One box around a native input or textarea with addons, text and buttons, which draws its focus ring and invalid state." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 10: Align, Icon, Text, Button, Kbd, Dropdown, Spinner, Textarea, Custom Input, RTL. RemixCN 11: Basic, With addons, With buttons, Copy link, With kbd, In card, Textareas, In button group, Search form, Counter, Custom control. Same name: 3; only upstream: Align, Icon, Text, Dropdown, Spinner, Custom Input, RTL. [F2](#f2) |
| API reference | differs | shadcn: InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupTextarea. RemixCN: 7 generated tables (InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupInput, InputGroupTextarea, …). [F11](#f11) |
| On this page | differs | shadcn 23 entries: Installation, Usage, Composition, Align, inline-start, inline-end, block-start, block-end, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/input / /docs/components/base/input-otp (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 27 (incl. Copy Page, each example and install tab). RemixCN 15 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Input OTP

[shadcn](https://ui.shadcn.com/docs/components/base/input-otp) · RemixCN `/remixcn/docs/components/input-otp/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/input-otp.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Input OTP. shadcn has none. [F12](#f12) |
| Title | same | "Input OTP" |
| Description | differs | shadcn: "Accessible one-time password component with copy-paste functionality." — RemixCN: "A one-time code in one native text input, drawn as slots, groups and separators, with pattern filtering, paste and masking." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 9: Pattern, Separator, Disabled, Controlled, Invalid, Four Digits, Alphanumeric, Form, RTL. RemixCN 10: Simple, Digits only, With separator, Alphanumeric, Disabled, Four digits, Masked, Invalid, Controlled, Form. Same name: 7; only upstream: Pattern, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section. RemixCN: 8 generated tables (InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator, InputOTPChangeEvent, InputOTPCompleteEvent, …). [F11](#f11) |
| On this page | differs | shadcn 14 entries: About, Installation, Usage, Composition, Pattern, Separator, Disabled, Controlled, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/input-group / /docs/components/base/item (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 16 (incl. Copy Page, each example and install tab). RemixCN 12 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Item

[shadcn](https://ui.shadcn.com/docs/components/base/item) · RemixCN `/remixcn/docs/components/item/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/item.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Item. shadcn has none. [F12](#f12) |
| Title | same | "Item" |
| Description | differs | shadcn: "A versatile component for displaying content with media, title, description, and actions." — RemixCN: "A row with media, a title, a description and actions, in groups that are lists, and itemVariants() for links." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 10: Variant, Size, Icon, Avatar, Image, Group, Header, Link, Dropdown, RTL. RemixCN 5: Variants and sizes, With media, Group of links, Group with actions, With header and footer. Same name: 0; only upstream: Variant, Size, Icon, Avatar, Image, Group, Header, Link, Dropdown, RTL. [F2](#f2) |
| API reference | differs | shadcn: Item, ItemGroup, ItemSeparator, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemActions, ItemHeader, ItemFooter. RemixCN: 12 generated tables (ItemGroup, ItemSeparator, Item, ItemMedia, ItemContent, ItemTitle, …). [F11](#f11) |
| On this page | differs | shadcn 25 entries: Installation, Usage, Composition, Item vs Field, Variant, Size, Icon, Avatar, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/input-otp / /docs/components/base/kbd (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 27 (incl. Copy Page, each example and install tab). RemixCN 7 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Kbd

[shadcn](https://ui.shadcn.com/docs/components/base/kbd) · RemixCN `/remixcn/docs/components/kbd/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/kbd.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Kbd. shadcn has none. [F12](#f12) |
| Title | same | "Kbd" |
| Description | differs | shadcn: "Used to display textual user input from keyboard." — RemixCN: "Native kbd elements for single keys and key combinations." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 5: Group, Button, Tooltip, Input Group, RTL. RemixCN 5: Basic, Combinations, With icons, In controls, With samp. Same name: 0; only upstream: Group, Button, Tooltip, Input Group, RTL. [F2](#f2) |
| API reference | differs | shadcn: Kbd, KbdGroup. RemixCN: 2 generated tables (Kbd, KbdGroup). [F11](#f11) |
| On this page | differs | shadcn 11 entries: Installation, Usage, Composition, Group, Button, Tooltip, Input Group, RTL, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/item / /docs/components/base/label (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 13 (incl. Copy Page, each example and install tab). RemixCN 7 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Label

[shadcn](https://ui.shadcn.com/docs/components/base/label) · RemixCN `/remixcn/docs/components/label/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/label.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Label. shadcn has none. [F12](#f12) |
| Title | same | "Label" |
| Description | differs | shadcn: "Renders an accessible label associated with controls." — RemixCN: "A native label that names its control and dims with a disabled one." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 2: Label in Field, RTL. RemixCN 4: With checkbox, With input, Disabled, With textarea. Same name: 0; only upstream: Label in Field, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 1 generated tables (Label). [F11](#f11) |
| On this page | differs | shadcn 5 entries: Installation, Usage, Label in Field, RTL, API Reference. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/kbd / /docs/components/base/marker (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 8 (incl. Copy Page, each example and install tab). RemixCN 6 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 14px/22.75px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Menubar

[shadcn](https://ui.shadcn.com/docs/components/base/menubar) · RemixCN `/remixcn/docs/components/menubar/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/menubar.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Menubar. shadcn has none. [F12](#f12) |
| Title | same | "Menubar" |
| Description | differs | shadcn: "A visually persistent menu common in desktop applications that provides quick access to a consistent set of commands." — RemixCN: "A row of menu buttons, as at the top of a desktop app: the arrow keys move between them and from menu to menu, and once one is open the poin" |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 5: Checkbox, Radio, Submenu, With Icons, RTL. RemixCN 4: Basic, Sides, Vertical, Controlled. Same name: 0; only upstream: Checkbox, Radio, Submenu, With Icons, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 5 generated tables (Menubar, MenubarMenu, MenubarTrigger, From Dropdown Menu, Types). [F11](#f11) |
| On this page | differs | shadcn 9 entries: Installation, Usage, Composition, Checkbox, Radio, Submenu, With Icons, RTL, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/marker / /docs/components/base/message (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 11 (incl. Copy Page, each example and install tab). RemixCN 7 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Native Select

[shadcn](https://ui.shadcn.com/docs/components/base/native-select) · RemixCN `/remixcn/docs/components/native-select/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/native-select.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Native Select. shadcn has none. [F12](#f12) |
| Title | same | "Native Select" |
| Description | differs | shadcn: "A styled native HTML select element with consistent design system integration." — RemixCN: "A native select with a chevron, two sizes, option groups, and default or controlled values in the server HTML." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 4: Groups, Disabled, Invalid, RTL. RemixCN 7: Basic, With groups, Sizes, With field, Disabled, Invalid, Controlled. Same name: 3; only upstream: RTL. [F2](#f2) |
| API reference | differs | shadcn: NativeSelect, NativeSelectOption, NativeSelectOptGroup. RemixCN: 4 generated tables (NativeSelect, NativeSelectOption, NativeSelectOptGroup, Types). [F11](#f11) |
| On this page | differs | shadcn 14 entries: Installation, Usage, Composition, Simple, With groups, Groups, Disabled, Invalid, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/message-scroller / /docs/components/base/navigation-menu (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 13 (incl. Copy Page, each example and install tab). RemixCN 9 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Navigation Menu

[shadcn](https://ui.shadcn.com/docs/components/base/navigation-menu) · RemixCN `/remixcn/docs/components/navigation-menu/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/navigation-menu.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Navigation Menu. shadcn has none. [F12](#f12) |
| Title | same | "Navigation Menu" |
| Description | differs | shadcn: "A collection of links for navigating websites." — RemixCN: "A site's main links in a nav landmark: buttons show panels of links on hover, a click or Enter, the arrow keys move between them, and the cu" |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 1: RTL. RemixCN 3: Basic, With indicator, Vertical. Same name: 0; only upstream: RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 11 generated tables (NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuPositioner, …). [F11](#f11) |
| On this page | differs | shadcn 6 entries: Installation, Usage, Composition, Link Component, RTL, API Reference. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/native-select / /docs/components/base/pagination (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 8 (incl. Copy Page, each example and install tab). RemixCN 5 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Pagination

[shadcn](https://ui.shadcn.com/docs/components/base/pagination) · RemixCN `/remixcn/docs/components/pagination/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/pagination.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Pagination. shadcn has none. [F12](#f12) |
| Title | same | "Pagination" |
| Description | differs | shadcn: "Pagination with page navigation, next and previous links." — RemixCN: "Native page links with the current page, Previous and Next, an ellipsis, and turned-off boundary links. No JavaScript needed." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 3: Simple, Icons Only, RTL. RemixCN 3: Basic, Simple, With rows. Same name: 1; only upstream: Icons Only, RTL. [F2](#f2) |
| API reference | RemixCN only | shadcn: none. RemixCN: 7 generated tables (Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext, …). [F11](#f11) |
| On this page | differs | shadcn 9 entries: Installation, Usage, Composition, Simple, Icons Only, Next.js, RTL, Changelog, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/navigation-menu / /docs/components/base/popover (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 12 (incl. Copy Page, each example and install tab). RemixCN 5 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Popover

[shadcn](https://ui.shadcn.com/docs/components/base/popover) · RemixCN `/remixcn/docs/components/popover/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/popover.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Popover. shadcn has none. [F12](#f12) |
| Title | same | "Popover" |
| Description | differs | shadcn: "Displays rich content in a portal, triggered by a button." — RemixCN: "A dialog beside its trigger in a native popover: placement, collision avoidance, focus in and back, Escape and outside presses, nesting and " |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 4: Basic, Align, With Form, RTL. RemixCN 7: Basic, Sides, Alignments, With form, Controlled, Nested, Modal. Same name: 2; only upstream: Align, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 10 generated tables (Popover, PopoverTrigger, PopoverContent, PopoverHeader, PopoverTitle, PopoverDescription, …). [F11](#f11) |
| On this page | differs | shadcn 8 entries: Installation, Usage, Composition, Basic, Align, With Form, RTL, API Reference. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/pagination / /docs/components/base/progress (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 10 (incl. Copy Page, each example and install tab). RemixCN 9 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Progress

[shadcn](https://ui.shadcn.com/docs/components/base/progress) · RemixCN `/remixcn/docs/components/progress/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/progress.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Progress. shadcn has none. [F12](#f12) |
| Title | same | "Progress" |
| Description | differs | shadcn: "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar." — RemixCN: "A progress bar with a label and a formatted value, determinate or indeterminate." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 3: Label, Controlled, RTL. RemixCN 6: Values, With label, Indeterminate, Formatted, Controlled, File list. Same name: 2; only upstream: RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 6 generated tables (Progress, ProgressTrack, ProgressIndicator, ProgressLabel, ProgressValue, Types). [F11](#f11) |
| On this page | differs | shadcn 8 entries: Installation, Usage, Composition, With label and value, Label, Controlled, RTL, API Reference. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/popover / /docs/components/base/questionnaire (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 10 (incl. Copy Page, each example and install tab). RemixCN 8 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Radio Group

[shadcn](https://ui.shadcn.com/docs/components/base/radio-group) · RemixCN `/remixcn/docs/components/radio-group/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/radio-group.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Radio Group. shadcn has none. [F12](#f12) |
| Title | same | "Radio Group" |
| Description | differs | shadcn: "A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time." — RemixCN: "A group of native radios with one name, so the browser moves the selection with the arrow keys." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 6: Description, Choice Card, Fieldset, Disabled, Invalid, RTL. RemixCN 7: Basic, With descriptions, With fieldset, Grid, Disabled, Invalid, Controlled. Same name: 4; only upstream: Choice Card, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 2 generated tables (RadioGroup, RadioGroupItem). [F11](#f11) |
| On this page | differs | shadcn 10 entries: Installation, Usage, Composition, Description, Choice Card, Fieldset, Disabled, Invalid, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/questionnaire / /docs/components/base/resizable (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 12 (incl. Copy Page, each example and install tab). RemixCN 9 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Select

[shadcn](https://ui.shadcn.com/docs/components/base/select) · RemixCN `/remixcn/docs/components/select/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/select.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Select. shadcn has none. [F12](#f12) |
| Title | same | "Select" |
| Description | differs | shadcn: "Displays a list of options for the user to pick from—triggered by a button." — RemixCN: "A button that opens a list of items over or beside it, with groups, keys, typing, single and multiple values, and a native select that holds" |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 6: Align Item With Trigger, Groups, Scrollable, Disabled, Invalid, RTL. RemixCN 18: Basic, Sides, With icons, With groups, Large list, Multiple, Sizes, Plan, With button, Item aligned, With field, Invalid, Inline, Disabled, In dialog, Controlled, Form, Right to left. Same name: 4; only upstream: Align Item With Trigger, Scrollable. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 11 generated tables (Select, SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectLabel, …). [F11](#f11) |
| On this page | differs | shadcn 10 entries: Installation, Usage, Composition, Align Item With Trigger, Groups, Scrollable, Disabled, Invalid, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/scroll-area / /docs/components/base/separator (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 13 (incl. Copy Page, each example and install tab). RemixCN 20 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Separator

[shadcn](https://ui.shadcn.com/docs/components/base/separator) · RemixCN `/remixcn/docs/components/separator/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/separator.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Separator. shadcn has none. [F12](#f12) |
| Title | same | "Separator" |
| Description | differs | shadcn: "Visually or semantically separates content." — RemixCN: "A horizontal or vertical line, meaningful or decorative." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 4: Vertical, Menu, List, RTL. RemixCN 4: Horizontal, Vertical, Vertical menu, In list. Same name: 1; only upstream: Menu, List, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 2 generated tables (Separator, Types). [F11](#f11) |
| On this page | differs | shadcn 7 entries: Installation, Usage, Vertical, Menu, List, RTL, API Reference. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/select / /docs/components/base/sheet (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 9 (incl. Copy Page, each example and install tab). RemixCN 6 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Sheet

[shadcn](https://ui.shadcn.com/docs/components/base/sheet) · RemixCN `/remixcn/docs/components/sheet/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/sheet.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Sheet. shadcn has none. [F12](#f12) |
| Title | same | "Sheet" |
| Description | differs | shadcn: "Extends the Dialog component to display content that complements the main content of the screen." — RemixCN: "A Dialog that slides in from the top, right, bottom or left edge of the screen." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 3: Side, No Close Button, RTL. RemixCN 4: With form, No close button, Sides, Long content. Same name: 2; only upstream: RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 9 generated tables (Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, …). [F11](#f11) |
| On this page | differs | shadcn 7 entries: Installation, Usage, Composition, Side, No Close Button, RTL, API Reference. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/separator / /docs/components/base/sidebar (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 9 (incl. Copy Page, each example and install tab). RemixCN 6 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Skeleton

[shadcn](https://ui.shadcn.com/docs/components/base/skeleton) · RemixCN `/remixcn/docs/components/skeleton/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/skeleton.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Skeleton. shadcn has none. [F12](#f12) |
| Title | same | "Skeleton" |
| Description | differs | shadcn: "Use to show a placeholder while content is loading." — RemixCN: "A placeholder shape that pulses while content loads, hidden from assistive technology." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 6: Avatar, Card, Text, Form, Table, RTL. RemixCN 6: Avatar, Card, Text, Form, Table, Reload. Same name: 5; only upstream: RTL. [F2](#f2) |
| API reference | RemixCN only | shadcn: none. RemixCN: 1 generated tables (Skeleton). [F11](#f11) |
| On this page | differs | shadcn 8 entries: Installation, Usage, Avatar, Card, Text, Form, Table, RTL. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/sidebar / /docs/components/base/slider (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 11 (incl. Copy Page, each example and install tab). RemixCN 8 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Slider

[shadcn](https://ui.shadcn.com/docs/components/base/slider) · RemixCN `/remixcn/docs/components/slider/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/slider.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Slider. shadcn has none. [F12](#f12) |
| Title | same | "Slider" |
| Description | differs | shadcn: "An input where the user selects a value from within a given range." — RemixCN: "One or more native range-input thumbs on a shared track: horizontal or vertical, right-to-left, keyboard and pointer, one form value per thu" |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 6: Range, Multiple Thumbs, Vertical, Controlled, Disabled, RTL. RemixCN 8: Basic, Range, Multiple, Vertical, Disabled, Right to left, Controlled, Price form. Same name: 5; only upstream: Multiple Thumbs. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 6 generated tables (SliderRoot, Slider, SliderChangeEvent, SliderCommitEvent, Functions and values, Types). [F11](#f11) |
| On this page | differs | shadcn 9 entries: Installation, Usage, Range, Multiple Thumbs, Vertical, Controlled, Disabled, RTL, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/skeleton / /docs/components/base/spinner (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 11 (incl. Copy Page, each example and install tab). RemixCN 10 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Spinner

[shadcn](https://ui.shadcn.com/docs/components/base/spinner) · RemixCN `/remixcn/docs/components/spinner/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/spinner.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Spinner. shadcn has none. [F12](#f12) |
| Title | same | "Spinner" |
| Description | differs | shadcn: "An indicator that can be used to show a loading state." — RemixCN: "A turning ring with a status name, or decorative next to text that says what is pending." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 7: Customization, Size, Button, Badge, Input Group, Empty, RTL. RemixCN 4: Sizes, In buttons, In badges, In field. Same name: 1; only upstream: Customization, Button, Badge, Input Group, Empty, RTL. [F2](#f2) |
| API reference | RemixCN only | shadcn: none. RemixCN: 1 generated tables (Spinner). [F11](#f11) |
| On this page | differs | shadcn 9 entries: Installation, Usage, Customization, Size, Button, Badge, Input Group, Empty, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/slider / /docs/components/base/switch (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 13 (incl. Copy Page, each example and install tab). RemixCN 6 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Switch

[shadcn](https://ui.shadcn.com/docs/components/base/switch) · RemixCN `/remixcn/docs/components/switch/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/switch.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Switch. shadcn has none. [F12](#f12) |
| Title | same | "Switch" |
| Description | differs | shadcn: "A control that allows the user to toggle between checked and not checked." — RemixCN: "A native checkbox with the switch role, drawn as a track and a thumb in two sizes." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 6: Description, Choice Card, Disabled, Invalid, Size, RTL. RemixCN 6: Basic, With description, With label, Disabled, Sizes, Controlled. Same name: 3; only upstream: Choice Card, Invalid, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 2 generated tables (Switch, Types). [F11](#f11) |
| On this page | differs | shadcn 9 entries: Installation, Usage, Description, Choice Card, Disabled, Invalid, Size, RTL, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/spinner / /docs/components/base/table (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 11 (incl. Copy Page, each example and install tab). RemixCN 8 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Tabs

[shadcn](https://ui.shadcn.com/docs/components/base/tabs) · RemixCN `/remixcn/docs/components/tabs/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/tabs.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Tabs. shadcn has none. [F12](#f12) |
| Title | same | "Tabs" |
| Description | differs | shadcn: "A set of layered sections of content—known as tab panels—that are displayed one at a time." — RemixCN: "A tab list with one tab stop and arrow-key navigation, manual or automatic activation, default and line variants, in rows or columns." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 5: Line, Vertical, Disabled, Icons, RTL. RemixCN 12: Basic, Line, Variants alignment, Disabled, With icons, Icon only, Multiple, With content, Line with content, Vertical, Automatic, With input and button. Same name: 4; only upstream: RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 7 generated tables (Tabs, TabsList, TabsTrigger, TabsContent, TabsChangeEvent, Functions and values, …). [F11](#f11) |
| On this page | differs | shadcn 9 entries: Installation, Usage, Composition, Line, Vertical, Disabled, Icons, RTL, …. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/table / /docs/components/base/textarea (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 11 (incl. Copy Page, each example and install tab). RemixCN 14 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Textarea

[shadcn](https://ui.shadcn.com/docs/components/base/textarea) · RemixCN `/remixcn/docs/components/textarea/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/textarea.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Textarea. shadcn has none. [F12](#f12) |
| Title | same | "Textarea" |
| Description | differs | shadcn: "Displays a form textarea or a component that looks like a textarea." — RemixCN: "A native textarea that grows with its text where the browser supports it." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 5: Field, Disabled, Invalid, Button, RTL. RemixCN 5: Basic, Invalid, With label, With description, Disabled. Same name: 2; only upstream: Field, Button, RTL. [F2](#f2) |
| API reference | RemixCN only | shadcn: none. RemixCN: 1 generated tables (Textarea). [F11](#f11) |
| On this page | differs | shadcn 7 entries: Installation, Usage, Field, Disabled, Invalid, Button, RTL. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/tabs / /docs/components/base/toast (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 10 (incl. Copy Page, each example and install tab). RemixCN 7 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Toggle

[shadcn](https://ui.shadcn.com/docs/components/base/toggle) · RemixCN `/remixcn/docs/components/toggle/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/toggle.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Toggle. shadcn has none. [F12](#f12) |
| Title | same | "Toggle" |
| Description | differs | shadcn: "A two-state button that can be either on or off." — RemixCN: "A native button that turns on and off, with a literal aria-pressed, in two variants and three sizes." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 5: Outline, With Text, Size, Disabled, RTL. RemixCN 6: Basic, Outline, Sizes, Disabled, With icon, Formatting. Same name: 3; only upstream: With Text, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 4 generated tables (Toggle, ToggleChangeEvent, Functions and values, Types). [F11](#f11) |
| On this page | differs | shadcn 8 entries: Installation, Usage, Outline, With Text, Size, Disabled, RTL, API Reference. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/toast / /docs/components/base/toggle-group (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 10 (incl. Copy Page, each example and install tab). RemixCN 8 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Toggle Group

[shadcn](https://ui.shadcn.com/docs/components/base/toggle-group) · RemixCN `/remixcn/docs/components/toggle-group/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/toggle-group.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Toggle Group. shadcn has none. [F12](#f12) |
| Title | same | "Toggle Group" |
| Description | differs | shadcn: "A set of two-state buttons that can be toggled on or off." — RemixCN: "Toggles with one value in single or multiple mode, as one tab stop with arrow-key focus, horizontal or vertical." |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 7: Outline, Size, Spacing, Vertical, Disabled, Custom, RTL. RemixCN 7: Basic, Outline, Sizes, Joined, Vertical, Disabled, Filter. Same name: 4; only upstream: Spacing, Custom, RTL. [F2](#f2) |
| API reference | differs | shadcn: 2026-05-17 Default Spacing, links to Base UI's API reference. RemixCN: 5 generated tables (ToggleGroup, ToggleGroupItem, ToggleGroupChangeEvent, Functions and values, Types). [F11](#f11) |
| On this page | differs | shadcn 13 entries: Installation, Usage, Composition, Outline, Size, Spacing, Vertical, Disabled, …. RemixCN 8: Installation, Usage, Examples, API reference, Keyboard and focus, Forms, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/toggle / /docs/components/base/tooltip (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 13 (incl. Copy Page, each example and install tab). RemixCN 9 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 15px/26.25px vs 16px/28px; content 640px vs 704px. [F7](#f7) |

### Tooltip

[shadcn](https://ui.shadcn.com/docs/components/base/tooltip) · RemixCN `/remixcn/docs/components/tooltip/` ([source](https://github.com/janhesters/remixcn/blob/4f06b0ddc66296ad2973a8458095991f18f5ab52/apps/docs/app/content/components/tooltip.tsx))

| Area | Result | What differs |
| --- | --- | --- |
| Header and top nav | differs | Shared: [F4](#f4) |
| Sidebar groups and order (desktop) | differs | Shared: [F4](#f4) |
| Sidebar (mobile) | differs | Shared: [F4](#f4), [F6](#f6) |
| Breadcrumbs | RemixCN only | RemixCN: Docs › Components › Tooltip. shadcn has none. [F12](#f12) |
| Title | same | "Tooltip" |
| Description | differs | shadcn: "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it." — RemixCN: "A short description of its trigger on hover and keyboard focus, with an arrow, shared delays and Escape. The trigger is described before any" |
| Preview/Code | missing | shadcn opens with a live preview and its code behind View Code; RemixCN has no top preview. [F1](#f1) |
| Installation CLI and Manual | differs | shadcn: Command/Manual tabs, pnpm/npm/yarn/bun. RemixCN: one `npx remixcn add` block and a file list. [F3](#f3) |
| Usage | same | Both have a Usage section with a copyable snippet. |
| Examples and order | differs | shadcn 4: Side, With Keyboard Shortcut, Disabled Button, RTL. RemixCN 9: Basic, Sides, With icon, Long content, Disabled, With keyboard, On link, Formatted, Toolbar. Same name: 1; only upstream: With Keyboard Shortcut, Disabled Button, RTL. [F2](#f2) |
| API reference | differs | shadcn: a short section, links to Base UI's API reference. RemixCN: 7 generated tables (TooltipProvider, Tooltip, TooltipTrigger, TooltipContent, TooltipOpenChangeEvent, Functions and values, …). [F11](#f11) |
| On this page | differs | shadcn 8 entries: Installation, Usage, Composition, Side, With Keyboard Shortcut, Disabled Button, RTL, API Reference. RemixCN 7: Installation, Usage, Examples, API reference, Keyboard and focus, Without JavaScript, Source and credits. RemixCN lists only H2s, so examples don't appear; no scroll highlight. [F2](#f2) |
| Previous and next links | missing | shadcn: /docs/components/base/toggle-group / /docs/components/base/trace (top arrows and bottom links). RemixCN: none. [F5](#f5) |
| Copy buttons | differs | shadcn 11 (incl. Copy Page, each example and install tab). RemixCN 11 (install, usage, each example source). [F9](#f9) |
| Search with Cmd+K | differs | Both open search with Cmd+K and Ctrl+K. [F8](#f8) |
| Theme switching | differs | [F10](#f10) |
| Spacing and typography | differs | H1 30px/36px vs 30px/36px; body 16px/24px vs 16px/28px; content 640px vs 704px. [F7](#f7) |


## Raw evidence

- [`data/inventory.json`](data/inventory.json): every upstream route with its category, counterpart and note.
- [`data/extract.json`](data/extract.json): what the script read from each compared page on both sites, after scripts ran. It still holds the retired Typography pair, which the report leaves out.
- [`data/prejs.json`](data/prejs.json) and [`data/prejs-controls.json`](data/prejs-controls.json): landmarks and headings before and after JavaScript, and the controls scripts change.
- [`data/missing-checks.json`](data/missing-checks.json): the route, build, navigation, catalog and PR #168 checks behind each missing row.
- [`data/interact.json`](data/interact.json): results of the controls exercised.
- [`data/capture-log.json`](data/capture-log.json): each screenshot's URL, status, theme, fonts, stylesheets, width and scroll position.
- [`scripts/`](scripts/): the scratch scripts that produced them, run against a `bun run preview:site` server on port 4741. `<remixcn checkout>` stands for a checkout of main at the audited commit.

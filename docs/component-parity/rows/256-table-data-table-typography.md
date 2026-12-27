# Parity rows: Table, Data Table and Typography (#256)

The evidence behind batch [#256](https://github.com/janhesters/remixcn/issues/256)'s checklist rows, which are in [`256.json`](256.json). `bun run parity --table` prints them with the whole checklist.

## How it was compared

- **Reference:** the live shadcn site, Base UI pages: [Table](https://ui.shadcn.com/docs/components/base/table) and [Data Table](https://ui.shadcn.com/docs/components/base/data-table). [Typography](https://ui.shadcn.com/docs/components/base/typography) answers 307 to `/docs/components/typography`, which answers 308 to [Typeset](https://ui.shadcn.com/docs/typeset), so no Base UI Typography page renders any more. Typeset is a prose system for Markdown with no live examples (its comparable section is [Responsive Table](https://ui.shadcn.com/docs/typeset#responsive-table)). The examples the retired page showed still render alone at `https://ui.shadcn.com/view/new-york-v4/typography-<name>`, and their classes match the Base UI examples in `apps/v4/examples/base/typography-*.tsx` on shadcn's main branch. Those pages are the Typography reference. The RTL example renders nowhere.
- **RemixCN before:** the deployed site, https://remixcn.com/, built from main at `784ee3d`.
- **RemixCN after:** this PR's commit [`7ec06ec`](https://github.com/janhesters/remixcn/commit/7ec06ecd4ab7a8983a028857fe89d1c7b4056156), rebased on main `d0574af`, built with `bun run build:site` and served with `bun run preview:site`, the files the Pages workflow publishes. The commit after it changes only the batch's rows, which the site doesn't render. Every RemixCN measurement, state and interaction matches the earlier capture on `2b09bdd`; on shadcn's side, its live Columns menu now measures 175×92 where it measured 172×90.
- **Capture:** 3 December 2026 (the before pairs on 2 December), headless Chromium 156.0.8078.4, reduced motion, desktop 1280×800 and mobile 390×844, light and dark (each site's own theme setting and the color scheme), fonts loaded, each preview scrolled into view.
- **Evidence:** the review-only branch [`review/256-parity`](https://github.com/janhesters/remixcn/tree/a8e6834bfb20b760c642e2ce1057d4b3b45e7254), so shadcn's screens stay out of main: side-by-side pairs of every example before and after, the measured styles, structure, ARIA and Tab order of each pair, the scripted interactions, the open menus, the narrow tables scrolled to their end, Typography at a matched width, and the scripts that made them.

## Rows

| Component | shadcn | RemixCN | Example map | Screens | Styles and HTML | Scripted | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Table | [base/table](https://ui.shadcn.com/docs/components/base/table) | [table](https://remixcn.com/docs/components/table/) | [Table](#table) | [pairs](https://github.com/janhesters/remixcn/tree/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/measured-after.md#table-demo-lead-light) | [interactions](https://github.com/janhesters/remixcn/blob/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/interact-after.json), [states](https://github.com/janhesters/remixcn/blob/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/states-after.json) | Pending: [#1633](https://github.com/janhesters/remixcn/issues/1633) |
| Data Table | [base/data-table](https://ui.shadcn.com/docs/components/base/data-table) | [data-table](https://remixcn.com/docs/components/data-table/) | [Data Table](#data-table) | [pairs](https://github.com/janhesters/remixcn/tree/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/measured-after.md#data-table-demo-lead-light) | [interactions](https://github.com/janhesters/remixcn/blob/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/interact-after.json), [states](https://github.com/janhesters/remixcn/blob/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/states-after.json) | Pending: [#1633](https://github.com/janhesters/remixcn/issues/1633) |
| Typography | Redirects to [Typeset](https://ui.shadcn.com/docs/typeset); examples at [view/new-york-v4](https://ui.shadcn.com/view/new-york-v4/typography-demo) | [typography](https://remixcn.com/docs/components/typography/) | [Typography](#typography) | [pairs](https://github.com/janhesters/remixcn/tree/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/measured-after.md#typography-demo-lead-upstream-light) | [interactions](https://github.com/janhesters/remixcn/blob/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/interact-after.json) | Differs, for Remix or accessibility |

**Now.** The result above is the current one, after the move to Nova. 3 components compared, 0 identical, 2 pending. **Table** is held back: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). **Data Table** is held back: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). **Typography** has nothing open. [`256.json`](256.json) says what each keeps, and why. The text below is the record of the first comparison. Its *Settled since* lines say what later changes made of it.

At that comparison, no row counted as identical: each still differs in the shared font, weights and grays that [#232](https://github.com/janhesters/remixcn/issues/232) ([PR #260](https://github.com/janhesters/remixcn/pull/260)) changes. This batch finishes on the current base styles; the site-wide sweep in [#410](https://github.com/janhesters/remixcn/issues/410) rechecks these rows once the shared styles land.

## Table

The page shows a lead and three examples, in shadcn's order. RemixCN keeps five more examples from shadcn's `table-example.tsx`, where the page renderer leaves them between the matched ones.

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| `table-demo`, the lead | `TableDemo`, the lead | Fixed | It now shows the footer with the total. Rows are 37px, as shadcn's, where they were 40px: a row header (`th scope="row"`) took the header row's height. "Credit Card" and "Bank Transfer" are capitalized as shadcn's. |
| `table-footer` | `TableWithFooter` | Fixed | Three invoices and their total, where it showed all seven. |
| `table-actions` | `TableWithActions` | Same behavior; differs for accessibility | The same three products, menu items, width (128px), placement (its end on the button's end, 4px below), focus on open, Escape and focus return, and keyboard open onto Edit, then ArrowDown onto Duplicate ([open menu](https://github.com/janhesters/remixcn/tree/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/states-after)). Each menu button is named "Actions for <product>" where shadcn's say "Open menu". Edit is off for the archived USB-C hub. A status line says what each action did. |
| `table-rtl` | `TableRtl` | Fixed; differs for direction | Seven invoices in shadcn's Arabic with the total, where it showed three in other words. Amounts align to the logical end, the left in right-to-left text, where shadcn's examples write `text-right`, as the direction rules in AGENTS.md ask. shadcn's preview adds a language picker; RemixCN's page renderer has none. Arabic words run wide, so the table may scroll in a narrow container: like the other examples, it sits in a region its caption names, with a tab stop. shadcn's container has no name; in the Chromium capture it is a tab stop only because it scrolls. `test/table-rtl.test.e2e.ts` shows that Tab reaches it and the arrow keys scroll it to the clipped Amount column. |
| "Data Table" section, text and a link | A link to Data Table in Usage | Differs | Same link, placed by the page template. |
| — | `TableSimple`, `TableWithBadges`, `TableWithSelect`, `TableWithInput`, `TableScrolling` | RemixCN only | From shadcn's `table-example.tsx`, not on its docs page. |

At 390px, shadcn's preview leaves the table 260px and RemixCN's 308px, so shadcn's demo hides Amount until it scrolls 73px, and RemixCN's needs 4px. Scrolled to its end, each shows Amount whole. The Arabic table scrolls 57px on shadcn and fits RemixCN's preview ([scrolled](https://github.com/janhesters/remixcn/tree/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/states-after)).

*Settled since:* [#1514](https://github.com/janhesters/remixcn/issues/1514) gave the examples shadcn's product names, [#1482](https://github.com/janhesters/remixcn/issues/1482) gave the previews shadcn's padding, and the row menu's dots are Lucide's.

Still different, owned elsewhere:

- **Type and color** (#232): shadcn's docs render Geist at 500 for headers and the first column, and black text; RemixCN's system font has no 500 weight here, and its foreground is `--foreground`.
- **Ellipsis icon** (#232): both are 16px with a 2px stroke, but RemixCN's dots are smaller than Lucide's.
- **Preview padding** (the page renderer): shadcn's preview pads its example by 40px, RemixCN's by 24px, so tables are 32px wider.
- **Product names** in With Actions keep RemixCN's capitalization ("Wireless mouse"), since `test/table.test.e2e.ts`, which #177 holds, names them.
- **Accessibility, kept:** tables that may scroll are named regions with a tab stop, and the invoice numbers are row headers. The totals add up ($2,250.00 and $750.00), where shadcn prints $2,500.00 under each list.

## Data Table

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| `data-table-demo`, the lead | `DataTableDemo`, the lead | Fixed in part | The status is plain text, where it was a badge. The Email sort button shows an up-and-down arrow until it sorts. The Columns and row-action menus are 11rem wide (176px), as shadcn's `w-44`, with their end on their button's end, 4px below it. Filter, sort (Email, twice), select, Columns (toggle stays open, Escape returns focus), summary text, and each menu's focus by pointer and keyboard behave the same ([open menus](https://github.com/janhesters/remixcn/tree/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/states-after)). |
| `data-table-rtl` | `DataTableRtl` | Fixed in part | It now has the Columns menu, plain-text status, and each of the five rows' actions in shadcn's Arabic words. The row menu is 10rem wide (160px) and the Columns menu 128px, as shadcn's RTL example, and both open 4px under their button, lined up with its left side. Each row's button is 24px, as shadcn's `icon-xs`, in English too. Keyboard open lands on نسخ معرف الدفع, ArrowDown moves on, and Escape returns focus, as shadcn's. |
| — | `DataTableControlled`, `DataTableServer`, `DataTableStates` | RemixCN only | Controlled state, server results, and the loading, error and empty states. |

At 390px both tables scroll: shadcn's demo 116px and RemixCN's 122px, the Arabic one 135px and 117px to the left. Scrolled to its end, each shows Amount whole and the first row's menu button inside the table, which was outside it before ([scrolled](https://github.com/janhesters/remixcn/tree/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/states-after)).

*Settled since:* [#1514](https://github.com/janhesters/remixcn/issues/1514) gave the filter, the Columns button, the spacing and the footer shadcn's Nova look, and hides the rows per page while there's one page. [#1488](https://github.com/janhesters/remixcn/issues/1488) matched the menus, and [#1625](https://github.com/janhesters/remixcn/issues/1625) the lead's height. Previous and Next stay real links.

Still different:

- **Remix:** Previous and Next are links to `?page=N`, so pages work before the script runs, and they show the page count and the rows per page; shadcn's are two small outline buttons. Amount also sorts. `test/table.test.e2e.ts`, which #177 holds, checks the page size, page text, arrows and the Amount sort, so the footer stays until that file is free.
- **Remix:** the RTL digits are Latin (`ar-u-nu-latn`), since Node and WebKit disagree on Arabic's default digits and hydration needs the server's.
- **Accessibility:** each Arabic row button is named إجراءات and its payment's email, where shadcn's all say فتح القائمة (Open menu).
- **Shared** (#232): menu items are 12px text with 6px by 8px padding and 4px corners, and menus have 6px corners and a 1px border; shadcn's are 14px, 4px by 6px, 8px and 10px, with a ring. Behavior and placement are the same.
- **Shared** (#232): the filter is 36px tall, where shadcn's is 32px, and the Columns button is 93px wide, where shadcn's is 104px in Geist; checkbox borders, type and grays.
- **Accessibility, kept:** the table is named by a hidden caption in a named, scrollable region; sorting sets `aria-sort`; row actions are named by the payment's email.

## Typography

| shadcn (retired page) | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| `typography-demo`, the lead | `TypographyDemo`, the lead | Fixed | The page now leads with the demo, as the retired page did, where it led with H1 and put the demo last. The article uses shadcn's text and sequence: headings, lead, link, quote, list, paragraphs and the table. |
| `typography-h1` | `TypographyH1` | Fixed | Centered, with shadcn's text. |
| `typography-h2`, `-h3`, `-h4`, `-p`, `-blockquote`, `-list`, `-lead`, `-large`, `-small`, `-muted` | Same names | Fixed | shadcn's text. Each list item now has shadcn's 8px top margin, the first one too, where the first had none. Sizes, weights, tracking, other margins and borders were already the same. |
| `typography-table` | `TypographyTable` | Fixed; differs for accessibility | shadcn's two columns and rows, without the visible caption it had. The table and the region that scrolls both carry its name, in the article's language, and the region has a tab stop. |
| `typography-inline-code` | `TypographyInlineCode` | Fixed; differs for Remix | Bare inline code, as shadcn's, where it sat in a sentence. It names `remix/component` instead of shadcn's Radix package. |
| `typography-rtl` | `TypographyRtl` | Fixed | Added: shadcn's Arabic article, right to left. shadcn's page showed it; no public page renders it now, so it has no screenshot pair. |

*Settled since:* [#1510](https://github.com/janhesters/remixcn/issues/1510) gave inline code shadcn's 4px corners, and at one width every style has shadcn's size, spacing and height ([results](../batches/1510/README.md)). The Headings example's title starts at the edge, where shadcn centers it.

Still different: the font and weights (#232), and headings use `text-wrap: balance` everywhere where shadcn sets it on H1 only.

shadcn's reference page fills the window, so the pairs compare text at different widths. At RemixCN's article width, 590px, every block of the demo wraps into the same number of lines on both, but the lead, 4 lines on shadcn and 3 on RemixCN, from the font ([matched widths](https://github.com/janhesters/remixcn/tree/a8e6834bfb20b760c642e2ce1057d4b3b45e7254/states-after)).

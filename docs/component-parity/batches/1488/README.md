# Batch #1488: menus, Accordion and Tabs beside Nova

[#1488](https://github.com/janhesters/remixcn/issues/1488) settles rows 17, 32, 75, 76 and 77 of the [earlier decisions](../../prior-decisions.md#decisions), its parts of rows 12, 15, 31 and 35, and where a held touch and Shift+F10 open a context menu. [`accordion.md`](../../accordion.md#nova-comparison), [`tabs.md`](../../tabs.md#nova-comparison), [`menubar.md`](../../menubar.md#nova-comparison), [`dropdown-menu.md`](../../dropdown-menu.md#nova-comparison) and [`context-menu.md`](../../context-menu.md#nova-comparison) have the results, and [`evidence/menus/1488/`](../../evidence/menus/1488/) the measurements and pictures of all five.

- [`menus.ts`](menus.ts) drives the five components on shadcn's live pages, which draw Nova, and in two RemixCN builds, before and after. It tabs and steps through disabled items and tries to use them, chooses a radio item, closes a submenu under a resting pointer, switches Menubar's menus, presses the edges of a tab list, and opens a context menu with a right click, a held touch and Shift+F10. It uses the mouse at 1280×800 and touch at 390×844. It measures the sizes, spacing, borders and colors in light and dark, and pictures each component on all three sites.
- [`pages.ts`](pages.ts) opens up to five menus on each of the 17 pages those rows list, on the same three sites, and reads each page's tabs. It takes the pages from [`outstanding.json`](../../outstanding.json). shadcn's Sidebar page shows no live preview, so it reads the demo's own page.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4911 node apps/docs/preview.ts <before folder>
PORT=4912 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1488/menus.ts --before http://localhost:4911 --after http://localhost:4912 --before-ref <commit> --after-ref <commit> --out <scratch folder>
node docs/component-parity/batches/1488/pages.ts --before http://localhost:4911 --after http://localhost:4912 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

They reach ui.shadcn.com, so no check lane runs them.

## Changes to the shared records

[#1547](https://github.com/janhesters/remixcn/issues/1547) edits the shared parity records once for all the batches, so this batch leaves them as they are. [`resolved/1488.json`](../../resolved/1488.json) settles the findings `outstanding.json` gives #1488. What the measurements propose:

| Record | ID | Components | Proposed | Evidence | Owner until then |
| --- | --- | --- | --- | --- | --- |
| `prior-decisions.md` | Rows 17, 75, 76, 77 | every component they list | Fixed | [Dropdown Menu](../../dropdown-menu.md#nova-comparison), [Accordion](../../accordion.md#nova-comparison), [Tabs](../../tabs.md#nova-comparison), [Menubar](../../menubar.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | Rows 12, 15, 31, 32, 35 | accordion, tabs, menubar and avatar, breadcrumb, button, button-group, context-menu, data-table, dropdown-menu, input-group, item, menubar, message-scroller, sidebar, table | Fixed for this issue's parts | [Accordion](../../accordion.md#nova-comparison), [Tabs](../../tabs.md#nova-comparison), [Menubar](../../menubar.md#nova-comparison), [every page](../../evidence/menus/1488/pages.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | Row 82 | tabs | Stays Keep. Arrow Right and Left move the focus in a vertical list now, as the row asked to check | [Tabs](../../tabs.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and its `styles/*.json` | `accordion-c6e17`, `-00dbd`, `-be82f`, `-c0179`, `-f57ee` | accordion | Fixed | [Accordion](../../accordion.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and its `styles/*.json` | `accordion-a13f2`, `-99b80` | accordion | Gone: both sites measure 220px and 90px | [Accordion](../../accordion.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and its `styles/*.json` | `accordion-846f3` | accordion | Gone: the chevron is 16px tall, in the trigger's `::after`, which the capture didn't read | [Accordion](../../accordion.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and its `styles/*.json` | `accordion-b776c`, `-68207` | accordion | Open. shadcn's preview is narrower at 390, so its text wraps more. Reassign to the preview's issue | [Accordion](../../accordion.md#nova-comparison) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `style-differences.md` and its `styles/*.json` | `tabs-4219e`, `-3cfe2`, `-b628e`, `-24619`, `-32812`, `-2f5a0`, `-66412`, `-f7d2a`, `-0c81e` | tabs | Fixed | [Tabs](../../tabs.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and its `styles/*.json` | `tabs-afab7`, `-c9330`, `-2f4af`, `-bd9d9` | tabs | Open. The 2px are Card's border. Reassign to Card's issue | [Tabs](../../tabs.md#nova-comparison) | [#1536](https://github.com/janhesters/remixcn/issues/1536) |
| `style-differences.md` and its `styles/*.json` | `menubar-16a3c`, `-8803b`, `-68fd9`, `-b6edc`, `-47bf0`, `-f88d6`, `-627e1`, `-93ade`, `-70dbd`, `-834ad`, `-c4304`, `-2c464`, `-39795` | menubar | Fixed | [Menubar](../../menubar.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and its `styles/*.json` | `menubar-70aa5` | menubar | Fixed: 24px on both sites. shadcn's own changed from 44px | [Menubar](../../menubar.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and its `styles/*.json` | `menubar-317da` | menubar | The rows match. 2px remain, from the menu's border | [Menubar](../../menubar.md#nova-comparison) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| `style-differences.md` and its `styles/*.json` | `dropdown-menu-7af5b`, `-dc674` | dropdown-menu | The trigger's place on the page made the difference. 2px remain, from the menu's border | [Dropdown Menu](../../dropdown-menu.md#nova-comparison) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| `style-differences.md` and its `styles/*.json` | `dropdown-menu-2c464`, `-39795`, `context-menu-2c464`, `-39795` | dropdown-menu, context-menu | Fixed | [Dropdown Menu](../../dropdown-menu.md#nova-comparison), [Context Menu](../../context-menu.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `states.md` | The pointer over Accordion's and Tabs' controls, and Accordion's change at once | accordion, tabs | Drop both rows: fixed | [Accordion](../../accordion.md#nova-comparison), [Tabs](../../tabs.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `popups.md` | The menus' widths, and where a held touch and Shift+F10 open the menu | dropdown-menu, context-menu, menubar | Drop both rows: fixed | [Dropdown Menu](../../dropdown-menu.md#nova-comparison), [Context Menu](../../context-menu.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `outstanding.json` | `1489-context-menu-start` and rows 12, 15, 17, 31, 32, 35, 75, 76, 77 | the ones each lists | Nothing to change. [`resolved/1488.json`](../../resolved/1488.json) settles them | [every page](../../evidence/menus/1488/pages.md) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `rows/*.json` | The rows of Accordion, Tabs, Menubar, Dropdown Menu and Context Menu | accordion, tabs, menubar, dropdown-menu, context-menu | Stay Pending while other issues own open findings. Their summaries can drop what this issue fixed | [Accordion](../../accordion.md#nova-comparison), [Tabs](../../tabs.md#nova-comparison), [Menubar](../../menubar.md#nova-comparison), [Dropdown Menu](../../dropdown-menu.md#nova-comparison), [Context Menu](../../context-menu.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| [`docs/block-parity/sidebar-12.md`](../../../block-parity/sidebar-12.md), [`sidebar-15.md`](../../../block-parity/sidebar-15.md) | The account menu's width | sidebar-12, sidebar-15 | Fixed: 239px, as wide as its row, as shadcn's. It was 224px | [`dropdown-menu.md`](../../dropdown-menu.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |

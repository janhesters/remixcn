# Batch #1488: menus, Accordion and Tabs beside Nova

[#1488](https://github.com/janhesters/remixcn/issues/1488) settles rows 17, 32, 75, 76 and 77 of the [earlier decisions](../../prior-decisions.md#decisions), its parts of rows 12, 15, 31 and 35, and where a held touch and Shift+F10 open a context menu. [`accordion.md`](../../accordion.md#nova-comparison), [`tabs.md`](../../tabs.md#nova-comparison), [`menubar.md`](../../menubar.md#nova-comparison), [`dropdown-menu.md`](../../dropdown-menu.md#nova-comparison) and [`context-menu.md`](../../context-menu.md#nova-comparison) have the results, and [`evidence/menubar/1488/`](../../evidence/menubar/1488/) the measurements and pictures of all five.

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

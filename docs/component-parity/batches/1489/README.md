# Batch #1489: popup placement, padding and motion

[#1489](https://github.com/janhesters/remixcn/issues/1489) settles rows 13, 30, 80 and 146 and the tooltip's part of row 35 of the [earlier decisions](../../prior-decisions.md#decisions): how popups move, Popover's and Hover Card's padding, the side a popup takes on a narrow window, and the tooltip's corner. [`popups.md`](../../popups.md) has the results, and [`evidence/popups/1489/`](../../evidence/popups/1489/) the measurements and pictures.

- [`popups.ts`](popups.ts) opens the popups of nine components on shadcn's live pages and two RemixCN builds, before and after, at 1280×800 and 390×844, in light and dark. It slows each motion down and reads it at its start, middle and end, then the open popup's box, side, gap, padding, corner, border and colors, whether presses reach it and whether it stays put. It closes the popup with Escape, opens it again from the keyboard, and pictures both on all three sites. It reads a context menu in full for each way in: a right click, a held touch and Shift+F10, which it also presses with shadcn's area made focusable, since that area takes no focus. It reads the build after again with reduced motion and in forced colors.
- [`catalog.ts`](catalog.ts) opens up to five popups of each kind on the 27 pages those rows list, on shadcn's site and the build after, and reads each one's motion, padding, corner and side. It reads those pages from [`outstanding.json`](../../outstanding.json). shadcn's Sidebar page shows no live preview, so it reads the demo's own page.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4763 node apps/docs/preview.ts <before folder>
PORT=4764 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1489/popups.ts --before http://localhost:4763 --after http://localhost:4764 --before-ref <commit> --after-ref <commit> --out <scratch folder>
node docs/component-parity/batches/1489/catalog.ts --after http://localhost:4764 --after-ref <commit> --out <scratch folder>
```

They reach ui.shadcn.com, so no check lane runs them. Run one at a time: on an overloaded machine a popup can go unread, which the summary then lists.

The pictures come from a browser that runs at 2x. With Playwright's `deviceScaleFactor: 2`, its screenshots left out about half of the submenus that open on their other side, in both RemixCN builds, though the page's own frames showed every one.

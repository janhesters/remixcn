# Batch #1507: Sidebar beside Nova

[#1507](https://github.com/janhesters/remixcn/issues/1507) matches Sidebar's rows, rail, sub-lists, search field, team menu and narrow layout to shadcn's Nova style. [`sidebar.md`](../../sidebar.md#nova-comparison) has the results, and [`evidence/sidebar/1507/`](../../evidence/sidebar/1507/) the measurements and pictures.

[`shared-records.md`](shared-records.md) lists what the records shared with other components should say, for [#1547](https://github.com/janhesters/remixcn/issues/1547) to apply.

[`sidebar.ts`](sidebar.ts) opens the Sidebar blocks and the Sidebar page's demo on shadcn's live site, drawn in Nova, and on two RemixCN builds, before and after, in light and dark.

- **The column.** It reads and pictures Sidebar 07 at 1280×800: groups, rows, sub-list, rail, cursors, motion and hover colors.
- **The phone's drawer.** It reads and pictures Sidebar 01, 02, 06 and 08 at 390×844, and the focused search field.
- **Between rows.** It counts the pixels between rows that reach no row, and taps there.
- **The drawer's edge.** At 718×817, by mouse and by touch, it presses 4px outside and 1, 8 and 12px inside the inner edge of Sidebar 11's left and Sidebar 14's right drawer, and closes each with Escape.
- **Sidebar 10.** It reads the tiles at 390×844 and the Tab order from a workspace's link.
- **The demo.** It opens the team menu at both sizes.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=5871 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=5872 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1507/sidebar.ts --before http://localhost:5871 --after http://localhost:5872 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

# Batch #1508: Collapsible and File Tree beside Nova

[#1508](https://github.com/janhesters/remixcn/issues/1508) matches how Collapsible's panel opens and File Tree's rows and icons to shadcn's. [`collapsible.md`](../../collapsible.md#nova-comparison) has the results, and [`evidence/collapsible/1508/`](../../evidence/collapsible/1508/) the measurements and pictures.

[`collapsible.ts`](collapsible.ts) opens each page on shadcn's live site and on two RemixCN builds, before and after, in light and dark.

- **Collapsible's examples.** It reads and pictures the lead demo, Basic, Settings Panel, File Tree and RTL closed, open and focused at 1280×800 with a mouse and at 390×844 by touch.
- **Motion.** It reads each panel's height on every frame for 450ms after a press, so a panel that opens at once shows no height in between.
- **Presses.** It works each trigger with Enter and Space, and presses it 1px inside each of its four edges, by mouse or by touch.
- **File Tree.** It reads the AI Elements page's rows, icons, indentation, hover, press and selection, and counts the pixels between rows that reach no row.
- **Other panels.** It reads the motion of Trace, Code Block and Sidebar 11, and of Basic and Trace with reduced motion.

shadcn draws its Collapsible page in Nova and its File Tree page in Rhea. So the script compares File Tree twice: with the page as it is, and with the demo's rows in the measures of Nova's small Button, which it reads from the File Tree on the Collapsible page.

On the Collapsible page, shadcn's preview has a fixed height and centers its example, which pushes the top of an open tree out of view. For that example the script lets shadcn's preview grow with its tree.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=5883 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=5884 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1508/collapsible.ts --before http://localhost:5883 --after http://localhost:5884 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

`--only "File Tree"` runs only the parts whose name holds that text. It reaches ui.shadcn.com, so no check lane runs it.

## Changes for the shared records

This batch leaves the records that several components share as they are. This is what they should say once #1508 is on main, for [#1547](https://github.com/janhesters/remixcn/issues/1547) to apply. [`resolved/1508.json`](../../resolved/1508.json) already settles both rows #1508 owns in `outstanding.json`, so that file needs no change.

| Record | ID | Components | Proposed disposition | Evidence | Outstanding owner |
| --- | --- | --- | --- | --- | --- |
| `prior-decisions.md` | Row 22, File Tree's part | Collapsible, File Tree | Fixed: Lucide's folder and file at 0.474.0 | [Nova comparison](../../collapsible.md#nova-comparison) | None |
| `prior-decisions.md` | Row 53, motion | Collapsible, File Tree, Sidebar 02, 10, 11 and 15 | Fixed: panels open and close at once. No measurement showed that growing helped | [Nova comparison](../../collapsible.md#nova-comparison) | None |
| `prior-decisions.md` | Row 53, motion | Trace, Code Block | Same: shadcn's own Trace moves over 200ms too | [summary](../../evidence/collapsible/1508/summary.md) | None |
| `prior-decisions.md` | Row 53, icon turn | Collapsible | Keep: a folder's chevron turns while it's open, which shadcn's class intends | [Nova comparison](../../collapsible.md#what-still-differs) | None |
| `style-differences.md` and `styles/collapsible.json` | `collapsible-0c3de`, `collapsible-de37c` | Collapsible | Fixed before this batch: Settings' fields are 32px tall at 1280px and 390px | [summary](../../evidence/collapsible/1508/summary.md) | None |
| `style-differences.md` and `styles/collapsible.json` | `collapsible-36c14` | Collapsible | Fixed: a closed folder's text turns rgb(23, 23, 23) as the pointer hovers over it in light | [summary](../../evidence/collapsible/1508/summary.md) | None |
| `rows/248.json` | Collapsible's row | Collapsible | Stays Pending for its other owners. Add `collapsible.md#nova-comparison` and `evidence/collapsible/1508/summary.md` to its evidence | [Nova comparison](../../collapsible.md#nova-comparison) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| [`sidebar-02.md`](../../../block-parity/sidebar-02.md), [`sidebar-11.md`](../../../block-parity/sidebar-11.md) and [`sidebar-15.md`](../../../block-parity/sidebar-15.md), Differences that remain | Section opening, Folder motion | Blocks | Fixed: the panels open and close at once. The chevrons turn over 150ms as shadcn's do, since before this batch | [summary](../../evidence/collapsible/1508/summary.md), measured on Sidebar 11. The three blocks share the panel | None. Sidebar 02's chevron still turns on `--ease-out`, against shadcn's curve: [#1478](https://github.com/janhesters/remixcn/issues/1478) |

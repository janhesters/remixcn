# Sidebar 05's capture scripts

[`../sidebar-05.md`](../sidebar-05.md) and its evidence in [`../evidence/sidebar-05/`](../evidence/sidebar-05/) came from these scripts. They predate the shared capture in [`../capture.ts`](../capture.ts) and [`../specs.ts`](../specs.ts), and differ from it in one way the record needs: they run with motion on and sample each frame of the collapse and the drawer, where the shared capture turns motion off. Nothing here is served or installed, and no check lane runs them, since they reach shadcn's live site.

## How Sidebar 05 is compared

`capture.ts` opens the block in headless Chromium at 1280×800, 768×1024 and 390×844, in light and dark, twice: on its standalone page and in the gallery's frame. For each, it saves a screenshot of every state and records:

- the computed styles and boxes of the block's parts, which `parts.ts` finds on each site by the same name;
- the rendered structure, with roles, ARIA and state attributes and each icon's size, and the accessibility tree;
- every Tab stop from the start of the page until focus leaves it;
- each state: the search field focused and typed in, sections opened and closed by pointer and by keyboard, a row under the pointer, every section opened and the content scrolled with the mouse wheel, the sidebar collapsed with its trigger and opened again with Ctrl+B, and the search submitted with Enter: the request it sends, whether the page reloads, and what the field and the menu show after;
- below 768px, the same states in the drawer: its structure, accessibility tree and every Tab stop until focus comes back round, the search typed in, sections by pointer and keyboard, overflow, Escape and where focus goes, and Enter in its search field;
- each movement, the collapse, the reopening and the drawer opening and closing: every animation and transition that ran, with its element, property, duration and easing, and each frame's boxes, opacity and backdrop for a second.

```sh
node --import remix/node-tsx docs/block-parity/sidebar-05/capture.ts sidebar-05 --side shadcn --label shadcn \
  --standalone https://ui.shadcn.com/view/new-york-v4/sidebar-05 --gallery https://ui.shadcn.com/blocks/sidebar --out <dir>
node --import remix/node-tsx docs/block-parity/sidebar-05/capture.ts sidebar-05 --side remixcn --label after \
  --standalone http://localhost:4441/blocks/view/sidebar-05/ --gallery http://localhost:4441/blocks/sidebar/ --out <dir>
node --import remix/node-tsx docs/block-parity/sidebar-05/pairs.ts --in <dir> --out docs/block-parity/evidence/sidebar-05/pairs shadcn before after
node --import remix/node-tsx docs/block-parity/sidebar-05/summary.ts --in <dir> --label after > docs/block-parity/evidence/sidebar-05/summary.md
```

`--only <text>` captures only the combinations whose name holds it, such as `standalone-phone`. The RemixCN side is a site build served by `bun run preview:site`, as remixcn.com serves it. `pairs.ts` puts shadcn's screenshot and each RemixCN label's side by side, one WebP per view, window, theme and state, and `summary.ts` lists every measured difference between shadcn and one label. Each site's own PNGs stay in scratch. `parts.ts` names Sidebar 05's parts. The before build is the same site build of the commit before the change, served on another port, such as `PORT=4488 bun run preview:site`, and captured with `--label before`.

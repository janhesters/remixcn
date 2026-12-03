# Batch #248: Collapsible, Tabs and Pagination

[#248](https://github.com/janhesters/remixcn/issues/248) compares Collapsible, Tabs and Pagination with shadcn's Base UI reference. Its rows are in [`../../rows/248.json`](../../rows/248.json), and each component's page explains its result: [Collapsible](../../collapsible.md), [Tabs](../../tabs.md) and [Pagination](../../pagination.md).

## What runs

- **The shared capture**, `bun run parity:capture <component>`, takes the screenshot pairs and measures the styles, structure, accessibility tree and focus order of every example, from [`../../specs.ts`](../../specs.ts). It opens and closes Collapsible's panels. Tabs and Pagination open no panel, so it only measures them at rest and focused.
- **This batch's script**, [`interactions.ts`](interactions.ts), runs the steps the capture can't, on both sites, in the light theme at 1280×800 and 390×844:
  - Tabs: hovering an unselected tab, Tab into the list, the arrow key the orientation and direction move with, Enter, End, Space, Home, ArrowRight in a vertical list, Tab out, Shift+Tab back to the selected tab, a click on the last enabled tab, and a click on a disabled tab.
  - Pagination: every link's address, state and visible text, hovering a page link, Tab into the pagination, and Enter on the current page's link.
  - Collapsible: the chevron's turn and the root's background, at rest, closed, hovered and open.

  It writes `interactions.json` and the paired screenshots of the changed states into `<out>/<component>/`, and its inputs into `<out>/interactions-inputs.json`.

Both reach external sites, so no check lane runs them.

## Replay

The baseline compares the public sites:

```sh
bun run parity:capture collapsible --out <dir>/collapsible
bun run parity:capture tabs --out <dir>/tabs
bun run parity:capture pagination --out <dir>/pagination
node docs/component-parity/batches/248/interactions.ts --out <dir>
```

The fix compares the submitted commit's Pages build:

```sh
bun run build:site
PORT=4441 bun run preview:site   # in another terminal
bun run parity:capture collapsible --remixcn http://localhost:4441 --ref <commit> --out <dir>/collapsible
bun run parity:capture tabs --remixcn http://localhost:4441 --ref <commit> --out <dir>/tabs \
  --examples lead,line,vertical,disabled,icons,rtl,icon-only,automatic
bun run parity:capture pagination --remixcn http://localhost:4441 --ref <commit> --out <dir>/pagination
node docs/component-parity/batches/248/interactions.ts --remixcn http://localhost:4441 --ref <commit> --out <dir>
```

`--examples` leaves out the Tabs examples the fix removed, which `specs.ts` still lists for the baseline.

# Block parity

These records compare a RemixCN block with shadcn's public example of it, on both the block's own page and its frame in the Blocks gallery (#383). They live outside the served site; nothing here ships to remixcn.com.

## How it works

- **The spec.** [`specs.ts`](specs.ts) lists each block's parts and states. A part is found the same way on both sites, by its `data-slot`, role or text, so the two sites' elements pair up even where the markup differs. A state, such as an open menu or a chosen chart range, says how to open it and at which window sizes.
- **The capture.** `bun run parity:blocks <block> --remixcn <origin> --ref <build> [--before <origin> --before-ref <build>] [--out <dir>] [--only <pattern>]` runs [`capture.ts`](capture.ts) in headless Chromium with reduced motion. For each window, 1280×800, 768×1024 and 390×844, in light and dark, it opens shadcn's standalone page and gallery, and RemixCN's, after and, with `--before`, before the change. It writes side-by-side screenshots under `shots/`, and `capture.json` with each part's rendered tag, role, ARIA and state attributes, and computed width, height, radius, padding, gap, type, colors, borders, shadows, filter and box, how each card's figure fits, whether the page scrolls sideways, the accessibility tree and the first 45 steps of the focus order from the start of the block's document. It records these in the gallery's frame as on the standalone page. Where shadcn's gallery shows a still image instead of a frame, on a narrow window, it captures that image with its alt text and size. Each state then opens by pointer or keyboard, as the spec says, on the standalone page and, where the spec asks, in the gallery's frame on a wide window, and records what has focus and what the state reads, such as a menu's items, the chart's range, labels and tooltip, or the table's page. `summary.md` lists the differences from shadcn per view and state, what each state read on each site, and why a state didn't open.
- **The builds.** RemixCN is compared as GitHub Pages would serve it: `bun run build:site` and `bun run preview:site` for the change, and the same from a checkout of its base for the before shots, on another port. shadcn is its live site on the day of the capture.

External sites stay out of required CI, so no lane runs the capture. Jan's recordings and frames stay private: nothing in these folders comes from them.

## Records

Each block's page, such as [`dashboard-01.md`](dashboard-01.md), says what was compared, what changed, and each difference that stays with its reason. Its `evidence/<block>/` folder keeps the run's `capture.json`, `summary.md` and the screenshots. Sidebar 05's record came from its own scripts in [`sidebar-05/`](sidebar-05/), which keep motion on to measure the collapse and the drawer frame by frame.

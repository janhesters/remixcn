# Batch #246: how to rerun its evidence

Batch #246 compares Chart, Progress and Slider. Two tools made its evidence:

- #240's [`capture.ts`](../../capture.ts), with this batch's entries at the end of [`specs.ts`](../../specs.ts). A preview without the component's root, such as the reference's chart tooltip demo, which shows tooltips without a chart, is recorded as rootless.
- [`interactions.ts`](interactions.ts): the hovers, buttons, keys, presses and drags the capture can't script. It screenshots each changed state on both sites, side by side. It finds each preview with the capture's `locatePreview` and the same sections, so a reference heading that's gone, or whose section has no preview, is recorded as `missing` for that side rather than as the steps of another preview.

Both reach external sites, so no check lane runs them. They need Node 24.3.0 or later and Playwright's Chromium (`bunx playwright install chromium`).

## Before the fix: the public sites

The capture, from the workspace's root:

```sh
for c in chart progress slider; do bun run parity:capture $c --out /tmp/parity/baseline/$c; done
```

Copy `capture.json`, `summary.md` and `pairs/` of each into `evidence/<component>/baseline/`. The `raw/` folder stays in scratch.

The scripted steps, in this branch:

```sh
node docs/component-parity/batches/246/interactions.ts --evidence docs/component-parity/evidence --phase baseline
```

They write each component's `baseline` key in `evidence/<component>/interactions.json` and the pairs in `evidence/<component>/baseline/interaction-pairs/`.

## After the fix: this branch's Pages build

In this branch, build and serve the site as GitHub Pages would:

```sh
bun run build:site
PORT=4441 bun run preview:site   # any free port; this batch used 4461
```

Then, with the commit it serves as `<ref>`, the capture:

```sh
for c in chart progress slider; do bun run parity:capture $c --remixcn http://localhost:4441 --ref <ref> --out /tmp/parity/fix/$c; done
```

Copy `capture.json`, `summary.md` and `pairs/` of each into `evidence/<component>/`. And the scripted steps, in this branch:

```sh
node docs/component-parity/batches/246/interactions.ts --evidence docs/component-parity/evidence --phase fix --remixcn http://localhost:4441 --ref <ref>
```

They write the `fix` key and `evidence/<component>/interaction-pairs/`. `--only chart`, `progress` or `slider` limits either run to one component.

## The aggregate

The rows in [`rows/246.json`](../../rows/246.json) use #240's format. `bun run parity` checks every batch's rows and prints the totals, and `bun run parity --table` the whole checklist. Neither writes a file, so this batch changes only its own row file.

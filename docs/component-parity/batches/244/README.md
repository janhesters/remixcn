# Batch #244: how to rerun its evidence

Batch #244 compares Card, Empty, Separator, Skeleton and Spinner. Two tools made its evidence:

- `bun run parity:capture <component>`, with this batch's entries in [`specs.ts`](../../specs.ts). A preview without the component's root, such as Skeleton's Reload example before it loads, keeps its rest screenshots and reads "no root", as the capture does for every batch.
- [`interactions.ts`](interactions.ts): the steps the capture can't script, on both sites alike. It picks each of Card's spacings, scrolls Card's edge-to-edge terms with the wheel, hovers the login card's link, and reads the Skeleton pulse and the Spinner turn with and without reduced motion. It screenshots each changed state side by side.

Both reach external sites, so no check lane runs them. They need Node 24.3.0 or later and Playwright's Chromium (`bunx playwright install chromium`).

## Before the fix: the public sites

From the workspace root, at the commit before this batch's first, with this batch's `specs.ts` entries mapped to the examples RemixCN shipped then (`baseline/capture.json` records each mapping):

```sh
for c in card empty separator skeleton spinner; do bun run parity:capture $c --out <scratch>/baseline/$c; done
node docs/component-parity/batches/244/interactions.ts --evidence docs/component-parity/evidence --phase baseline
```

Copy `capture.json`, `summary.md` and `pairs/` of each into `evidence/<component>/baseline/`. The `raw/` folder stays in scratch. The steps write the `baseline` key of `evidence/<component>/interactions.json` and the pairs in `evidence/<component>/baseline/interaction-pairs/`.

## After the fix: this branch's Pages build

Build and serve the site as GitHub Pages would, on a free port:

```sh
bun run build:site
PORT=4741 bun run preview:site
```

Then, with the commit it serves as `<ref>`:

```sh
for c in card empty separator skeleton spinner; do bun run parity:capture $c --remixcn http://localhost:4741 --ref <ref> --out <scratch>/fix/$c; done
node docs/component-parity/batches/244/interactions.ts --evidence docs/component-parity/evidence --phase fix --remixcn http://localhost:4741 --ref <ref>
```

Copy `capture.json`, `summary.md` and `pairs/` of each into `evidence/<component>/`. The steps write the `fix` key and `evidence/<component>/interaction-pairs/`. `--only card`, `skeleton` or `spinner` limits the steps to one component.

The steps also list every Card footer in each page's previews, with its attributes and the styles that draw it, into `evidence/card/footers.json`; `--only footers` runs only that. It ran on `226238f`, after the second rebase, when every footer gained `data-border`. This batch's final captures and steps ran on `86f0456`, after the rebase onto main with [PR #260](https://github.com/janhesters/remixcn/pull/260)'s shared styles. The rebase took main's `capture.ts`, which already labels a rootless preview, so this batch no longer changes it. Card's steps also walk the Spacing preview by keyboard: they focus the preview itself, record each Tab stop inside it, then pick a spacing with Tab, ArrowRight and Space, and read the pressed item and the card's padding on both sites.

## The aggregate

The rows are in [`rows/244.json`](../../rows/244.json). `bun run parity` checks them with every other batch's and prints the totals.

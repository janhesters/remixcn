# Batch #235: Accordion, Alert, Alert Dialog and Aspect Ratio

The scripts that made this batch's evidence. They reach ui.shadcn.com and remixcn.com, so no check lane runs them. Each writes into the folder `--out` names; copy what the evidence keeps into `../../evidence/<component>/`.

- [`run.ts`](run.ts) runs [`capture.ts`](../../capture.ts) for one component. `before` compares the public sites, with each reference example mapped to the example the deployed RemixCN page had before #235. `after` compares the reference with a Pages build of this batch's commit, with the mapping in [`specs.ts`](../../specs.ts). Accordion's before is the #240 baseline in `evidence/accordion/baseline/`.
- [`alerts.ts`](alerts.ts) measures every alert of each matched Alert example on both sites, not only the first one the shared capture takes, in light and dark at 1280×800 and 390×844: each part's computed styles, its structure, its accessibility snapshot, and the styles a mouse hover changes on each button inside it.
- [`dialogs.ts`](dialogs.ts) opens each matched Alert Dialog on both sites, in light and dark at 1280×800 and 390×844. It keeps the window with the dialog open as a side-by-side pair, the dialog's computed styles, role, name and description, the styles a mouse hover changes on its trigger, footer buttons and description links, such as Destructive's Settings link, the frames and animations of its opening and closing as they run, with the Escape trace started once the footer's hover-out settled (#590), and, for each way to close it, where focus starts, the Tab order inside, whether it stayed open and where focus went.

```sh
# Before, on the public sites
node --import remix/node-tsx docs/component-parity/batches/235/run.ts before alert --out <dir>
node --import remix/node-tsx docs/component-parity/batches/235/dialogs.ts before --out <dir>
node --import remix/node-tsx docs/component-parity/batches/235/alerts.ts before --out <dir>

# After, on the Pages build of a commit
bun run build:site && PORT=4735 bun run preview:site
node --import remix/node-tsx docs/component-parity/batches/235/run.ts after alert --out <dir> --remixcn http://localhost:4735 --ref <commit>
node --import remix/node-tsx docs/component-parity/batches/235/dialogs.ts after --out <dir> --remixcn http://localhost:4735 --ref <commit>
node --import remix/node-tsx docs/component-parity/batches/235/alerts.ts after --out <dir> --remixcn http://localhost:4735 --ref <commit>
```

An after capture refuses to start without `--remixcn` and `--ref`, so it can't be mislabeled as the deployed site.

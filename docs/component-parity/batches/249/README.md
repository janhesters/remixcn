# Batch #249: how to rerun its evidence

Batch #249 compares Combobox, Command, Select and Native Select. Two tools made its evidence:

- `bun run parity:capture <component>`: the shared capture, with this batch's entries in [`specs.ts`](../../specs.ts). It measures each example at rest. These popups open outside the component's root, so it scripts no open or close for them.
- [`interactions.ts`](interactions.ts): the popups' own steps on both sites. It first scrolls each opener toward 200px below the window's top, so both popups have about the same room, and records where the opener ends up, since an opener near the end of its page can stay lower, as the reference's RTL Combobox at 390 (233px). It opens each popup by pointer and by key, moves the highlight with two Arrow Down presses and a hover, presses End and Home, closes the popup with Escape, makes a choice and records whether the popup stays open, since some examples keep it open, and reads where focus goes, whether the trigger or the page moved, and how the popup fades in. After each open and after the keys, it records the opened parts as `openParts` and `keyboardParts`: the computed styles of the popup, its list, input, label, item, highlighted item, disabled item, indicator, separator, shortcut and empty state, where they render, the popup's markup, and its accessibility tree. The inline Command gets the keys, a hover and a typed search instead, and its parts once it has focus. Native Select's open list is the browser's own, so the script focuses each enabled select, presses Arrow Down twice and Arrow Up, and records the value, the option shown and focus after each key. The step pairs show the open popup, or the select after the first Arrow Down, beside its preview on both sites.

Both reach external sites, so no check lane runs them. They need Node 24.3.0 or later and Playwright's Chromium (`bunx playwright install chromium`).

## Before the fix: the public sites

From the workspace root, with `<scratch>` a folder outside the repository and outside `/tmp`:

```sh
for c in combobox command select native-select; do bun run parity:capture $c --out <scratch>/parity/baseline/$c; done
node docs/component-parity/batches/249/interactions.ts --evidence docs/component-parity/evidence --phase baseline
```

Copy `capture.json`, `summary.md` and `pairs/` of each capture into `evidence/<component>/baseline/`. The `raw/` folder stays in scratch. The scripted steps write each component's `baseline` key in `evidence/<component>/interactions.json` and the pairs in `evidence/<component>/baseline/interaction-pairs/`.

Command's baseline steps ran again after the script learned to skip disabled items, since the reference's lead disables Calculator. The Select and Combobox runs had no disabled item among the items the script reaches, so they stayed as they were.

## After the fix: this branch's Pages build

Build and serve the site as GitHub Pages would:

```sh
bun run build:site
PORT=4441 bun run preview:site
```

Then, with the commit it serves as `<ref>`:

```sh
for c in combobox command select native-select; do bun run parity:capture $c --remixcn http://localhost:4441 --ref <ref> --out <scratch>/parity/fix/$c; done
node docs/component-parity/batches/249/interactions.ts --evidence docs/component-parity/evidence --phase fix --remixcn http://localhost:4441 --ref <ref>
```

Copy `capture.json`, `summary.md` and `pairs/` of each capture into `evidence/<component>/`. The scripted steps write the `fix` key and `evidence/<component>/interaction-pairs/`. `--only combobox`, `command`, `select` or `native-select` limits either run to one component.

Once #232's default look landed in main, the branch was rebased onto it and every capture and scripted step after the fix ran again on its Pages build. Command, Select and Native Select ran at `163d861b`. Combobox ran at `81fdbb4b`, after its clear icon, its input's padding beside its buttons and its Input Group list changed. The baseline steps ran before the script recorded the opened parts, so they hold none, and Native Select has no baseline steps. Each component's page names its commits.

## The aggregate

The rows are in [`rows/249.json`](../../rows/249.json). `bun run parity` checks them and the evidence they link.

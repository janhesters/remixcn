# Batch #252: Hover Card, Popover, Tooltip and Toast

This batch compares Hover Card, Popover, Tooltip and Toast with shadcn's Base UI reference, and checks the RemixCN-only Sonner page ([#252](https://github.com/janhesters/remixcn/issues/252), R-1229). Each component's page explains its result: [Hover Card](../../hover-card.md), [Popover](../../popover.md), [Tooltip](../../tooltip.md) and [Toast](../../toast.md), which also covers Sonner. The rows are in [`rows/252.json`](../../rows/252.json).

## What changed

- **Examples.** Each component's examples now follow the reference: the same lead preview, the same examples in the same order, with the same text. Examples only RemixCN has come after the reference's. The changes are in `registry/examples/hover-card-example.tsx`, `popover-example.tsx`, `tooltip-example.tsx` and `toast-example.tsx`, and their behavior maps in `docs/components/`.
- **Differences kept on purpose.** Each page lists them with its reason, such as the Popover lead's dialog name, the Tooltip icon button's name, and the disabled button that keeps focus.
- **The default look.** Radius, padding, borders, shadows and the entry animation belong to the shared styles, [#232](https://github.com/janhesters/remixcn/issues/232), which #260 delivered. Under R-1302 this batch was compared again on the current base styles, with #260 on main, and each row stays Pending until the sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies it.

## The scripts

The shared capture, `bun run parity:capture <component>`, measures each example's trigger at rest: its screenshot pairs, computed styles, structure, accessibility tree and focus order. The popups of these four components show outside the trigger, in the top layer or a portal, so this batch adds its own scripts. Both reach external sites, so no check lane runs them.

- [`interactions.ts`](interactions.ts) opens and closes each popup on both sites, at 1280×800 and 390×844, in light (every step) and dark (the open states), with motion on:
  - **Popover:** opens by pointer, then Tab, Escape, Enter, and a press outside.
  - **Hover Card and Tooltip:** opens on hover and times the delay, moves the pointer into the popup, then lets the pointer leave, opens on keyboard focus, then Escape, and a press while open.
  - **Toast:** adds a toast with each button. A promise toast is read and shot twice, in both themes and at both sizes: once its loading toast shows, and again once no toast is loading. In light it then hovers the stack, presses the action, presses F6, and waits for the toasts to close on their own. A toast counts as shown only while it's painted, so a transparent toast past the limit doesn't count.

  Hover Card's Basic runs twice: against the reference's lead and against its separate Basic section, which show the same demo.

  Each step records the popup's box and its side and gap to the trigger, its computed styles and those of its parts, its structure and accessibility tree, where focus is, whether the trigger or the page moved, and how the popup animated in. It saves side-by-side screenshots of the changed states.
- [`rtl-controls.ts`](rtl-controls.ts) records the frame around each RTL example of Hover Card, Popover and Tooltip, at 1280×800 in light: the controls outside the preview, the language select's options and choice, the note its Toggle button opens, the frame's Tab order, and the preview's direction and trigger labels before and after choosing English.
- [`sonner.ts`](sonner.ts) checks the Sonner page. It records where the reference's Sonner URL leads, then on RemixCN's page the lead and the examples, whether each button shows a toast, the install command and files, and the Usage snippet.

Run them like this:

```sh
# Baseline: the public sites.
bun run parity:capture popover --out "$TMPDIR/baseline/popover"
node docs/component-parity/batches/252/interactions.ts --evidence docs/component-parity/evidence --phase baseline
node docs/component-parity/batches/252/sonner.ts --out docs/component-parity/evidence/toast/sonner-baseline.json

# Fix: the submitted commit's Pages build, on any free port, here 4452.
bun run build:site && PORT=4452 bun run preview:site
bun run parity:capture popover --remixcn http://localhost:4452 --ref <commit> --out "$TMPDIR/fix/popover"
node docs/component-parity/batches/252/interactions.ts --remixcn http://localhost:4452 --ref <commit> \
  --evidence docs/component-parity/evidence --phase fix
node docs/component-parity/batches/252/sonner.ts --remixcn http://localhost:4452 --ref <commit> \
  --out docs/component-parity/evidence/toast/sonner.json
node docs/component-parity/batches/252/rtl-controls.ts --remixcn http://localhost:4452 --ref <commit> \
  --evidence docs/component-parity/evidence
```

`--only hover-card|popover|tooltip|toast` limits `interactions.ts` to one component.

## Evidence

Each component's folder in [`evidence/`](../../evidence/) holds:

- `baseline/` — the shared capture of the public sites, with `capture.json`, `summary.md`, `pairs/`, and the interaction pairs in `interaction-pairs/`.
- `capture.json`, `summary.md` and `pairs/` — the same capture of the submitted commit's Pages preview.
- `interactions.json` — every scripted step, under `baseline` and `fix`, and `interaction-pairs/` for the fix's screenshots.
- `rtl-controls.json`, for Hover Card, Popover and Tooltip — the RTL frames' controls on both sites.

Toast's folder also holds the Sonner checks.

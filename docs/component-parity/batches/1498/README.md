# Batch #1498: Toggle and Toggle Group

[#1498](https://github.com/janhesters/remixcn/issues/1498) settles row 26 of the [earlier decisions](../../prior-decisions.md#decisions), Toggle's and Toggle Group's sizes and pressed bar, and every difference the [style comparison](../../style-differences.md) gave this issue. [`toggle.md`](../../toggle.md#nova-measures-1498) and [`toggle-group.md`](../../toggle-group.md#nova-measures-1498) have the results, and [`evidence/toggle/1498/`](../../evidence/toggle/1498/) and [`evidence/toggle-group/1498/`](../../evidence/toggle-group/1498/) the measurements and pictures, with the toggle groups of the Card and Message Scroller pages in `other-pages/`.

[`toggle.ts`](toggle.ts) opens the pages on shadcn's site and on two RemixCN builds, before and after, at 1280×800 with a mouse and 390×844 with touch, in light and dark. It reads each toggle, item and group at rest, under the pointer, pressed and with keyboard focus, and pictures the three beside each other at one scale. It clicks or taps each toggle just inside its four edges, presses it with Enter and Space, and moves through each group with the arrow keys, Home and End. It reads the build after again with more contrast, in forced colors and with reduced motion.

## Proposals for the shared records

This batch leaves the shared parity records as they are on main. [#1547](https://github.com/janhesters/remixcn/issues/1547) owns those files and applies these proposals once the batch has landed. Until then they still describe the toggles from before [#1498](https://github.com/janhesters/remixcn/issues/1498).

Checklist rows, each with the text to add to its `summary`, and the links to add to its `evidence` and `fix`:

| Record | Result | Add to the summary | Add to the evidence | Add to the fix |
| --- | --- | --- | --- | --- |
| `rows/242.json`, `toggle` | stays `pending` | #1498 matched the heights, padding, icon, line height, shadow, focused border and pressed fill. What's left is the shared focus, colors and font, which #1477 records. | [`toggle.md#nova-measures-1498`](../../toggle.md#nova-measures-1498), [`evidence/toggle/1498/summary.md`](../../evidence/toggle/1498/summary.md), [`evidence/toggle/1498/toggle.json`](../../evidence/toggle/1498/toggle.json) | [pull/1555](https://github.com/janhesters/remixcn/pull/1555) |
| `rows/242.json`, `toggle-group` | stays `pending` | #1498 matched the heights, padding, corners, shadow, focused border and pressed fill, Custom's 64px items, and the arrow keys the reference has in a vertical group. What's left is the shared focus, colors and font, which #1477 records. | [`toggle-group.md#nova-measures-1498`](../../toggle-group.md#nova-measures-1498), [`evidence/toggle-group/1498/summary.md`](../../evidence/toggle-group/1498/summary.md), [`evidence/toggle-group/1498/toggle.json`](../../evidence/toggle-group/1498/toggle.json) | [pull/1555](https://github.com/janhesters/remixcn/pull/1555) |
| `rows/244.json`, `card` | stays `pending` | #1498 gave the Spacing example's toggle group shadcn's 28px items and pressed fill. | [`evidence/toggle-group/1498/other-pages/summary.md`](../../evidence/toggle-group/1498/other-pages/summary.md) | [pull/1555](https://github.com/janhesters/remixcn/pull/1555) |
| `rows/254.json`, `message-scroller` | stays `pending` | #1498 gave Anchoring Turns' toggle group shadcn's 32px items and pressed fill. | [`evidence/toggle-group/1498/other-pages/summary.md`](../../evidence/toggle-group/1498/other-pages/summary.md) | [pull/1555](https://github.com/janhesters/remixcn/pull/1555) |

Findings:

| Finding | Components | Proposed disposition | Evidence | Outstanding owner |
| --- | --- | --- | --- | --- |
| Row 26, Toggle's sizes and pressed bar | card, message-scroller, toggle, toggle-group | Fixed, as [`resolved/1498.json`](../../resolved/1498.json) says. `outstanding.json` needs no edit | [Toggle](../../toggle.md#nova-measures-1498), [Toggle Group](../../toggle-group.md#nova-measures-1498) | None |
| Row 15, the cursor | toggle, toggle-group | Fixed before this batch, and measured again: default on all three builds | The same | None: [#1487](https://github.com/janhesters/remixcn/issues/1487) fixed it |
| Row 23, Vega's measures | toggle, toggle-group | None left in these two | The same | [#1477](https://github.com/janhesters/remixcn/issues/1477) settles the row for every component |
| Row 83, vertical arrows and Custom | toggle-group | Keep: Up and Down also move in a vertical group, and Custom keeps its chosen weight | [Toggle Group](../../toggle-group.md#nova-measures-1498) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| Rows 5, 8 and 9: focus, text color and font | toggle, toggle-group | Still different, from the shared theme | The same | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| New: the default variant's transparent 1px border | toggle, toggle-group | Keep: it's inside shadcn's size and looks the same at rest, and an invalid toggle and forced colors draw it | The same | None |
| New: Anchoring Turns' group has 10px corners on Nova's gray footer, against 18px on a white one | message-scroller | Still different: shadcn shows that page in its Rhea style | [Measurements](../../evidence/toggle-group/1498/other-pages/summary.md) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

Notes for pages of other components:

| Page | Proposed text |
| --- | --- |
| `docs/component-parity/card.md`, before Capture inputs | Spacing's toggle group since then: #1498 gave its items shadcn's 28px and pressed fill, without the bar |
| `docs/component-parity/message-scroller.md`, before Capture inputs | Anchoring Turns' toggle group since then: #1498 gave its items shadcn's 32px and pressed fill, without the bar |
| `docs/block-parity/dashboard-01.md`, the pressed range button under Differences kept with reasons | The pressed range button has a 2px bar along its bottom only for readers who ask for more contrast. Since #1498 everyone else sees the reference's fill alone |

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both. Each run takes about a minute, and the three can run side by side:

```sh
PORT=4811 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=4812 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node --import remix/node-tsx docs/component-parity/batches/1498/toggle.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --only toggle --out <scratch folder>
node --import remix/node-tsx docs/component-parity/batches/1498/toggle.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --only toggle-group --out <another scratch folder>
node --import remix/node-tsx docs/component-parity/batches/1498/toggle.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --only card,message-scroller --out <a third scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

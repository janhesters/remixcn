# Batch #1516: Questionnaire's and Chart's previews beside Nova

[#1516](https://github.com/janhesters/remixcn/issues/1516) places Questionnaire's and Chart's examples where shadcn's docs do, numbers Chart's steps, and matches both components' measures to shadcn's Nova style. [`questionnaire.md`](../../questionnaire.md#nova-comparison) and [`chart.md`](../../chart.md#nova-comparison) have the results, and [`evidence/questionnaire/1516/`](../../evidence/questionnaire/1516/) and [`evidence/chart/1516/`](../../evidence/chart/1516/) the measurements and pictures.

[`previews.ts`](previews.ts) compares both docs pages with two RemixCN builds, before and after, at 1280×800 and 390×844 with touch, in light and dark.

- **Placement.** It reads where each of the 14 questionnaires sits in its preview, and where its row of buttons is.
- **Looks.** It reads the sizes, borders, colors, text and shadows of the parts, Chart's dates and numbered steps, and the height of the tallest bar.
- **Presses.** It finds the area that takes a press by asking the page what's at each point, then clicks or taps near the edge of Next and Mobile, answers by key, submits, resets, opens the dialog, and points at or taps the chart.
- **Not compared.** Neither page's own text size, font or links. Those belong to [#1518](https://github.com/janhesters/remixcn/issues/1518), [#1477](https://github.com/janhesters/remixcn/issues/1477) and [#1515](https://github.com/janhesters/remixcn/issues/1515).

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4897 node apps/docs/preview.ts <before folder>
PORT=4898 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1516/previews.ts --before http://localhost:4897 --after http://localhost:4898 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It writes `questionnaire/1516/` and `chart/1516/` into that folder. It reaches ui.shadcn.com, so no check lane runs it. It keeps shadcn's scripts, whose addresses change with their content, in the system's temporary folder between runs.

## Shared records left to #1547

This batch changes no shared record. [#1547](https://github.com/janhesters/remixcn/issues/1547) takes these in. The evidence is each component's Nova comparison: [Questionnaire's](../../questionnaire.md#nova-comparison) and [Chart's](../../chart.md#nova-comparison).

| Record | Finding | Components | Proposed | Still open |
| --- | --- | --- | --- | --- |
| `style-differences.md`, `styles/questionnaire.json` | Every `questionnaire-` ID with **Fix** [#1516], apart from the next two rows | questionnaire | Fixed: remove the exceptions. [#1495](https://github.com/janhesters/remixcn/issues/1495) fixed `4afed` | Nobody |
| The same | `questionnaire-bfcc0`, `15c70`, `72bdd`, `d3fb6`, Card's height | questionnaire | Keep: shadcn's font wraps the description once more | [#1477](https://github.com/janhesters/remixcn/issues/1477), row 9 |
| The same | `questionnaire-81591`, `60a2c`, Custom Validation's height | questionnaire | Compare again after Card's edge | [PR #1575](https://github.com/janhesters/remixcn/pull/1575) |
| `style-differences.md`, `styles/chart.json` | `chart-47345`, `e8e17`, `e34ac`, `6fc38`, `4d1dd`, `27e3a`, `21dda`, `dd817`, `03959` | chart | Fixed: remove the exceptions | Nobody |
| The same | `chart-ae570`, `ad984`, `b41d6`, `5c1f4`, `80f90`, `5898c`, `b2e8d`, `9086f`, the title and what it sizes | chart | Its weight and line height are fixed. What's left is the page's text size | [#1518](https://github.com/janhesters/remixcn/issues/1518), row 40 |
| The same | `chart-c626a`, the header's corners | chart | Keep: the header paints nothing there | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| None yet | The top of Chart's scale: 480, against Recharts' 600 for the same data | chart | A new finding for its own ticket, since `niceTicks()` sets every chart's scale | Nobody yet: the PM routes it |
| `prior-decisions.md` | 36, 41 | questionnaire, chart | Say that #1516 fixed both, and that 41's open question is settled: Questionnaire's examples sit at the end, as shadcn's | The issues of their other parts |
| `prior-decisions.md` | 97, 98 | chart, questionnaire | Stay Keep, with this evidence | [#1479](https://github.com/janhesters/remixcn/issues/1479), [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| `outstanding.json` | 23, the move to Nova | questionnaire, chart | Their own measures match. The reconciliation tickets settle the row for their families | [#1477](https://github.com/janhesters/remixcn/issues/1477), [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `rows/255.json`, `questionnaire` | 36, 41, 98 | questionnaire | Stays Pending. Drop the actions' height and the open question about the previews from the summary, and add this evidence and PR | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| `rows/246.json`, `chart` | 41, 97 | chart | Stays Pending. Drop the preview's padding and the steps from the summary, and add this evidence and PR | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

[`resolved/1516.json`](../../resolved/1516.json) settles rows 36 and 41 for these components, so `outstanding.json` needs no change for them.

[#1477](https://github.com/janhesters/remixcn/issues/1477) and [#1479](https://github.com/janhesters/remixcn/issues/1479) measure the composed pages again once the fixes to the page's links ([#1515](https://github.com/janhesters/remixcn/issues/1515)), text size ([#1518](https://github.com/janhesters/remixcn/issues/1518)) and Card's edge ([PR #1575](https://github.com/janhesters/remixcn/pull/1575)) are on main.

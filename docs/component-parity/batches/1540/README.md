# Batch #1540: Progress's Controlled example beside Nova

[#1540](https://github.com/janhesters/remixcn/issues/1540) settles two recorded differences of Progress's Controlled example: shadcn's has two unnamed controls and two Tab stops, and RemixCN's has one named slider. [`progress.md`](../../progress.md#nova-comparison) has the results, and [`evidence/progress/1540/`](../../evidence/progress/1540/) the measurements and pictures.

[`progress.ts`](progress.ts) drives the example on shadcn's live Progress page, which draws Nova, and in two RemixCN builds, before and after Slider's repair in [#1501](https://github.com/janhesters/remixcn/issues/1501).

- **Names.** It reads the example's accessibility tree, with and without JavaScript.
- **Keyboard.** It tabs through the example, then presses eight keys on each control, each time from 50, and reads the bar's value and fill.
- **Mouse and touch.** It presses the track, and drags the thumb with the mouse and with real touch input through Chromium's DevTools protocol, level, slanted and straight up.
- **Looks.** It reads each part's size, color, border, corners and spacing at 1280×800 and 390×844, in light and dark, and the thumb from its painted pixels. It reads the colors and motion again with more contrast, forced colors and reduced motion.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1540/progress.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It takes about half a minute. It reaches ui.shadcn.com, so no check lane runs it.

## Changes to the shared records

[#1547](https://github.com/janhesters/remixcn/issues/1547) edits the shared parity records once for all the batches, so this batch leaves them as they are. `resolved/` gets no file, since `outstanding.json` gives #1540 no finding. What the measurements propose:

| Record | ID | Components | Proposed | Evidence | Owner until then |
| --- | --- | --- | --- | --- | --- |
| `style-differences.md`, `styles/progress.json` | `progress-097b7`, focus order 1, 2 against 1 | progress | From Fix to Keep. The second Tab stop sets the same value as the first | [Keyboard](../../evidence/progress/1540/summary.md#keyboard) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `style-differences.md`, `styles/progress.json` | `progress-b0b44`, two unnamed controls missing | progress | From Fix to Keep. RemixCN's named slider is their counterpart and does all they do | [Names](../../evidence/progress/1540/summary.md#names), [Mouse](../../evidence/progress/1540/summary.md#mouse), [Touch](../../evidence/progress/1540/summary.md#touch) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `outstanding.json` | Row 62, a press on the controlled demo | progress | Kept. Measured again: shadcn's stays at 50, RemixCN's moves | [Mouse](../../evidence/progress/1540/summary.md#mouse), [Touch](../../evidence/progress/1540/summary.md#touch) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| `outstanding.json` | Row 23, the older Vega measures | progress | Nothing left in this example: its sizes and spacing are Nova's | [Looks](../../evidence/progress/1540/summary.md#desktop-light) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `rows/246.json` | The `progress` row | progress | Stays Pending while other issues own open findings. Its summary can drop the motion timing, and its evidence can add this batch's | [`progress.md`](../../progress.md#nova-comparison) | [#1547](https://github.com/janhesters/remixcn/issues/1547) |

# Batch #1505: Navigation Menu beside Nova

[#1505](https://github.com/janhesters/remixcn/issues/1505) matches Navigation Menu's sizes, panel, keys and motion to shadcn's Nova. It settles rows 15, 31, 73 and 74 of the [earlier decisions](../../prior-decisions.md#decisions) and the measured `1489-panel-switch`. [`navigation-menu.md`](../../navigation-menu.md#nova-comparison) has the results, and [`evidence/navigation-menu/1505/`](../../evidence/navigation-menu/1505/) the measurements and pictures.

[`navigation-menu.ts`](navigation-menu.ts) drives shadcn's live page, which draws Nova, and two RemixCN builds, before and after, at 1280×800 with the mouse and at 390×844 with touch.

- **Keys.** It opens a panel with Enter, Space and Arrow Down, walks to both ends of the list in the English and the Arabic menu, goes around a panel, leaves it with Tab and Shift+Tab, and closes it with Enter and Escape.
- **Mouse and touch.** It rests the pointer on a button, clicks it, moves on and leaves, taps the buttons at their middle and 2px inside a corner, and counts the pixels that take a press.
- **The switch.** It follows the panel from one button to the next frame by frame, one site at a time, then holds every motion 120ms in for a picture.
- **Looks.** It measures and pictures the menu at rest, with focus and open, in light and dark, and again in forced colors, with reduced motion and with more contrast. It also gives every site one font, since RemixCN loads none.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4911 node apps/docs/preview.ts <before folder>
PORT=4912 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1505/navigation-menu.ts --before http://localhost:4911 --after http://localhost:4912 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## Changes to the shared records

[#1547](https://github.com/janhesters/remixcn/issues/1547) edits the shared parity records once for all the batches, so this batch leaves them as they are. [`resolved/1505.json`](../../resolved/1505.json) settles the findings `outstanding.json` gives #1505. Every line concerns `navigation-menu` only, and its evidence is [the Nova comparison](../../navigation-menu.md#nova-comparison) with [its measurements](../../evidence/navigation-menu/1505/summary.md).

| Record | ID | Proposed | Owner until then |
| --- | --- | --- | --- |
| `prior-decisions.md` | Rows 73, 74 | Fixed | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `prior-decisions.md` | Rows 15, 31 | Fixed for Navigation Menu | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `outstanding.json` | Row 10, edges and lines | Fixed for Navigation Menu: its panel has shadcn's 1px ring. Take `navigation-menu` out of the row's list | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| `outstanding.json` | Row 23, remaining Vega measures | Fixed for Navigation Menu: with one font, every size matches. Take `navigation-menu` out of the row's list | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| `outstanding.json` | Rows 5, 8, 9 | Stay Keep. The focus outline, the text color and the font are as they were | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| `style-differences.md` and `styles/navigation-menu.json` | `navigation-menu-1829f`, `-e10aa`, `-2c72a`, `-72fde`, `-07865`, `-ed9f8` | Fixed: the buttons' padding and gap | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and `styles/navigation-menu.json` | `navigation-menu-2a27a`, `-0318e` | Fixed: the Docs link's padding and gap | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and `styles/navigation-menu.json` | `navigation-menu-6cfec`, `-5509a` | Fixed: the panel's shadow | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `style-differences.md` and `styles/navigation-menu.json` | `navigation-menu-8f230` | Fixed: the list keeps to one row at 390 | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `states.md` | The pointer over Navigation Menu's buttons | Drop the row: fixed | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `popups.md` | The panel's height, Enter, and the switch between two panels | Drop both rows: fixed | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `sweep-410.md` | Navigation Menu's row | Fixed: 6px by 10px padding, one row at 390 | [#1547](https://github.com/janhesters/remixcn/issues/1547) |
| `rows/250.json` | Navigation Menu's row | Stays Pending while other issues own open findings. Its summary can drop the sizes, Enter and the arrow keys | [#1547](https://github.com/janhesters/remixcn/issues/1547) |

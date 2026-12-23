# Batch #1490: Button and Button Group

[#1490](https://github.com/janhesters/remixcn/issues/1490) settles rows 15, 37 and 58 of the [earlier decisions](../../prior-decisions.md#decisions) for Button: the pointer over a button, a small button's line height and the As Link corner. It also fixes what the comparison found beyond them: the end corners of a group whose trigger opens a popover, an open outline button's fill in dark, and the shadow of a group's text, Button Group's own leftover of row 23. [`button.md`](../../button.md#nova-measures-1490) and [`button-group.md`](../../button-group.md#nova-measures-1490) have the results, and [`evidence/button/1490/`](../../evidence/button/1490/) and [`evidence/button-group/1490/`](../../evidence/button-group/1490/) the measurements and pictures.

- [`sizes.ts`](sizes.ts) opens shadcn's Button and Button Group pages and two RemixCN builds, before and after, at 1280×800 and 390×844, in light and dark. It reads every button, group text and separator of each compared example at rest and with keyboard focus, and its menu button while the menu is open. It presses the Size and As Link examples with a mouse or a finger inside each edge, and with Enter and Space. It reads the build after again with more contrast, in forced colors and with reduced motion, and pictures the three sites beside each other at one scale.
- [`catalog.ts`](catalog.ts) opens all 66 component pages on the same three sites and reads the cursor over each button that works and each small button's line height, since most pages show a button.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4763 node apps/docs/preview.ts <before folder>
PORT=4764 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1490/sizes.ts --before http://localhost:4763 --after http://localhost:4764 --before-ref <commit> --after-ref <commit> --only button --out <scratch folder>
node docs/component-parity/batches/1490/sizes.ts --before http://localhost:4763 --after http://localhost:4764 --before-ref <commit> --after-ref <commit> --only button-group --out <another scratch folder>
node docs/component-parity/batches/1490/catalog.ts --before http://localhost:4763 --after http://localhost:4764 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

They reach ui.shadcn.com, so no check lane runs them.

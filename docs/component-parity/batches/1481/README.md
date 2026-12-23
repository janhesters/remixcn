# Batch #1481: default colors

[#1481](https://github.com/janhesters/remixcn/issues/1481) settles rows 1 to 4, 6 and 7 of the [earlier decisions](../../prior-decisions.md#decisions): the defaults that were darker or stronger than shadcn's only for contrast. [`colors.md`](../../colors.md) has the results, and [`evidence/colors/1481/`](../../evidence/colors/1481/) the measurements and pictures.

- [`colors.ts`](colors.ts) opens shadcn's Button, Input, Select, Checkbox, Card and Marker pages and two RemixCN builds, before and after, at 1280×800 and 390×844, in light and dark. It reads each part's border, fill, text, shadow and focus outline as sRGB at rest, on hover, with keyboard focus, checked and open, and pictures the same crop on all three. For Select it also reads the open list, its label, its highlighted option and another option, with the pointer where it opened the list, on an option, and moved away. For Marker it stops the shimmer halfway and reads its gradient. It reads the build after again with more contrast asked for and in forced colors, with the contrast ratios.
- [`catalog.ts`](catalog.ts) opens all 66 component pages on the same three sites, in light and dark. It compares the theme's tokens inside the previews and counts the borders, fills and texts that still paint a former color.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4753 node apps/docs/preview.ts <before folder>
PORT=4754 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1481/colors.ts --before http://localhost:4753/ --after http://localhost:4754/ --before-ref <commit> --after-ref <commit> --out <scratch folder>
node docs/component-parity/batches/1481/catalog.ts --before http://localhost:4753/ --after http://localhost:4754/ --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

They reach ui.shadcn.com, so no check lane runs them.

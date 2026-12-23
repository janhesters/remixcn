# Batch #1487: control states and motion

[#1487](https://github.com/janhesters/remixcn/issues/1487) settles the shared part of rows 11, 12, 15 and 16 of the [earlier decisions](../../prior-decisions.md#decisions): the invalid ring, the length of color changes, the cursors of disabled controls and the fill of disabled fields. [`states.md`](../../states.md) has the results, and [`evidence/states/1487/`](../../evidence/states/1487/) the measurements and pictures.

- [`states.ts`](states.ts) opens 21 of shadcn's component pages and two RemixCN builds, before and after, at 1280×800 and 390×844, in light and dark. It reads each part's border, fill, ring, focus outline, opacity, cursor and transition at rest, with keyboard focus, invalid, checked and disabled, and pictures the same crop on all three. It reads the control, addon and button inside a disabled Input Group too, each with the opacity it paints at, its parents' included, and opens Dialog, Alert Dialog, Sheet and Drawer to read how the overlay behind each fades. It reads the build after again with more contrast, in forced colors and with reduced motion.
- [`catalog.ts`](catalog.ts) opens all 66 component pages on the same three sites and reads how long each part's colors take to change and which cursor each control shows. shadcn's Sidebar and Typography pages show no live preview, so it reads those demos' own pages.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4763 node apps/docs/preview.ts <before folder>
PORT=4764 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1487/states.ts --before http://localhost:4763 --after http://localhost:4764 --before-ref <commit> --after-ref <commit> --out <scratch folder>
node docs/component-parity/batches/1487/catalog.ts --before http://localhost:4763 --after http://localhost:4764 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

They reach ui.shadcn.com, so no check lane runs them.

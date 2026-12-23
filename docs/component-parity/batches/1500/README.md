# Batch #1500: Checkbox, Radio Group and Switch beside Nova

[#1500](https://github.com/janhesters/remixcn/issues/1500) matches the press areas, sizes and choice cards of Checkbox, Radio Group and Switch to shadcn's Nova style. The Nova comparison sections of [`checkbox.md`](../../checkbox.md#nova-comparison), [`radio-group.md`](../../radio-group.md#nova-comparison) and [`switch.md`](../../switch.md#nova-comparison) have the results, and [`evidence/controls/1500/`](../../evidence/controls/1500/) the measurements and pictures.

[`controls.ts`](controls.ts) compares the three in Nova with two RemixCN builds, before and after, at 1280×800 and 390×844 with touch, in light and dark.

- **The reference.** `https://ui.shadcn.com/preview/base/<component>-example?preset=b0` draws shadcn's own examples with the default preset, which is Nova with the Neutral theme.
- **One sheet per control.** The script copies the control each page rendered into one sheet of the same layout, font and words, so only the control can differ. The copies are at rest, checked, disabled and invalid, and Switch's also small.
- **States.** It reads and pictures them at rest, with keyboard focus and in forced colors, and counts the pixels each paints differently from Nova.
- **Press areas.** It counts the pixels around each copy that take a press, and how far they reach. Chromium reports one more pixel at the start and the top than the style sets, on all three.
- **Presses.** On the docs pages, it clicks, or taps on the phone, a pixel inside each side of shadcn's area and a pixel or two past it, on an enabled and a disabled control. It uses Space and the arrow keys.
- **Which control answers.** With real clicks and taps, it presses a control whose label is hidden, a table's checkbox without a visible label, a label, each pixel between two rows, and a disabled control, and records which control of the page changed. It also counts the pixels that lie in two areas at once.
- **Other targets.** On the ten component pages [row 153](../../prior-decisions.md#decisions) names, it looks for an area that covers another button, link, field, label or control, also in the popups their examples open, and for two controls whose areas overlap.
- **Controls close together.** On both home pages, it clicks and taps each pixel between the two radios, the checkbox and the switch that stand side by side without visible labels. In a radio group's own column, it copies two radios as direct children of the group and counts the pixels each takes between and around them.
- **The docs examples.** It measures choice cards, gaps and sizes in the examples of shadcn's pages beside RemixCN's.
- **Starting choices.** It compares the radios checked in the server's HTML with the ones still checked once the examples run ([row 112](../../prior-decisions.md#decisions)).

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4891 node apps/docs/preview.ts <before folder>
PORT=4892 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1500/controls.ts --before http://localhost:4891 --after http://localhost:4892 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

The evidence names `dfaaef289` as the build after. It's this branch's `08f6f2513` before a rebase onto main, which left the three controls, their mixins and both home page compositions as they were.

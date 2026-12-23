# Batch #1501: Slider beside Nova

[#1501](https://github.com/janhesters/remixcn/issues/1501) matches Slider's press area, touch drags and disabled cursor to shadcn's Nova style. [`slider.md`](../../slider.md#nova-comparison) has the results, and [`evidence/slider/1501/`](../../evidence/slider/1501/) the measurements and pictures.

[`slider.ts`](slider.ts) drives shadcn's live Slider page and two RemixCN builds, before and after, at 1280×800 and 390×844, in light and dark.

- **Looks.** It reads the size and color of each example's track and range, and a thumb's painted pixels across the track, since a native thumb has no element to read.
- **Mouse.** It presses the lead's thumb farther and farther off its middle, in six directions, then drags it 30px. A thumb is taken in place when the value moves only with the drag.
- **Touch.** It drags the lead 80px at seven angles from the thumb, the edge of its area, the track and the band beside the track, with real touch input through Chromium's DevTools protocol, and reads whether the page scrolled.
- **Range, keys, vertical, controlled and disabled.** It pushes one thumb into the other and presses keys after it, drags a vertical slider, and presses the controlled and the disabled one.
- **Other pages.** It takes the slider on the Field, Message Scroller and Progress pages 11px off its middle by touch, and drags it at 60°.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1501/slider.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It takes about half a minute. It reaches ui.shadcn.com, so no check lane runs it.

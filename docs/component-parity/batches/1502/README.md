# Batch #1502: Spinner beside Nova

[#1502](https://github.com/janhesters/remixcn/issues/1502) draws Spinner with Lucide's `loader-circle`, the icon of shadcn's Nova style. [`spinner.md`](../../spinner.md#nova-comparison) has the results, and [`evidence/spinner/1502/`](../../evidence/spinner/1502/) the measurements and pictures.

[`spinner.ts`](spinner.ts) compares shadcn's Spinner page, which draws Nova, with two RemixCN builds, before and after, at 1280×800 and 390×844, in light and dark.

- **The examples.** It reads each spinner's drawing, size, stroke, color, border, spacing, turn, cursor and name in the eight examples both pages have, and pictures them with every ring at the start of its turn.
- **The drawing.** It draws one spinner at 32px in black or white, eight times as large, and counts the pixels that differ from shadcn's.
- **The turn.** It sets the animation to 250ms, a quarter of the turn, with and without reduced motion.
- **The pointer.** It clicks the spinner, or taps it on the phone.
- **The other pages.** It lists the rings on the pages of the other ten components that row 60 names.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4871 node apps/docs/preview.ts <before folder>
PORT=4872 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1502/spinner.ts --before http://localhost:4871 --after http://localhost:4872 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it. Message and Questionnaire show their spinner only after an action, so a search covers them. It counts a build's files with the old ring:

```sh
grep -rlE 'M12 3a9 9 0 1 0 9 9([^h]|$)' <folder> | wc -l
```

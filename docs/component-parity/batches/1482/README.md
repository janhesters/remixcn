# Batch #1482: the examples' frames beside Nova

[#1482](https://github.com/janhesters/remixcn/issues/1482) matches the frame around the docs' examples, with its preview and its code box, to shadcn's docs. [`frames.md`](../../frames.md) has the results, and [`evidence/frames/1482/`](../../evidence/frames/1482/summary.md) the measurements and pictures.

[`frames.ts`](frames.ts) reads shadcn's live pages and two RemixCN builds, before and after, at 1280×800 and 390×844.

- **Parts.** On Button, Input, Select, Checkbox and Card, in light and dark, it reads the size, padding, fill, border, corner and shadow of the lead's frame, preview, code box, View Code and copy button, and the code's text and line numbers, folded and open. Colors are the pixels Chromium paints.
- **Sizes.** On 64 component pages, in light, it reads the height and padding of every preview both sites show. shadcn's Typography page redirects, and its Sidebar page shows the demo in a frame of its own, so those two have nothing to pair. RemixCN names Inter and loads no font, so the script gives its pages the Inter face from `registry/presets/`, and text wraps as it does for a reader who has it.
- **Command.** It types "cal" into the lead and reads the menu's height before and after.
- **Pictures.** For the five pages, in both windows and themes, `pairs/<page>-<window>-<theme>-page.webp` shows the whole window at its own size, and `-frames.webp` the frame at twice its size, folded and open, with Default and Outline on Button. Every side of a picture has the same scale.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1482/frames.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It takes about two minutes, and `--only <component>` reads one component. It reaches ui.shadcn.com, so no check lane runs it.

## Changes left to #1547

This change leaves the records that several components share, and those of single components, as main has them, so it can't conflict with other components' changes. [#1547](https://github.com/janhesters/remixcn/issues/1547) makes the edits below once the batch has landed. Until then, the checklist's texts still describe the older frame.

[`resolved/1482.json`](../../resolved/1482.json) already settles rows 39, 41 and 56 as `outstanding.json` gives them to #1482, so that file needs no edit. There are no new findings. The evidence for every line below is [the comparison](../../frames.md) and [its measurements](../../evidence/frames/1482/summary.md).

| Row | Components | Proposed result | Evidence | Still open, and who owns it |
| --- | --- | --- | --- | --- |
| 39, the preview's frame | all 66 | Fixed | [Previews on every page](../../frames.md#previews-on-every-page) | Heights that come from the example itself: rows 23 and 38, with [#1477](https://github.com/janhesters/remixcn/issues/1477), [#1478](https://github.com/janhesters/remixcn/issues/1478) and [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| 41, the shared frame around the placed examples | Chart, Questionnaire | Fixed | [Questionnaire and Chart](../../frames.md#questionnaire-and-chart) | Where the page places them: [#1516](https://github.com/janhesters/remixcn/issues/1516) |
| 56, Command's height while filtering | Command | Fixed | [Command while filtering](../../frames.md#command-while-filtering) | Nothing |

### `rows/244.json`, `rows/246.json` and `rows/249.json`

All five components stay `pending`, since other issues own the rest of what each summary names. For each, add [PR #1552](https://github.com/janhesters/remixcn/pull/1552) to `fix`, which Command's entry doesn't have yet, and `frames.md` to `evidence`, and change its `summary`:

| File | Component | Row | Today | Proposed |
| --- | --- | --- | --- | --- |
| `rows/244.json` | Empty | 39 | "The text colors, inherited type, docs preview size and input height still differ" | "Since #1482, the docs preview's padding matches too. The text colors, inherited type and input height still differ" |
| `rows/246.json` | Chart | 39, 41 | "The chart colors and font, which stay after #232, and the docs preview's padding still differ." | "The chart colors and font, which stay after #232, still differ. Since #1482, the examples sit in the reference's frame. #1516 owns the lead, which the reference shows without one." |
| `rows/246.json` | Progress | 39 | "The colors, font and motion timing, which stay after #232, and the docs preview's padding still differ." | "The colors, font and motion timing, which stay after #232, still differ. Since #1482, the docs preview has the reference's padding." |
| `rows/246.json` | Slider | 39 | "The colors and font, which stay after #232, and the docs preview's padding still differ." | "The colors and font, which stay after #232, still differ. Since #1482, the docs preview has the reference's padding." |
| `rows/249.json` | Command | 39, 56 | "The docs preview's width at 390 and the lead's height while filtering come from the site's preview, which #410 checks." | "Since #1482, the docs preview's width at 390 and the lead's height while filtering match the reference's." |

### `README.md`

Add this section before "The home page's gallery":

```md
## The examples' frames

[`frames.md`](frames.md) compares the frame around the examples, its preview and its code box, with shadcn's before and after [#1482](https://github.com/janhesters/remixcn/issues/1482), on Button, Input, Select, Checkbox and Card, and the size of every preview both sites show, on 64 pages. That issue settled rows 39 and 56 of the earlier decisions, and the shared frame of row 41. So a report from before it that names a preview's 24px padding, or examples 308px wide on a phone against 260px, describes the older look. [`batches/1482/`](batches/1482/README.md) holds the captures.
```

### The components' own records

| File | Row | Proposed edit |
| --- | --- | --- |
| [`aspect-ratio.md`](../../aspect-ratio.md), its result | 39 | Say that #1482 matched the preview's frame. The language controls stay with [#1517](https://github.com/janhesters/remixcn/issues/1517) and the text size with [#1518](https://github.com/janhesters/remixcn/issues/1518) |
| [`command.md`](../../command.md), its result and finding 11 | 39, 56 | Say that #1482 fixed the preview's width and the lead's height, which stays at 312px. The order of an equal match next to a disabled item still differs |
| [`slider.md`](../../slider.md), what stays different | 39 | Take out the row about the 308px track, which is now 260px wide at 390, as the reference's is |

### `style-differences.md` and `style-reasons.json`

They hold the measurements of an older build, so a new run settles them rather than an edit. It should find [#1482](https://github.com/janhesters/remixcn/issues/1482)'s rows gone, apart from what [stays different](../../frames.md#what-stays-different), and then `preview-width` in `style-reasons.json` has no use.

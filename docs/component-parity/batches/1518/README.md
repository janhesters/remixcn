# Batch #1518: the docs page around the examples, beside Nova

[#1518](https://github.com/janhesters/remixcn/issues/1518) matches what every component page shares outside its examples' frames to shadcn's docs: the text's size and leading, the installation tabs, the header, the search, the title's buttons, the outline and the phone's Menu. The rules live in `apps/docs/app/public/docs.css`, and no component in `registry/` changed.

- [`dispositions.md`](../../evidence/docs-pages/1518/dispositions.md) settles each of the issue's 143 measured rows with shadcn's value and RemixCN's before and after, in light and dark at 1280×800 and 390×844. [`kept.ts`](kept.ts) gives the reason for each row that still reads another value.
- [`targets.md`](../../evidence/docs-pages/1518/targets.md) measures how far each control takes a mouse press or, on a phone, a tap, on Button, Dialog and Accordion, and the text eight components' examples inherit from the page.
- [`pairs/`](../../evidence/docs-pages/1518/pairs/) sets shadcn's page, RemixCN before and RemixCN after side by side at one scale: the page, an example, a tab opened with an arrow key and its focus ring, the open search and the open Menu.

## What stays different on purpose

- The search button shows its shortcut's keys, which shadcn's no longer does, so a reader can learn Ctrl+K from it.
- `/` doesn't open the search, as an earlier decision settled, so speech input can't open it by accident.
- A reader who asks for more contrast, or uses forced colors, gets the search's borders, rings and overlay, and an opaque Menu. The default look is shadcn's.
- Below 24rem the header's parts sit closer together, so a 360px phone keeps the header on one row with the larger controls.
- The titles keep RemixCN's added descriptions and real links.

## Rerun it

Build each commit with `node --import remix/node-tsx apps/docs/build.ts --out <folder>`, and serve both:

```sh
PORT=4551 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=4552 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1518/pictures.ts --before http://localhost:4551 --after http://localhost:4552 --before-ref <commit> --after-ref <commit> --out docs/component-parity/evidence/docs-pages/1518
```

For the rows, copy each build to `dist/site` in turn and measure Dialog's page, which has every shared part:

```sh
node docs/component-parity/styles.ts dialog --local --out <before or after folder>
node docs/component-parity/batches/1518/dispositions.ts --before <before folder> --after <after folder> --out docs/component-parity/evidence/docs-pages/1518
```

`styles.ts` exits with 1 while its record holds the older differences, which is expected here.

## Shared files left for #1547

[#1547](https://github.com/janhesters/remixcn/issues/1547) applies these after the batch, so this change leaves each file as main has it.

### `outstanding.json` and `prior-decisions.md`

| Row | Components | Proposed result | Evidence | Still open, and who owns it |
| --- | --- | --- | --- | --- |
| 40, the page's text size | all 66 | Fixed: 15px on 26.25px at 1280 and 18.9px on 33.075px at 390, which an example's parts without their own size inherit | [Inherited text](../../evidence/docs-pages/1518/targets.md#the-text-an-example-inherits-from-its-page) | Nothing. The reference's Geist against RemixCN's Inter stack stays decided |

### `style-differences.md`, `style-reasons.json` and `styles/docs-pages.json`

They hold the measurements of an older build, so a new run settles them rather than an edit. It should find the 143 rows of #1518 as [`dispositions.md`](../../evidence/docs-pages/1518/dispositions.md) does. Each kept row then needs the reason `kept.ts` gives it in place of reasons 51 to 54, 57, 62 to 69 and 71 to 73. No row stays open with #1518.

### The components' own records

Each says that the page's text is 16px on a 24px line against the reference's 15px on 26.25px. Since #1518 both are 15px on 26.25px at 1280, and 18.9px on 33.075px at 390:

| File | Where |
| --- | --- |
| [`accordion.md`](../../accordion.md) | Findings, the font. Multiple's and RTL's first panel no longer differ by the page's text |
| [`aspect-ratio.md`](../../aspect-ratio.md) | The result, which names #1518 for the text size |
| [`chart.md`](../../chart.md) | What remains, 6 |
| [`empty.md`](../../empty.md) | Finding 7, and `rows/244.json`'s "inherited type" for Empty |
| [`progress.md`](../../progress.md) | What remains, 6 |
| [`questionnaire.md`](../../questionnaire.md) | The look, 9 |
| [`skeleton.md`](../../skeleton.md) | Type and colors, 7 |
| [`spinner.md`](../../spinner.md) | Type and colors, 11 |
| [`trace.md`](../../trace.md) | Look, 10 |

### `SOURCES.md`

All upstream files are at the shadcn/ui commit `SOURCES.md` pins. Add to what changed:

| Row | Upstream | Add |
| --- | --- | --- |
| The chrome: `chrome.tsx` and its rules in `docs.css` | `apps/v4/components/site-header.tsx`, `mobile-nav.tsx`, `mode-switcher.tsx` | Since #1518, the header is 3.5rem high below 64rem, its controls are 2rem with the reference's hover, the small buttons take a tap 0.5rem around them, and the Menu's links fill their rows over a blurred page |
| The article: `PageHeader`, `TitlePager`, `FooterPager` and its rules | `apps/v4/app/(app)/docs/[[...slug]]/page.tsx`, `apps/v4/components/docs-toc.tsx` | Since #1518, the text is 15px on 26.25px from 40rem, an example's title and description read as the page's, and the outline's links fill the column |
| `copy-page.tsx` and its rules | `apps/v4/components/docs-copy-page.tsx` | Since #1518, both buttons have the reference's sizes, corners and hover |
| `search.tsx` | `apps/v4/components/command-menu.tsx` | Since #1518, the button and the dialog have the reference's look, with its arrow and dashed circle before a page's title. The button keeps its shortcut's keys |
| `install-tabs.tsx` | `apps/v4/components/code-tabs.tsx` | Since #1518, the tabs are the reference's underlined words, and an arrow key opens the next one |

### `apps/docs/app/sitemap-dates.json`

No route's content or structured data changed, only its look, so no date changes.

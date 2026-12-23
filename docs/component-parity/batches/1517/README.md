# Batch #1517: the languages of the right-to-left examples beside Nova

[#1517](https://github.com/janhesters/remixcn/issues/1517) puts shadcn's two controls above each right-to-left example: a picker for Arabic, Hebrew and English, and a button that opens a note about the translations. It settles row 42 of the [earlier decisions](../../prior-decisions.md#decisions) and the measured difference `docs-pages-18cf6`. [`evidence/languages/1517/`](../../evidence/languages/1517/summary.md) has the measurements and pictures.

[`languages.ts`](languages.ts) reads shadcn's live pages and two RemixCN builds, before and after, at 1280×800 and at 390×844 with touch, in light and dark.

- **Controls.** On Hover Card's page, it reads the size, padding, border, corner, fill, color and text of the bar, the picker, its list, the note's button and the note. It finds the area that takes a press by asking the page what's at each point, and presses 3px from each control's corner with a mouse or a finger. Then it picks English with the keyboard and follows Tab from the picker to the note's button and into the example.
- **Examples.** On each of the 57 pages, it reads the example as it starts, switches it to Hebrew, English and back to Arabic, and checks the direction, `lang`, script and sideways scroll each time. It reads shadcn's direction the same way, once, in the light desktop window.
- **Pictures.** `pairs/<window>-<theme>-<state>.webp` shows Hover Card's example on shadcn's page, before and after, at one scale: at rest, in English, in Hebrew, with the list open, with the note open, and with the focus on each control.

## Results

| Part | shadcn Nova | Before | After |
| --- | --- | --- | --- |
| Bar | 64px tall, 16px of side padding, a 1px line below | Missing | Same |
| Picker | 144×28px, 8px corners, a 1px border, 14px text on 20px lines | Missing | Same |
| Picker's list | 144×92px, 10px corners, 28px rows, the chosen row over the picker, or below it on a phone | Missing | 150×94px, the rest the same |
| Note's button | 28×28px, 8px corners, a 16px icon | Missing | Same |
| Note | 224×206px, 10px corners and padding, 12px text on 16px lines, 4px below its button, their ends in line | Missing | 224×208px, the rest the same |
| Area that takes a press | The picker's and the button's own size | Missing | Same |
| Tab order | Picker, note, example | Example | Picker, note, example |
| Focus after Escape | Back on the note's button | Missing | Same |
| Languages | Arabic first, with Hebrew and English | Arabic only | Same |

All 57 examples read in the right direction and language in both windows and themes. shadcn's Typography and Sidebar pages show no picker to compare with where the script looks: Typography's page redirects, and Sidebar's shows its examples in frames of their own.

After this capture, review of the PR changed four examples: Combobox keeps the reader's chips across a switch, Command and Carousel say their status in the new language, Carousel also keeps its slide in Firefox, and Collapsible's hidden label is translated. `test/site-example-languages.test.e2e.ts` covers the first three. The controls didn't change.

## What stays different

| Difference | Why |
| --- | --- |
| The list and the note are 2px taller, and the list is 6px wider | The registry's Popover and Select draw a 1px border inside their size where shadcn draws a ring around it, and the list grows with its longest name. Those components' own records have it |
| The open note's button keeps its fill | The registry's ghost Button keeps it while what it opens is open. The button on shadcn's docs page doesn't |
| The picker is named Example language and the button About the translations | shadcn's picker has no name, and its button is named Toggle, which doesn't say what it opens |
| The note's Arabic and Hebrew read from the right | shadcn sets no direction on them, so each last period sits on the wrong side |
| Without JavaScript, the picker is gone and the note still opens | The picker needs the script, so it would do nothing |
| The dialogs' and sheets' Close buttons, Pagination's hidden "More pages" and Collapsible's hidden "Toggle details" are translated too | shadcn leaves them in English, so a screen reader would read English words as Arabic |
| In light, the text is `rgb(10, 10, 10)` instead of black. In dark, the note's button fills with `rgb(38, 38, 38)` at 50% under the pointer instead of `rgb(64, 64, 64)` at 50% | RemixCN's tokens are shadcn's Neutral theme, value for value. shadcn's docs site draws its own controls in slightly different colors |
| Focus rings are outlines | They stay visible in forced colors, as on every other control |

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1517/languages.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

`--part controls` takes about a minute and `--part examples` about two. When a page doesn't load, `--retry` with the same folder reads only that example again. It reaches ui.shadcn.com, so no check lane runs it.

## Shared records left to #1547

This batch changes no shared record and no row file. [#1547](https://github.com/janhesters/remixcn/issues/1547) makes the edits below once the batch has landed. The evidence for each is [the summary](../../evidence/languages/1517/summary.md). [`resolved/1517.json`](../../resolved/1517.json) settles row 42 for its 57 components, so `outstanding.json` needs no change. Nothing of row 42 stays open.

| Record | Finding | Components | Proposed |
| --- | --- | --- | --- |
| `prior-decisions.md` | 42 | all 57 | Say that #1517 fixed it |
| `style-differences.md`, `styles/docs-pages.json` | `docs-pages-18cf6` | every page with a right-to-left example | Fixed: remove the exception and the `language` reason, and the lines that say RemixCN has neither control. The next run of `styles.ts` measures both controls |
| `page-specs.ts` | `docs-pages-18cf6` | every page with a right-to-left example | Drop the comment that RemixCN has neither control. Its selectors already name the new ones |
| `aspect-ratio.md`, its result, and `rows/235.json`, `aspect-ratio` | 42 | aspect-ratio | Drop the language controls from what still differs, and add this evidence and PR |
| `rows/249.json`, `command` | 42 | command | Drop #1517 from what the row waits for |
| `frames.md`, what stays different | 42 | all 57 | Remove the row about the missing language picker |
| `hover-card.md`, its RTL row and finding 10, `popover.md`, `tooltip.md`, `field.md` and `label.md` | 42 | hover-card, popover, tooltip, field, label | Say that the controls are there since #1517 |
| `README.md` | 42 | all 57 | Add a section on the examples' languages that links this file |

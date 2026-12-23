# Batch #1510: Kbd and Typography beside Nova

[#1510](https://github.com/janhesters/remixcn/issues/1510) gives a key in an Input Group shadcn's 5px corners and Typography's inline code its fixed 4px, and checks the sizes, spacing and colors of both components. [`evidence/`](evidence/) has the measurements and pictures: [`summary.md`](evidence/summary.md) lists every value that changed or still differs, and [`text.json`](evidence/text.json) has them all.

| Input | Value |
| --- | --- |
| Captured | 2026-12-23, by [`text.ts`](text.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Kbd's reference | https://ui.shadcn.com/docs/components/base/kbd, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, style `base-nova` |
| Typography's reference | Each example's standalone view, such as https://ui.shadcn.com/view/new-york-v4/typography-inline-code, since the Base UI page redirects to [Typeset](https://ui.shadcn.com/docs/typeset), whose inline code is read too |
| Before | `3e8edf63f`, main's commit this change starts from |
| After | This change before its rebase onto Sidebar's Nova measures (#1507), `b08f98395` in the record. The rebase left Kbd, Input Group and Typography as they were |

Every side gets the same Inter and Geist Mono. Typography also gets the same words and width, 590px at 1280 and 260px at 390, and Kbd the same 16px text around it, so only the parts' own styles can differ.

## Results

| Measure | shadcn | Before | After |
| --- | --- | --- | --- |
| Corners of a key directly in an Input Group's addon | 5px | 6px | 5px |
| Corners of any other key | 6px | 6px | 6px |
| Size, padding and text of a key | At least 20×20px, 0px 4px, 12px | the same | the same |
| Fill and text of a key, light | rgb(245, 245, 245), rgb(115, 115, 115) | the same | the same |
| Gap of a group of keys | 4px | the same | the same |
| Corners of inline code | 4px | 6px | 4px |
| Padding and text of inline code | 3.2px 4.8px, 14px at weight 600 | the same | the same |
| Sizes, weights, tracking and line heights of Typography's other styles | | the same | the same |

Neither part has a border on any side. Pictures of shadcn, before and after at one scale:

- **Corners, eight times their size:** [light](evidence/pairs/corners-light.webp), [dark](evidence/pairs/corners-dark.webp).
- **Kbd, with a focused field and an open tooltip:** [desktop light](evidence/pairs/kbd-desktop-light.webp), [desktop dark](evidence/pairs/kbd-desktop-dark.webp), [phone light](evidence/pairs/kbd-phone-light.webp), [phone dark](evidence/pairs/kbd-phone-dark.webp).
- **Typography's styles:** [desktop light](evidence/pairs/typography-desktop-light.webp), [desktop dark](evidence/pairs/typography-desktop-dark.webp), [phone light](evidence/pairs/typography-phone-light.webp), [phone dark](evidence/pairs/typography-phone-dark.webp).
- **Typography's demo:** [desktop light](evidence/pairs/typography-demo-desktop-light.webp), [desktop dark](evidence/pairs/typography-demo-desktop-dark.webp), [phone light](evidence/pairs/typography-demo-phone-light.webp), [phone dark](evidence/pairs/typography-demo-phone-dark.webp).

What a reader does with them is the same on all three pages:

- **Presses.** A click, or on the phone a tap, on the middle of the K key focuses the search field, and one on Accept's key presses the button, as Enter and Space do. A key takes no press of its own.
- **More contrast, forced colors, reduced motion.** The corners stay 5px and 4px. In forced colors a key keeps its 1px border.
- **An app's own radius.** An app that sets `--radius-sm` keeps it on these keys and on inline code, as before.
- **Other pages.** The `/` key in Empty's search field is 5px too, as shadcn's. Tooltip's keys stay 6px, as shadcn's. The keys inside a group in Input Group's addon and in Command's rows stay 6px. shadcn's pages show no such key, and its rule leaves them at 6px.

## The measured differences

The [catalog comparison](../../style-differences.md) gave this issue 18 differences. One was a style to fix. The other 17 aren't differences of style: they're gone once both sides have the same text and width.

| Differences | What they are | Proposed result |
| --- | --- | --- |
| `kbd-7e614` | The corner of a key in an Input Group, 5px against 6px | Fixed |
| `kbd-81913`, `kbd-49796` | Ctrl + B is as tall as a line of the page's text. shadcn's docs set 15px text on a wide window and 18.9px on a phone, RemixCN's 16px. With the same text, both are 24px | Keep: the docs page's own text size |
| `typography-9f3c6`, `typography-101d0`, `typography-61854`, `typography-e5220`, `typography-89f75`, `typography-97649` | The demo's paragraphs wrap into more lines, since shadcn's standalone view is wider. At one width they're as tall as shadcn's | Keep: the width of the view |
| `typography-57f3e`, `typography-da06d`, `typography-2a1ba`, `typography-6f61e`, `typography-d17a8` | shadcn's paragraph was compared with RemixCN's lead, the first `p` of its Text example. Paragraph beside paragraph, both are 16px on a 28px line in the text color | No difference: the comparison paired two styles |
| `typography-d2372`, `typography-1422c`, `typography-d8446`, `typography-1131c` | shadcn's muted text was compared with the same lead. Muted beside muted, both are 14px on a 20px line | No difference: the comparison paired two styles |

The earlier decisions about both components:

| Row | About | Result |
| --- | --- | --- |
| 35 | Corners of Kbd and inline code | Fixed, in `resolved/1510.json` |
| 23 | Vega measures | None left in Kbd or Typography. [#1479](https://github.com/janhesters/remixcn/issues/1479) owns the row |
| 99 | Kbd's spoken names, such as "Command" | Kept: the keys look the same and read well. #1479 owns the row |
| 110 | Typography's own page | Kept: shadcn's address leads to Typeset. #1479 owns the row |

## What still differs

| Difference | shadcn | RemixCN | Owner |
| --- | --- | --- | --- |
| Text in light and dark (row 8) | rgb(0, 0, 0), rgb(255, 255, 255) | rgb(10, 10, 10), rgb(250, 250, 250) | #1479, the theme's colors |
| h1 in the Headings example | Centered, alone in its view | Starts with the h2, h3 and h4 below it. In the demo both sites start it at the edge | Proposed for #1479, to keep |
| Top margin of h2, h3, a paragraph, large and muted text | 0px, since each stands alone in its view | 24px to 40px after other text. In the demo, where both have text above, they're the same | None: the example's place |
| Inline code in Code Block's Typeset example | No fill and square corners | Typography's inline code | #1479, with [Code Block's finding 9](../../code-block.md) |
| Inline code on the Typeset page | 12.75px at weight 400, 4.46px corners: `typeset` scales it with its text | Typography's fixed 14px at weight 600 and 4px corners, as shadcn's Typography examples | None: another style |
| Height and shadow of Kbd's search field | 32px, no shadow | 36px, a small shadow | [#1492](https://github.com/janhesters/remixcn/issues/1492) |
| The field with text in it | No button | Chromium's own clear button, since the field is `type="search"` | Proposed for #1492, which owns the other search fields too |
| Keyboard focus (row 5) | 3px ring at 50% | 2px outline, 2px away | #1479, the shared focus style |
| Preview's width on a phone (`kbd-daf29`, `typography-f1fd7`, `typography-55266`) | 260px | 308px | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1510/text.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It takes about a minute and reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

[#1547](https://github.com/janhesters/remixcn/issues/1547) updates the records several components share once the batch has landed. This batch leaves them as they are on main and proposes:

| File | Finding | Components | Proposed change | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `rows/241.json`, `kbd` | 35 | kbd | Keep it pending. Drop "Kbd in an input group 6px against 5px" and "key radius" from `summary`, and add: "#1510 gave a key in an Input Group shadcn's 5px corners. Its other measures match." Add the evidence, and this change's pull request to `fix` | [`kbd.md`](../../kbd.md#nova-measures-1510), [`summary.md`](evidence/summary.md) | Rows 5, 8, 9, 23 and 99: #1479. The search field: #1492 |
| `rows/256.json`, `typography` | 35 | typography | Keep it pending. Drop "inline code's corners are 6px against shadcn's fixed 4px" from `summary`, and add: "#1510 gave inline code shadcn's 4px corners. At one width, every style has shadcn's size, spacing and height." Add the evidence, and this change's pull request to `fix` | [Results](#results), [`summary.md`](evidence/summary.md) | Rows 8, 9, 23 and 110: #1479 |
| `rows/256-table-data-table-typography.md` | 35 | typography | Say after the examples that #1510 fixed inline code's corners, and that the Headings example starts its h1 at the edge | [What still differs](#what-still-differs) | None |
| `sweep-410.md`, Kbd's and Typography's rows | 35 | kbd, typography | Say that #1510 fixed both corners | [Results](#results) | None |
| `prior-decisions.md`, row 35 | 35 | kbd, typography | Say that Kbd's and inline code's corners match since #1510 | [Results](#results) | Bubble and Tooltip: their own issues |
| `style-differences.md` and `styles/kbd.json`, `styles/typography.json` | The 18 above | kbd, typography | Compare again after the batch. Pair shadcn's `p` and `muted` views with RemixCN's paragraph and muted text in `style-specs.ts` | [The measured differences](#the-measured-differences) | #1479 |
| A new finding | None yet | typography | Record the Headings example's h1, centered on shadcn's page. A keep: a centered title over three headings at the edge would read as a mistake | [Desktop light](evidence/pairs/typography-desktop-light.webp) | #1479, proposed |
| A new finding | None yet | kbd, input-group and the other search examples | Decide once for all of them whether the fields stay `type="search"`, which gives a phone its search key and Chromium its clear button | [Kbd, desktop light](evidence/pairs/kbd-desktop-light.webp) | #1492, proposed |

`resolved/1510.json` settles row 35 already, so nothing in `outstanding.json` changes for it.

# Batch #1514: Table and Data Table beside Nova

[#1514](https://github.com/janhesters/remixcn/issues/1514) gives Table's examples shadcn's product names and Data Table shadcn's Nova controls, spacing and footer. [`evidence/`](evidence/) has the measurements and pictures: [`summary.md`](evidence/summary.md) lists every value, and [`table.json`](evidence/table.json) has them all. [`default-fonts.md`](evidence/default-fonts.md) and [`default-fonts.json`](evidence/default-fonts.json) hold the controls again in each site's own font.

| Input | Value |
| --- | --- |
| Captured | 2026-12-23, by [`table.ts`](table.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/table and https://ui.shadcn.com/docs/components/base/data-table, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, style `base-nova` |
| Before | `c3c5d1ee4`, main's commit this change starts from |
| After | `ef5160eca`, this change on main's `f4c943193`. The commits between the two bases change Resizable and Textarea only |

`table.ts` gives every side the same Geist, shadcn's font, so only the parts' own styles and words can differ. [In each site's own font](#in-each-sites-own-font) has what a reader gets without that. The pictures show shadcn, before and after at one scale.

## Results

The Data Table demo, at 1280px unless it says otherwise:

| Measure | shadcn | Before | After |
| --- | --- | --- | --- |
| Columns button | 102×32px, 10px corners, 14px text, 10px sides, 6px gap | 91×28px, 8px corners, 12.8px text, 10px and 6px sides, 4px gap | as shadcn |
| Email's sort button | 81×32px, 8px into its cell | 69×28px, at its cell's edge | as shadcn |
| Sort arrows | Lucide's `arrow-up-down` | Its own drawing | as shadcn |
| Amount's heading, past the amounts' end | 0px | 17px short, 9px on a phone | 0px |
| Weight of the emails | 400 | 500 | 400 |
| Row's menu button, from its cell's start | 8px | 22px | 8px |
| Space above the filter, and below the footer | 16px, 16px | 0px, 0px | 16px, 16px |
| Filter field | 32px high, 1px border, 10px corners, no shadow | the same | the same |
| Table's frame to Previous | 16px | 64px, 101px on a phone | 16px |
| Previous | 74×28px, 8px corners, 12.8px text, 1px border, filled | 98×32px, 10px corners, 14px text, no border or fill, a chevron | as shadcn |
| Next | 50×28px, the same look | 71×32px, the same look as its Previous | as shadcn |
| Previous to Next | 8px | 2px | 8px |
| Their text on a phone | 12.8px | Hidden, only a chevron | 12.8px |
| Footer's words | 0 of 5 row(s) selected. Previous Next | Also Rows per page and Page 1 of 1 | as shadcn |
| Placeholder | `Filter emails...` | `Filter emails…` | as shadcn |
| Their borders, light and dark | rgb(229, 229, 229), rgb(255, 255, 255, 0.15) | None on Previous and Next | as shadcn |

The Arabic demo has the same sizes, with a Columns button of 80×32px and an email sort button of 126×32px on both sites, once both draw Arabic in one font. Table's With Input and With Actions examples say Wireless Mouse, Mechanical Keyboard and USB-C Hub, and With Actions shares its columns' width as shadcn's does. The size, padding, weight and lines of Table's own rows, 40px, 37px and 36.5px high in the header, body and footer, were already shadcn's.

Pictures:

- **Data Table:** [desktop light](evidence/pairs/data-table-lead-desktop-light.webp), [desktop dark](evidence/pairs/data-table-lead-desktop-dark.webp), [phone light](evidence/pairs/data-table-lead-phone-light.webp), [phone dark](evidence/pairs/data-table-lead-phone-dark.webp).
- **Its filter focused:** [desktop light](evidence/pairs/data-table-filter-focused-desktop-light.webp), [desktop dark](evidence/pairs/data-table-filter-focused-desktop-dark.webp), [phone light](evidence/pairs/data-table-filter-focused-phone-light.webp), [phone dark](evidence/pairs/data-table-filter-focused-phone-dark.webp).
- **Its Columns menu open:** [desktop light](evidence/pairs/data-table-columns-open-desktop-light.webp), [desktop dark](evidence/pairs/data-table-columns-open-desktop-dark.webp), [phone light](evidence/pairs/data-table-columns-open-phone-light.webp), [phone dark](evidence/pairs/data-table-columns-open-phone-dark.webp).
- **A row's menu open:** [desktop light](evidence/pairs/data-table-row-actions-open-desktop-light.webp), [desktop dark](evidence/pairs/data-table-row-actions-open-desktop-dark.webp), [phone light](evidence/pairs/data-table-row-actions-open-phone-light.webp), [phone dark](evidence/pairs/data-table-row-actions-open-phone-dark.webp).
- **Sorted, with a row selected:** [desktop light](evidence/pairs/data-table-sorted-and-selected-desktop-light.webp), [desktop dark](evidence/pairs/data-table-sorted-and-selected-desktop-dark.webp), [phone light](evidence/pairs/data-table-sorted-and-selected-phone-light.webp), [phone dark](evidence/pairs/data-table-sorted-and-selected-phone-dark.webp).
- **In Arabic:** [desktop light](evidence/pairs/data-table-rtl-desktop-light.webp), [desktop dark](evidence/pairs/data-table-rtl-desktop-dark.webp), [phone light](evidence/pairs/data-table-rtl-phone-light.webp), [phone dark](evidence/pairs/data-table-rtl-phone-dark.webp).
- **With more than one page, which shadcn's page doesn't show:** [desktop light](evidence/pairs/data-table-with-more-pages-desktop-light.webp), [desktop dark](evidence/pairs/data-table-with-more-pages-desktop-dark.webp), [phone light](evidence/pairs/data-table-with-more-pages-phone-light.webp), [phone dark](evidence/pairs/data-table-with-more-pages-phone-dark.webp).
- **Table's With Actions, with its menu open:** [desktop light](evidence/pairs/table-actions-open-desktop-light.webp), [desktop dark](evidence/pairs/table-actions-open-desktop-dark.webp), [phone light](evidence/pairs/table-actions-open-phone-light.webp), [phone dark](evidence/pairs/table-actions-open-phone-dark.webp).
- **Table's demo:** [desktop light](evidence/pairs/table-lead-desktop-light.webp), [desktop dark](evidence/pairs/table-lead-desktop-dark.webp), [phone light](evidence/pairs/table-lead-phone-light.webp), [phone dark](evidence/pairs/table-lead-phone-dark.webp).
- **Forced colors:** [desktop](evidence/pairs/data-table-forced-colors-desktop-light.webp), [phone](evidence/pairs/data-table-forced-colors-phone-light.webp).

### In each site's own font

[`default-fonts.ts`](default-fonts.ts) measures the controls as the [catalog comparison](../../README.md#what-it-measures) does, with its own code: shadcn's page in the fonts it loads, and RemixCN's in the pinned Inter. Before is the catalog's record. All four views, wide and phone, light and dark, read the same. `bun run parity:styles data-table --local`, the catalog's own tool, reads the same widths and heights on this change.

| Pressable width | shadcn | Before | After | Around the words, on both | The words, shadcn and after |
| --- | --- | --- | --- | --- | --- |
| Columns | 104px | 90px | 102px | 44px | 60px in Geist, 58px in Inter |
| Email | 81px | 68px | 80px | 44px | 37px in Geist, 36px in Inter |
| الأعمدة (Columns) | 86px | 68px | 80px | 44px | 42px in Noto Sans Arabic, 36px in Noto Naskh Arabic |
| البريد الإلكتروني (Email) | 135px | 112px | 127px | 44px | 91px in Noto Sans Arabic, 83px in Noto Naskh Arabic |

- **Sizes.** All four are 32px high on both sites, 28px before. Their padding, gap, arrow and border take the same 44px, so what's left is the words' own width: 1 to 2px in English, and 6 to 8px in Arabic, 7.0% and 5.9%. The catalog lets a pressable width differ by 12% for its font. Neither Geist nor Inter has Arabic letters, so each page takes its next font for them: which one RemixCN's gets depends on the machine.
- **Presses.** Real clicks at 1280px and taps at 390px, 1.5px inside the top, bottom, left and right edges, sort by Email and open the Columns and row menus, in English and in Arabic, as on shadcn's page. A click 2px below does nothing on either site, and a tap there works on both. The row menu's button is 24×24px on both.
- **Spacing.** The two buttons have 10px of padding at each side and lines of 20px on both sites. RemixCN's also keep 4px above and below, inside the same height (row 14). A checkbox's cell has shadcn's 8px, and 0px at its end, in both directions.
- **Previous and Next.** They're 76px and 51px wide in English and 51px and 48px in Arabic, against 74px, 50px, 60px and 52px, with 22px around the words on both sites. shadcn's take no press here, since it disables both on a single page. Their lines are 19.2px against 22.4px high, from the text around each page's example, and both are 28px high ([#1490](https://github.com/janhesters/remixcn/issues/1490) settled that for every small button).

What a reader does with them reads the same on shadcn's page, before and after, apart from the rows under [What still differs](#what-still-differs):

- **Presses.** With a mouse, presses 1.5px inside each edge of Data Table's Columns and Email buttons and of the row menu button in Table's With Actions work, and one 2px below doesn't. On the phone, a tap 2px below works too, on shadcn's page as well.
- **Filter.** "abe" leaves one row and "0 of 1 row(s) selected.". "nobody" leaves "No results.".
- **Sort and select.** Email sorts up, then down. A row's checkbox says "1 of 5 row(s) selected.", and the page's checkbox selects all five and then none.
- **Menus.** Both are 176px wide, 4px below their button and end where it ends. A pressed column hides and the menu stays open. Escape gives focus back to the button.

## The measured differences

The [catalog comparison](../../style-differences.md) gave this issue 20 of these differences and [#1490](https://github.com/janhesters/remixcn/issues/1490) the two cursors.

| Differences | What they are | Proposed result |
| --- | --- | --- |
| `data-table-8303e`, `data-table-90f57`, `data-table-551db` | The filter's height and shadow, and the checkbox's corners | Already fixed on main through the shared Input and Checkbox, and measured again here |
| `data-table-b7673`, `data-table-d5b67`, `data-table-abe95`, `data-table-7ebf0`, `data-table-fa035`, `data-table-bec7c`, `data-table-2d1f8` | Height, padding, gap, text and corners of the Columns and sort buttons | Fixed |
| `data-table-92907` | The height a press reaches on those buttons | Fixed: 32px in both languages |
| `data-table-13831`, `data-table-19608` | The width a press reaches on Columns and Email | The buttons' own part is fixed: 44px around the words, as shadcn's. The words stay 2px and 1px narrower in Inter. Keep, the catalog's reason `font`: row 9, owned by [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `data-table-f143c`, `data-table-3a92f` | The same in Arabic | The buttons' own part is fixed the same way. The words stay 6px and 8px narrower in the machine's own Arabic font. Keep, the catalog's reasons `font` and `arabic-font`: row 9, owned by [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `data-table-d5b67` and `data-table-abe95`, what's left | 4px of padding above and below on the two buttons, 0px at shadcn | Keep, the catalog's reason `button-padding`: row 14, owned by [#1477](https://github.com/janhesters/remixcn/issues/1477). The buttons are as high as shadcn's |
| `data-table-2a134` | The place of the controls in the list the comparison made | Fixed for the footer: the rows per page no longer show here. The table's named scroll area and Amount's sort button stay, as rows 69 and 51 say |
| `data-table-19c6e`, `data-table-673c1` | Cells paired by their place in that list, a checkbox's cell with another one | No difference: the checkbox's cell has shadcn's 8px, 0px at its end |
| `data-table-fa4b9`, `data-table-44b30` | Rows of 41px and 40.5px | Keep: the rows are 41px apart on both sites. Half of a line's pixel falls into the row above or below |
| `data-table-89a41`, `table-023aa` | The cursor | Fixed by #1490 |

The earlier decisions about both components:

| Row | About | Result |
| --- | --- | --- |
| 23 | Vega measures | None left in either component. [#1479](https://github.com/janhesters/remixcn/issues/1479) owns the row |
| 36 | Data Table's filter field | Fixed, in `resolved/1514.json` |
| 51 | Paging | Kept, now with shadcn's look: Previous and Next are links to real pages, so they work without JavaScript. The rows per page and the page count show only when the rows need more than one page at some size, or a server pages them, since a reader then needs them. Amount sorts too |
| 69 | Scroll areas take focus | Kept. On shadcn's page Chromium makes the plain Table's scroll area a Tab stop by itself, and Arrow Right scrolls it, as here. In shadcn's Data Table, Tab goes to the first checkbox, from which Arrow Right scrolls too. RemixCN's area takes focus in every browser and has the table's name. It's one more Tab stop, also when nothing scrolls |
| 109 | Product names in capitals | Fixed, in `resolved/1514.json`. The correct totals, the row headers and the Arabic text's alignment stay |

## What still differs

| Difference | shadcn | RemixCN | Owner |
| --- | --- | --- | --- |
| Totals | $2,500.00 under every list | $2,250.00 and $750.00, the sums of the rows | Kept, row 109 |
| Amount's heading | Text | A sort button, with its arrow before the text | Kept, row 51 |
| Amounts in the Arabic demos | At the right, the line's start | At the line's end, with their heading | Kept, row 109 |
| Arrow of a sorted column | The same two arrows | One arrow, up or down | Kept, row 109: it shows the direction |
| Heading of the row menus' column | None | Actions, for screen readers only | Kept |
| Filter to Columns on a phone, in English | 0px, so they touch | 8px, as both have in Arabic | Kept: the filter is 198px wide instead of 206px |
| Table's frame to Previous on a phone, in English | 21px, from the docs page's larger text | 16px, as on a wide window | None: the docs page's own text size |
| Width of the words in a button (row 9) | Geist, and a web font for Arabic | Inter, and the machine's font for Arabic: 1 to 2px narrower in English, 6 to 8px on Columns and Email in Arabic | Keep, #1479, the shared font |
| Padding above and below in a button (row 14) | 0px | 4px on Columns and Email, 1px on Previous and Next, inside the same height | Keep, [#1477](https://github.com/janhesters/remixcn/issues/1477), so a label can wrap |
| Keyboard focus (row 5) | 3px ring | 2px outline, 2px away | #1479, the shared focus style |
| Text in light (row 8) | rgb(0, 0, 0) | rgb(10, 10, 10) | #1479, the theme's colors |
| Width of the examples, and so of their columns | 572px and 558px | 590px | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| Borders and grays with more contrast | Light grays | Darker ones, only under `prefers-contrast: more` | Kept, [#1481](https://github.com/janhesters/remixcn/issues/1481) |
| Checkbox in forced colors | Its own 1px border | The browser's native checkbox | Kept |

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1514/table.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
node docs/component-parity/batches/1514/default-fonts.ts --after http://localhost:4812 --after-ref <commit> --out <scratch folder>
```

Each takes about a minute and reaches ui.shadcn.com, so no check lane runs them.

## For the shared records

[#1547](https://github.com/janhesters/remixcn/issues/1547) updates the records several components share once the batch has landed. This batch leaves them as they are on main and proposes:

| File | Finding | Components | Proposed change | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `rows/256.json`, `table` | 109 | table | Keep it pending. Drop "The shared font, weights, grays and icons still differ" and "Cell weight 400 against 500 in the footer" from `summary`, and add: "#1514 gave the examples shadcn's product names. Rows, text and lines have shadcn's sizes." Add the evidence, and this change's pull request to `fix` | [Results](#results), [`summary.md`](evidence/summary.md) | Rows 5, 8 and 23: #1479 |
| `rows/256.json`, `data-table` | 36, 109 | data-table | Keep it pending. Drop "Paging by links and the shared control sizes, type and icons still differ" and "Filter input 36px against 32px (Vega); toolbar gap 12px against normal" from `summary`, and add: "#1514 gave the controls, the spacing and the footer shadcn's Nova look. Previous and Next stay real links, and the rows per page show when there's more than one page." Add the evidence, and this change's pull request to `fix` | [Results](#results), [`summary.md`](evidence/summary.md) | Rows 5, 8, 23, 51 and 69: #1479 |
| `style-differences.md`, `styles/data-table.json` | `data-table-13831`, `data-table-19608`, `data-table-f143c`, `data-table-3a92f`, `data-table-d5b67`, `data-table-abe95` | data-table | The widths fall inside the comparison's 12%, so they drop out when it runs again. If one is recorded, give it the reason `font`, or `arabic-font` in Arabic. Give the block padding the reason `button-padding` | [In each site's own font](#in-each-sites-own-font), [`default-fonts.md`](evidence/default-fonts.md) | Row 9: #1479. Row 14: #1477 |
| `rows/256-table-data-table-typography.md` | 36, 109 | table, data-table | Say under both "Still different" lists that #1514 fixed the product names, the filter, the Columns button and the footer's look | [Results](#results) | None |
| `sweep-410.md`, Table's and Data Table's rows | 36 | table, data-table | Say that #1514 measured both again | [Results](#results) | None |
| `prior-decisions.md`, rows 36, 51, 69 and 109 | 36, 51, 69, 109 | table, data-table | Say that Data Table's filter and the product names match, that its page links have shadcn's look, and what the keyboard does on shadcn's tables | [The measured differences](#the-measured-differences) | Row 36: Questionnaire's and Carousel's own issues |
| `style-differences.md` and `styles/table.json`, `styles/data-table.json` | The 22 above | table, data-table | Compare again after the batch | [The measured differences](#the-measured-differences) | #1479 |

`resolved/1514.json` settles Data Table's part of row 36 and row 109 already, so nothing in `outstanding.json` changes for them.

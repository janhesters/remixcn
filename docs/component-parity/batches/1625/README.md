# Batch #1625: Data Table's page links level with their footer

[#1625](https://github.com/janhesters/remixcn/issues/1625) repairs finding 4 of [#1479](https://github.com/janhesters/remixcn/issues/1479)'s family check. On a phone, Previous and Next sat 5.2px low in a row of 33.2px. They now fill a row of 28px, their own height, in every example.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`page-links.ts`](page-links.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark, with reduced motion |
| Reference | https://ui.shadcn.com/docs/components/base/data-table, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2` |
| Before | A static build of `c348fde5e`, main's commit this change starts from |
| After | A static build of `d69b73577`, this change's code |
| Font | RemixCN's pages get the pinned Inter file. Arabic letters come from the machine's fonts |

[`summary.md`](../../evidence/data-table/1625/summary.md) lists every value, and [`page-links.json`](../../evidence/data-table/1625/page-links.json) holds the same readings as data.

## Results

Light and dark have the same sizes. Each link is 28px high throughout, and the two are 8px apart.

| Row of the links, and how far they start below its top | shadcn | Before | After |
| --- | --- | --- | --- |
| Lead, 390×844 | 33.2px, 5.2px | 33.2px, 5.2px | 28px, 0px |
| Right to left, 390×844 | 28px, 0px | 33.2px, 5.2px | 28px, 0px |
| Controlled, Server, In the URL and States, 390×844 | not on its page | 33.2px, 5.2px | 28px, 0px |
| Lead, 1280×800 | 28.2px, 0.2px | 28.2px, 0.2px | 28px, 0px |
| Right to left, 1280×800 | 28px, 0px | 28.2px, 0.2px | 28px, 0px |
| Controlled, Server, In the URL and States, 1280×800 | not on its page | 28.2px, 0.2px | 28px, 0px |

| Lead and right to left, 390×844 | shadcn | Before | After |
| --- | --- | --- | --- |
| Footer, lead | 65.2px high | 65.2px | 60px |
| Footer, right to left | 60px high | 65.2px | 60px |
| Links below the middle of the selected count, lead | 2.6px | 2.6px | 0px |
| Links below the middle of the selected count, right to left | 0px | 2.6px | 0px |

### shadcn's two examples differ

#1479 measured this difference on the right-to-left example only and gave it to every example. shadcn's own lead has the same 5.2px. Its buttons there sit in a plain block (`space-x-2`), which takes the page's line height, and in the right-to-left example in a flex row (`flex gap-2`), which doesn't. So this change matches the right-to-left example, and moves the lead 5.2px away from shadcn's on a phone.

### Why it happened

Each link sat inline in its list item, so the item also made room for a line of the page's text. On the docs page that line is 33.1px high on a phone and 26.25px on a wide window.

### The repair

The list items of `styles.pageLinks` in `registry/examples/data-table.tsx` are flex containers, so each takes its link's height. The list, the links and the shared Pagination styles stay as they were.

## What stays the same

| What | RemixCN, before and after |
| --- | --- |
| Border, corners, fill, padding, text and opacity of the links | The same as shadcn's, apart from the text's color in light |
| Press area | Each link's whole 28px: a press 1.5px inside its top or bottom edge works, by mouse and touch |
| Next to the last page | Next turns off and focus moves to Previous, by mouse, touch and keyboard. Previous does the same on the first page |
| A link that is off | Takes no press and no focus |
| Without JavaScript, on the test fixture's table in the URL | Next leads to `?page=3`, the last page, and Previous back to `?page=2`. Both rows are 28px there, since the fixture's lines are shorter |
| Text at 200%, 390px and 320px | Both links are 56px high, whole and inside the footer, and the page doesn't scroll sideways. Where they take a line each, their row was 148.8px and is 128px |

## What stays different

- **The lead's row on a phone, 5.2px.** The ticket asks for level links in a 28px row in every example. All examples share one Data Table, and shadcn's right-to-left example is level too.
- **Links instead of buttons** ([earlier decision 51](../../prior-decisions.md#decisions), Keep). They work without JavaScript. The rows per page, the page count and the examples with several pages are RemixCN's own.
- **Fonts and text color** (decisions 8 and 9, Keep). They make the links 1 to 9px wider or narrower and change no height here.
- **Text at 200%.** shadcn's page scrolls sideways there. RemixCN's fits.

## Pictures

Each picture shows shadcn, before and after at one scale. The last row has no shadcn, since its page shows no table with a second page.

| What | 1280×800 | 390×844 |
| --- | --- | --- |
| Lead | [light](../../evidence/data-table/1625/pairs/lead-desktop-light.webp), [dark](../../evidence/data-table/1625/pairs/lead-desktop-dark.webp) | [light](../../evidence/data-table/1625/pairs/lead-phone-light.webp), [dark](../../evidence/data-table/1625/pairs/lead-phone-dark.webp) |
| Lead's footer | [light](../../evidence/data-table/1625/pairs/lead-footer-desktop-light.webp), [dark](../../evidence/data-table/1625/pairs/lead-footer-desktop-dark.webp) | [light](../../evidence/data-table/1625/pairs/lead-footer-phone-light.webp), [dark](../../evidence/data-table/1625/pairs/lead-footer-phone-dark.webp) |
| Right-to-left footer | [light](../../evidence/data-table/1625/pairs/rtl-footer-desktop-light.webp), [dark](../../evidence/data-table/1625/pairs/rtl-footer-desktop-dark.webp) | [light](../../evidence/data-table/1625/pairs/rtl-footer-phone-light.webp), [dark](../../evidence/data-table/1625/pairs/rtl-footer-phone-dark.webp) |
| Three pages, Next focused | [light](../../evidence/data-table/1625/pairs/focused-footer-desktop-light.webp), [dark](../../evidence/data-table/1625/pairs/focused-footer-desktop-dark.webp) | [light](../../evidence/data-table/1625/pairs/focused-footer-phone-light.webp), [dark](../../evidence/data-table/1625/pairs/focused-footer-phone-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` in a checkout of its own. Serve each checkout's site and test fixture:

```sh
PORT=4971 bun run preview:site     # before
PORT=4972 bun run preview:site     # after
PORT=4981 bun run table-examples   # before
PORT=4982 bun run table-examples   # after
node docs/component-parity/batches/1625/page-links.ts --before http://localhost:4971 --after http://localhost:4972 --before-table http://localhost:4981 --after-table http://localhost:4982 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Proposed | Still open |
| --- | --- | --- | --- |
| [#1479](https://github.com/janhesters/remixcn/issues/1479)'s batch, `outstanding.json` | The page links on a phone, finding 4 | Fixed: [Results](#results). Correct its shadcn value: 28px in the right-to-left example, 33.2px in the lead | None |
| #1479's `sizes.md` | `data-table`, lead at 390px | 5.2px less than shadcn's from this change on, kept for the reason [above](#what-stays-different) | None |
| `rows/256.json` | `data-table` | Add this evidence and PR | #1479 settles the row's result |
| `apps/docs/app/sitemap-dates.json` | `docs/components/data-table/` | The day this merges, since the page shows the examples | None |

`SOURCES.md` needs no change. There's no `resolved/1625.json`: `outstanding.json` gives decision 23 for Data Table to #1479, and `bun run parity` takes a resolution only from its owner.

# Batch #1513: Resizable beside Nova

[#1513](https://github.com/janhesters/remixcn/issues/1513) makes Resizable's lines as easy to grab as shadcn's, moves lines that cross together, and gives the examples the heights of shadcn's Nova page. [`resizable.md`](../../resizable.md) has the results, and [`evidence/resizable/1513/`](../../evidence/resizable/1513/) the measurements and pictures.

[`resizable.ts`](resizable.ts) compares shadcn's Resizable page, which draws Nova, with two RemixCN builds, before and after, at 1280×800 with a mouse and 390×844 with touch, in light and dark.

- **The examples.** It reads the size of each group and panel, and the place and lines of each label, in the four examples both pages have. It reads each line and grip from the painted pixels, and pictures the examples at rest and with the keyboard's focus.
- **Presses.** It drags from each whole pixel beside a line, also with either panel closed, and from seven places around the crossing of the lead's lines.
- **Keys and cursors.** It presses the arrow keys, Home and End, double clicks, and reads the cursor while a line is dragged past both ends.
- **Neighbors.** It counts the pixels of the Collapsible example's links that a handle covers.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4912 node apps/docs/preview.ts <before folder>
PORT=4913 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1513/resizable.ts --before http://localhost:4912 --after http://localhost:4913 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It takes about a minute and reaches ui.shadcn.com, so no check lane runs it.

## Left for #1547

[#1547](https://github.com/janhesters/remixcn/issues/1547) updates the parity records that several components share, once this batch and its family's evidence have landed. Until then, these files are as on main and still describe Resizable before #1513. The proposals:

| Shared file | Finding or row | Component | Proposed disposition | Evidence | Outstanding owner |
| --- | --- | --- | --- | --- | --- |
| [`rows/245.json`](../../rows/245.json) | The `resizable` row | Resizable | Stays **Pending**, with the fields below | [`resizable.md`](../../resizable.md#nova-comparison), [`summary.md`](../../evidence/resizable/1513/summary.md) | [#1479](https://github.com/janhesters/remixcn/issues/1479), [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| [`rows/245-carousel-resizable-scroll-area.md`](../../rows/245-carousel-resizable-scroll-area.md#resizable) | "Still different": Reflow, Upstream library, Accessibility and Shared styles | Resizable | The heights, the line and the grip match now. The lines below replace the old ones | [What changed](../../resizable.md#what-changed) | [#1479](https://github.com/janhesters/remixcn/issues/1479) for the label and the focus |
| [`prior-decisions.md`](../../prior-decisions.md#decisions) | Row 23 | Resizable | **Fixed** for Resizable: every size, the grip's place and the line's color are Nova's | [What changed](../../resizable.md#what-changed), [What stayed the same](../../resizable.md#what-stayed-the-same) | [#1479](https://github.com/janhesters/remixcn/issues/1479), which owns the row for the other components |
| The same | Row 108 | Resizable | **Keep**, with its reason corrected: "It only shows in an almost closed panel" wasn't true before #1513, when Sidebar broke at the default size. It is now, apart from 320px with text at 200% | [What still differs](../../resizable.md#what-still-differs) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| The same | Row 155 | Resizable | **Fixed**: shadcn's area is 5px to each side with a mouse and 10px with a finger. RemixCN's was 4px and 12px, and is 5px and 12px | [Presses and keys](../../evidence/resizable/1513/summary.md#presses-and-keys) | None |
| [`style-differences.md`](../../style-differences.md) | The ten `resizable-` rows about heights | Resizable | **Fixed** | [The recorded catalog comparison](../../resizable.md#the-recorded-catalog-comparison) | None |
| The same | `resizable-fe3c4`, `-fec69`, `-7fd19`, `-cae24`, `-bd69f`, `-1e520`, `-c68a2` | Resizable | **Keep**: the border paints the same line, and the line height is the docs page's | The same | [#1479](https://github.com/janhesters/remixcn/issues/1479), with rows 9 and 10 |

[`resolved/1513.json`](../../resolved/1513.json) already settles row 155, so `outstanding.json` needs no change for it. Rows 23 and 108 stay open there under [#1479](https://github.com/janhesters/remixcn/issues/1479). `states.md` needs none either.

The fields of the `resizable` row in `rows/245.json`:

```json
{
  "name": "resizable",
  "result": "pending",
  "summary": "PR #288 leads with shadcn's nested demo, in its order and widths, and fixes the right-to-left example's direction. Since #1513, a press reaches at least as far beside a line as shadcn's, lines that cross move together, the cursors, the grip's place and the groups' heights are Nova's, and Handle's label stays on one line. Named handles and a label that may break in a very narrow panel differ for accessibility. Pending on the differences other issues own, such as the focus outline (#1479) and the preview's width on a phone (#1482).",
  "evidence": [
    "resizable.md#nova-comparison",
    "evidence/resizable/1513/summary.md",
    "rows/245-carousel-resizable-scroll-area.md#resizable",
    "rows/245-carousel-resizable-scroll-area.md#base-styles-on-the-current-base",
    "https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/base-styles.md#resizable",
    "https://github.com/janhesters/remixcn/tree/aca449ead53da85c00b35ab3f965e63788108b9e/pairs-after",
    "https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/measured-after.md",
    "https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/interact-after.json",
    "https://github.com/janhesters/remixcn/tree/aca449ead53da85c00b35ab3f965e63788108b9e/state-pairs-after",
    "sweep-410.md#resizable",
    "evidence/sweep-410/resizable/summary.md",
    "evidence/sweep-410/resizable/capture.json"
  ],
  "findings": [
    "resizable.md#what-still-differs",
    "sweep-410.md#resizable"
  ],
  "fix": [
    "https://github.com/janhesters/remixcn/pull/288",
    "https://github.com/janhesters/remixcn/pull/1561"
  ]
}
```

The lines under "Still different" in `rows/245-carousel-resizable-scroll-area.md`:

```md
- **Reflow:** a label breaks once its panel is narrower than the word, such as at 320px with text at 200%, so no text is lost; shadcn's labels stay on one line, clipped by the panel. Since [#1513](../resizable.md#nova-comparison), Sidebar no longer breaks at the default size.
- **Accessibility, kept:** focus shows a 2px outline, where shadcn's shows a 1px ring. Each handle has a name, such as "Resize one". The line and the grip have shadcn's color, and a stronger one for readers who ask for more contrast.
- **The docs page:** shadcn's text is 15px, and 18.9px on a phone, and its previews have other padding there ([#1482](https://github.com/janhesters/remixcn/issues/1482)). The groups' heights match since #1513.
```

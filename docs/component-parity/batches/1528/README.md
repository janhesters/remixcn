# Batch #1528: Attachment beside Nova

[#1528](https://github.com/janhesters/remixcn/issues/1528) matches Attachment's cursor, padding, group edge and action surface to shadcn's Nova style. [`attachment.md`](../../attachment.md#nova-comparison) has the results, and [`evidence/attachment/1528/`](../../evidence/attachment/1528/) the measurements and pictures.

[`attachment.ts`](attachment.ts) compares Attachment in Nova with two RemixCN builds, before and after, at 1280×800 and 390×844 with touch, in light and dark.

- **The reference.** shadcn's docs page draws Attachment in Rhea. `https://ui.shadcn.com/preview/base/attachment-example?preset=b0` draws shadcn's own example with the default preset, which is Nova with the Neutral theme.
- **One column.** The script copies the parts each page rendered into one column of the same width, font, words and icons, so only their style can differ. The cards cover every state, size and orientation, both kinds of media, text without media, a long name, a group, and triggers that are buttons and links.
- **States.** It reads and pictures them at rest, under the pointer, with keyboard focus and in forced colors, and reads the red text for readers who ask for more contrast. Reduced motion holds the shimmer still.
- **Presses.** It counts the pixels of each trigger that take a press. It presses the middle and one pixel inside each edge with the mouse, or by touch on the phone, then the action beside it, then Enter and Space five times each.
- **The Trigger example.** It opens the dialog of the real example on both docs pages, by press, touch, Enter and Space.

Space sometimes does nothing on a copied card when it comes a few milliseconds after a run of taps: 5 misses in 1,890 repeated tries, on the builds before and after alike, and none in the 390 of those tries on shadcn's page. The browser had already dropped the button's pressed state when the key came up. The cause isn't known. The recorded run has no miss.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1528/attachment.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the records that several components share as they are on main. [#1547](https://github.com/janhesters/remixcn/issues/1547) updates them once, after the batch and the family evidence landed. Until then, they still list Attachment's trigger as open. These are the changes this batch proposes. The evidence for each is the [Nova comparison](../../attachment.md#nova-comparison) and its [`summary.md`](../../evidence/attachment/1528/summary.md).

| Finding | Component | Proposed disposition | Owner |
| --- | --- | --- | --- |
| Row 15, "Pointer over Attachment's trigger" | `attachment` | Fixed. It needs the finding moved from #1479 to #1528 first | [#1528](https://github.com/janhesters/remixcn/issues/1528) |
| `1528-example-icons`, new | `attachment` | Add as an open fix. Nothing resolves it yet | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Row 23, "Remaining Vega measures" | `attachment` | Stays open until #1479 has measured the family. The padding, the vertical card and its media, the group's edge, the actions' surface and the trigger's corners match Nova now | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Rows 5, 38, 87 and 88, kept differences | `attachment` | Stay with their owner. [What still differs](../../attachment.md#what-still-differs) has the measurements and reasons | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

### `outstanding.json`

- **Row 15's "Pointer over Attachment's trigger":** change `owner` from 1479 to 1528.
- **New finding, at the end:**

```json
{"measured": "1528-example-icons", "owner": 1479, "kind": "fix", "part": "Icons in Attachment's examples", "evidence": ["attachment.md#what-still-differs"], "components": ["attachment"]}
```

### `resolved/1528.json`

A new file. It validates only once `outstanding.json` gives row 15's finding to #1528, so it isn't in this batch.

```json
{
  "rows": [
    {
      "finding": 15,
      "components": [
        "attachment"
      ],
      "outcome": "fixed",
      "summary": "A trigger that is a button shows the browser's cursor, the arrow, as Nova's does, and a link keeps the hand.",
      "evidence": [
        "attachment.md#nova-comparison",
        "evidence/attachment/1528/summary.md"
      ],
      "fix": [
        "https://github.com/janhesters/remixcn/pull/1549"
      ]
    }
  ]
}
```

### `states.md`

In the row of Attachment's trigger under [What still differs](../../states.md#what-still-differs), say "Attachment's trigger, until [#1528](../../attachment.md#nova-comparison) removed it", with #1528 as the owner in place of #1479.

### `rows/254.json`

Attachment stays `pending`.

- **`evidence`:** add `attachment.md#nova-comparison`, `evidence/attachment/1528/summary.md` and `evidence/attachment/1528/attachment.json`.
- **`findings`:** `attachment.md#what-still-differs` in place of `sweep-410.md#attachment`.
- **`fix`:** add `https://github.com/janhesters/remixcn/pull/1549`.
- **`summary`:** "All of shadcn's examples are present, in order, at its width, with the same focus order in States, Sizes and Group. Image opens its picture in a dialog because RemixCN's pictures are data URLs, Group's Remove works and hands focus on where shadcn's does nothing, and decorative icons are hidden. Attachment's sizes, spacing, corners, colors and cursors match Nova since #1528, where shadcn's docs page draws Rhea, apart from the differences its report lists. Pending on the differences other issues own, such as the focus outline and the examples' icons."

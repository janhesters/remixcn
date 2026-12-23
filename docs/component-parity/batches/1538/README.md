# Batch #1538: Empty's examples beside Nova

[#1538](https://github.com/janhesters/remixcn/issues/1538) matches the spacing, height and press areas of Empty's examples to shadcn's Nova style. [`empty.md`](../../empty.md#nova-comparison) has the results, and [`evidence/empty/1538/`](../../evidence/empty/1538/) the measurements and pictures.

[`empty.ts`](empty.ts) compares shadcn's Empty page with two RemixCN builds, before and after, at 1280×800 with a mouse and 390×844 with touch, in light and dark.

- **The seven examples.** It measures each one's sizes, spacing, text and colors twice: in each page's own font, then with every side in the same Geist, so what only a font changes shows apart.
- **Presses.** It measures where a press reaches Learn More, Contact support and the search field, presses their middle and edges, and uses them with Tab, Enter and typing.
- **Photos.** It reads the avatar examples again with shadcn's photos blocked, so initials stand beside initials.
- **Reader settings.** It measures everything again with more contrast, forced colors and text at 200%.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4871 node apps/docs/preview.ts <before folder>
PORT=4872 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1538/empty.ts --before http://localhost:4871 --after http://localhost:4872 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## Shared records left to #1547

This batch changes no shared record. #1547 takes these in:

| Record | Finding | Components | Proposed | Evidence | Open with |
| --- | --- | --- | --- | --- | --- |
| `style-differences.md`, `styles/empty.json` | `empty-e6de3`, Learn More's padding | empty | Fixed: remove the exception | [Nova comparison](../../empty.md#nova-comparison) | Nobody |
| The same | `empty-06c1e`, Learn More's line height | empty | Keep: both inherit it from the page around them, and the link is 28px tall on both | [What stays different](../../empty.md#what-stays-different) | Nobody |
| The same | `empty-c8a01`, Background's height | empty | Fixed: remove the exception | [Nova comparison](../../empty.md#nova-comparison) | Nobody |
| The same | `empty-9f214`, `empty-462da`, `empty-329a3`, weight and color of the avatar examples | empty | Keep: the record compares shadcn's title with RemixCN's initials. The titles match, and so do the initials | [What stays different](../../empty.md#what-stays-different) | Nobody |
| The same | `empty-efe19`, `empty-eda88`, `empty-cd8d4`, InputGroup's heights | empty | Open: Input Group's own height | [What stays different](../../empty.md#what-stays-different) | #1492 |
| The same | `empty-4ac40`, `empty-de021`, Contact support's target | empty | Fixed: 20px, as Nova's. The link's box holds the room Nova's has beyond it | [Nova comparison](../../empty.md#nova-comparison) | Nobody |
| The same | `empty-ff5a6`, `empty-f79b6`, Learn More's target in RTL | empty | Fixed: at least Nova's 30px | [Nova comparison](../../empty.md#nova-comparison) | Nobody |
| The same | `empty-d60aa`, the search field's target width on a phone | empty | Fixed before this batch: remove the exception | [Nova comparison](../../empty.md#nova-comparison) | Nobody |
| `outstanding.json` | Row 23, the move to Nova | empty | Empty's own measures match. #1479 settles the row for its family | [Nova comparison](../../empty.md#nova-comparison) | #1479 |
| New, on no record | The lead preview's Learn More takes presses 3px above and below its button, where Nova's stops at the button | empty | Keep: the RTL example's link reaches as far, and both share one style | [Nova comparison](../../empty.md#nova-comparison) | Nobody |
| New, on no record | The examples' icons were drawn by hand | empty | Fixed here: Lucide 0.474.0 | [Nova comparison](../../empty.md#nova-comparison) | Nobody |
| `rows/244.json` | Empty's checklist row | empty | Stays Pending, for the shared findings #1479, #1482 and #1492 own | [Nova comparison](../../empty.md#nova-comparison) | #1479 |

`resolved/1538.json` doesn't exist, since `outstanding.json` gives this issue no finding, and `bun run parity` takes a resolution only from its finding's owner.

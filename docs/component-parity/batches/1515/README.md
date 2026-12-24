# Batch #1515: Trace and Marker icons and same-page links

[#1515](https://github.com/janhesters/remixcn/issues/1515) draws the icons of Trace's, Marker's and Code Block's examples with Lucide's paths, matches a marker button's cursor and a trace line that hasn't started to Nova, and lets an example's link to a heading on its page go there. [`trace.md`](../../trace.md#nova-comparison) and [`marker.md`](../../marker.md#nova-comparison) have the results, and [`evidence/trace/1515/`](../../evidence/trace/1515/) and [`evidence/marker/1515/`](../../evidence/marker/1515/) the measurements and pictures.

[`trace-marker.ts`](trace-marker.ts) compares shadcn with two RemixCN builds, before and after, at 1280×800 with a mouse and 390×844 with touch, in light and dark.

- **The reference.** shadcn's docs pages draw Trace and Marker in Rhea. `https://ui.shadcn.com/preview/base/trace-example?preset=b0` and `marker-example` draw shadcn's own examples with the default preset, which is Nova with the Neutral theme.
- **One column.** The script copies the parts each page rendered into one column of the same width, font and words, so only their style and icons can differ. It reads and pictures them at rest, under the pointer, with keyboard focus and in forced colors, and counts the pixels that differ from Nova's picture. shadcn's Nova page shows no count beside a title, so that part takes the class list of [its source](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/trace.tsx).
- **Presses.** It counts the pixels that take a press, then presses the middle and one pixel inside each edge with the mouse, or by touch on the phone, and with Enter and Space.
- **Icons.** It compares the shapes of every icon the docs pages' examples show with those on shadcn's pages, and names each after the Lucide icon with exactly the same shapes.
- **Links.** It follows each link to a heading by click, by Enter and by touch, reads where the heading lands and where Tab goes next, and presses a link without a heading, which stays.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4815 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=4816 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1515/trace-marker.ts --before http://localhost:4815 --after http://localhost:4816 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

`--component trace` or `--component marker` runs one of them. It reaches ui.shadcn.com, so no check lane runs it.

## Shared records left to #1547

This batch changes no shared record. [#1547](https://github.com/janhesters/remixcn/issues/1547) takes these in. [`resolved/1515.json`](../../resolved/1515.json) already settles rows 15, 22 and 45 for the components `outstanding.json` gives this issue.

| Record | Finding | Components | Proposed | Evidence | Open with |
| --- | --- | --- | --- | --- | --- |
| `style-differences.md`, `styles/marker.json` | `marker-27c88`, Revert's cursor | marker | Fixed: default on both | [Marker](../../marker.md#nova-comparison) | Nobody |
| `style-differences.md`, `styles/trace.json` | `trace-78a1d`, the chevrons counted as missing | trace | Keep, with a reason of its own: they show, drawn in the trigger's `::after`, and paint the same pixels as Nova's | [Trace](../../trace.md#nova-comparison) | Nobody |
| The same | `trace-7d16b`, Replay's width | trace | Keep, with Rhea's reason: Nova's own small button is as wide as RemixCN's, and Rhea's has 2px more padding on each side and Geist | The same | Nobody |
| The same | `trace-39b3a`, the cursor of Replay, Show and Send message | trace | Fixed by [#1490](https://github.com/janhesters/remixcn/issues/1490), measured again here | The same | Nobody |
| The same | `trace-fd198`, `trace-08769`, `trace-2c9cb`, `trace-99c79` and `marker-fdd20`, sizes on a phone | trace, marker | Not measured by this batch | None | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `states.md` | The row of Trace's and Marker's cursors | trace, marker | Done: a marker button shows the arrow as in Nova, and Trace's triggers and rows the hand, as in Nova | Both | Nobody |
| `prior-decisions.md` | Row 22, Lucide's icons | trace, marker, code-block | Done for these three | Both | [#1479](https://github.com/janhesters/remixcn/issues/1479), for the examples below |
| The same | Row 45, links in previews | attachment, bubble, marker, trace | Done: a link to a heading on the page goes there. The guard still holds every other link | [Marker](../../marker.md#nova-comparison) | Nobody |
| The same | Rows 47 and 85, Trace's source links and focus that stays | trace | Keep. Unchanged here | [Trace](../../trace.md#findings), findings 7 and 12 | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `outstanding.json` | Row 23, remaining Vega measures | trace, marker | Settled: no Vega measure is left in either | Both | Nobody |
| `outstanding.json` | New, `1515-example-icons`: the retry, thumbs, file, image and download icons Message's examples draw themselves | message | Add as an open fix beside `1528-example-icons`. They sit in buttons and attachments, not in a trace or a marker | [Icons not changed here](#icons-not-changed-here) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `rows/254.json` | Marker's checklist row | marker | Stays Pending. Add this evidence and pull request, and drop "The link stays on the page" and "the icons are drawn" | [Marker](../../marker.md#nova-comparison) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |
| `rows/255.json` | Trace's and Code Block's checklist rows | trace, code-block | Stay Pending. Add this evidence and pull request, and drop "Icons 20px against 16px" from Trace's: both are 16px, in a box one line high | [Trace](../../trace.md#nova-comparison) | [#1482](https://github.com/janhesters/remixcn/issues/1482) |

### Icons not changed here

Message's examples and some AI Elements patterns still draw icons of their own outside a trace or a marker. This batch changes the three pages its rows name and the icons Code Block's batch left to it.

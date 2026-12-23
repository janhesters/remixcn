# Batch #1537: Code Block beside Nova

[#1537](https://github.com/janhesters/remixcn/issues/1537) matches Code Block's sizes and its Wrap, Diff and RTL examples to shadcn's Nova style. [`code-block.md`](../../code-block.md#nova-comparison) has the results, and [`evidence/code-block/1537/`](../../evidence/code-block/1537/) the measurements and pictures.

[`code-block.ts`](code-block.ts) compares Code Block with two RemixCN builds, before and after, at 1280×800 and 390×844, in light and dark.

- **The reference.** shadcn's docs page draws most Code Block previews in Rhea. `https://ui.shadcn.com/preview/base/code-block-example?preset=b0` draws shadcn's own example with the default preset, which is Nova with the Neutral theme.
- **One column.** The script copies the parts each page rendered into one column of the same width, font and words, so only their style can differ. It shows both sizes with a header, marked lines, line numbers, wrapping, an error, a footer and floating actions.
- **States.** It reads the parts at rest, under the pointer and with keyboard focus, and pictures them at rest, focused and in forced colors.
- **Wrap, Diff and RTL.** On both docs pages it lists each block's controls, walks them with Tab, scrolls each block with the arrow keys and presses each copy button with Enter. It names a control by its purpose, so another label or text doesn't count as a difference.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1537/code-block.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## Changes to shared records, for later

This batch leaves the records several components share as they are. These changes are proposed for whoever owns each file next.

| Shared file | Entry | Components | Proposed change | Evidence | Owner |
| --- | --- | --- | --- | --- | --- |
| `style-differences.md` and `styles/code-block.json` | `code-block-7e36e` | code-block | Fixed: Wrap's second block, Diff's copy button, and the icon of RTL's title. RTL's copy control was there before, under its Arabic name | [What changed](../../code-block.md#what-changed) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| The same | `code-block-bf220` | code-block | Fixed: Tab reaches both blocks of Wrap | [Keyboard and copying](../../code-block.md#keyboard-and-copying) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| The same | `code-block-b810f` | code-block | Fixed: Tab reaches Diff's copy button, then its code | [Keyboard and copying](../../code-block.md#keyboard-and-copying) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `outstanding.json` | Decision 23, Remaining Vega measures | code-block | Fixed for Code Block, whose measures are Nova's. The other components of that entry stay open | [`summary.md`](../../evidence/code-block/1537/summary.md) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| `outstanding.json` | Decision 22, Icons in Trace and Marker | code-block | Stays open. The file, wrap and download icons of Code Block's examples are drawn by hand, not with Lucide's paths, and belong in that change | The rest pictures | [#1515](https://github.com/janhesters/remixcn/issues/1515) |
| `rows/255.json` | `code-block` | code-block | Add `code-block.md#nova-comparison` and this batch to its evidence. Its result stays Pending | [`code-block.md`](../../code-block.md#nova-comparison) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

`states.md` needs no change. `resolved/1537.json` is left out: no entry of `outstanding.json` names #1537 as its owner, and `outstanding.ts` accepts a resolution only from an entry's owner.

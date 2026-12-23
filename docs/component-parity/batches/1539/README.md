# Batch #1539: Message Scroller's controls and focus beside Nova

[#1539](https://github.com/janhesters/remixcn/issues/1539) matches the controls, spacing and icons of Message Scroller's examples to shadcn's Nova style, and checks each recorded difference in Tab order. [`message-scroller.md`](../../message-scroller.md#nova-comparison) has the results, and [`evidence/message-scroller/1539/`](../../evidence/message-scroller/1539/) the measurements and pictures.

[`message-scroller.ts`](message-scroller.ts) compares shadcn with two RemixCN builds, before and after, at 1280×800 with a mouse and 390×844 with touch, in light and dark.

- **Two references.** shadcn's docs page draws the demos in Rhea, so the shared parts are read from `https://ui.shadcn.com/preview/base/message-scroller-example?preset=b0`, shadcn's own example in Nova. That example has none of the demos, so their targets, Tab order and focus are read from the docs page.
- **Presses.** It presses the middle and just inside each edge of Add files and the end tab, 1px, and 2px for the tab, since Chromium gives a tap 1px from an edge two tabs share to either of them. It opens the Add files menu by pointer or touch, Enter and Space, and closes it with Escape.
- **Focus.** It tabs through eight demos, focuses Reset while there is nothing to reset, presses it with Enter after a message, and opens the outline from the keyboard and jumps from it.
- **Forced colors.** It measures and pictures the composer again.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4811 node apps/docs/preview.ts <before folder>
PORT=4812 node apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1539/message-scroller.ts --before http://localhost:4811 --after http://localhost:4812 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## Shared records left to #1547

This batch changes no shared record. [#1547](https://github.com/janhesters/remixcn/issues/1547) takes these in. The evidence for each is the [Nova comparison](../../message-scroller.md#nova-comparison) and its [summary](../../evidence/message-scroller/1539/summary.md).

| Record | Finding | Components | Proposed | Open with |
| --- | --- | --- | --- | --- |
| `style-differences.md`, `styles/message-scroller.json` | `message-scroller-31c23`, Add files' height | message-scroller | Fixed: 32px on both | Nobody |
| The same | `message-scroller-63fb6` and `message-scroller-975d0`, the end tab's width | message-scroller | Fixed: the three tabs are equally wide. What's left, 2px at 1280 and 5.3px at 390, comes from Rhea's card padding and font | Nobody |
| The same | `message-scroller-a5698`, the outline button's cursor | message-scroller | Fixed: default on both. #1490 fixed the other controls of this row | Nobody |
| The same | `message-scroller-3bdb1`, `3f574` and `103af`, Reset as a Tab stop | message-scroller | Keep: its tooltip can be read, and focus stays on it once it's pressed, where shadcn's falls to the page | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| The same | `message-scroller-70968`, the end button in Keeping Context Visible | message-scroller | Keep: RemixCN's transcript is at its end, so there is nowhere to jump | #1479 |
| The same | `message-scroller-6823b`, the end button in Opening Saved Threads | message-scroller | Keep: the thread opens at the last question, as `last-anchor` asks, with more below | #1479 |
| The same | `message-scroller-ad700`, the outline's questions | message-scroller | Keep: the keyboard reaches the four questions, which it can't on shadcn's page | #1479 |
| The same | `message-scroller-719e6`, the composer's shadow | message-scroller | Still open: Nova has none | [#1492](https://github.com/janhesters/remixcn/issues/1492) |
| The same | `message-scroller-16f0e`, the peek slider's height | message-scroller | Not part of this batch, and not measured here | [#1501](https://github.com/janhesters/remixcn/issues/1501) |
| `outstanding.json` | Rows 57 and 85, where it opens and focus that stays | message-scroller | Keep, with this evidence | #1479 |
| `outstanding.json` | Row 23, remaining Vega measures | message-scroller | The gap between messages, 32px, was one, and is 24px now. Message Scroller's own parts have none left | #1479, for the check on the combined main |
| `rows/254.json` | Message Scroller's checklist row | message-scroller | Stays Pending. Add this evidence | #1479 and #1492 |

`resolved/1539.json` doesn't exist, since `outstanding.json` gives this issue no finding, and `bun run parity` takes a resolution only from its finding's owner.

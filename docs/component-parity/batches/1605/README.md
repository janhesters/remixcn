# Batch #1605: Message's example icons beside Nova

[#1605](https://github.com/janhesters/remixcn/issues/1605) replaces the six icons Message's examples drew themselves with Lucide's, the ones shadcn uses. It settles `1515-example-icons`, which [#1515](https://github.com/janhesters/remixcn/issues/1515)'s batch reported, and Message's part of row 22 of the [earlier decisions](../../prior-decisions.md#decisions).

| Input | Value |
| --- | --- |
| Captured | `2026-12-24T17:57:58.381Z`, by [`message-icons.ts`](message-icons.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reference for size, spacing, border and color | https://ui.shadcn.com/preview/base/message-example?preset=b0, shadcn's own example in Nova with the Neutral theme and Lucide |
| Reference for the examples | https://ui.shadcn.com/docs/components/base/message, which draws them in Rhea, and their [source](https://github.com/shadcn-ui/ui/tree/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base). Both pages are deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2` |
| Before | A static build of `a6e4b8789`, main's commit this change starts from |
| After | A static build of `4172bfe27`, this change's code |

[`summary.md`](../../evidence/message/1605/summary.md) lists the results, and [`message-icons.json`](../../evidence/message/1605/message-icons.json) has every reading.

## The symbols

All paths are lucide-react 0.474.0's, the version shadcn pins.

| Where | RemixCN's export | Lucide's icon | Before | After |
| --- | --- | --- | --- | --- |
| Actions, Like | `ThumbsUpIcon` | `thumbs-up` | Own drawing | The same shapes as on shadcn's page |
| Actions, Dislike | `ThumbsDownIcon` | `thumbs-down` | Own drawing | The same shapes |
| Actions, Retry | `RetryIcon` | `refresh-ccw` | Own drawing, one arrow | The same shapes, two arrows |
| Attachment, the PDF | `FileTextIcon` | `file-text` | Own drawing | The same shapes |
| Attachment, Download | `DownloadIcon` | `download` | Own drawing | The same shapes |
| Attachment, behind the image | `ImageIcon` | `image` | Own drawing | Lucide's shapes. shadcn's example has no icon here |

Copy and its check already were Lucide's.

## Results

The script copies each page's rendered messages into one column of the same width, font and words, so only the style and the icons can differ.

| Check | Before | After |
| --- | --- | --- |
| Pixels that differ from Nova at rest, both sizes and themes | 2,595 to 2,602 | 0 |
| The same under the mouse | 1,668 and 1,669 | 0 |
| The same in forced colors | 2,619 | 0 |
| The same with keyboard focus | 11,291 and 11,347 | 9,647 and 9,692, all from the focus outline below |
| Size, place, color, fill, border, corners and cursor of each icon and its button | Nova's | Nova's |
| Clicks or taps in the middle and 1px inside each edge, Enter and Space | All work | All work |
| Longest transition with reduced motion | 0s | 0s |

The icons are 16px in 32px buttons, 12px in the 24px Retry button, 16px in the PDF's 40px tile and the 28px Download button, and 24px behind the image. They only looked smaller before, because the drawings filled less of the same box.

On the docs page, with the mouse, by touch and from the keyboard, both builds do the same: Copy says Copied, or Couldn't copy when the browser refuses, Like and Dislike toggle, and Retry goes from Failed to send through Sending… to Delivered. The button names are unchanged, and every icon stays hidden from assistive technology. The image covers its icon, and a broken image uncovers it.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| The column in Nova, at rest | [picture](../../evidence/message/1605/pairs/rest-desktop-light.webp) | [picture](../../evidence/message/1605/pairs/rest-desktop-dark.webp) | [picture](../../evidence/message/1605/pairs/rest-mobile-light.webp) | [picture](../../evidence/message/1605/pairs/rest-mobile-dark.webp) |
| Its buttons under the mouse | [picture](../../evidence/message/1605/pairs/hover-desktop-light.webp) | [picture](../../evidence/message/1605/pairs/hover-desktop-dark.webp) | A phone has no pointer | A phone has no pointer |
| Its buttons with keyboard focus | [picture](../../evidence/message/1605/pairs/focus-desktop-light.webp) | [picture](../../evidence/message/1605/pairs/focus-desktop-dark.webp) | [picture](../../evidence/message/1605/pairs/focus-mobile-light.webp) | [picture](../../evidence/message/1605/pairs/focus-mobile-dark.webp) |
| The column in forced colors | [picture](../../evidence/message/1605/pairs/forced-desktop-light.webp) | [picture](../../evidence/message/1605/pairs/forced-desktop-dark.webp) | [picture](../../evidence/message/1605/pairs/forced-mobile-light.webp) | [picture](../../evidence/message/1605/pairs/forced-mobile-dark.webp) |
| The Actions example on the docs page | [picture](../../evidence/message/1605/pairs/example-actions-desktop-light.webp) | [picture](../../evidence/message/1605/pairs/example-actions-desktop-dark.webp) | [picture](../../evidence/message/1605/pairs/example-actions-mobile-light.webp) | [picture](../../evidence/message/1605/pairs/example-actions-mobile-dark.webp) |
| The Attachment example on the docs page | [picture](../../evidence/message/1605/pairs/example-attachment-desktop-light.webp) | [picture](../../evidence/message/1605/pairs/example-attachment-desktop-dark.webp) | [picture](../../evidence/message/1605/pairs/example-attachment-mobile-light.webp) | [picture](../../evidence/message/1605/pairs/example-attachment-mobile-dark.webp) |

The icons alone, large: [light](../../evidence/message/1605/pairs/icons-light.webp), [dark](../../evidence/message/1605/pairs/icons-dark.webp).

Two parts of the Nova column are built, because shadcn's Nova page doesn't show them: Retry takes the smaller size it has in shadcn's docs example, and the tile behind the image takes Lucide's `image`.

## What still differs

| Difference | shadcn | RemixCN | Result | Owner |
| --- | --- | --- | --- | --- |
| Keyboard focus | A translucent 3px ring | A 2px outline | **Keep**, row 5: forced colors keep an outline | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Icons, for assistive technology | Exposed without a name | Hidden | **Keep**, row 18: the button's name says it | #1479 |
| The icon behind the image | None | Shows when the image fails | **Keep**: shadcn's example would show an empty tile | #1479 |
| The docs page's corners, blue bubbles and font | Rhea and Geist | Nova | **Keep**, rows 9 and 38 | #1479 |
| Transitions of buttons with reduced motion | 0.15s | 0s | **Keep**: RemixCN's motion tokens turn off | #1479 |
| The avatar and workspace pictures | Photos | Invented drawings | **Keep**, row 21 | #1479 |

**Not changed here.** Attachment's, Bubble's and Code Block's examples and the AI Elements patterns have icon drawings of their own. Attachment's are `1528-example-icons`, and #1515 changes Code Block's. This issue covers only Message's examples.

## Rerun it

Build each commit with `bun run build:site`, copy its `dist/site`, and serve both:

```sh
PORT=4861 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=4862 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1605/message-icons.ts --before http://localhost:4861 --after http://localhost:4862 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It takes under a minute. It reaches ui.shadcn.com, so no check lane runs it.

## Shared records left to #1547

This batch changes no shared record. [#1547](https://github.com/janhesters/remixcn/issues/1547) takes these in.

| Record | Finding | Components | Proposed | Open with |
| --- | --- | --- | --- | --- |
| `outstanding.json` | `1515-example-icons` | message | Settled by this batch. If #1515's proposal to add it is taken in, add it as fixed | Nobody |
| `prior-decisions.md`, `outstanding.json` | Row 22, Lucide's icons | message | Fixed for Message | [#1479](https://github.com/janhesters/remixcn/issues/1479), for the combined family |
| `rows/254.json` | Message's checklist row | message | Stays Pending. Add this evidence and pull request | #1479 |
| `sources/entries/message.md` | The example's row says "some drawn for RemixCN" | message | Say "icons from `icons.tsx` and Lucide's `refresh-ccw`, `thumbs-up`, `thumbs-down`, `file-text`, `image` and `download` in lucide-react 0.474.0". The example's own header credits Lucide already | Nobody |
| Changelog and `sitemap-dates.json` | None | message | The pull request has the sentence. Message's page takes the day it merges | Nobody |
| `docs/images/conversation/` | The full-page pictures show the earlier icons | message | Run `bun run capture:conversation-examples` once #1515 has landed, since it retakes the same files. `message-actions-dark.png` is current | Nobody |

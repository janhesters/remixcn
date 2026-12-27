# Batch #1640: The payment item's corners in Spinner's demos beside Nova

[#1640](https://github.com/janhesters/remixcn/issues/1640) gives the payment item in Spinner's demo 16px corners, as shadcn's page has them. They were 10px, a plain item's. The right-to-left example shows the same item, so it changes too.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`corners.ts`](corners.ts), in headless Chromium 156.0.8078.4, at 1280×800 and at 390×844 with touch, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/spinner, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, in Nova |
| Before | A static build of `c24d72074`, main's commit this change starts from |
| After | A static build of `5d5fff066`, this change's code |

[`summary.md`](../../evidence/spinner/1640/summary.md) lists every value, and [`corners.json`](../../evidence/spinner/1640/corners.json) has every reading.

## Results

Both examples read the same in both windows and themes.

| What | shadcn | Before | After |
| --- | --- | --- | --- |
| Corners | 16px | 10px | **16px** |
| Size at 1280px | 320×42px | 320×42px | 320×42px |
| Size at 390px | 260×42px | 260×42px | 260×42px |
| Padding and gap | 10px 12px, 10px | The same | The same |
| Fill | Muted at half strength | The same | The same |
| In forced colors | A 1px border with 16px corners | A 1px border with 10px corners | A 1px border with **16px** corners |
| Status in the demo | "Loading" | "Loading" | "Loading" |
| Spinner | Turns | Turns | Turns |
| Spinner with reduced motion | Turns | Still | Still |

**The other items.** Every item on the Item page has 10px corners on shadcn's page, before and after: 40 items here, in all three variants and sizes. The change is in Spinner's example, not in Item.

### An app's radius tokens

shadcn's demo sets `--radius` to 1rem around the item, so its corners are 16px whatever radius the app has. RemixCN's are 1.6 times `--radius-lg`, a plain item's radius, so they're 16px by default and still follow the app's tokens. An app that sets `--radius-md`, which items read before R-1228, gets that value, as on every item.

| The app sets on its root | shadcn | Before | After |
| --- | --- | --- | --- |
| Nothing | 16px | 10px | 16px |
| `--radius: 0` | 16px | 0px | 0px |
| `--radius: 0.3125rem` | 16px | 5px | 8px |
| `--radius-lg: 20px` | 16px | 20px | 32px |
| `--radius-md: 3px` | 16px | 3px | 3px |

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| The corners follow an app's radius tokens, and shadcn's stay 16px | An app with square corners gets a square item | Kept |
| The spinner stops for reduced motion | It follows the reader's setting (row 59) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| The right-to-left status is named "جارٍ التحميل", against "Loading" | It's in the example's language (row 20) | [#1477](https://github.com/janhesters/remixcn/issues/1477) |
| The text is Inter, against Geist | RemixCN names Inter and loads no font | [#1477](https://github.com/janhesters/remixcn/issues/1477) |

## Pictures

Each picture shows shadcn, before and after at one scale, the demo above the right-to-left example.

| State | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest | [picture](../../evidence/spinner/1640/pairs/payment-desktop-light.webp) | [picture](../../evidence/spinner/1640/pairs/payment-desktop-dark.webp) | [picture](../../evidence/spinner/1640/pairs/payment-phone-light.webp) | [picture](../../evidence/spinner/1640/pairs/payment-phone-dark.webp) |
| Forced colors | [picture](../../evidence/spinner/1640/pairs/forced-colors-desktop-light.webp) | [picture](../../evidence/spinner/1640/pairs/forced-colors-desktop-dark.webp) | [picture](../../evidence/spinner/1640/pairs/forced-colors-phone-light.webp) | [picture](../../evidence/spinner/1640/pairs/forced-colors-phone-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4961 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4962 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1640/corners.ts --before http://localhost:4961 --after http://localhost:4962 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It takes under a minute. It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

[`resolved/1640.json`](../../resolved/1640.json) settles this issue's finding, `1509-item-corners`. This batch leaves the shared records to the next [combined update](../../README.md#batches-and-shared-records) and proposes:

| File | Finding | Component | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `rows/244.json`, `spinner` | `1509-item-corners` | spinner | Keep it pending. Drop the item's corners and #1640 from what it waits for, and add this change's pull request to `fix` | [Results](#results) | [#1633](https://github.com/janhesters/remixcn/issues/1633) |

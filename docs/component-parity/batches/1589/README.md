# Batch #1589: how Sidebar 02's section chevron turns

[#1589](https://github.com/janhesters/remixcn/issues/1589) repairs [finding 5 of #1478's comparison](../1478/README.md#what-needs-a-repair). The chevron already took shadcn's 150ms, but started fast and only slowed down at the end. Now it eases at both ends, as shadcn's does.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`sidebar-02.ts`](sidebar-02.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse, 390×844 with touch and 844×390 with touch, in light and dark |
| Reference | https://ui.shadcn.com/preview/base/sidebar-02?preset=b0, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`. `b0` is Nova, Neutral, Inter, Lucide and a 0.625rem radius. Without it, that page draws Rhea |
| Before | A static build of `991027fe7`, main's commit this change starts from |
| After | A static build of `815c3e158`, this change's code |

[`summary.md`](../../evidence/sidebar/1589/summary.md) lists every value, and [`sidebar-02.json`](../../evidence/sidebar/1589/sidebar-02.json) holds the same readings as data.

## Results

| What | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| Curve, closing and opening | 150ms on `cubic-bezier(0.4, 0, 0.2, 1)` | 150ms on `cubic-bezier(0, 0, 0.2, 1)` | 150ms on `cubic-bezier(0.4, 0, 0.2, 1)` | **Fixed here** |
| Angle 25, 50 and 75ms into closing, from 90° | 82.3°, 48.8°, 20.2° | 50.3°, 28.3°, 14.5° | 82.3°, 48.8°, 20.2° | **Fixed here** |
| Angle 25, 50 and 75ms into opening, from 0° | 7.7°, 41.2°, 69.8° | 39.7°, 61.7°, 75.5° | 7.7°, 41.2°, 69.8° | **Fixed here** |
| Click, Enter, Space, and a tap on an upright or a sideways phone | The turn above. The section opens or closes and keeps focus | The same, on the old curve | As shadcn | Same |
| A press halfway through closing | Turns back from where it is, 20° | From where it is, 14° | From where it is, 20° | Same |
| Five fast presses of Enter | Ends closed, the chevron at 0° | The same | The same | Same |
| Forced colors | The turn above | The same, on the old curve | As shadcn | Same |
| Right to left | Points right while closed, away from the text's direction, and turns 90° clockwise | Points left and turns the other way | The same as before, on shadcn's curve | Kept: the chevron points onward |
| Reduced motion | Still turns over 150ms | Changes at once | The same | Kept: RemixCN stops motion for readers who ask |
| No script | No page | Every section open, chevrons down | The same | Kept |

### Nothing else changed

Every measured size, padding, border, radius, gap and color of the section, its row, the chevron and its first page is the same before and after, open, closed and hovered, in both windows and themes. The section's content still opens and closes at once, and no other block's file changed.

Against shadcn, the chevron's own values match, and every measured box has the same size and place. Three older differences remain, from the shared components: the section row's 1px and the page row's 6px of block padding, inside the same 32px, and focus drawn as a 2px outline 2px away, against a 2px shadow (row 5).

### An app's own motion tokens

| The app sets | Before | After |
| --- | --- | --- |
| `--duration-fast: 300ms` | 300ms | 300ms |
| `--ease-in-out: linear` | No effect on the chevron | `linear` |
| `--ease-out: linear` | `linear` | No effect on the chevron |

So an app that changes the curve of this chevron through the theme now sets `--ease-in-out`, the token the chevrons of Sidebar 10, 11 and 15 already read.

### The family comparison again

[`blocks.ts`](../1478/blocks.ts) of #1478, run against both builds, reads four things about Sidebar 02. Before, all four are what [#1478 recorded](../../evidence/family/1478/blocks.md). After, only the chevron's row changes, and both sites read the same there.

| Row | Step | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| New | A section's chevron | 150ms on `cubic-bezier(0.4, 0, 0.2, 1)` | 150ms on `cubic-bezier(0, 0, 0.2, 1)` | 150ms on `cubic-bezier(0.4, 0, 0.2, 1)` |
| 125 | Collapsing sections | 5 buttons | 5 buttons | 5 buttons |
| 125 | A press without JavaScript | No page | Does nothing | Does nothing |
| 130 | Mentions of Next.js | 1 | 0 | 0 |

## Pictures

Each picture shows shadcn, before and after at one scale. The first row shows the chevron alone at 4 pixels per CSS pixel, held every 25ms of its turn.

| State | Light | Dark |
| --- | --- | --- |
| The turn, closing | [picture](../../evidence/sidebar/1589/pairs/light-closing-every-25ms.webp) | [picture](../../evidence/sidebar/1589/pairs/dark-closing-every-25ms.webp) |
| The turn, opening | [picture](../../evidence/sidebar/1589/pairs/light-opening-every-25ms.webp) | [picture](../../evidence/sidebar/1589/pairs/dark-opening-every-25ms.webp) |
| Open, 1280×800 | [picture](../../evidence/sidebar/1589/pairs/desktop-light-open.webp) | [picture](../../evidence/sidebar/1589/pairs/desktop-dark-open.webp) |
| Open, 390×844 | [picture](../../evidence/sidebar/1589/pairs/mobile-light-open.webp) | [picture](../../evidence/sidebar/1589/pairs/mobile-dark-open.webp) |
| 75ms into closing, 1280×800 | [picture](../../evidence/sidebar/1589/pairs/desktop-light-halfway-closing.webp) | [picture](../../evidence/sidebar/1589/pairs/desktop-dark-halfway-closing.webp) |
| 75ms into closing, 390×844 | [picture](../../evidence/sidebar/1589/pairs/mobile-light-halfway-closing.webp) | [picture](../../evidence/sidebar/1589/pairs/mobile-dark-halfway-closing.webp) |
| Closed, 1280×800 | [picture](../../evidence/sidebar/1589/pairs/desktop-light-closed.webp) | [picture](../../evidence/sidebar/1589/pairs/desktop-dark-closed.webp) |
| Closed, 390×844 | [picture](../../evidence/sidebar/1589/pairs/mobile-light-closed.webp) | [picture](../../evidence/sidebar/1589/pairs/mobile-dark-closed.webp) |
| Focused with the keyboard, 1280×800 | [picture](../../evidence/sidebar/1589/pairs/desktop-light-focused.webp) | [picture](../../evidence/sidebar/1589/pairs/desktop-dark-focused.webp) |
| Focused with the keyboard, 390×844 | [picture](../../evidence/sidebar/1589/pairs/mobile-light-focused.webp) | [picture](../../evidence/sidebar/1589/pairs/mobile-dark-focused.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4891 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4892 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1589/sidebar-02.ts --before http://localhost:4891 --after http://localhost:4892 --before-ref <commit> --after-ref <commit> --out <scratch folder>
node docs/component-parity/batches/1478/blocks.ts --remixcn http://localhost:4892 --ref <commit> --out <scratch folder>
```

They reach ui.shadcn.com, so no check lane runs them. A turn that should run and doesn't fails the first one.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Part | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| [#1478](https://github.com/janhesters/remixcn/issues/1478)'s batch, and the row it proposes for `outstanding.json` | 5, Sidebar 02's chevron | Blocks | Fixed. Leave its row out of `outstanding.json` | [Results](#results) | None for Sidebar 02. Sidebar 11's file, in the same proposed row, is [#1588](https://github.com/janhesters/remixcn/issues/1588)'s |

There's no `resolved/1589.json`: `outstanding.json` has no finding #1589 owns, and `bun run parity` takes a resolution only from its finding's owner. `sources/blocks/sidebar-02.md` stays as it is, since it credits the same files and never described the motion.

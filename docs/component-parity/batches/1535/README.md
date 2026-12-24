# Batch #1535: Badge's icons beside Nova

[#1535](https://github.com/janhesters/remixcn/issues/1535) settles the two padding differences the [catalog comparison](../../style-differences.md) left open for badges with an icon or a spinner, `badge-8baae` and `badge-abef6`. Badge keeps its padding, because the text and the icon already paint where shadcn's do. The comparison found two other differences, which this change fixes:

- **The examples' icons.** The check, the bookmark and the arrow were RemixCN's own drawings. They're Lucide's now, as [R-1228](../../../../AGENTS.md#accepted-decisions) asks.
- **Outline and ghost links under the mouse.** Their text now turns muted, as shadcn's does.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`badge.ts`](badge.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/badge, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, style `base-nova` |
| Before | A static build of `cc7b3a12b`, main's commit this change starts from |
| After | A static build of the registry source in `f6f990fa3`, this change's code |

[`summary.md`](../../evidence/badge/1535/summary.md) lists the values, and [`badge.json`](../../evidence/badge/1535/badge.json) has every reading.

## Results

| ID | What | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| `badge-8baae` | Padding with the icon on the left | 2px 8px 2px 6px | 0px 8px 0px 6px | The same | **Keep**: it paints the same |
| `badge-abef6` | Padding with the icon on the right | 2px 6px 2px 8px | 0px 6px 0px 8px | The same | **Keep**: it paints the same |
| None | Drawings of the check, the bookmark and the arrow | Lucide's | RemixCN's own | Lucide's | **Fixed here**, row 22 |
| None | Text of an outline or ghost link under the mouse, light | `rgb(115, 115, 115)` | `rgb(10, 10, 10)` | `rgb(115, 115, 115)` | **Fixed here** |
| None | The same, dark | `rgb(161, 161, 161)` | `rgb(250, 250, 250)` | `rgb(161, 161, 161)` | **Fixed here** |

### Why the padding stays

shadcn's badge is always 20px tall. Its border and padding leave 14px for a 16px line, so the line reaches into the padding, and the padding moves nothing. RemixCN's 20px is a minimum, so a badge can grow with its text.

| Measure, in every window and theme | shadcn | RemixCN |
| --- | --- | --- |
| Height | 20px | 20px |
| Edge to icon, icon to text, text to edge | 7px, 4px, 9px | 7px, 4px, 9px |
| Icon or spinner | 12px, 4px from the top | 12px, 4px from the top |
| Middle of the text, from the top | 10px in Geist, 9.5px in Arabic | 9.5px in Inter, 9.5px in Arabic |
| One line, if RemixCN added the 2px | 20px | 22px |
| A long label in a 140px row | 387px wide, past the row's end | 140px wide, on four lines, 66px tall |
| That label, if shadcn let it wrap | 20px tall for 64px of text, the rest cut off | Not needed |

These hold for both icon places, the link, the spinners and right-to-left text. The half pixel is Geist's and Inter's different text box. Arabic, which neither font has, sits at the same height on both sites.

So the 2px would make every one-line badge 2px taller than shadcn's, and shadcn's fixed height would cut off long labels. Neither is better.

### Pictures

Each picture shows shadcn, before and after at three times their size, each site in its own font.

| Pictures | Light | Dark |
| --- | --- | --- |
| With Icon, With Spinner, Link and RTL, 1280×800 | [picture](../../evidence/badge/1535/pairs/desktop-light.webp) | [picture](../../evidence/badge/1535/pairs/desktop-dark.webp) |
| The same, 390×844 | [picture](../../evidence/badge/1535/pairs/mobile-light.webp) | [picture](../../evidence/badge/1535/pairs/mobile-dark.webp) |
| Variants as links, the mouse on Outline | [picture](../../evidence/badge/1535/pairs/hover-light.webp) | [picture](../../evidence/badge/1535/pairs/hover-dark.webp) |
| A long label | [1280×800](../../evidence/badge/1535/pairs/long-label-desktop-light.webp), [390×844](../../evidence/badge/1535/pairs/long-label-mobile-light.webp) | Not taken |

## What still differs

shadcn's page shows only a default badge as a link. The script puts the other variants on a link too, on both sites.

| Difference | shadcn | RemixCN | Result |
| --- | --- | --- | --- |
| Secondary link under the mouse, light | `rgb(245, 245, 245)` to `rgb(247, 247, 247)` | `rgb(245, 245, 245)` to `rgb(231, 231, 231)` | **Keep**: shadcn's change is too small to see |
| The same, dark | `rgb(38, 38, 38)` to `rgb(32, 32, 32)` | `rgb(38, 38, 38)` to `rgb(47, 47, 47)` | **Keep**, with light |
| Destructive link under the mouse, dark | No change | `rgb(59, 28, 29)` to `rgb(84, 37, 38)` | **Keep**: the link answers the mouse, as in light |
| Muted text of a hovered outline or ghost link, light | 4.35:1, also with more contrast | 4.35:1, and 4.62:1 with more contrast | **Keep**, row 8 |
| Icons, for assistive technology | Exposed without a name. A spinner is a status named "Loading" beside its text | Hidden | **Keep**, row 18 |
| Default link's fill, light | `rgb(0, 0, 0)` | `rgb(23, 23, 23)` | **Keep**, row 8: shadcn's docs paint their own theme |

In forced colors, every badge with an icon has a 1px border and is 20px tall on both sites, before and after.

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4871 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4872 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1535/badge.ts --before http://localhost:4871 --after http://localhost:4872 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It takes under a minute. It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

[#1547](https://github.com/janhesters/remixcn/issues/1547) updates the records several components share once the batch has landed. This batch leaves them as they are on main and proposes:

| File | Finding | Components | Proposed change | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `style-differences.md`, `styles/badge.json` | `badge-8baae`, `badge-abef6` | badge | Move both from Fix to Keep, with the reason `wrap` that `badge-acd20` has for the badges without an icon, and this page as its evidence | [Why the padding stays](#why-the-padding-stays) | None |
| `rows/241.json`, `badge` | 23 | badge | Keep it pending. Replace "Badge padding 0 8px against 2px 8px, so badges are 4px shorter" in `summary` with: "Badges are 20px tall on both sites, and their text and icons paint in the same places. Since #1535 the examples' icons are Lucide's." Add the evidence, and this change's pull request to `fix` | [Results](#results) | Rows 5, 8, 9 and 18: #1479 |
| `outstanding.json`, decision 23 | 23 | badge | Settle it for Badge: no Vega measure is left | [Why the padding stays](#why-the-padding-stays) | None |
| `outstanding.json`, decision 22 | 22, new for Badge | badge | Record Badge's own drawings as fixed here | [Results](#results) | None |
| `sweep-410.md`, Badge's row | 23 | badge | Drop "so badges are 4px shorter": both are 20px tall | [Why the padding stays](#why-the-padding-stays) | None |

**New for row 22, not changed here.** Other examples still draw these three icons themselves: the check in Item and Dropdown Menu, the bookmark in Checkpoint and the arrow in Sources. #1479 owns Item, #1478 Dropdown Menu. Checkpoint and Sources are AI Elements patterns, which the checklist doesn't cover.

# Batch #1638: the headers of Drawer from the top and bottom

[#1638](https://github.com/janhesters/remixcn/issues/1638) centers the title and description of a drawer from the top or bottom at every width, as shadcn's page does. From 768px, they sat at the start of the line.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`headers.ts`](headers.ts), in headless Chromium 156.0.8078.4, at 1280×800 with the keyboard and mouse and 390×844 with touch, in light and dark |
| Reference | shadcn's [Drawer example page](https://ui.shadcn.com/preview/base/drawer-example?preset=b0) with the default preset, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`: Base UI in Nova. shadcn's docs page draws Drawer in Rhea ([row 38](../../prior-decisions.md#decisions)), so it can't show Nova |
| Nova's source | [`style-nova.css`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css) and [`drawer.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/drawer.tsx) at `96da9cc7f`, the commit `SOURCES.md` pins |
| Before | A static build of `e4e493acd`, #1547's accepted commit this change builds on |
| After | A static build of `64c582f08`, this change's code |

[`summary.md`](../../evidence/drawer/1638/summary.md) lists every value, and [`headers.json`](../../evidence/drawer/1638/headers.json) has every reading. The script reads where the drawn text itself sits, not only its style.

## Results

The title and the description always sit alike. Both themes, and the mouse and touch windows, read the same.

| Drawer | Text | Width | shadcn | Before | After |
| --- | --- | --- | --- | --- | --- |
| Top, bottom | Left-to-right | 390 and 767px | Centered | Centered | Centered |
| Top, bottom | Left-to-right | 768 and 1280px | Centered | Left | **Centered** |
| Top, bottom | Right-to-left | 390 and 767px | Centered | Centered | Centered |
| Top, bottom | Right-to-left | 768 and 1280px | Centered | Right | **Centered** |
| Left, right | Left-to-right | All four | Left | Left | Left |
| Left, right | Right-to-left | 390 and 767px | Right | Right | Right |
| Left, right | Right-to-left | 768 and 1280px | Left | Right | Right |

**Why it differed.** Nova's source has `md:text-left` on the header, and RemixCN followed it. The component's own `group-data-[swipe-axis=y]/drawer-popup:text-center` is the stronger selector, so shadcn's text stays centered.

### What stays the same

| What | shadcn | Before and after |
| --- | --- | --- |
| Header's gap and padding, on every edge | 2px, and 16px without any below | The same |
| First focus | The drawer | The same |
| Escape | Closes it, focus on its trigger | The same |
| A slow 60px drag of the bottom drawer, let go | Stays open | The same |
| A slow drag past half | Closes it, focus on its trigger | The same |
| An app's `text-align` in `@layer app` | Not read | Still wins |

The header is centered in forced colors, with reduced motion and while a drag moves the drawer too.

### What still differs

**A side drawer in right-to-left text, from 768px.** shadcn's `md:text-left` puts the title at the left, away from where the text starts, and below 768px it sits at the right. RemixCN starts it at the right at every width, with the rest of the drawer's text. It was so before, and #1638 keeps the side drawers as they are. Proposed: keep.

[#1586's batch](../1586/README.md) lists the other kept differences, such as the 2px focus outline and the stop for reduced motion.

## Pictures

Each picture shows shadcn, before and after at one scale.

| State | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| Bottom drawer | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-desktop-light.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-desktop-dark.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-phone-light.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-phone-dark.webp) |
| Top drawer | [picture](../../evidence/drawer/1638/pairs/top-drawer-desktop-light.webp) | [picture](../../evidence/drawer/1638/pairs/top-drawer-desktop-dark.webp) | [picture](../../evidence/drawer/1638/pairs/top-drawer-phone-light.webp) | [picture](../../evidence/drawer/1638/pairs/top-drawer-phone-dark.webp) |
| Bottom, right-to-left text | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-in-right-to-left-text-desktop-light.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-in-right-to-left-text-desktop-dark.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-in-right-to-left-text-phone-light.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-in-right-to-left-text-phone-dark.webp) |
| Top, right-to-left text | [picture](../../evidence/drawer/1638/pairs/top-drawer-in-right-to-left-text-desktop-light.webp) | [picture](../../evidence/drawer/1638/pairs/top-drawer-in-right-to-left-text-desktop-dark.webp) | [picture](../../evidence/drawer/1638/pairs/top-drawer-in-right-to-left-text-phone-light.webp) | [picture](../../evidence/drawer/1638/pairs/top-drawer-in-right-to-left-text-phone-dark.webp) |
| Bottom, a focused button | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-with-a-focused-button-desktop-light.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-with-a-focused-button-desktop-dark.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-with-a-focused-button-phone-light.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-with-a-focused-button-phone-dark.webp) |
| Bottom, dragged 60px | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-dragged-60px-desktop-light.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-dragged-60px-desktop-dark.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-dragged-60px-phone-light.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-dragged-60px-phone-dark.webp) |
| Bottom, forced colors | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-in-forced-colors-desktop-light.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-in-forced-colors-desktop-dark.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-in-forced-colors-phone-light.webp) | [picture](../../evidence/drawer/1638/pairs/bottom-drawer-in-forced-colors-phone-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4985 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4986 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1638/headers.ts --before http://localhost:4985 --after http://localhost:4986 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

[`resolved/1638.json`](../../resolved/1638.json) settles this issue's finding, `1586-header-side`. For the next combined update:

| File | Component | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- |
| `rows/251.json` and `rows/251-dialog-drawer-sheet-sidebar.md` | drawer | Stays pending, with the header no longer among what's open | [Results](#results) | Button's hover fill after a tap: [#1633](https://github.com/janhesters/remixcn/issues/1633) |
| `outstanding.json` | drawer | Add a `keep`: a side drawer's header starts at the right in right-to-left text from 768px | [What still differs](#what-still-differs) | Its owner |

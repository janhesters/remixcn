# Batch #1620: Direction's login card beside shadcn's

[#1620](https://github.com/janhesters/remixcn/issues/1620) removes the empty space below the buttons of Direction's login card, which [#1479](https://github.com/janhesters/remixcn/issues/1479)'s family check found. The card was 38px taller than shadcn's. It's now 2px taller, and those 2px are Card's border.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`direction.ts`](direction.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark, with reduced motion |
| Reference | https://ui.shadcn.com/docs/components/base/direction, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2` |
| Before | A static build of `ccdd03589`, main's commit this change starts from |
| After | A static build of `cd45bcdd7`, this change's code |
| Font | RemixCN's pages get the pinned Inter file. Arabic letters come from the machine's fonts, and from Noto Sans Arabic on shadcn's page |

[`summary.md`](../../evidence/direction/1620/summary.md) lists every value, and [`direction.json`](../../evidence/direction/1620/direction.json) holds the same readings as data.

## Results

Light and dark have the same sizes.

| At rest | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| Card, 1280×800 | 384 × 357px | 384 × 395px | 384 × 359px | **Fixed here**, apart from the [border](#what-stays-different) |
| Card, 390×844 | 260 × 399px | 260 × 437px | 260 × 401px | **Fixed here**, apart from the border |
| Card without its border, 1280×800 and 390×844 | 357px and 399px tall | 393px and 435px | 357px and 399px | **Fixed here** |
| Footer | 105px tall | 141px | 105px | **Fixed here** |
| Last button to the footer's end | 16px | 52px | 16px | **Fixed here** |
| Preview frame, 1280×800 and 390×844 | 437px and 479px tall | 475px and 517px | 439px and 481px | **Fixed here**, apart from the border |

After a sign-in, RemixCN's card shows its message. shadcn's shows nothing.

| Signed in | Before | After |
| --- | --- | --- |
| Button to message | 22px | 8px, the space between the buttons |
| Card, 1280×800 and 390×844 | 415px and 457px tall | 387px and 429px |

### Why it happened

The status is an empty paragraph that waits for its message. It kept the browser's paragraph margins, 14px above and 14px below, and the footer's 8px gap: 36px. Its `min-height` was the theme's line height, a number without a unit, so the browser ignored it.

### The repair

While the status is empty, it takes `visuallyHidden` from `styles.ts`, as Attachment's does. That puts it out of the footer's flow and keeps it in the accessibility tree. Once it has a message, it's a line in the footer without margins. It's one element throughout, so a screen reader hears its text change.

## What stays the same

| What | shadcn | RemixCN, before and after |
| --- | --- | --- |
| Status at first | None | Exposed as `status`, empty |
| An empty form, by mouse, touch or keyboard | Nothing asks, since the button sits outside the form | The browser asks for the email, and the status stays empty |
| A filled form, by mouse, touch or keyboard | Nothing shows | The message shows in the same status element |
| Fields and password after it | Kept, neither shown nor sent | The same |
| Card corners, fills, the footer's line and padding | 14px, the theme's card and muted colors, 1px, 16px | The same |
| Buttons | 32px tall, 8px apart | The same |
| Without JavaScript | 384 × 357px | Takes no input. 384 × 395px before, 384 × 359px after |

Arabic, Hebrew and English each keep their `lang` and `dir`, lose the same 36px at rest, and show their own message. In English on a phone it wraps onto two lines. At 320px with text at 200%, the Arabic message wraps onto five lines inside the card, and the page doesn't scroll sideways.

## What stays different

- **The border, 2px** ([earlier decision 10](../../prior-decisions.md#decisions), Keep). RemixCN's Card draws a 1px border where shadcn's draws a 1px shadow ring outside its box. In forced colors, shadcn's card has no edge, and RemixCN's keeps one: [light](../../evidence/direction/1620/pairs/forced-colors-light.webp), [dark](../../evidence/direction/1620/pairs/forced-colors-dark.webp). It also makes the buttons 2px narrower.
- **The message** (decision 50, Keep). RemixCN's form works, so the card grows by 28px on a wide window once it says that nothing was sent.
- **Fonts and primary color** (decisions 8 and 9, Keep). They change no height here.

## Pictures

Each picture shows shadcn, before and after at one scale.

| State | Light | Dark |
| --- | --- | --- |
| At rest, 1280×800 | [picture](../../evidence/direction/1620/pairs/at-rest-desktop-light.webp) | [picture](../../evidence/direction/1620/pairs/at-rest-desktop-dark.webp) |
| At rest, 390×844 | [picture](../../evidence/direction/1620/pairs/at-rest-phone-light.webp) | [picture](../../evidence/direction/1620/pairs/at-rest-phone-dark.webp) |
| Signed in, 1280×800 | [picture](../../evidence/direction/1620/pairs/signed-in-desktop-light.webp) | [picture](../../evidence/direction/1620/pairs/signed-in-desktop-dark.webp) |
| Signed in, 390×844 | [picture](../../evidence/direction/1620/pairs/signed-in-phone-light.webp) | [picture](../../evidence/direction/1620/pairs/signed-in-phone-dark.webp) |
| Signed in, forced colors, 1280×800 | [picture](../../evidence/direction/1620/pairs/forced-colors-light.webp) | [picture](../../evidence/direction/1620/pairs/forced-colors-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4961 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4962 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1620/direction.ts --before http://localhost:4961 --after http://localhost:4962 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Proposed | Still open |
| --- | --- | --- | --- |
| [#1479](https://github.com/janhesters/remixcn/issues/1479)'s batch, `outstanding.json` decision 23 | Direction's 36px of empty space | Fixed: [Results](#results) | None for the card's height. The 2px border is decision 10's Keep |
| `frames.md` | Direction's frame has another height | 2px taller than shadcn's, from the border | None |
| `rows/243.json` | `direction` | Add this evidence and PR | #1479 settles the row's result |
| `apps/docs/app/sitemap-dates.json` | `docs/components/direction/` | The day this merges, since the page shows the example and its source | None |

`SOURCES.md` needs no change. There's no `resolved/1620.json`: `outstanding.json` gives decision 23 for Direction to #1479, and `bun run parity` takes a resolution only from its owner.

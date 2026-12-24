# Batch #1599: Popover's focus after a tap outside

[#1599](https://github.com/janhesters/remixcn/issues/1599) repairs the Popover part of finding 3 that [#1587](../1587/README.md#still-open-popover-on-touch) left open. On a phone-sized touch screen, a tap on the page's plain content closed Popover and left focus on nothing, so the next Tab went to the wrong place, such as Copy Page. On shadcn's page, focus goes back to the control and Tab goes on from there.

**The cause.** Popover closes as the finger lifts, and gives focus back at once. Chromium and WebKit then send the tap's own mouse events, and their `mousedown` on plain content takes focus off the control again. shadcn's popover closes on the click that comes after them. Firefox sends them before the popover gives focus back, so it never lost it.

**The repair.** Popover still closes and gives focus back as the finger lifts, since WebKit may send no mouse events at all. Once the tap's mouse events ran, focus that fell to the page goes back where the popover had returned it. A tap on another control keeps focus there. A new press, a key or a popover opened again ends it, and `finalFocus: false` still leaves focus alone. It's in `registry/ui/popover.tsx`; no shared helper changed.

## Results

[`summary.md`](../../evidence/popover/1599/summary.md) has every value. The same in light and dark:

| Step | shadcn | Before | After |
| --- | --- | --- | --- |
| 390×844, a tap on the article's text, the preview or beside the article, Chromium | Closed once, focus on the control | Closed once, focus on nothing | Closed once, focus on the control |
| The same in WebKit, on the preview or beside the article | The same | Closed once, focus on nothing | Closed once, focus on the control |
| The same in WebKit, on the article's text, where it sends no mouse events | The same | Closed once, focus on the control | The same |
| The same in Firefox | The same | Closed once, focus on the control | The same |
| Then Tab | The stop after the control | After a lost focus, the control itself or Copy Page | The stop after the control |
| 1280×800, a mouse press on each of the three | Closed once, focus on the control | The same | The same |
| A press on the header's theme button, both sizes | Focus on that button | The same | The same |
| Enter, then Escape | Focus on the control | The same | The same |

- **Nothing moved.** The control's and the popover's sizes, spacing, corners, borders, shadows and colors are the same before and after. No style changed, so theme overrides, forced colors and reduced motion are as they were, and so is the popover without JavaScript.
- **After the press, no ring shows** on the control in any engine, as on shadcn's page. After Escape it does.
- **A touch that scrolls or is canceled** closes shadcn's popover, with focus on its control. RemixCN's stays open with focus inside, before and after: `layer.ts` counts only a press that ends where it could tap. This batch keeps that.

The pictures, at one scale, show the popover open, after a press on the text and after the next Tab: [phone, light](../../evidence/popover/1599/pairs/phone-light.webp), [phone, dark](../../evidence/popover/1599/pairs/phone-dark.webp), [phone, light, WebKit](../../evidence/popover/1599/pairs/phone-light-webkit.webp), [desktop, light](../../evidence/popover/1599/pairs/desktop-light.webp) and [desktop, dark](../../evidence/popover/1599/pairs/desktop-dark.webp).

## Rerun it

Build each commit with `bun run build:site` in a copy of its own, and serve both:

```sh
PORT=4871 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=4872 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1599/touch.ts --before http://localhost:4871 --after http://localhost:4872 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

[`touch.ts`](touch.ts) reaches ui.shadcn.com, so no check lane runs it. `test/overlays.test.e2e.ts` keeps the repair with real taps in Chromium, Firefox and WebKit, and `registry/ui/popover.test.browser.tsx` keeps `finalFocus` and a new press or key.

## Shared records left to #1547

This batch changes no shared record. `resolved/1599.json` doesn't exist, since `outstanding.json` gives this issue no finding, and `bun run parity` takes a resolution only from its finding's owner. [#1547](https://github.com/janhesters/remixcn/issues/1547) takes these in:

| Finding | Component | Proposed | Open with |
| --- | --- | --- | --- |
| Focus after a tap outside | popover | Fixed | Nobody |
| A touch that scrolls or is canceled outside an open popover | popover | Keep: the reader who scrolls to read on keeps the popover and what they typed | [#1547](https://github.com/janhesters/remixcn/issues/1547), to record |

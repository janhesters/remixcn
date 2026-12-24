# Batch #1587: focus after a press outside a popup in the docs

[#1587](https://github.com/janhesters/remixcn/issues/1587) repairs finding 3 of [#1478's comparison](https://github.com/janhesters/remixcn/blob/ee432873711657646e09d73566d90533c6327382/docs/component-parity/batches/1478/README.md#focus-after-a-press-outside). With a list, menu or popover open in an example, a mouse press on the page's plain content moved focus to the docs' `<main>`, so the next Tab started at the breadcrumb. On shadcn's page, focus goes back to the control and Tab goes on from there.

**The cause.** `<main>` was the skip link's target, so it had `tabindex="-1"`, and a press anywhere inside it focused it. The popup then left focus there, as it should when the reader moves it.

**The repair.** The target, still `#main-content`, is now a point at the start of `<main>` that no press can hit. `<main>` itself takes no focus. No component changed.

## Results

[`summary.md`](../../evidence/docs-pages/1587/summary.md) has every value. At 1280×800 with a mouse, in light and dark, for Select, Pagination, Popover, Dropdown Menu and Menubar alike:

| Step | shadcn | Before | After |
| --- | --- | --- | --- |
| A press on the article's text, on the preview around the control, or beside the article | Focus on the control | Focus on `<main>` | Focus on the control |
| Then Tab | The stop after the control | The breadcrumb's first link | The stop after the control |
| Escape, then Tab | The control, then the stop after it | The same | The same |

- **A press on another control.** An open Select, Dropdown Menu or Menubar takes the first press to close, and focus goes back to its control, as on shadcn's page. The next press on that other control focuses it. With Popover open, the first press already does, before and after the repair.
- **The skip link.** From the top of the page and from halfway down, with and without JavaScript, it lands on `#main-content` with the title in view, and Tab goes on to the first control after it, as before.
- **Nothing moved.** The boxes of `<main>`, the title and the article, and each control's size, padding, corners, border and colors, are the same before and after.

## Still open: Popover on touch

At 390×844 with touch, Select, Pagination, Dropdown Menu and Menubar give focus back on all three spots, before and after. Popover doesn't:

| Step | shadcn | Before | After |
| --- | --- | --- | --- |
| A tap on any of the three spots | Focus on the control | Focus on `<main>` | Focus on nothing |

The cause is in the popup, not the docs page. Popover closes as the finger lifts and gives focus back at once. The browser then sends the tap's emulated mouse press, which takes focus off the control again. shadcn's popover closes on the click that comes after it. In Firefox, whose events come in another order, focus stays on the control.

#1587 keeps popup logic with its component's owner, so this batch leaves it. [#1599](https://github.com/janhesters/remixcn/issues/1599) owns the repair, and Popover stays pending until it lands.

## Rerun it

Build each commit with `bun run build:site` in a copy of its own, and serve both:

```sh
PORT=4871 node --import remix/node-tsx apps/docs/preview.ts <before folder>
PORT=4872 node --import remix/node-tsx apps/docs/preview.ts <after folder>
node docs/component-parity/batches/1587/focus.ts --before http://localhost:4871 --after http://localhost:4872 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

[`focus.ts`](focus.ts) reaches ui.shadcn.com, so no check lane runs it. `test/site-focus.test.e2e.ts` keeps the repair in Chromium, Firefox and WebKit.

## Shared records left to #1547

This batch changes no shared record. `resolved/1587.json` doesn't exist, since `outstanding.json` gives this issue no finding, and `bun run parity` takes a resolution only from its finding's owner. [#1547](https://github.com/janhesters/remixcn/issues/1547) takes these in:

| Finding | Component | Proposed | Open with |
| --- | --- | --- | --- |
| Focus after a press outside, with a mouse | select, pagination, popover, dropdown-menu, menubar | Fixed | Nobody |
| Focus after a tap outside | popover | Fix. Keep Popover pending | [#1599](https://github.com/janhesters/remixcn/issues/1599) |
| Focus after a press outside, with a mouse | combobox, date-picker | Not measured by this batch. The cause was the same page | [#1547](https://github.com/janhesters/remixcn/issues/1547), to measure again |

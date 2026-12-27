# Sheet

**Result: Pending.** [#1478's comparison](batches/1478/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its controls keep no hover look since [#1633](batches/1633/README.md#results) and [#1653](batches/1653/README.md#results). Still open: while a sheet closes, its parts jump out of their column, where shadcn's stay in place ([Still open](batches/1653/README.md#still-open)). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: a named scroll area (row 69), and a form that works (row 50).

**Its own batch.** Sheet's panel, close button, header and backdrop match shadcn's Nova style since [#1506](https://github.com/janhesters/remixcn/issues/1506). What's left belongs to other issues, listed under [What still differs](#what-still-differs). [The earlier record](rows/251-dialog-drawer-sheet-sidebar.md#sheet) compares the examples and their order.

## Nova comparison

| Input | Value |
| --- | --- |
| Reference | [shadcn's Sheet page](https://ui.shadcn.com/docs/components/base/sheet), which draws Nova, build `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2` |
| Before | `2cc648d39` |
| After | `0e415cecc` ([PR #1530](https://github.com/janhesters/remixcn/pull/1530)) |
| Windows | 1280×800 with a mouse, 390×844 with touch, each in light and dark |
| Reproduce | [`batches/1506/`](batches/1506/README.md) |

[`summary.md`](evidence/sheet/1506/summary.md) lists every value that changed or still differs, and [`sheet.json`](evidence/sheet/1506/sheet.json) every reading. Each picture shows shadcn, before and after at one scale. After a rebase onto the Button, Spinner and Input changes of #1490, #1502 and #1491, a second run gave the same value for every reading. It reads no cursor or field height.

| State | 1280 light | 1280 dark | 390 light | 390 dark |
| --- | --- | --- | --- | --- |
| The form, open | [picture](evidence/sheet/1506/pairs/form-desktop-light.webp) | [picture](evidence/sheet/1506/pairs/form-desktop-dark.webp) | [picture](evidence/sheet/1506/pairs/form-mobile-light.webp) | [picture](evidence/sheet/1506/pairs/form-mobile-dark.webp) |
| Close button with keyboard focus | [picture](evidence/sheet/1506/pairs/close-button-focused-desktop-light.webp) | [picture](evidence/sheet/1506/pairs/close-button-focused-desktop-dark.webp) | [picture](evidence/sheet/1506/pairs/close-button-focused-mobile-light.webp) | [picture](evidence/sheet/1506/pairs/close-button-focused-mobile-dark.webp) |
| A long title | [picture](evidence/sheet/1506/pairs/long-title-desktop-light.webp) | [picture](evidence/sheet/1506/pairs/long-title-desktop-dark.webp) | [picture](evidence/sheet/1506/pairs/long-title-mobile-light.webp) | [picture](evidence/sheet/1506/pairs/long-title-mobile-dark.webp) |
| Right edge, long text | [picture](evidence/sheet/1506/pairs/right-edge-desktop-light.webp) | [picture](evidence/sheet/1506/pairs/right-edge-desktop-dark.webp) | [picture](evidence/sheet/1506/pairs/right-edge-mobile-light.webp) | [picture](evidence/sheet/1506/pairs/right-edge-mobile-dark.webp) |
| Bottom edge, long text | [picture](evidence/sheet/1506/pairs/bottom-edge-desktop-light.webp) | [picture](evidence/sheet/1506/pairs/bottom-edge-desktop-dark.webp) | [picture](evidence/sheet/1506/pairs/bottom-edge-mobile-light.webp) | [picture](evidence/sheet/1506/pairs/bottom-edge-mobile-dark.webp) |
| Right to left | [picture](evidence/sheet/1506/pairs/right-to-left-desktop-light.webp) | [picture](evidence/sheet/1506/pairs/right-to-left-desktop-dark.webp) | [picture](evidence/sheet/1506/pairs/right-to-left-mobile-light.webp) | [picture](evidence/sheet/1506/pairs/right-to-left-mobile-dark.webp) |
| Forced colors | [picture](evidence/sheet/1506/pairs/forced-colors-desktop-light.webp) | [picture](evidence/sheet/1506/pairs/forced-colors-desktop-dark.webp) | [picture](evidence/sheet/1506/pairs/forced-colors-mobile-light.webp) | [picture](evidence/sheet/1506/pairs/forced-colors-mobile-dark.webp) |
| Trace's sheet, beside Rhea | [picture](evidence/sheet/1506/pairs/trace-desktop-light.webp) | [picture](evidence/sheet/1506/pairs/trace-desktop-dark.webp) | [picture](evidence/sheet/1506/pairs/trace-mobile-light.webp) | [picture](evidence/sheet/1506/pairs/trace-mobile-dark.webp) |

### What changed

Values are the form's sheet. They hold at both sizes in both themes unless the row says otherwise. IDs name the rows of the [recorded comparison](https://github.com/janhesters/remixcn/pull/1520).

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 34 | Close button, from the top and side | 12px, 12px | 16px, 16px | 12px, 12px |
| 34, `sheet-b995c` | Header's padding | 16px | 16px, 48px at the end | 16px |
| 34 | Description's width, 1280 and 390 | 351px, 259.5px | 319px, 227.5px | 351px, 259.5px |
| 23, `sheet-1d811` | Gap between title and description | 2px | 6px | 2px |
| 23, `sheet-7a9c8` | Header's height | 98px | 102px | 98px |
| 23 | Header's top, from the panel's | 0px | -4px | 0px |
| 12 | Backdrop's fade | 150ms, `cubic-bezier(0.4, 0, 0.2, 1)` | 100ms, `cubic-bezier(0, 0, 0.2, 1)` | 150ms, `cubic-bezier(0.4, 0, 0.2, 1)` |
| 69 | First focus of Side's sheets, from the keyboard | Save changes | the scroll area | Save changes |

In the recorded comparison, the description took a third line on the phone, so the header was 122px tall (`sheet-07720`, `sheet-8b05e`). Here it took two lines before and after. It now has shadcn's width, so it wraps where shadcn's does.

The panel already matched and still does: 384×800px at 1280 and 292.5×844px at 390, a 16px gap, a 1px border on its inner edge in rgb(229, 229, 229) in light and white at 10% in dark, a white or rgb(23, 23, 23) fill, the same two-layer shadow, and a 200ms slide. So did the close button's 28×28px box and 8px corners.

### Pointer, keyboard and touch

- **Pressing.** The close button takes 793px² on all three. Clicks at 1280 and taps at 390, on the example's own button, close the sheet in the middle and one pixel inside each edge.
- **Closing.** Enter and Space on the close button, Escape, and a press outside close it on all three. Focus returns to the trigger each time.
- **Scrolling (row 69).** Chromium and Firefox make shadcn's scroll area a Tab stop by themselves, so the first focus now matches shadcn's. Page Down scrolls the area once it has focus on all three. RemixCN's area keeps its name and its own Tab stop, which is better in one way: Tab comes back to it on every round, where at shadcn Tab skips it after the close button and only Shift+Tab gets there. Safari wasn't measured.
- **Forms (row 50).** RemixCN's submit button belongs to a form, and shadcn's doesn't, so it does nothing there. Both look the same.

### Trace and Sidebar

Both use Sheet. Trace's sheet gets the same 12px, 2px and 150ms. shadcn's Trace page draws it in Rhea, with 16px and 6px, so Nova's Sheet is the target here. The Sidebar's sheet on a phone shows no close button on either site, and its backdrop now takes 150ms too.

## What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| The title's line ends 32px sooner | It wraps before the close button. In the measured long title, shadcn's runs under it | [#1478](https://github.com/janhesters/remixcn/issues/1478), row 23 |
| The close button has the panel's fill, against none | It sticks to the corner when the whole sheet scrolls, so text doesn't show through. At rest it paints the same, and hovered in dark it's rgb(30, 30, 30), what shadcn's 50% fill paints there | [#1478](https://github.com/janhesters/remixcn/issues/1478), row 23 |
| Submit buttons belong to a form | See [above](#pointer-keyboard-and-touch) | [#1478](https://github.com/janhesters/remixcn/issues/1478), row 50 |
| The scroll area is a named Tab stop | See [above](#pointer-keyboard-and-touch) | [#1478](https://github.com/janhesters/remixcn/issues/1478), row 69 |
| In the right-to-left sheet, the border is on the edge that faces the page | shadcn's is on the window's edge, where it separates nothing, and moves its content by 1px | [#1478](https://github.com/janhesters/remixcn/issues/1478), row 23 |
| The Arabic description takes one line at 1280, against two | shadcn's page sets it in another font | [#1478](https://github.com/janhesters/remixcn/issues/1478), row 23 |
| Buttons have 4px block padding, against none (`sheet-d2eb8`, `sheet-3ab7e`) | Button's: a long label wraps inside its button. The close button is 28×28px with it too | [#1477](https://github.com/janhesters/remixcn/issues/1477), row 14 |
| Focus is a 2px outline, against a 3px ring | It stays visible in forced colors ([row 5](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| Text is rgb(10, 10, 10) in light, against black | shadcn's docs site paints its own theme ([row 8](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |

Two differences have gone since these pictures: the fields were 36px tall, against 32px (`sheet-b27f8`), which [#1491](input.md#nova-comparison) fixed in Input, and buttons showed the pointer, against the default cursor (`sheet-a1903`), which [#1490](button.md#nova-measures-1490) fixed in Button.

## After a tap (#1653)

[#1653](batches/1653/README.md) compared these controls with shadcn's live page, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, on two builds of 27 December 2026: `77bbf33b8` before and `68cefa951` after. This is the hover look each keeps on a phone's screen once a tap left the pointer on it:

| Control | shadcn | Before | After |
| --- | --- | --- | --- |
| The close button | Nothing | Fill `rgb(245, 245, 245)`; dark: fill `rgb(30, 30, 30)` | **Nothing** |

Each tap still does what it did. The mouse's hover and press, the keyboard's focus and Enter read the same before and after. The pictures show each control and state at one scale, shadcn, before and after:

| 390×844, light | 390×844, dark | 1280×800, light | 1280×800, dark |
| --- | --- | --- | --- |
| [picture](evidence/family/1653/pairs/sheet-phone-light.webp) | [picture](evidence/family/1653/pairs/sheet-phone-dark.webp) | [picture](evidence/family/1653/pairs/sheet-desktop-light.webp) | [picture](evidence/family/1653/pairs/sheet-desktop-dark.webp) |

The close button's fill while the sheet closes is read too: [light](evidence/family/1653/pairs/sheet-closing-light.webp) and [dark](evidence/family/1653/pairs/sheet-closing-dark.webp). [How they were taken](batches/1653/README.md#on-the-way-out) says why RemixCN's button isn't in view then.

# Dialog

**Result: Pending.** [#1478's comparison](batches/1478/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its buttons keep no hover look since [#1633](batches/1633/README.md#results). Still open: while a dialog closes, the space between its parts goes, where shadcn's stay in place ([Still open](batches/1653/README.md#still-open)). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: a named scroll area (row 69), Tab inside the dialog (row 68), and an edge in forced colors (row 10).

**Its own batch.** Dialog's edge, panel and header match shadcn's Nova style since [#1543](https://github.com/janhesters/remixcn/issues/1543). Every example has shadcn's exact panel size, apart from the two with a form, which are 16px taller from Field's gaps ([#1499](https://github.com/janhesters/remixcn/issues/1499)). What's left belongs to other issues, listed under [What still differs](#what-still-differs). [The earlier record](rows/251-dialog-drawer-sheet-sidebar.md#dialog) compares the examples and their order.

*Settled since:* [#1499](https://github.com/janhesters/remixcn/issues/1499) gave Field Nova's gaps ([measurements](evidence/field/1499/live.md)), so what this page leaves open with it is done.

## Nova comparison

| Input | Value |
| --- | --- |
| Reference | [shadcn's Dialog page](https://ui.shadcn.com/docs/components/base/dialog), which draws Nova, build `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2` |
| Before | `36cbe1784`, main with the Input and Button changes of [#1491](https://github.com/janhesters/remixcn/issues/1491) and [#1490](https://github.com/janhesters/remixcn/issues/1490) |
| After | `048b97710` |
| Windows | 1280×800 with a mouse, 390×844 with touch, each in light and dark |
| Reproduce | [`batches/1543/`](batches/1543/README.md) |

The recorded comparison this work started from measured the same shadcn build beside main at `ac6133cc5`. [`summary.md`](evidence/dialog/1543/summary.md) lists every value that changed or still differs, and [`dialog.json`](evidence/dialog/1543/dialog.json) every reading. Each picture shows shadcn, before and after at one scale.

| State | 1280 light | 1280 dark | 390 light | 390 dark |
| --- | --- | --- | --- | --- |
| The form, open | [picture](evidence/dialog/1543/pairs/form-desktop-light.webp) | [picture](evidence/dialog/1543/pairs/form-desktop-dark.webp) | [picture](evidence/dialog/1543/pairs/form-phone-light.webp) | [picture](evidence/dialog/1543/pairs/form-phone-dark.webp) |
| A field with keyboard focus | [picture](evidence/dialog/1543/pairs/field-focused-desktop-light.webp) | [picture](evidence/dialog/1543/pairs/field-focused-desktop-dark.webp) | [picture](evidence/dialog/1543/pairs/field-focused-phone-light.webp) | [picture](evidence/dialog/1543/pairs/field-focused-phone-dark.webp) |
| Custom Close Button | [picture](evidence/dialog/1543/pairs/custom-close-desktop-light.webp) | [picture](evidence/dialog/1543/pairs/custom-close-desktop-dark.webp) | [picture](evidence/dialog/1543/pairs/custom-close-phone-light.webp) | [picture](evidence/dialog/1543/pairs/custom-close-phone-dark.webp) |
| No Close Button | [picture](evidence/dialog/1543/pairs/no-close-button-desktop-light.webp) | [picture](evidence/dialog/1543/pairs/no-close-button-desktop-dark.webp) | [picture](evidence/dialog/1543/pairs/no-close-button-phone-light.webp) | [picture](evidence/dialog/1543/pairs/no-close-button-phone-dark.webp) |
| Sticky Footer | [picture](evidence/dialog/1543/pairs/sticky-footer-desktop-light.webp) | [picture](evidence/dialog/1543/pairs/sticky-footer-desktop-dark.webp) | [picture](evidence/dialog/1543/pairs/sticky-footer-phone-light.webp) | [picture](evidence/dialog/1543/pairs/sticky-footer-phone-dark.webp) |
| Scrollable Content | [picture](evidence/dialog/1543/pairs/scrollable-content-desktop-light.webp) | [picture](evidence/dialog/1543/pairs/scrollable-content-desktop-dark.webp) | [picture](evidence/dialog/1543/pairs/scrollable-content-phone-light.webp) | [picture](evidence/dialog/1543/pairs/scrollable-content-phone-dark.webp) |
| Right to left | [picture](evidence/dialog/1543/pairs/right-to-left-desktop-light.webp) | [picture](evidence/dialog/1543/pairs/right-to-left-desktop-dark.webp) | [picture](evidence/dialog/1543/pairs/right-to-left-phone-light.webp) | [picture](evidence/dialog/1543/pairs/right-to-left-phone-dark.webp) |
| A long title | [picture](evidence/dialog/1543/pairs/long-title-desktop-light.webp) | [picture](evidence/dialog/1543/pairs/long-title-desktop-dark.webp) | [picture](evidence/dialog/1543/pairs/long-title-phone-light.webp) | [picture](evidence/dialog/1543/pairs/long-title-phone-dark.webp) |
| Forced colors | [picture](evidence/dialog/1543/pairs/forced-colors-desktop-light.webp) | [picture](evidence/dialog/1543/pairs/forced-colors-desktop-dark.webp) | [picture](evidence/dialog/1543/pairs/forced-colors-phone-light.webp) | [picture](evidence/dialog/1543/pairs/forced-colors-phone-dark.webp) |
| Alert Dialog | [picture](evidence/dialog/1543/pairs/alert-dialog-demo-desktop-light.webp) | [picture](evidence/dialog/1543/pairs/alert-dialog-demo-desktop-dark.webp) | [picture](evidence/dialog/1543/pairs/alert-dialog-demo-phone-light.webp) | [picture](evidence/dialog/1543/pairs/alert-dialog-demo-phone-dark.webp) |
| Command's Basic dialog | [picture](evidence/dialog/1543/pairs/command-basic-desktop-light.webp) | [picture](evidence/dialog/1543/pairs/command-basic-desktop-dark.webp) | [picture](evidence/dialog/1543/pairs/command-basic-phone-light.webp) | [picture](evidence/dialog/1543/pairs/command-basic-phone-dark.webp) |
| Sidebar 13's settings | [picture](evidence/dialog/1543/pairs/sidebar-13-desktop-light.webp) | [picture](evidence/dialog/1543/pairs/sidebar-13-desktop-dark.webp) | [picture](evidence/dialog/1543/pairs/sidebar-13-phone-light.webp) | [picture](evidence/dialog/1543/pairs/sidebar-13-phone-dark.webp) |

### What changed

Values are the form's dialog, in both themes, unless the row says otherwise. IDs name the rows of the [recorded comparison](https://github.com/janhesters/remixcn/pull/1520).

| ID | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| `dialog-8b93e`, `dialog-ede42`, `dialog-6c92d`, `dialog-c802b` | Border | none | 1px on each side | none |
| `dialog-5509a` | Ring, dark | 1px, rgb(245, 245, 245) at 10% | none | 1px, rgb(245, 245, 245) at 10% |
| `dialog-6cfec` | Ring, light | 1px, rgb(0, 0, 0) at 10% | none | 1px, rgb(10, 10, 10) at 10% |
| `dialog-7af5b` | Panel's height, 1280 | 305px | 323px | 321px |
| `dialog-dc674` | Panel's height, 390 | 345px | 363px | 361px |
| `dialog-b995c` | Header's padding at the end | 0px | 24px | 0px |
| | Width of the fields, 1280 and 390 | 352px, 326px | 350px, 324px | 352px, 326px |
| | Description's width, 1280 and 390 | 352px, 326px | 326px, 300px | 352px, 326px |
| | Close button, from the top and side | 8px, 8px | 9px, 9px | 8px, 8px |

The other examples now have Nova's size:

| Example | Window | Nova | Before | After |
| --- | --- | --- | --- | --- |
| Custom Close Button | 1280 | 448×189px | 448×191px | 448×189px |
| Custom Close Button | 390 | 358×189px | 358×211px | 358×189px |
| No Close Button | 1280 | 384×96px | 384×98px | 384×96px |
| No Close Button | 390 | 358×96px | 358×98px | 358×96px |
| Sticky Footer | 1280 | 384×577px | 384×579px | 384×577px |
| Sticky Footer | 390 | 358×599px | 358×601px | 358×599px |
| Scrollable Content | 1280 | 384×492px | 384×494px | 384×492px |
| Scrollable Content | 390 | 358×514px | 358×516px | 358×514px |

On the phone, Custom Close Button's description took a second line before, because the header kept 24px free beside it for the close button. Now only the header's first line, the title, keeps that room.

### Where the form's height comes from

| Part | Nova | Before | After | Owner |
| --- | --- | --- | --- | --- |
| Dialog's edge | 0px | 2px | 0px | Fixed here |
| Both inputs | 64px | 64px | 64px | `dialog-b27f8`, fixed by [#1491](https://github.com/janhesters/remixcn/issues/1491) before this change |
| Field's gaps | 36px | 52px | 52px | [#1499](https://github.com/janhesters/remixcn/issues/1499): the whole 16px that's left |

### The edge

- **The same pixels.** One pixel outside the panel paints rgb(32, 32, 32) in dark on shadcn's page and after. In light it's rgb(205, 205, 205) against rgb(206, 206, 206), from the text color of row 8. Before, the line was the panel's own first pixel.
- **Forced colors.** They drop shadows, so shadcn's dialog has no edge there. RemixCN draws a 1px outline in the system's text color, which takes no room either, also while the panel itself has focus.

### Pointer, keyboard and touch

- **Closing.** Close, Cancel, Escape and a press outside close it on all three, with a mouse at 1280 and by touch at 390. Focus returns to the trigger each time. A press on the panel's first pixel leaves it open.
- **Focus.** It opens on the first field at 1280 and on the panel at 390, on all three. Tab goes from Save changes to the close button and then to the first field.
- **Short windows.** On a window 260px tall, shadcn's dialog is cut off and doesn't scroll. RemixCN's stays inside the window and scrolls, before and after.

### Command, Sidebar 13 and Alert Dialog

- **Command** builds its dialog on Dialog's look, so its Basic dialog has Nova's ring and size now: 384×176px at 1280 and 358×176px at 390, against 178px before.
- **Sidebar 13's** settings dialog has Nova's ring. It's 800×500px at 1280 on all three. At 390 it stays 812px tall, against 844px, since RemixCN keeps a dialog inside the window.
- **Alert Dialog** didn't change. It draws its edge in its own rules and keeps a 1px border, so it's 2px taller than shadcn's: 169px against 167px at 1280, and 229px against 227px at 390. [#1478](https://github.com/janhesters/remixcn/issues/1478) owns it.

### Motion

The panel and its backdrop open and close in 100ms on `ease`, as Nova's, unless an app sets its own `--ease-out`, since [#1585](https://github.com/janhesters/remixcn/issues/1585). Alert Dialog, Command and Sidebar 13 share it. Reduced motion still turns it off, which shadcn's page doesn't. [`batches/1585/`](batches/1585/README.md) has the measurements.

## What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| The forms are 16px taller (`dialog-7af5b`, `dialog-dc674`) | Field's gaps | [#1499](https://github.com/janhesters/remixcn/issues/1499), row 27 |
| The title's line ends 24px sooner | It wraps before the close button. In the measured long title, shadcn's runs under it at 1280 | Kept, better. [#1478](https://github.com/janhesters/remixcn/issues/1478), row 23 |
| Forced colors show an edge | Without it the panel has none | Kept for accessibility. [#1478](https://github.com/janhesters/remixcn/issues/1478), row 10 |
| Save changes belongs to a form | A Remix form works with and without JavaScript | Kept. [#1478](https://github.com/janhesters/remixcn/issues/1478), row 50 |
| The ring and text are made from rgb(10, 10, 10) in light, against black (`dialog-6cfec`, `dialog-5327b`, `dialog-8ed6d`) | shadcn's docs site paints its own theme ([row 8](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| Focus is a 2px outline, against a 3px ring (`dialog-b2ef5`, `dialog-5af02`, `dialog-a2146`, `dialog-18626`, `dialog-bf7ab`, `dialog-5a1cc`) | It stays visible in forced colors ([row 5](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| Inter where it's installed, against Geist (`dialog-b292d`, `dialog-d55d5`) | RemixCN loads no font ([row 9](prior-decisions.md#decisions)) | [#1478](https://github.com/janhesters/remixcn/issues/1478) |
| Buttons have 4px block padding, against none (`dialog-bd267`, `dialog-3ab7e`) | Button's: a long label wraps inside its button | [#1477](https://github.com/janhesters/remixcn/issues/1477), row 14 |

Two recorded differences had gone before this change: the fields' height and small shadow (`dialog-b27f8`, `dialog-a8ad8`, `dialog-373fe`), which [#1491](https://github.com/janhesters/remixcn/issues/1491) fixed in Input, and the pointer over buttons (`dialog-a1903`), which [#1490](https://github.com/janhesters/remixcn/issues/1490) fixed in Button.

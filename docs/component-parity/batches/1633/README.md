# Batch #1633: Button's look after a tap, beside Nova

[#1633](https://github.com/janhesters/remixcn/issues/1633) leaves no hover look on a Button after a tap on a touch screen, as on shadcn's pages. Before, a tapped button kept its fill, text color or underline until the next tap elsewhere.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`buttons.ts`](buttons.ts), in headless Chromium 156.0.8078.4, in light and dark |
| Reference | https://ui.shadcn.com, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, in Nova |
| Before | A static build of `e4e493acd`. Main's `c24d72074`, which this change was written on, has the same files |
| After | A static build of `174e90a2b`. This branch's `registry/ui/button.tsx` is the same |
| Windows | 390×844 with touch, and 1280×800 with a mouse and the keyboard |
| Pages | The 42 that `1547-hover-after-tap` lists: up to six buttons of each example both sites have |

[`summary.md`](../../evidence/family/1633/summary.md) counts every page, and [`buttons.json`](../../evidence/family/1633/buttons.json) has every reading, with the buttons it skipped.

## Results

The change is one rule in `registry/ui/button.tsx`: every variant's hover look now sits inside `@media (hover: hover)`, as Toggle's does and as shadcn's `hover:` classes do.

Buttons that keep a hover look at 390×844 with the pointer left on them after a tap, in light and dark together. `summary.md` also counts them right after the tap, when Chromium hasn't always hovered them again: 54 of Button's 56 before.

| Page | shadcn | Before | After |
| --- | --- | --- | --- |
| Button | 0 of 56 | 56 of 56 | **0 of 56** |
| Button Group | 0 of 58 | 56 of 56 | **0 of 56** |
| The other pages, apart from the ones under [What still differs](#what-still-differs) | 0 | Most buttons, or all of them | **0** |

`summary.md` counts 2 of shadcn's Button Group and 16 of its Calendar buttons, and 4 of its Code Block ones. Those are a toggle in a field, picked days and the Wrap lines toggle, not a hover look.

Button's own values, in light:

| State | shadcn | Before | After |
| --- | --- | --- | --- |
| Outline, after a tap | White | `rgb(245, 245, 245)` | **White** |
| Outline, pressed, on a phone's screen that can't hover | White, 1px down, at 60% opacity | `rgb(245, 245, 245)`, 1px down | **White, 1px down** |
| Link, after a tap | No underline | Underlined | **No underline** |

At 1280×800, the mouse's hover and press and the keyboard's focus read the same before and after, on all 42 pages.

**What stays as it was.** The tokens, sizes, spacing, disabled and invalid looks, the open look of a popup's trigger, forced colors, reduced motion and the mixin's options don't change. A theme's override of a hover color still shows under a mouse.

### Why motion stays on

Chromium drops the hover as the finger lifts, and often hovers the button again about 200ms later, once its colors have moved. With reduced motion that second hover comes only sometimes, so a capture that reduces motion can miss the fill. This one leaves motion on, and also reads each button with the pointer left on it.

### What still differs

These controls copy Button's hover look into rules of their own, so a change of `button.tsx` doesn't reach them. shadcn's are Buttons and keep nothing. Their components stay open.

| Control | Component | Rule | After a tap |
| --- | --- | --- | --- |
| The current page's link | pagination | `registry/ui/pagination.tsx` | Keeps `rgb(245, 245, 245)`, dark: white at 7% |
| The file tree's folders | collapsible | `registry/examples/collapsible-example.tsx` | Keep `rgb(245, 245, 245)`, dark: `rgb(38, 38, 38)` at 50% |
| The Popup example's trigger | combobox | `registry/examples/combobox-example.tsx` | Keeps `rgb(245, 245, 245)`, dark: white at 7% |
| A day, picked and unpicked | calendar, date-picker | `registry/lib/calendar-day-mixin.ts` | Keeps `oklch(0.97 0 0)`, dark: `oklch(0.269 0 0)` at 50%. Read on Calendar, apart from the capture |
| Previous and Next at the last month they reach | calendar, date-picker | `registry/ui/calendar.tsx` | Not measured: the rule alone |
| The close button | sheet, trace | `registry/ui/sheet.tsx` | Starts to fill for the moment the sheet takes to close, in both themes. Read on Sheet, apart from the capture |
| The jump button | message-scroller | `registry/lib/message-scroller-mixins.tsx` | Not measured: the rule alone |

A script that read every page's style sheets found these: each hover rule outside `@media (hover: hover)` that reaches a control which is a Button on shadcn's page.

Other differences:

| Difference | Why | Owner |
| --- | --- | --- |
| Item's links keep their fill after a tap, 14 of 32 | Item's own rule in `registry/lib/item-mixins.ts`. It isn't a Button on either site. Item's Buttons keep nothing | A new finding, below |
| A pressed button on a phone moves 1px down. shadcn's also fades to 60% | A rule of shadcn's docs site, not of its Button: `a:active, button:active` in [`globals.css`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/app/globals.css#L220-L223), below 48rem. An app that installs Button doesn't get it | A new finding, below |
| Focus is a 2px outline, against a 3px ring | Forced colors keep outlines (row 5) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Text is `rgb(10, 10, 10)` in light, against black | The Neutral theme's own color (row 8) | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

### What it couldn't reach

- 174 readings at 390×844 were skipped, on shadcn's site or RemixCN's: the example covered, removed or replaced the button, such as a chat's Send once it sent. `buttons.json` lists each. Every page has other buttons that were read.
- Only Chromium's touch emulation reports a screen that can't hover, so the tap is measured there alone.
- Headless Chromium shows no press for a finger that stays down. A held mouse button stands in for it, on a page whose screen can't hover, and the pictures say so.
- Opacity is read only on the seven pictured pages, which were captured again for the press. 13 of shadcn's links there, 12 of them Pagination's, showed no press at all, not even the 1px move. Every other pressed button that opened nothing faded.

## Pictures

Each picture shows shadcn, before and after at one scale.

| What | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| Each variant: hovered, pressed and focused, or tapped and pressed | [picture](../../evidence/family/1633/pairs/variants-desktop-light.webp) | [picture](../../evidence/family/1633/pairs/variants-desktop-dark.webp) | [picture](../../evidence/family/1633/pairs/variants-phone-light.webp) | [picture](../../evidence/family/1633/pairs/variants-phone-dark.webp) |
| Alert, Breadcrumb, Card, Pagination, Questionnaire and Toast, in the same states | [picture](../../evidence/family/1633/pairs/examples-desktop-light.webp) | [picture](../../evidence/family/1633/pairs/examples-desktop-dark.webp) | [picture](../../evidence/family/1633/pairs/examples-phone-light.webp) | [picture](../../evidence/family/1633/pairs/examples-phone-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4931 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4932 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1633/buttons.ts --before http://localhost:4931 --after http://localhost:4932 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

Name components, such as `code-block combobox`, to read only those again into the same folder. It reaches ui.shadcn.com, so no check lane runs it. `test/button.test.e2e.ts` keeps the repair: each variant takes its hover look under the mouse, and in Chromium none after a tap.

## For the shared records

[`resolved/1633.json`](../../resolved/1633.json) settles `1547-hover-after-tap` for the 34 components without the difference. The rest of the shared records wait for the combined update:

| File | Finding | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- |
| `outstanding.json` | `1547-hover-after-tap` | Give the 8 open components an owner once this issue closes | [What still differs](#what-still-differs) | calendar, collapsible, combobox, date-picker, message-scroller, pagination, sheet, trace |
| `outstanding.json` | New: an Item that is a link keeps its fill after a tap | Fix, in Item's own rule | [What still differs](#what-still-differs) | item |
| `outstanding.json` | New: on a phone, shadcn's docs fade a pressed link or button to 60% | Keep: it's the docs site's own rule, and Button's press still moves 1px | [What still differs](#what-still-differs) | Every page with a button |

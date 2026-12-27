# Batch #1653: The hover look eight components wrote themselves, after a tap

[#1653](https://github.com/janhesters/remixcn/issues/1653) leaves no hover look after a tap on a touch screen on the controls that [#1633](../1633/README.md#what-still-differs) couldn't reach with its change of Button: they write their hover look in rules of their own. It then brings the [shared checklist](#the-checklist) up to date with #1633 to #1640.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`hover.ts`](hover.ts), in headless Chromium 156.0.8078.4, in light and dark, with motion on |
| Reference | https://ui.shadcn.com, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov` |
| Before | A static build of `77bbf33b8`, main without this change |
| After | A static build of `68cefa951`, this change's code |
| Windows | 390×844 with touch, and 1280×800 with a mouse and the keyboard, as in #1633 |

[`summary.md`](../../evidence/family/1653/summary.md) lists every control, and [`hover.json`](../../evidence/family/1653/hover.json) holds every reading.

## Results

Each hover rule below now sits inside `@media (hover: hover)`, as Button's does and as shadcn's `hover:` classes do. The table shows what a control keeps of a pointer that a tap left on it, in light. Dark reads the same way, with the dark theme's colors.

| Component | Control | shadcn | Before | After |
| --- | --- | --- | --- | --- |
| Pagination | The current page | Nothing | Fill `rgb(245, 245, 245)` | **Nothing** |
| Collapsible | A folder of the file tree, open or closed | Nothing | Fill `rgb(245, 245, 245)` | **Nothing** |
| Combobox | The Popup trigger | Nothing | Fill `rgb(245, 245, 245)` | **Nothing** |
| Combobox | A chip's remove button | Nothing | Full opacity, from 50% | **Nothing** |
| Calendar, Date Picker | A day | Nothing | Fill `rgb(245, 245, 245)` | **Nothing** |
| Calendar, Date Picker | A picked range's middle day | Nothing | Nothing in light. Dark: `rgb(38, 38, 38)` at 50% | **Nothing** |
| Calendar, Date Picker | Previous at the first month, Next at the last one | Nothing | Fill `rgb(245, 245, 245)` | **Nothing** |
| Sheet, Trace | The sheet's close button | Nothing | Fill `rgb(245, 245, 245)` | **Nothing** |
| Trace | A row that opens, and a linked line | [Dark text](#what-still-differs) | Dark text | **Nothing** |
| Message Scroller | The jump button | Nothing | Fill `rgb(245, 245, 245)` | **Nothing** |
| Message Scroller | A question of the outline | Nothing | Fill `rgb(245, 245, 245)` | **Nothing** |

**The tap still works.** It gives the same result on all three: the folder and the row open and close, the trigger opens its list, the chip goes, the day is picked, the range changes, the sheet closes, and the jump button goes to the end and fades out.

**The mouse and the keyboard didn't change.** At 1280×800, each control's hover, press, focus and answer to Enter read the same before and after.

### Hover, a selection and a closing animation

- **A selection stays.** The reading compares the control after its tap with the same control once the pointer left. So a picked day's fill, an open folder and the focus don't count as a hover look, and a question that became the current one keeps that mark.
- **A closing animation.** The close button, the jump button and a question go away with their tap. The script reads their fill in every frame until they're gone, and [pictures them on their way out](#on-the-way-out). After, each keeps its resting fill to the end in every reading, apart from the mark a question gets as the current one.

### On the way out

The [closing pictures](#pictures) show frames the browser drew at full speed, in light and dark. The page painted each frame's number into a corner, so every caption is the reading of its own frame, also in [`closing.json`](../../evidence/family/1653/closing.json). Each control goes away in two ways:

- **After a tap.** Chromium hovers the control again about 160ms later.
- **After a click of the mouse that stands in for a finger** and stays on the control, as in the pressed pictures. The old look then shows from the first frame.

| Control | shadcn | Before, after a tap | Before, the mouse left on it | After, both ways |
| --- | --- | --- | --- | --- |
| The jump button | Its resting fill | At most 6 levels off its resting fill, too little to see | The hover fill, seen in the pictures | **Its resting fill** |
| A question of the outline | None | The hover fill, seen in the pictures | The hover fill, seen in the pictures | **None** |
| Sheet's and Trace's close button | Its resting fill | At most 8 levels off, once the sheet is nearly gone, and outside the window | The hover fill, fading back to its resting fill, outside the window | **Its resting fill** |

**RemixCN's close button isn't in its closing pictures**, before or after, because the closing sheet moves it below the window. That's [a difference of its own](#still-open), which was there before this change. Its captions still give the fill. A chip goes at once, so it has no way out to picture.

### Beyond the controls the issue names

#1633 listed the controls that copy Button's look. A script that read these eight pages' style sheets found four more rules without the limit, on the same components' own controls: a chip's remove button, the trigger every Combobox shares, which the Popup trigger takes too, Trace's rows and linked lines, and the questions of Message Scroller's outline. The tap left their look as well, so this change covers them.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| On Trace, shadcn's row and linked line have dark text under a pointer that a tap left. Right after the tap itself, the row's label is gray again and the linked line is still dark. RemixCN's go back to gray. The row's own reading says nothing, since only the label and icon inside shadcn's turn dark: the pictures show it | A tap leaves no hover look on any control. Kept | [`resolved/1653.json`](../../resolved/1653.json) |
| On a phone, shadcn's pressed control fades to 60% | A rule of shadcn's docs site, not of the component ([#1633](../1633/README.md#what-still-differs)). Kept | The same |
| Trace's sheet at shadcn has a round, filled close button | Its page draws the Rhea style (row 38). Kept | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Focus is a 2px outline, against a 3px ring | Forced colors keep outlines (row 5). Kept | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

### What it couldn't reach

- Only Chromium's touch emulation reports a screen that can't hover, so the tap is measured there alone.
- Chromium doesn't always hover a control again after a tap. The script therefore also leaves the mouse on the control, on the same touch screen, which gives the look for certain.
- Headless Chromium shows no press for a finger that stays down. A held mouse button stands in for it, and the pictures say so.

## Pictures

Each picture shows shadcn, before and after at one scale: every control at rest, with the pointer left on it, pressed and after a tap, or under the mouse, pressed and focused.

While it goes away, at 390×844: Sheet in [light](../../evidence/family/1653/pairs/sheet-closing-light.webp) and [dark](../../evidence/family/1653/pairs/sheet-closing-dark.webp), Trace in [light](../../evidence/family/1653/pairs/trace-closing-light.webp) and [dark](../../evidence/family/1653/pairs/trace-closing-dark.webp), and Message Scroller in [light](../../evidence/family/1653/pairs/message-scroller-closing-light.webp) and [dark](../../evidence/family/1653/pairs/message-scroller-closing-dark.webp).

| Component | 390×844, light | 390×844, dark | 1280×800, light | 1280×800, dark |
| --- | --- | --- | --- | --- |
| Pagination | [picture](../../evidence/family/1653/pairs/pagination-phone-light.webp) | [picture](../../evidence/family/1653/pairs/pagination-phone-dark.webp) | [picture](../../evidence/family/1653/pairs/pagination-desktop-light.webp) | [picture](../../evidence/family/1653/pairs/pagination-desktop-dark.webp) |
| Collapsible | [picture](../../evidence/family/1653/pairs/collapsible-phone-light.webp) | [picture](../../evidence/family/1653/pairs/collapsible-phone-dark.webp) | [picture](../../evidence/family/1653/pairs/collapsible-desktop-light.webp) | [picture](../../evidence/family/1653/pairs/collapsible-desktop-dark.webp) |
| Combobox | [picture](../../evidence/family/1653/pairs/combobox-phone-light.webp) | [picture](../../evidence/family/1653/pairs/combobox-phone-dark.webp) | [picture](../../evidence/family/1653/pairs/combobox-desktop-light.webp) | [picture](../../evidence/family/1653/pairs/combobox-desktop-dark.webp) |
| Calendar | [picture](../../evidence/family/1653/pairs/calendar-phone-light.webp) | [picture](../../evidence/family/1653/pairs/calendar-phone-dark.webp) | [picture](../../evidence/family/1653/pairs/calendar-desktop-light.webp) | [picture](../../evidence/family/1653/pairs/calendar-desktop-dark.webp) |
| Date Picker | [picture](../../evidence/family/1653/pairs/date-picker-phone-light.webp) | [picture](../../evidence/family/1653/pairs/date-picker-phone-dark.webp) | [picture](../../evidence/family/1653/pairs/date-picker-desktop-light.webp) | [picture](../../evidence/family/1653/pairs/date-picker-desktop-dark.webp) |
| Sheet | [picture](../../evidence/family/1653/pairs/sheet-phone-light.webp) | [picture](../../evidence/family/1653/pairs/sheet-phone-dark.webp) | [picture](../../evidence/family/1653/pairs/sheet-desktop-light.webp) | [picture](../../evidence/family/1653/pairs/sheet-desktop-dark.webp) |
| Trace | [picture](../../evidence/family/1653/pairs/trace-phone-light.webp) | [picture](../../evidence/family/1653/pairs/trace-phone-dark.webp) | [picture](../../evidence/family/1653/pairs/trace-desktop-light.webp) | [picture](../../evidence/family/1653/pairs/trace-desktop-dark.webp) |
| Message Scroller | [picture](../../evidence/family/1653/pairs/message-scroller-phone-light.webp) | [picture](../../evidence/family/1653/pairs/message-scroller-phone-dark.webp) | [picture](../../evidence/family/1653/pairs/message-scroller-desktop-light.webp) | [picture](../../evidence/family/1653/pairs/message-scroller-desktop-dark.webp) |

## The checklist

This change is also the [combined update](../../README.md#batches-and-shared-records) after #1547. It applies what [#1633](../1633/README.md#for-the-shared-records) to [#1640](../1640/README.md#for-the-shared-records) proposed.

| Result | After #1547 | Now |
| --- | --- | --- |
| Identical | 0 | 0 |
| Differs, for Remix or accessibility | 23 | 59 |
| Pending | 43 | 7 |

- **The 42 pages** of `1547-hover-after-tap` count once each: 34 with [#1633](../../resolved/1633.json), as before, and 8 with [#1653](../../resolved/1653.json).
- **The seven other repairs** are out of what's pending: [#1634](../1634/README.md), [#1635](../1635/README.md), [#1636](../1636/README.md), [#1637](../1637/README.md), [#1638](../1638/README.md), [#1639](../1639/README.md) and [#1640](../1640/README.md).
- **Two proposed differences are kept**, with their reasons in `resolved/1653.json`: the faded press on a phone, and the side drawer's header in right-to-left text.
- **None of the 36 became identical.** Each still differs on purpose, as its row says.
- **The home gallery** stays apart, with [#1642](https://github.com/janhesters/remixcn/issues/1642).

### Still open

**Since then**, #1656 to #1659 settled all four rows of this table. [#1660's batch](../1660/README.md) has the counts and what's open now.

Earlier batches measured the first three, and each is a fix to make. The last one was found here, in the closing pictures. No issue owns them yet, and `outstanding.json` takes only a finding with an open issue as its owner. So each row links its batch in `findings` and stays pending, and the two counts of `bun run parity` differ: 7 components are pending, while its outstanding findings hold back 0 of the 66. The one fix it still counts is the home gallery's, #1642. Each finding joins `outstanding.json` once its issue exists.

| Difference | Holds back | shadcn | RemixCN | Measured | Owner |
| --- | --- | --- | --- | --- | --- |
| An Item that is a link, after a tap on a touch screen | Item | The fill goes back | The fill stays until the next tap elsewhere, on 14 of 32 links | [#1633](../1633/README.md#what-still-differs) | None yet |
| An unpicked choice, after a tap on a touch screen | Questionnaire | The fill goes back | The fill stays until the next tap elsewhere | [#1637](../1637/README.md#what-still-differs) | None yet |
| A list closed by a tap outside, after a key moved in it | Select | No focus mark | The focus outline. The fix clears it after that tap alone: the outline for the keyboard (row 5) and the invalid border stay | [#1635](../1635/README.md#what-still-differs) | None yet |
| A panel's layout while it closes | Sheet, Trace, Dialog, Alert Dialog | Its parts stay where they are | They jump as the panel starts to fade. Sheet's column becomes a row, which moves its parts by up to 816px at 1280×800 and 860px at 390×844. Dialog's move 32px and Alert Dialog's 16px | [`panels.json`](../../evidence/family/1653/panels.json), the same on both builds | None yet |

**The panel's layout** is written in `&[open]`, such as Sheet's `flexDirection` and Dialog's `gap`, and `open` goes as soon as the panel starts to close. Moving those two out of it should settle it. This change leaves it alone, since it isn't a hover rule. What opens a Sheet or Dialog of its own, such as Sidebar on a phone and Command's dialog, wasn't measured. Drawer keeps its layout.

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4931 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4932 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1653/hover.ts --before http://localhost:4931 --after http://localhost:4932 --before-ref <commit> --after-ref <commit> --out <scratch folder>
node docs/component-parity/batches/1653/panels.ts --remixcn http://localhost:4932 --out <file>
```

Add `--only trace` to read one component, and `--closing` for only the closing pictures. Both reach ui.shadcn.com, so no check lane runs them. `test/touch-hover.test.e2e.ts` keeps the repair: each control takes its hover look under the mouse, and in Chromium none after a tap.

# Batch #1591: a context menu near the window's edge

[#1591](https://github.com/janhesters/remixcn/issues/1591) repairs finding 7 of [#1478's batch](../1478/README.md#what-needs-a-repair): a context menu opened less than its width from a phone's right edge jumped to the pointer's left. Now it moves just far enough to fit and stays under the pointer, as shadcn's does.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`context-menu.ts`](context-menu.ts), in headless Chromium 156.0.8078.4, at 1280×800, 390×844 and 320×256, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/context-menu, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`. Its menu has the same padding, radius, minimum width and text size as its preview with `?preset=b0`, which is Nova, Neutral, Inter, Lucide and a 0.625rem radius |
| Before | A static build of `2041ad015`, main's commit this change starts from |
| After | A static build of `c27b82f30`, this change's code |

[`summary.md`](../../evidence/context-menu/1591/summary.md) lists every value, and [`context-menu.json`](../../evidence/context-menu/1591/context-menu.json) has the same readings as data.

## Results

The first menu of the page is 192px wide. Numbers count from the pointer.

| Case | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| Phone, 150px from the right | Reaches 47px to its left | Wholly to its left | Reaches 47px to its left | **Fixed here** |
| Phone, 10px from the right | Reaches 187px to its left | Wholly to its left | Reaches 187px to its left | **Fixed here** |
| The same two points at 1280×800 | As on the phone | Wholly to its left | As on the phone | **Fixed here** |
| Right to left, 10px from the left | Reaches 5px to its left | Wholly to its right | Reaches 5px to its left | **Fixed here** |
| Corners | Shifts sideways, opens upward at the bottom | Flips sideways, opens upward at the bottom | Shifts sideways, opens upward at the bottom | **Fixed here** |
| `side: 'right'` or `'left'`, at that edge | Shifts over the pointer | Flips | Shifts over the pointer | **Fixed here** |
| `side: 'top'` or `'bottom'`, at that edge | Shifts over the pointer | Flips | Shifts over the pointer | **Fixed here**. At the bottom it reaches 2px higher, by the [menu's height](#what-still-differs) |
| Shift+F10, 80px from the right | Reaches 117px to its left | Wholly to its left | Reaches 117px to its left | **Fixed here** |
| The submenu of the menu at 150px, phone | Beside its item | Below its item, over the menu | Beside its item | **Fixed here** |
| Room beside the pointer | Beside it | The same | The same | Same |
| Escape, and Arrow Left in a submenu | Focus on the area, and on the submenu's item | The same | The same | Same |
| Dropdown Menu and Menubar, 20px from the right | 4px and 8px below the trigger, in view | The same | The same | Same |

Of the 72 places measured, 29 changed. After the change, all 72 match shadcn's, three of them within those 2px.

### Letting go chooses nothing

A menu that shifts can lie under the pointer that opened it, so the release needs care. At 320×256 the menu covers the point where it opens.

| Step | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| A held touch opens the menu over the finger and lets go | Runs the item under the finger | Runs nothing, the menu wasn't there | Runs nothing, the menu stays open | Keep: an item runs only once it's chosen |
| The next tap on an item | Runs it | Runs it | Runs it | Same |
| A held touch lets go beside the menu, on the phone | The menu closes | The menu stays open | The menu stays open | Keep: letting go isn't a choice |
| A right button held 700ms without moving, then let go | Runs nothing | Runs nothing | Runs nothing | Same |

### The repair

The menu keeps its side and slides over the pointer by the smallest amount that fits its own width and height into the window, less the 5px it keeps from each edge. No distance is written into the code. It applies only to a context menu that opened at a point: its submenus, a menu opened from a menu button, Dropdown Menu and Menubar still flip. `collisionAvoidance: { side: 'flip' }` asks for the old behavior.

### Nothing else changed

The server's page has the same 5,292 tags before and after, apart from the source it shows. The menu's and items' sizes, padding, borders, radii and colors are the same, at rest and with focus, in both windows and themes, with forced colors, and with `--popover` and `--radius` overridden. The motion takes as long as before, and none with reduced motion. Without a script, a right click still leaves the browser's own menu.

### What still differs

These stay as [#1488](https://github.com/janhesters/remixcn/issues/1488) and [#1478's batch](../1478/README.md) recorded them: the menu is 2px taller, for its 1px border against shadcn's ring; a focused item has an outline; and shadcn's docs page overrides two of Neutral's colors, the light text and the dark highlight.

## Pictures

Each picture shows shadcn, before and after at one scale, with a red dot where the menu opened, 150px from the right edge.

| State | Light | Dark |
| --- | --- | --- |
| Open, 390×844 | [picture](../../evidence/context-menu/1591/pairs/phone-light-open.webp) | [picture](../../evidence/context-menu/1591/pairs/phone-dark-open.webp) |
| Focused item, 390×844 | [picture](../../evidence/context-menu/1591/pairs/phone-light-focused-item.webp) | [picture](../../evidence/context-menu/1591/pairs/phone-dark-focused-item.webp) |
| Submenu open, 390×844 | [picture](../../evidence/context-menu/1591/pairs/phone-light-submenu.webp) | [picture](../../evidence/context-menu/1591/pairs/phone-dark-submenu.webp) |
| Open, 1280×800 | [picture](../../evidence/context-menu/1591/pairs/desktop-light-open.webp) | [picture](../../evidence/context-menu/1591/pairs/desktop-dark-open.webp) |
| Focused item, 1280×800 | [picture](../../evidence/context-menu/1591/pairs/desktop-light-focused-item.webp) | [picture](../../evidence/context-menu/1591/pairs/desktop-dark-focused-item.webp) |
| Submenu open, 1280×800 | [picture](../../evidence/context-menu/1591/pairs/desktop-light-submenu.webp) | [picture](../../evidence/context-menu/1591/pairs/desktop-dark-submenu.webp) |

The desktop pictures move the example's area to the window's right side, since the docs page keeps it in the middle.

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4871 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4872 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1591/context-menu.ts --before http://localhost:4871 --after http://localhost:4872 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Part | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| [#1478](https://github.com/janhesters/remixcn/issues/1478)'s batch | Finding 7 | context-menu | Fixed | [Results](#results) | None |
| `outstanding.json` | The menu near a phone's edge | context-menu | Don't add it as a Fix | [Results](#results) | None |
| [`context-menu.md`](../../context-menu.md) | Nova comparison | context-menu | Link this batch | [Results](#results) | The row's result, with #1547 |
| `SOURCES.md` | `registry/lib/anchor-position.ts` | Credits | Add that a popup may keep its side and shift over its anchor, as Base UI's Positioner does for a context menu | [`anchor-position.ts`](../../../../registry/lib/anchor-position.ts) | None |

`resolved/1591.json` doesn't exist: `outstanding.json` has no entry for this finding, and `bun run parity` takes a resolution only for one it lists.

**Not measured.** A real phone's long press: the touches here are Chromium's own touch input.

# Batch #1607: Item's example icons beside Nova

[#1607](https://github.com/janhesters/remixcn/issues/1607) settles row 22 of the [earlier decisions](../../prior-decisions.md#decisions) for Item's examples. [Batch #1535](../1535/README.md) found the custom check there. This change fixes two things:

- **The drawings.** Seven icons of the examples were RemixCN's own. They're Lucide's now, as [R-1228](../../../../AGENTS.md#accepted-decisions) asks.
- **The check in right-to-left text.** RemixCN mirrored the whole verified row, so its check was backwards. Now only the chevron turns.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`item.ts`](item.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/item, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`. The page itself serves `base-nova`, which the script checks, so it needs no separate Nova preview |
| Source | [`apps/v4/examples/base/item-*.tsx`](https://github.com/shadcn-ui/ui/tree/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/examples/base) at the pinned shadcn commit, and Lucide 0.474.0, the version shadcn pins |
| Before | A static build of `a6e4b8789`, main's commit this change starts from |
| After | A static build of `c757d71fa`, this change's code |

Each example has shadcn's own width at 1280 and 260px at 390, and the same Inter, on all three pages. [`summary.md`](../../evidence/item/1607/summary.md) lists the values, and [`item.json`](../../evidence/item/1607/item.json) has every reading and shape.

## The symbols

| Example | Icon in the code | shadcn's, from Lucide | Before | After |
| --- | --- | --- | --- | --- |
| Lead preview, RTL | `VerifiedIcon` | `BadgeCheck` | RemixCN's own | The same shapes |
| Variant, Size | `InboxIcon` | `Inbox` | RemixCN's own | The same shapes |
| Icon | `ShieldAlertIcon` | `ShieldAlert` | RemixCN's own | The same shapes |
| Avatar, Group | `PlusIcon` | `Plus` | RemixCN's own | The same shapes |
| Link | `ExternalLinkIcon` | `ExternalLink` | RemixCN's own | The same shapes |
| Lead preview, Link, RTL | `ChevronRightIcon` of `icons.tsx` | `ChevronRight` | The same shapes | The same shapes |
| With media, RemixCN's own example | `BellIcon` | None. Lucide's `Bell` | RemixCN's own | Lucide's |
| None: the file exports it, no example shows it | `FileIcon` | None. Lucide's `File` | RemixCN's own | Lucide's |

The portraits, covers, landscapes and the report's thumbnail stay as they are. They're invented pictures in place of shadcn's photos, not icons. The Dropdown example's chevron comes from `icons.tsx` and was Lucide's already.

## Results

| ID | What | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| Row 22 | Shapes of the 17 icons on both pages | Lucide's | 3 of 17 the same | 17 of 17 the same | **Fixed here** |
| None | The check in right-to-left text | Upright | Mirrored | Upright | **Fixed here** |
| None | Size, line, tile and place of all 17 | 16px, and 20px for the verified mark; a 2px round line | The same | The same | Same |
| None | Color, dark | `rgb(250, 250, 250)` | The same | The same | Same |

**Nothing else moved.** Of 700 elements in the nine examples with icons, over both windows and themes, only the right-to-left check has another box or computed style than before.

**Controls.** Each of the six controls with an icon takes a click or a tap on the icon and one pixel inside each edge. Enter works on all of them and Space on the buttons, on all three pages. Sizes are the same: 28px and 32px buttons, and rows 42px to 87.25px tall. The Dropdown opens its three people, and Escape gives focus back to Select.

**Names.** They're as before, such as "Invite" and "Add clara". The icons stay hidden from assistive technology.

**A long label.** The verified row wraps to two lines at 1280 and three at 390 without cutting text, and its icons keep 20px and 16px, on all three pages.

**Forced colors and reduced motion.** Each icon takes `LinkText` in a link and `CanvasText` elsewhere, as shadcn's do. No icon moves, and RemixCN's color changes take 0s with reduced motion.

### Pictures

Each picture shows shadcn, before and after at one scale.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| At rest | [picture](../../evidence/item/1607/pairs/at-rest-desktop-light.webp) | [picture](../../evidence/item/1607/pairs/at-rest-desktop-dark.webp) | [picture](../../evidence/item/1607/pairs/at-rest-mobile-light.webp) | [picture](../../evidence/item/1607/pairs/at-rest-mobile-dark.webp) |
| Hover, at 1280 only, keyboard focus and the open menu | [picture](../../evidence/item/1607/pairs/states-desktop-light.webp) | [picture](../../evidence/item/1607/pairs/states-desktop-dark.webp) | [picture](../../evidence/item/1607/pairs/states-mobile-light.webp) | [picture](../../evidence/item/1607/pairs/states-mobile-dark.webp) |
| Forced colors | [picture](../../evidence/item/1607/pairs/forced-colors-desktop-light.webp) | [picture](../../evidence/item/1607/pairs/forced-colors-desktop-dark.webp) | [picture](../../evidence/item/1607/pairs/forced-colors-mobile-light.webp) | [picture](../../evidence/item/1607/pairs/forced-colors-mobile-dark.webp) |

Every symbol at 128px: [light](../../evidence/item/1607/pairs/icons-light.webp) and [dark](../../evidence/item/1607/pairs/icons-dark.webp).

## What still differs

| Difference | shadcn | RemixCN | Result | Owner |
| --- | --- | --- | --- | --- |
| The chevron in right-to-left text | Points right, back toward the text | Points left, onward | **Keep**: it shows where the link goes | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Icon color, light | `rgb(0, 0, 0)` | `rgb(10, 10, 10)` | **Keep**, row 8: the theme's Neutral text color | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Focus | A 3px ring at 50% | A 2px outline, 2px away | **Keep**, row 5 | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Icons, for assistive technology | Exposed without a name | Hidden | **Keep**, row 18 | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Color changes with reduced motion | 0.1s and 0.15s | 0s | **Keep** | [#1479](https://github.com/janhesters/remixcn/issues/1479) |
| Long text and a crowded row at 390 | Cut off | Wraps | **Pending**, row 88, as [#1509](../../item.md#nova-measures-1509) found | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4971 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4972 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1607/item.ts --before http://localhost:4971 --after http://localhost:4972 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It takes under a minute. It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

[#1547](https://github.com/janhesters/remixcn/issues/1547) updates the records several components share once the batch has landed. This batch leaves them as they are on main and proposes:

| File | Finding | Components | Proposed change | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `outstanding.json`, decision 22 | 22, Item examples | item | Record Item's own drawings as fixed here | [The symbols](#the-symbols) | None for Item |
| `rows/241.json`, `item` | 22 | item | Keep it pending. Add to `summary`: "Since #1607 the examples' icons are Lucide's, and the right-to-left check stands upright." Add this page as evidence and this change's pull request to `fix` | [Results](#results) | Rows 5, 8, 9 and 88: #1479 |
| `item.md` | 22 | item | Link this page beside Nova measures | [Results](#results) | None |
| `docs/images/display/` | 22 | item | Take the display pictures again: they show With media's earlier bell | [The symbols](#the-symbols) | None |
| `apps/docs/app/sitemap-dates.json` | None | item | Date `docs/components/item/` with the day this lands | None | None |
| `apps/docs/app/content/changelog.tsx` | None | item | Add the sentence from this change's pull request | None | None |

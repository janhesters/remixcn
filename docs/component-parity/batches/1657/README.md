# Batch #1657: Item's links after a tap, beside Nova

[#1657](https://github.com/janhesters/remixcn/issues/1657) leaves no hover fill on an Item that is a link after a tap on a touch screen, as on shadcn's page. Before, the fill stayed until the next tap elsewhere. It owns the finding `1633-item-link-fill`, which [#1633](../1633/README.md#what-still-differs) measured.

| Input | Value |
| --- | --- |
| Captured | 2026-12-27, by [`links.ts`](links.ts) and #1633's [`buttons.ts`](../1633/buttons.ts), in headless Chromium 156.0.8078.4, in light and dark, with motion on |
| Reference | https://ui.shadcn.com/docs/components/base/item, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, in Nova |
| Before | A static build of `54a7e50c1`, main without this change |
| After | A static build of `f1fb7846c`, this change's code |
| Windows | 390×844 with touch, and 1280×800 with a mouse and the keyboard |

[`summary.md`](../../evidence/item/1657/summary.md) counts every kind of control, [`links.json`](../../evidence/item/1657/links.json) has every reading, and [`recount.json`](../../evidence/item/1657/recount.json) the repeated check of #1633.

## Results

The change is one rule in `registry/lib/item-mixins.ts`: the link's hover fill now sits inside `@media (hover: hover)`, as Button's does and as shadcn's `[a]:hover:bg-muted` does.

### The 32 of #1633, again

#1633's script reads up to six controls of each example both sites have. On Item that's 32 readings on RemixCN: **14 of links**, 7 in each theme, and **18 of Buttons**. So its "14 of 32" was every link it read.

| Keep a hover look after a tap, at 390×844 | shadcn | Before | After |
| --- | --- | --- | --- |
| All 32 readings | 0 of 18 | 14 of 32 | **0 of 32** |

It skipped none. shadcn has 18 readings there because the script looks for Buttons, and shadcn's Item links aren't any. The next table reads them too.

### Every Item, link and Button on the page

[`links.ts`](links.ts) also reads shadcn's links, RemixCN's own examples, and the Items that aren't links. It follows the fill in every frame of the second after the finger lifts, then reads the control again, and once more with a pointer left on it. Nobody taps a second time in between.

| Keep a hover look after a tap, at 390×844 | shadcn | Before | After |
| --- | --- | --- | --- |
| Links | 0 of 14 | 20 of 20 | **0 of 20** |
| Items that aren't links | 0 of 34 | 0 of 60 | 0 of 60 |
| Buttons inside an Item | 0 of 18 | 0 of 40 | 0 of 40 |

RemixCN's 20 are the 14 above and its own Group of links example, 3 in each theme.

| State of a link | shadcn | Before | After |
| --- | --- | --- | --- |
| After a tap, light | No fill | `rgb(245, 245, 245)` | **No fill** |
| After a tap, dark | No fill | `rgb(38, 38, 38)` | **No fill** |
| Pressed on a phone, light | No fill, at 60% opacity | `rgb(245, 245, 245)` | **No fill** |
| Under the mouse, or pressed with it, light | `rgb(245, 245, 245)` | the same | the same |
| Under the mouse, or pressed with it, dark | `rgb(38, 38, 38)` | the same | the same |
| Focused with Tab, light | Border `rgb(161, 161, 161)` | the same | the same |

- **The tap still works.** Each link gets one click per tap, on all three.
- **The mouse and the keyboard didn't change.** At 1280×800, all 120 readings are the same before and after: hover, leaving, and on the links also the press, Tab's focus, a click and Enter.
- **Following a link** is checked on a local page, since the docs' demo links lead nowhere: `test/touch-hover.test.e2e.ts` follows one with a tap, and `test/display.test.e2e.ts` with Enter and a click.

### What still differs

None of these is new.

| Difference | Why | Owner |
| --- | --- | --- |
| On a phone, shadcn's pressed link fades to 60%. RemixCN's shows no press | A rule of shadcn's docs site, not of its Item. An app that installs Item doesn't get it. Kept as `1633-press-fade` | [`resolved/1653.json`](../../resolved/1653.json) |
| Focus is a 2px outline, against a 3px ring | Forced colors keep outlines (row 5). Kept | [#1479](https://github.com/janhesters/remixcn/issues/1479) |

### What it couldn't reach

- **A muted link.** No example on either site has one, so its fill after a tap wasn't read. It takes the same rule as the other two variants.
- **Other engines.** Only Chromium's touch emulation reports a screen that can't hover, so the tap is measured there alone.
- **A finger that stays down.** Headless Chromium shows no press for it. A held mouse button stands in, on a page whose screen can't hover, and the pictures say so.
- **The Items in the Dropdown's menu.** They aren't links, and the menu is closed while the page is read.

## Pictures

shadcn, before and after at one scale: Link's default and outline links and the lead preview's small one, at rest, after a tap, with the pointer left on them and pressed, or under the mouse, pressed and focused.

| Window | Light | Dark |
| --- | --- | --- |
| 390×844, touch | [picture](../../evidence/item/1657/pairs/links-phone-light.webp) | [picture](../../evidence/item/1657/pairs/links-phone-dark.webp) |
| 1280×800, mouse and keyboard | [picture](../../evidence/item/1657/pairs/links-desktop-light.webp) | [picture](../../evidence/item/1657/pairs/links-desktop-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4931 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4932 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1657/links.ts --before http://localhost:4931 --after http://localhost:4932 --before-ref <commit> --after-ref <commit> --out <scratch folder>
node docs/component-parity/batches/1633/buttons.ts item --before http://localhost:4931 --after http://localhost:4932 --before-ref <commit> --after-ref <commit> --out <another scratch folder>
```

`recount.json` is the second command's `buttons.json`. Both reach ui.shadcn.com, so no check lane runs them. `test/touch-hover.test.e2e.ts` keeps the repair: an Item link takes its fill under the mouse, and in Chromium none after a tap.

## For the shared records

[#1660](https://github.com/janhesters/remixcn/issues/1660) writes these together, since a resolution counts only beside its finding.

The finding, for `outstanding.json`:

```json
{
  "measured": "1633-item-link-fill",
  "owner": 1657,
  "kind": "fix",
  "part": "The fill of an Item that is a link, after a tap on a touch screen",
  "components": ["item"],
  "evidence": ["batches/1633/README.md#what-still-differs"]
}
```

The resolution, for `resolved/1657.json`:

```json
{
  "rows": [
    {
      "finding": "1633-item-link-fill",
      "components": ["item"],
      "outcome": "fixed",
      "summary": "After a tap, each Item link is back to its resting fill, in light and dark, as on shadcn's page. The mouse's hover and the keyboard's focus stay as they were.",
      "evidence": ["batches/1657/README.md#results", "evidence/item/1657/summary.md"],
      "fix": ["https://github.com/janhesters/remixcn/pull/1663"]
    }
  ]
}
```

| File | Proposed | Evidence | Still open |
| --- | --- | --- | --- |
| `rows/241.json`, Item | From Pending to Differs: Remix or accessibility. In the summary, a tap leaves no hover look on its links either (#1657), and nothing is pending. Add the evidence and drop the finding | [Results](#results) | Nothing |
| `item.md` | Its result to match the row | The same | Nothing |

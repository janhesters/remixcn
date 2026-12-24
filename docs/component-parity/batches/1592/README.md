# Batch #1592: following Sidebar 01's current link again

[#1592](https://github.com/janhesters/remixcn/issues/1592) settles the condition of [row 145](../../prior-decisions.md#decisions): a second press on a link to the `#` the page is already on may differ from shadcn's only while focus isn't lost. It was lost. Now it stays on the link, as on shadcn's page.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`sidebar-01.ts`](sidebar-01.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reference | https://ui.shadcn.com/preview/base/sidebar-01?preset=b0, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`. `b0` is Nova, Neutral, Inter, Lucide and a 0.625rem radius. Without it, that page draws Rhea |
| Before | A static build of `a14838045`, main's commit this change starts from |
| After | A static build of `77350180e`, this change's code |

[`summary.md`](../../evidence/sidebar/1592/summary.md) lists the values, and [`sidebar-01.json`](../../evidence/sidebar/1592/sidebar-01.json) has every reading.

## Results

| Step on Data Fetching | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| First press, click or Enter | Focus on the link | The same | The same | Same |
| Second and third press | Focus on the link | Focus on the page | Focus on the link | **Fixed here** |
| Tab after that | Rendering | The version switcher, at the top | Rendering | **Fixed here** |
| The same, forced colors | A 2px outline on the link | None | A 2px outline on the link | **Fixed here** |
| Phone, second press, tap or Enter | The drawer stays open | The drawer closes, focus on the page | The drawer closes, focus on its trigger | **Fixed here**. That it closes is row 128, kept |
| Ctrl and click | Opens a tab, focus stays | The same | The same | Same, apart from [WebKit on a repeated `#`](#a-repeated--in-a-new-tab-in-webkit) |
| Back after two presses | One step, focus on the link | The same | The same | Same |
| Without a script | No page | Focus on the link, then Rendering | The same | Keep |

With motion on, the presses read the same as with reduced motion.

### Why it happened

The first press changes the address to `#`, which the browser handles. The second leaves the address as it is, so it's no hash change, and Remix's runtime takes it: it loads the page, renders it in place and lets the browser reset focus.

### The repair

A link whose URL is still the sample's `#` carries Remix's own `data-rmx-reset-focus="manual"`. The press stays an ordinary link's, and Remix leaves focus alone. A link with an app's own URL doesn't get the attribute, so its page starts at the top as before.

### A repeated `#` in a new tab, in WebKit

Ctrl and click opens a tab there from a link with a real URL, and from `#` until the page is at `#`. After that, no tab opens, with or without this change: WebKit reports the press as a navigation of the page, and Remix takes it. Focus now stays on the link then too. A plain page without Remix opens the tab. `data-rmx-document` would open it, but loses focus on the repeated press in Firefox, where the link inherits Remix's state from the page's history entry. A link to another page isn't affected. A link with a real URL to the page it's on wasn't measured.

### Nothing else changed

Between the builds, the server's page differs in 25 tags: the 25 links, each with that attribute. Every measured size, padding, border, radius and color of the version switcher, the search field, the section and its links is the same before and after, in both windows and themes. So the API, tokens and overrides stay as they were.

Against shadcn, the measured boxes match. The rows' and field's own padding differ inside the same height, and a focused version switcher is filled, both from the shared components.

## Pictures

Each picture shows shadcn, before and after at one scale.

| State | Light | Dark |
| --- | --- | --- |
| After the second press, 1280×800 | [picture](../../evidence/sidebar/1592/pairs/desktop-light-after-the-second-press.webp) | [picture](../../evidence/sidebar/1592/pairs/desktop-dark-after-the-second-press.webp) |
| After the second press, 390×844 | [picture](../../evidence/sidebar/1592/pairs/mobile-light-after-the-second-press.webp) | [picture](../../evidence/sidebar/1592/pairs/mobile-dark-after-the-second-press.webp) |
| At rest, 1280×800 | [picture](../../evidence/sidebar/1592/pairs/desktop-light-at-rest.webp) | [picture](../../evidence/sidebar/1592/pairs/desktop-dark-at-rest.webp) |
| At rest, 390×844 | [picture](../../evidence/sidebar/1592/pairs/mobile-light-at-rest.webp) | [picture](../../evidence/sidebar/1592/pairs/mobile-dark-at-rest.webp) |
| Drawer open, 390×844 | [picture](../../evidence/sidebar/1592/pairs/mobile-light-drawer.webp) | [picture](../../evidence/sidebar/1592/pairs/mobile-dark-drawer.webp) |
| Version menu open, 1280×800 | [picture](../../evidence/sidebar/1592/pairs/desktop-light-version-menu.webp) | [picture](../../evidence/sidebar/1592/pairs/desktop-dark-version-menu.webp) |
| Version menu open, 390×844 | [picture](../../evidence/sidebar/1592/pairs/mobile-light-version-menu.webp) | [picture](../../evidence/sidebar/1592/pairs/mobile-dark-version-menu.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4861 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4862 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1592/sidebar-01.ts --before http://localhost:4861 --after http://localhost:4862 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It takes about a minute. It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Part | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `outstanding.json`, `prior-decisions.md` | 145 | Blocks | Fixed: focus stays on the link | [Results](#results) | None for Sidebar 01's links |
| [#1478](https://github.com/janhesters/remixcn/issues/1478)'s batch | Finding 8 | Blocks | Settled by this batch | [Results](#results) | None |

`resolved/1592.json` doesn't exist: `outstanding.json` gives row 145 to #1478, and `bun run parity` takes a resolution only from its finding's owner.

**Not measured or changed here.** The breadcrumb's Build Your Application link and the other blocks' sample links point at `#` too, without the attribute.

# Batch #1590: Pagination's list on a phone beside Nova

[#1590](https://github.com/janhesters/remixcn/issues/1590) settles finding 6 of [#1478's comparison](../1478/README.md#what-needs-a-repair): on a phone, Pagination's list was 39px tall where shadcn's is 34.08px. Now it's 34.08px too.

| Input | Value |
| --- | --- |
| Captured | 2026-12-24, by [`pagination.ts`](pagination.ts), in headless Chromium 156.0.8078.4, at 1280×800 with a mouse and 390×844 with touch, in light and dark |
| Reference | https://ui.shadcn.com/docs/components/base/pagination, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`: Nova, Neutral, Lucide and a 0.625rem radius. That page draws Geist, and Noto Sans Arabic in RTL |
| Before | A static build of `2041ad015`, main's commit this change starts from |
| After | A static build of `0d2e2f601`, this change's code |
| Font | RemixCN's pages get the pinned Inter file, as in #1478's comparison. The rows named Inter below draw it on shadcn's page too |

[`summary.md`](../../evidence/pagination/1590/summary.md) lists the values, and [`pagination.json`](../../evidence/pagination/1590/pagination.json) has every reading.

## Results

The heights are the same in light and dark.

| List height | shadcn | Before | After | Result |
| --- | --- | --- | --- | --- |
| Lead, phone | 34.08px | 39px | 34.08px | **Fixed here** |
| With rows, phone, also while its list is open | 34.08px | 39px | 34.08px | **Fixed here** |
| RTL, phone, Inter on every page | 34.08px | 39px | 34.08px | **Fixed here** |
| RTL, phone, each page's own font | 35.08px | 39px | 34.08px | **Fixed here**. The last 1px is [shadcn's Arabic font](#rtls-last-pixel) |
| Phone, Inter, 16px / 24px text around the links | 32px | 34px | 32px | **Fixed here** |
| With rows, phone, Inter, text at 200% | 67.14px | 79px | 67.14px | **Fixed here** |
| Lead, 639px wide | 34.08px | 39px | 34.08px | **Fixed here** |
| Lead and RTL, 640px wide, where the words show | 33.53px | 32px | 32px | [Unchanged](#from-640px) |
| Lead and RTL, desktop | 32.25px | 32px | 32px | [Unchanged](#from-640px) |

Forced colors, more contrast, reduced motion and a page without a script read the same 34.08px.

These are the same before and after:

| What | shadcn | RemixCN |
| --- | --- | --- |
| Previous and Next on a phone | 34 × 32px, 10px corners, a transparent 1px border | The same |
| Their arrows | 16px, 7px from the link's side, 8px from its top, mirrored in RTL | The same |
| Space between items | 2px | The same |
| Where a press counts | The link's whole box. A click or tap 1px inside its top and bottom edge is taken | The same |
| Words | Shown from 640px | The same |
| Names | "Go to previous page" and "Go to next page", also in RTL | The same in the lead, the visible Arabic words in RTL |
| Tab order | Each link in turn | The same. With rows starts on page 1, so its Previous is off and skipped |
| Focus | A 3px shadow ring | The theme's 2px outline, also in forced colors |

### Why it happened

A link sits on its row's text line by its own baseline. On a phone, shadcn's link shows only its icon, so the icon's bottom edge is that baseline. RemixCN hides the word with a text size of 0, so the link still names itself, and the baseline moved up to the middle of the link. The row grew to fit.

### The repair

On a phone, Previous and Next start with an empty `::before`, as tall as the arrow and with no width. The browser takes the link's baseline from it, as it does from shadcn's icon. It's part of the link's layout, so the text's size, line height and font don't matter. The 20px line from #1545 stays.

### RTL's last pixel

shadcn's RTL example is 35.08px tall because its page sets Noto Sans Arabic, whose letters reach 1px lower. RemixCN loads no font. With Inter on both pages, both are 34.08px.

### From 640px

shadcn's Previous starts with its icon there too, so its row is up to 1.53px taller. RemixCN's sits on its word's baseline, as the page numbers do. This change leaves it as it was.

### With changed tokens and narrow pages

| Setting, phone | shadcn | Before | After | Why it differs |
| --- | --- | --- | --- | --- |
| `--spacing: 5px` | 40.08px | 43px | 40px | shadcn's icon grows with the token. RemixCN's arrow stays 1rem |
| `--text-sm: 20px` | 34.08px | 42.58px | 38.58px | RemixCN's links, the numbers too, grow with their text. shadcn's stay 32px |
| Lead, 320px wide | 34.08px, wider than its nav | 80px, two rows | 70.16px, two rows | RemixCN's list wraps |
| Lead, text at 200% | 69px, wider than its nav and the window | 235px, wrapped | 213.14px, wrapped | The same |

### Links and forms

The docs page keeps its examples from leaving the page, so the real links are tested on the example server instead, with and without JavaScript. [`disclosure.test.e2e.ts`](../../../../test/disclosure.test.e2e.ts) follows the links, pages from the first page to the last and back, checks that Previous and Next turn off there, and sends each `?rows=N`. It also compares the phone rows' height with an icon link's at three text sizes. CI runs it in Chromium, Firefox and WebKit.

## Pictures

Each picture shows shadcn, before and after at one scale: Lead, RTL and With rows at rest and with the first link focused, and Next hovered at 1280×800.

| State | Light | Dark |
| --- | --- | --- |
| At rest and focused, 1280×800 | [picture](../../evidence/pagination/1590/pairs/states-desktop-light.webp) | [picture](../../evidence/pagination/1590/pairs/states-desktop-dark.webp) |
| At rest and focused, 390×844 | [picture](../../evidence/pagination/1590/pairs/states-phone-light.webp) | [picture](../../evidence/pagination/1590/pairs/states-phone-dark.webp) |
| Rows per page open, 1280×800 | [picture](../../evidence/pagination/1590/pairs/open-desktop-light.webp) | [picture](../../evidence/pagination/1590/pairs/open-desktop-dark.webp) |
| Rows per page open, 390×844 | [picture](../../evidence/pagination/1590/pairs/open-phone-light.webp) | [picture](../../evidence/pagination/1590/pairs/open-phone-dark.webp) |

## Rerun it

Build each commit with `bun run build:site` and keep a copy of each site:

```sh
PORT=4961 node --import remix/node-tsx apps/docs/preview.ts <before site>
PORT=4962 node --import remix/node-tsx apps/docs/preview.ts <after site>
node docs/component-parity/batches/1590/pagination.ts --before http://localhost:4961 --after http://localhost:4962 --before-ref <commit> --after-ref <commit> --out <scratch folder>
```

It reaches ui.shadcn.com, so no check lane runs it.

## For the shared records

This batch leaves the shared records to [#1547](https://github.com/janhesters/remixcn/issues/1547) and proposes:

| File | Finding | Part | Proposed | Evidence | Still open |
| --- | --- | --- | --- | --- | --- |
| `outstanding.json`, `prior-decisions.md` | 23 | pagination | Fixed: the list is as tall as shadcn's on a phone | [Results](#results) | None for the list's height |
| `style-differences.md`, `styles/pagination.json` | `pagination-8f755` | pagination | Fixed, apart from shadcn's Arabic font | [RTL's last pixel](#rtls-last-pixel) | None |
| [#1478](https://github.com/janhesters/remixcn/issues/1478)'s batch | Finding 6 | pagination | Settled by this batch | [Results](#results) | None |
| `outstanding.json` | New: a tapped link's fill | pagination, from Button | For the PM to route: a tapped Next keeps its gray hover fill until the next tap elsewhere. shadcn's doesn't. [`questionnaire.md`](../../questionnaire.md) records the same for Button and names [#1477](https://github.com/janhesters/remixcn/issues/1477), which is closed | [Picture](../../evidence/pagination/1590/pairs/states-phone-light.webp), "first link focused" | No open issue found |

`resolved/1590.json` doesn't exist: `outstanding.json` gives row 23 to #1478, and `bun run parity` takes a resolution only from its finding's owner.

Pagination stays Pending. Focus after a press outside the rows-per-page list is [#1587](https://github.com/janhesters/remixcn/issues/1587)'s.

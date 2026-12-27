# Alert

**Result: Differs, for Remix or accessibility.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its buttons keep no hover look since [#1633](batches/1633/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: only the destructive alert interrupts a screen reader (row 64), and its action moves below the text in an alert narrower than 16rem (row 65).

**Its own batch.** With #235, on a Pages build of main after [#232](https://github.com/janhesters/remixcn/issues/232)'s shared default look landed, the page leads with the reference's demo and shows its five examples in its order, with its text, icons, widths, padding, radius and amber colors, and RTL is new. Every alert of each example was measured, both notices of Lead preview and RTL too. Decided for accessibility: only the destructive alert is announced, the icons are hidden, the muted and destructive text keep RemixCN's contrast fixes, and Action's button sits in a grid column so it never covers the text. What else differs is the theme's text and primary colors against the reference's docs page, which the single sweep in #410 verifies, as R-1302 decides (finding 5).

## Capture inputs

| Input | Before | After |
| --- | --- | --- |
| Captured | 2026-12-03 09:44 Europe/Zurich (`2026-12-03T08:44:40Z`) | 2026-12-03 21:09 Europe/Zurich (`2026-12-03T20:09:49Z`), every alert at 21:20 (`2026-12-03T20:20:30Z`, `alerts.ts`) |
| Reference | https://ui.shadcn.com/docs/components/base/alert, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, uncustomized: `base-nova`, Lucide icons, a fresh context | The same page, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/alert/, the deployed site, last modified Thu, 03 Dec 2026 07:15:37 GMT | The Pages build of commit `c122dd5a`, rebased onto main after #232 landed, from `bun run build:site`, served by `bun run preview:site` at `http://localhost:4735/`. Later commits of the PR change no file the site renders |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 | The same |
| Windows and themes | 1280×800 and 390×844, light and dark, device scale 1, `prefers-reduced-motion: no-preference` | The same |
| Reproduce | `run.ts before alert` | `run.ts after alert` and `alerts.ts after`, as [the batch's README](batches/235/README.md) says |

Each capture keeps its `summary.md`, with a table per example and combination and links to every pair, and its `capture.json`, with the computed styles, structure, accessibility tree and focus order: [before](evidence/alert/baseline/summary.md) and [after](evidence/alert/after/summary.md). The shared capture measures the first alert of a preview, so [`alerts.json`](evidence/alert/after/every/alerts.json) measures every alert of each matched example on both sites, in the same windows and themes, with each part's styles, its structure, its accessibility snapshot, and each button's styles before and while the mouse hovers it.

## Example inventory

Before #235, the page led with three plain notices, "Your changes were saved.", without icons, and had no RTL example; every example's text differed. Now it leads with the reference's two alerts, Payment successful and New feature available, then Basic, Destructive, Action, Custom Colors and RTL in its order, then RemixCN's own With icons and Live status. Action keeps its heading, With actions, so its link still lands.

| Reference | RemixCN | 1280, light | 390, dark |
| --- | --- | --- | --- |
| Lead preview | AlertDemo | [rest](evidence/alert/after/pairs/lead-desktop-light-rest.webp) | [rest](evidence/alert/after/pairs/lead-mobile-dark-rest.webp) |
| Basic | AlertBasic | [rest](evidence/alert/after/pairs/basic-desktop-light-rest.webp) | [rest](evidence/alert/after/pairs/basic-mobile-dark-rest.webp) |
| Destructive | AlertDestructive | [rest](evidence/alert/after/pairs/destructive-desktop-light-rest.webp) | [rest](evidence/alert/after/pairs/destructive-mobile-dark-rest.webp) |
| Action | AlertWithActions | [rest](evidence/alert/after/pairs/action-desktop-light-rest.webp) | [rest](evidence/alert/after/pairs/action-mobile-dark-rest.webp) |
| Custom Colors | AlertCustomColors | [rest](evidence/alert/after/pairs/custom-colors-desktop-light-rest.webp) | [rest](evidence/alert/after/pairs/custom-colors-mobile-dark-rest.webp) |
| RTL | AlertRtl | [rest](evidence/alert/after/pairs/rtl-desktop-light-rest.webp) | [rest](evidence/alert/after/pairs/rtl-mobile-dark-rest.webp) |
| None | AlertWithIcons | [rest](evidence/alert/after/pairs/with-icons-desktop-light-rest.webp) | [rest](evidence/alert/after/pairs/with-icons-mobile-dark-rest.webp) |
| None | AlertLiveStatus | [rest](evidence/alert/after/pairs/live-status-desktop-light-rest.webp) | [rest](evidence/alert/after/pairs/live-status-mobile-dark-rest.webp) |

The other two combinations are in the [after summary](evidence/alert/after/summary.md), and the before pairs in [`baseline/pairs/`](evidence/alert/baseline/pairs/).

## Findings

1. **Examples, text and icons: Same.** Each alert has the reference's title, description and Lucide icon at 16×16. Lead preview and RTL show two alerts on both sites, and [`alerts.json`](evidence/alert/after/every/alerts.json) measures both: the second matches the reference as the first does. Custom Colors keeps its description muted, as the reference's `text-muted-foreground` does.
2. **Width, padding, radius and icon spacing: Same.** Each alert is 448px wide at 1280, the reference's `max-w-md`, with 8px by 10px padding and the reference's radius. RemixCN puts the 8px between icon and text as the icon's margin rather than a column gap, so the computed `gap` reads differently while the title and description sit at the same place and width. At 390 the reference's preview pads more, so its alerts are narrower; the docs renderer owns the preview.
3. **Structure and roles: differs for accessibility.** The same `data-slot` parts in the same order. The reference gives every alert `role="alert"`, so a screen reader announces even the static notices. RemixCN gives it to the destructive alert only, and `live` changes it, as `SOURCES.md` and [`docs/components/alert.md`](../components/alert.md) record. The reference's Lucide icons show as unnamed images; RemixCN hides its icons, which only repeat the text.
4. **Action: differs in layout.** [#1534](#nova-comparison) changed this since: the action sits where the reference's does. The reference positions the action absolutely, with 72px of padding beside the text; RemixCN gives it a grid column, which moves under the text in a narrow alert, so it never covers the text at 320px or 200% text. The text is 362.6px wide against 364px at 1280, and the Enable button 55.4px against 58px, from the font. `SOURCES.md` records it. Hovering Enable changes only its background, to 80% of the primary color, on both sites: `rgba(22, 22, 22, 0.8)` against `rgba(0, 0, 0, 0.8)` in light, from the primary colors in 5, and the same `rgba(229, 229, 229, 0.8)` in dark. Tab reaches it on both.
5. **Type and color: decided, apart from the theme's colors, which are the sweep's.** Inter, R-1228's default, against Geist, which the reference's docs page sets. In light, text is `rgb(10, 10, 10)`, Neutral's `--foreground`, against `rgb(0, 0, 0)` on the reference's docs page, a theme difference for [#410](https://github.com/janhesters/remixcn/issues/410), and descriptions `rgb(110, 111, 111)` against `rgb(115, 115, 115)`, RemixCN's contrast fix. The destructive text is `rgb(225, 0, 0)` against `rgb(231, 0, 11)`, and its description `rgb(189, 0, 11)` against `rgba(231, 0, 11, 0.9)`, which mixes in `--foreground` for 4.5:1; dark's is `rgb(255, 126, 125)` against `rgba(255, 100, 103, 0.9)`. `SOURCES.md` lists the contrast fixes.

## Checks that don't apply

- Alerts have no trigger, so the capture's open and close steps don't apply. Only Action has a control, its button: Tab reaches it on both sites, and `alerts.ts` hovers it (finding 4).
- With icons and Live status have no reference counterpart, so they're captured on RemixCN only.

## Nova comparison

[#1534](https://github.com/janhesters/remixcn/issues/1534) compared Alert's action with shadcn's page before and after its fix.

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T09:52:15.157Z` |
| Reference | https://ui.shadcn.com/docs/components/base/alert, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova |
| RemixCN | Static builds of `c5eb52ceb`, before, and `8c1a75cee`, after |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1534/`](batches/1534/README.md) |

[`summary.md`](evidence/alert/1534/summary.md) lists every value, and [`alert.json`](evidence/alert/1534/alert.json) every reading. Each picture shows the reference, before and after side by side at one scale.

| Pictures | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| The Action example on its page | [picture](evidence/alert/1534/pairs/page-desktop-light.webp) | [picture](evidence/alert/1534/pairs/page-desktop-dark.webp) | [picture](evidence/alert/1534/pairs/page-phone-light.webp) | [picture](evidence/alert/1534/pairs/page-phone-dark.webp) |
| Nine alerts of one width, in one font | [picture](evidence/alert/1534/pairs/panel-desktop-light.webp) | [picture](evidence/alert/1534/pairs/panel-desktop-dark.webp) | [picture](evidence/alert/1534/pairs/panel-phone-light.webp) | [picture](evidence/alert/1534/pairs/panel-phone-dark.webp) |
| The same in forced colors | [picture](evidence/alert/1534/pairs/forced-desktop-light.webp) | - | [picture](evidence/alert/1534/pairs/forced-phone-light.webp) | - |

### What it measured

The values are the panel's, where all three have the same width, words and font. They read the same in light and dark.

| ID | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| `alert-8eed4` | Padding with an action | 8px 72px 8px 10px | 8px 10px | 8px 72px 8px 10px |
| `alert-22dfd` | Gap | 2px | 2px between lines, none between columns | The same as before |
| - | Text's end from the alert's outer edge, 448px wide | 73px | 75px | 73px |
| - | Button from the outer top and end edges, 448px wide | 9px, 9px | 9px, 11px | 9px, 9px |
| `alert-326c9` | Alert's height, 292px wide | 80px | 114px, the button below the text | 80px, the button beside it |
| - | Description's lines on a phone | Balanced | Pretty | Balanced |
| - | The same places in right-to-left text | Mirrored | Mirrored, 2px off | Mirrored, as Nova's |

The border, corners, fill and description colors matched before and still do. The button takes a press in its middle and at all four edges, by mouse and by touch, and Space, Enter and Tab reach it, on all three builds.

### What stays different

- **The gap's computed value.** shadcn sets 2px both ways, and an alert without an icon has one column, so only the 2px between lines shows. RemixCN sets that one. The text and the button sit at the same places.
- **A wide action.** shadcn's stays over the text: "Review settings" covers the title in a 292px alert and the description in a 448px one. RemixCN's text gives way and stays 6px clear.
- **Long words.** shadcn's run out of a 292px alert and under the button. RemixCN's break.
- **An alert narrower than 16rem.** RemixCN's action moves under the text (row 65 of the [earlier decisions](prior-decisions.md#decisions)), so a 240px alert is 114px tall against 120px, and its text keeps the full width. With text at 200%, shadcn's button covers text in five of the nine alerts on a phone, and RemixCN's in none.
- **A title without a description.** The alert is 42px tall against 38px, since RemixCN keeps the same 8px below the button as above it, where shadcn leaves 5px.
- **Text and primary colors in light, the font, the preview's width on a phone, and the focus outline.** They're shared, and [#1479](https://github.com/janhesters/remixcn/issues/1479) and [#1482](https://github.com/janhesters/remixcn/issues/1482) own them.

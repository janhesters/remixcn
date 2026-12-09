# Chart

**Result: Pending.** #246 matched the page to the reference. It leads with the interactive bar chart, then the five first-chart steps, the annotated tooltip demo and the right-to-left chart, in the reference's order, and RemixCN's nine other charts follow them. The scripted hovers, series buttons and keys read the same tooltips and states on both sites. What remains is the chart colors and font, which stay after [#232](https://github.com/janhesters/remixcn/issues/232), and the docs preview's padding and step layout, which the shared page renderer owns. The shared-style sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks the colors and font.

## Capture inputs

| Input | Before the fix | After the fix |
| --- | --- | --- |
| Reference | https://ui.shadcn.com/docs/components/base/chart, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, uncustomized Base UI view (`base-nova`, Lucide) in a fresh context | The same page, deployment `dpl_87PzVxBBYyDfz8tGQbUoCNqSr8oS`, captured on 6 December 2026 |
| RemixCN | https://remixcn.com/docs/components/chart/, the deployed site of 2 December 2026 | Commit [`24ea431`](https://github.com/janhesters/remixcn/commit/24ea4311f6d1d1fc8dd9e00c465ddd25b8bae4ba), on main at [`a25fd26`](https://github.com/janhesters/remixcn/commit/a25fd2654bcff192d73e5816335605c0863c6114), built with `bun run build:site` and served by `bun run preview:site` at http://localhost:4461/. The later commits change only this folder and the generated `docs/conformance.md`. After the rebase onto that main, both sites were captured again: every scripted step reads as before, and the examples both sites have measure as before apart from the font stack, which names Inter first since #232. |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 | The same |
| Windows | 1280×800 and 390×844, device scale 1 | The same |
| Themes | `prefers-color-scheme` light and dark, each read back from the preview's background | The same |
| Motion | `prefers-reduced-motion: no-preference` | The same |

The capture is #240's [`capture.ts`](capture.ts) with this batch's entries at the end of [`specs.ts`](specs.ts). The reference's tooltip demo has no chart root, so the capture records it as rootless and the scripted hovers compare its tooltips. [`batches/246/interactions.ts`](batches/246/interactions.ts) scripts the hovers, buttons and keys on both sites and screenshots each changed state. [`batches/246/README.md`](batches/246/README.md) gives the exact commands for both runs. Each first-chart step's preview is the one in that step's section, which ends at the next heading with an id, since the reference's steps hold headings of their own without ids. A step whose section loses its preview reads as missing, never as the next step's. #934 made the spec say so, and the summary's inventory now names each step's fragment, such as `#add-a-grid`, where it said lead preview; the first preview after each step's heading was that step's own, as its pair shows, so the compared previews stay the same. The evidence:

- After the fix: [`evidence/chart/summary.md`](evidence/chart/summary.md), [`capture.json`](evidence/chart/capture.json) and the pairs in [`evidence/chart/pairs/`](evidence/chart/pairs/).
- Before the fix: [`evidence/chart/baseline/summary.md`](evidence/chart/baseline/summary.md), its `capture.json` and pairs.
- Scripted steps, before and after: [`evidence/chart/interactions.json`](evidence/chart/interactions.json), with each changed state side by side in [`evidence/chart/interaction-pairs/`](evidence/chart/interaction-pairs/) and [`evidence/chart/baseline/interaction-pairs/`](evidence/chart/baseline/interaction-pairs/).

## Example inventory

Before, RemixCN led with an area chart and had twelve examples, none of them the reference's lead, steps, tooltip demo or bare right-to-left chart. Now:

| Reference | RemixCN | 1280, light: before, after | 390, dark: before, after |
| --- | --- | --- | --- |
| Lead preview | `ChartBarInteractiveExample` (new) | [before](evidence/chart/baseline/pairs/lead-desktop-light-rest.webp), [after](evidence/chart/pairs/lead-desktop-light-rest.webp) | [before](evidence/chart/baseline/pairs/lead-mobile-dark-rest.webp), [after](evidence/chart/pairs/lead-mobile-dark-rest.webp) |
| Your First Chart | `ChartStepBars` (new) | [before](evidence/chart/baseline/pairs/your-first-chart-desktop-light-rest.webp), [after](evidence/chart/pairs/your-first-chart-desktop-light-rest.webp) | [before](evidence/chart/baseline/pairs/your-first-chart-mobile-dark-rest.webp), [after](evidence/chart/pairs/your-first-chart-mobile-dark-rest.webp) |
| Add a Grid | `ChartStepGrid` (new) | [before](evidence/chart/baseline/pairs/add-a-grid-desktop-light-rest.webp), [after](evidence/chart/pairs/add-a-grid-desktop-light-rest.webp) | [before](evidence/chart/baseline/pairs/add-a-grid-mobile-dark-rest.webp), [after](evidence/chart/pairs/add-a-grid-mobile-dark-rest.webp) |
| Add an Axis | `ChartStepAxis` (new) | [before](evidence/chart/baseline/pairs/add-an-axis-desktop-light-rest.webp), [after](evidence/chart/pairs/add-an-axis-desktop-light-rest.webp) | [before](evidence/chart/baseline/pairs/add-an-axis-mobile-dark-rest.webp), [after](evidence/chart/pairs/add-an-axis-mobile-dark-rest.webp) |
| Add Tooltip | `ChartStepTooltip` (new) | [before](evidence/chart/baseline/pairs/add-tooltip-desktop-light-rest.webp), [after](evidence/chart/pairs/add-tooltip-desktop-light-rest.webp) | [before](evidence/chart/baseline/pairs/add-tooltip-mobile-dark-rest.webp), [after](evidence/chart/pairs/add-tooltip-mobile-dark-rest.webp) |
| Add Legend | `ChartStepLegend` (new) | [before](evidence/chart/baseline/pairs/add-legend-desktop-light-rest.webp), [after](evidence/chart/pairs/add-legend-desktop-light-rest.webp) | [before](evidence/chart/baseline/pairs/add-legend-mobile-dark-rest.webp), [after](evidence/chart/pairs/add-legend-mobile-dark-rest.webp) |
| Tooltip | `ChartTooltipExample`, now the annotated demo | [before](evidence/chart/baseline/pairs/tooltip-desktop-light-rest.webp), [after](evidence/chart/pairs/tooltip-desktop-light-rest.webp) | [before](evidence/chart/baseline/pairs/tooltip-mobile-dark-rest.webp), [after](evidence/chart/pairs/tooltip-mobile-dark-rest.webp) |
| RTL | `ChartRtlExample`, now a bare chart | [before](evidence/chart/baseline/pairs/rtl-desktop-light-rest.webp), [after](evidence/chart/pairs/rtl-desktop-light-rest.webp) | [before](evidence/chart/baseline/pairs/rtl-mobile-dark-rest.webp), [after](evidence/chart/pairs/rtl-mobile-dark-rest.webp) |
| None | `ChartAreaExample`, `ChartBarExample`, `ChartBarStackedExample`, `ChartBarNegativeExample`, `ChartLineExample`, `ChartAreaStackedExample`, `ChartPieExample`, `ChartRadialExample`, `ChartRadarExample` (RemixCN only) | [area](evidence/chart/pairs/area-desktop-light-rest.webp), [bar](evidence/chart/pairs/bar-desktop-light-rest.webp), [pie](evidence/chart/pairs/pie-desktop-light-rest.webp) | [area](evidence/chart/pairs/area-mobile-dark-rest.webp), [bar](evidence/chart/pairs/bar-mobile-dark-rest.webp), [pie](evidence/chart/pairs/pie-mobile-dark-rest.webp) |

The summaries link every pair of each combination.

## Changed states

The scripted steps screenshot each state they reach on both sites, shadcn on the left and RemixCN on the right, with what each reads above it. In light, at both widths:

| Example | State | Width | Pairs |
| --- | --- | --- | --- |
| Lead preview | Hovering the middle | 1280 | [before](evidence/chart/baseline/interaction-pairs/lead-desktop-hover.webp), [after](evidence/chart/interaction-pairs/lead-desktop-hover.webp) |
| Lead preview | After pressing Mobile, hovering the middle | 1280 | [before](evidence/chart/baseline/interaction-pairs/lead-desktop-mobile-hover.webp), [after](evidence/chart/interaction-pairs/lead-desktop-mobile-hover.webp) |
| Lead preview | Arrow Right in the chart | 1280 | [before](evidence/chart/baseline/interaction-pairs/lead-desktop-arrow-right.webp), [after](evidence/chart/interaction-pairs/lead-desktop-arrow-right.webp) |
| Add Tooltip | Hovering the middle | 1280 | [before](evidence/chart/baseline/interaction-pairs/add-tooltip-desktop-hover.webp), [after](evidence/chart/interaction-pairs/add-tooltip-desktop-hover.webp) |
| RTL | Hovering the middle | 1280 | [before](evidence/chart/baseline/interaction-pairs/rtl-desktop-hover.webp), [after](evidence/chart/interaction-pairs/rtl-desktop-hover.webp) |
| Lead preview | Hovering the middle | 390 | [before](evidence/chart/baseline/interaction-pairs/lead-mobile-hover.webp), [after](evidence/chart/interaction-pairs/lead-mobile-hover.webp) |
| Lead preview | After pressing Mobile, hovering the middle | 390 | [before](evidence/chart/baseline/interaction-pairs/lead-mobile-mobile-hover.webp), [after](evidence/chart/interaction-pairs/lead-mobile-mobile-hover.webp) |
| Lead preview | Arrow Right in the chart | 390 | [before](evidence/chart/baseline/interaction-pairs/lead-mobile-arrow-right.webp), [after](evidence/chart/interaction-pairs/lead-mobile-arrow-right.webp) |
| Add Tooltip | Hovering the middle | 390 | [before](evidence/chart/baseline/interaction-pairs/add-tooltip-mobile-hover.webp), [after](evidence/chart/interaction-pairs/add-tooltip-mobile-hover.webp) |
| RTL | Hovering the middle | 390 | [before](evidence/chart/baseline/interaction-pairs/rtl-mobile-hover.webp), [after](evidence/chart/interaction-pairs/rtl-mobile-hover.webp) |

## What the fix changed

Each value is from the capture's computed styles, its structure records or the scripted steps.

1. **The lead.** The reference leads with shadcn's chart demo: a card whose header shows the title, the description and a button per series with its total, over 30 days of April's page views. RemixCN's port shows the same 30 bars, the same totals (7,324 and 7,250) and the same pressed button. Hovering the middle reads "Apr 9, 2024 · Page Views · 59" on both sites. After pressing Mobile, both show 30 bars and read 110 there. Tab goes from the Desktop button to Mobile, then into the chart, on both sites, and Arrow Right there reads "Apr 2, 2024 · Page Views · 180" on both. The next stop is the page's own: the reference's next link, RemixCN's View Code. Since #934, RemixCN's description names the days the chart shows, April 1–30, 2024, where the reference's says the last 3 months over the same 30 days. This capture predates that change.
2. **The first-chart steps.** The reference walks through a bar chart in five steps: the bars, a grid, an axis, a tooltip and a legend, in `#2563eb` and `#60a5fa`. RemixCN now shows the same five, with the same colors, data and 4px bar radius, each at the reference's `min-h-[200px]` and full width. Hovering the middle of Add Tooltip reads "February · Desktop 305 · Mobile 200" on both sites. The first two steps draw no axis, as the reference's don't, but a hidden `XAxis` gives them the months, so their summaries and data tables name January to June rather than 0 to 5.
3. **The tooltip demo.** The reference annotates four tooltips with hand-drawn arrows: Label, Name and Indicator. RemixCN ports it with the same tooltips, notes and arrow paths, and the third cell shows from 48rem only, as the reference's does. The reference's Name cell asks for `items-end`, but the grid's `[&>div]:items-center` is more specific and wins, so its tooltip sits in the middle of the cell under the arrow. RemixCN's port had put it at the bottom, so its arrow pointed above the tooltip; now it sits in the middle and the arrow points at Chrome on both sites. With a single line item, the label now sits above the name and the value stays beside it, as in shadcn's tooltip; before, RemixCN's value moved to a line of its own.
4. **The right-to-left chart.** The reference's RTL example is a bare bar chart with an Arabic legend and Western digits. RemixCN's now is too, with three-letter month ticks. Hovering the middle reads "مايو · سطح المكتب 209 · الجوال 130" on both sites. Each month's bars now keep their series order along the reversed axis, desktop on the left, as Recharts draws them; before, RemixCN reversed them.
5. **Tick spacing.** shadcn's demo passes Recharts' `minTickGap={32}`. RemixCN's demo now passes the same to `XAxis`, whose `minTickGap` keeps the last label, then each one with at least that many pixels to the one kept before. This batch first added the prop; main's #448 added the same prop while it waited, so the rebase keeps main's, which also moves the end labels inside the chart.

## What remains

6. **Chart colors and type (not this batch's).** The reference's docs site sets a blue `--chart-1` to `--chart-5` for every page, so its lead and RTL bars are blue. RemixCN keeps the Neutral theme's grays from `theme.css`. The text is Geist at 15px against RemixCN's stack at 16px, which names Inter first since #232 and loads no font, so the system font draws it, and the foreground `rgb(0, 0, 0)` against `rgb(10, 10, 10)`. They stay after [#232](https://github.com/janhesters/remixcn/issues/232), which closed on 3 December, and the tokens are outside this batch's files. The shared-style sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks them, so the row stays Pending until it does.
7. **The preview and steps layout (not this batch's).** The reference shows the lead's card as the preview itself, without a border or padding: its chart is 590px wide at 1280. RemixCN's preview puts the card inside its padding: 540px. So the lead's description wraps on RemixCN, and with `minTickGap` its ticks land on Apr 1, 5, 10 and on, against the reference's Apr 2, 6, 10. The reference also nests the five steps in a numbered list, so their charts are 509px wide against RemixCN's 590px. The shared preview in `apps/docs/app/ui.tsx` and the page renderer set both, outside this batch's files.
8. **Structure (Remix and accessibility).** RemixCN draws the chart as SVG inside a `div role="application"` that takes the keys and names the chart, with a summary and a data table for assistive technology. Recharts puts `role="application"` on the SVG itself. RemixCN's series buttons carry `aria-pressed`, and its first-chart steps and RTL chart are named with `aria-label`. The reference's aren't named.
9. **Measured but not different.** The capture's legend selector reads RemixCN's outer `chart-legend` box, which has no padding. Its `chart-legend-content` inside has the reference's 12px top padding and 16px gap. The reference's bars show the `default` cursor and RemixCN's `auto`, which draws the same arrow over SVG.

## Install, Usage and code panes

#181's install tabs and #233's colored code panes landed on main before this capture, so the rebased build was checked again, and again after the rebase onto `a25fd26`. The page's Installation offers Command and Manual. Command leads with shadcn's `npx shadcn@latest add @remixcn/chart`, as main shows it since the rebase, then `remixcn add chart` for npm, pnpm, yarn and bun, each colored. Usage and all 17 examples' View Code panes are colored on load. The Manual panel's 8 files show as plain text until a reader opens one, as the site shows long files since #233; opening `chart.tsx` colors it, with 5756 tokens, up from 4130 before main's #448 grew the file. This batch changes no install or Usage text. The catalog install test renders every changed example in clean Remix apps, and `test/site-code.test.e2e.ts`, `test/site-install.test.e2e.ts` and `test/site-previews.test.e2e.ts` pass on this commit in Chromium. The theme's colors and font that [#232](https://github.com/janhesters/remixcn/issues/232) left as they are stay under What remains.

## Checks that don't apply

- The nine RemixCN-only charts have no reference counterpart, so they're measured on RemixCN only.
- A chart has no trigger to open, so the capture's open and focus states don't apply. The scripted steps cover hover, the buttons and the keys instead.
- Hover on a phone-sized window uses the mouse. The capture doesn't emulate touch; the e2e tests tap.

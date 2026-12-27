# Aspect Ratio

**Result: Differs, for Remix or accessibility.** [#1479's comparison](batches/1479/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: nothing of its own.

**Its own batch.** The component differs only for accessibility. Its docs page still differs in the preview's frame ([#1482](https://github.com/janhesters/remixcn/issues/1482)), the language controls ([#1517](https://github.com/janhesters/remixcn/issues/1517)) and the text size ([#1518](https://github.com/janhesters/remixcn/issues/1518)). With #235, on a Pages build of main after [#232](https://github.com/janhesters/remixcn/issues/232)'s shared default look landed, the page leads with the reference's 16:9 photo and shows Square, Portrait and RTL in its order, at the reference's sizes and radius, and its full-width preview fills the panel at both window sizes. RTL's photo has Arabic alt text, so a screen reader reads it in the figure's language.

*Settled since:* [#1518](https://github.com/janhesters/remixcn/issues/1518) gave the page shadcn's text, 15px on a 26.25px line at 1280 and 18.9px on 33.075px at 390, so an example no longer differs by the text it inherits. The language picker and the note about the translations are there since [#1517](https://github.com/janhesters/remixcn/issues/1517). [#1482](https://github.com/janhesters/remixcn/issues/1482) gave the preview shadcn's frame.

## Capture inputs

| Input | Before | After |
| --- | --- | --- |
| Captured | 2026-12-03 09:45 Europe/Zurich (`2026-12-03T08:45:27Z`) | 2026-12-03 21:11 Europe/Zurich (`2026-12-03T20:11:36Z`) |
| Reference | https://ui.shadcn.com/docs/components/base/aspect-ratio, deployment `dpl_Ef5fzuL5nVrHfP5uvtRZm9d5L4X3`, uncustomized: `base-nova`, Lucide icons, a fresh context | The same page, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84` |
| RemixCN | https://remixcn.com/docs/components/aspect-ratio/, the deployed site, last modified Thu, 03 Dec 2026 07:15:40 GMT | The Pages build of commit `c122dd5a`, rebased onto main after #232 landed, from `bun run build:site`, served by `bun run preview:site` at `http://localhost:4735/`. Later commits of the PR change no file the site renders |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 | The same |
| Windows and themes | 1280×800 and 390×844, light and dark, device scale 1, `prefers-reduced-motion: no-preference` | The same |
| Reproduce | `run.ts before aspect-ratio` | `run.ts after aspect-ratio`, as [the batch's README](batches/235/README.md) says |

Each capture keeps its `summary.md`, with a table per example and combination and links to every pair, and its `capture.json`, with the computed styles, structure, accessibility tree and focus order: [before](evidence/aspect-ratio/baseline/summary.md) and [after](evidence/aspect-ratio/after/summary.md).

## Example inventory

Before #235, the page led with Ratios, four small charts 135px wide, and had no Square, Portrait or RTL example. Now it leads with the reference's demo, then Square, Portrait and RTL, then RemixCN's own Ratios and Video, which keep their headings and links.

| Reference | RemixCN | 1280, light | 390, dark |
| --- | --- | --- | --- |
| Lead preview | AspectRatioDemo | [rest](evidence/aspect-ratio/after/pairs/lead-desktop-light-rest.webp) | [rest](evidence/aspect-ratio/after/pairs/lead-mobile-dark-rest.webp) |
| Square | AspectRatioSquare | [rest](evidence/aspect-ratio/after/pairs/square-desktop-light-rest.webp) | [rest](evidence/aspect-ratio/after/pairs/square-mobile-dark-rest.webp) |
| Portrait | AspectRatioPortrait | [rest](evidence/aspect-ratio/after/pairs/portrait-desktop-light-rest.webp) | [rest](evidence/aspect-ratio/after/pairs/portrait-mobile-dark-rest.webp) |
| RTL | AspectRatioRtl | [rest](evidence/aspect-ratio/after/pairs/rtl-desktop-light-rest.webp) | [rest](evidence/aspect-ratio/after/pairs/rtl-mobile-dark-rest.webp) |
| None | AspectRatioRatios | [rest](evidence/aspect-ratio/after/pairs/ratios-desktop-light-rest.webp) | [rest](evidence/aspect-ratio/after/pairs/ratios-mobile-dark-rest.webp) |
| None | AspectRatioVideo | [rest](evidence/aspect-ratio/after/pairs/video-desktop-light-rest.webp) | [rest](evidence/aspect-ratio/after/pairs/video-mobile-dark-rest.webp) |

The other two combinations are in the [after summary](evidence/aspect-ratio/after/summary.md).

## Findings

1. **Sizes: Same at 1280.** The demo and RTL are 384×216, Square 192×192 and Portrait 160×284.4, as on the reference. Before, the lead was 135.5×76.2.
2. **The full-width preview at 390: fills on both.** Both fill their preview with `w-full max-w-sm`. The reference's preview pads its content by about 40px and RemixCN's by about 16px, so its photo is 260×146 against 308×173. The docs renderer owns the preview's padding.
3. **The photo.** The reference shows avatar.vercel.sh's gradient in grayscale, dimmed to a fifth in dark. RemixCN draws a light gray gradient inline, since the site loads no outside image, and dims it the same way, so both read as a soft light gray in light and a dark gray in dark. Its alt text is the reference's, Photo.
4. **Structure and accessibility tree: Same, apart from RTL's alt text.** The same `data-slot="aspect-ratio"` box around an `img` named Photo. In RTL, the reference keeps the English alt text inside its Arabic figure; RemixCN's is Arabic, صورة, so a screen reader reads it in the figure's language. The caption is the reference's.
5. **Radius and font: Same radius, decided font.** The photo's radius now matches. The caption's font is Inter, R-1228's default, against Geist, and in RTL against Noto Sans Arabic, which the reference's docs page sets; RemixCN loads no font. The page's text around the preview is 15px on the reference's docs page and 16px on RemixCN's, which the docs renderer owns; the box itself has no text of its own.

## Checks that don't apply

- Aspect Ratio has no trigger or focus stop, so the open, close, hover and focus steps don't apply.
- Ratios and Video have no reference counterpart, so they're captured on RemixCN only.

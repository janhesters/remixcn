# Parity rows: Carousel, Resizable and Scroll Area (#245)

The evidence behind batch [#245](https://github.com/janhesters/remixcn/issues/245)'s rows in [`245.json`](245.json): how each page was compared, each example's counterpart and result, and what still differs and why. `bun run parity --table` shows them in the checklist.

## How it was compared

- **Reference:** the live shadcn site, Base UI pages: [Carousel](https://ui.shadcn.com/docs/components/base/carousel), [Resizable](https://ui.shadcn.com/docs/components/base/resizable) and [Scroll Area](https://ui.shadcn.com/docs/components/base/scroll-area), in a fresh browser context (Base UI, Nova).
- **RemixCN before:** the deployed site, https://remixcn.com/, built from main at `3e95df0`. Its interactions ran while the deploy of `538cc7b` finished; neither that deploy nor `869f310` changes a component, example or preview of this batch. They compare the published Resizable lead, Horizontal, with shadcn's lead, and the old Nested example on its own.
- **RemixCN after:** this PR's commit [`a2c1f2a`](https://github.com/janhesters/remixcn/commit/a2c1f2ac625ea8e37d1ad22140660bf1c363e74b), on main at `d0574af` with the current base styles, built with `bun run build:site` and served the way `bun run preview:site` serves it, the files the Pages workflow publishes. Later commits change only these rows, which the site doesn't render.
- **Capture:** the before side on 2 December 2026 and the after side on 3 December 2026, headless Chromium 156.0.8078.4, desktop 1280×800 and mobile 390×844, light and dark (each site's own theme setting and the color scheme), fonts loaded, each preview scrolled into view. Screenshots use reduced motion. The scripted interactions run without it, so smooth scrolling and autoplay run.
- **Interactions:** the same script on both sites, in light, at 1280×800, and also at 390×844 for Sizes and Spacing, whose slides per view change with the width: each carousel's Next, arrow keys and last slide; the API count; autoplay unhovered, hovered and after the pointer leaves; the vertical carousel's Down and Right; every Resizable handle, the nested divider too, with its arrows, Home, End, Enter and a 40px drag; and each scroll area's wheel, keys and focus. Each changed state is captured on both sites, before and after. `interact-after.json` lists the cases that can't be compared and why, such as the examples only RemixCN has.
- **Evidence:** the review-only branch [`review/245-parity`](https://github.com/janhesters/remixcn/tree/aca449ead53da85c00b35ab3f965e63788108b9e), so shadcn's screens stay out of main: side-by-side pairs of every example before and after, the base styles at both sizes in both themes ([`base-styles.md`](https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/base-styles.md)), the measured styles, structure, ARIA and Tab order of each pair, the scripted interactions with a pair of each changed state, and the scripts that made them.

## Rows

| Component | shadcn | RemixCN | Example map | Screens | Styles and HTML | Scripted | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Carousel | [base/carousel](https://ui.shadcn.com/docs/components/base/carousel) | [carousel](https://remixcn.com/docs/components/carousel/) | [Carousel](#carousel) | [pairs](https://github.com/janhesters/remixcn/tree/aca449ead53da85c00b35ab3f965e63788108b9e/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/measured-after.md#carousel-demo-lead-light) | [interactions](https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/interact-after.json), [states](https://github.com/janhesters/remixcn/tree/aca449ead53da85c00b35ab3f965e63788108b9e/state-pairs-after) | Pending: [#1633](https://github.com/janhesters/remixcn/issues/1633) |
| Resizable | [base/resizable](https://ui.shadcn.com/docs/components/base/resizable) | [resizable](https://remixcn.com/docs/components/resizable/) | [Resizable](#resizable) | [pairs](https://github.com/janhesters/remixcn/tree/aca449ead53da85c00b35ab3f965e63788108b9e/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/measured-after.md#resizable-demo-lead-light) | [interactions](https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/interact-after.json), [states](https://github.com/janhesters/remixcn/tree/aca449ead53da85c00b35ab3f965e63788108b9e/state-pairs-after) | Differs, for Remix or accessibility |
| Scroll Area | [base/scroll-area](https://ui.shadcn.com/docs/components/base/scroll-area) | [scroll-area](https://remixcn.com/docs/components/scroll-area/) | [Scroll Area](#scroll-area) | [pairs](https://github.com/janhesters/remixcn/tree/aca449ead53da85c00b35ab3f965e63788108b9e/pairs-after) | [measured](https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/measured-after.md#scroll-area-demo-lead-light) | [interactions](https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/interact-after.json), [states](https://github.com/janhesters/remixcn/tree/aca449ead53da85c00b35ab3f965e63788108b9e/state-pairs-after) | Differs, for Remix or accessibility |

**Now.** The result above is the current one, after the move to Nova. 3 components compared, 0 identical, 1 pending. **Carousel** is held back: a tap leaves Button's hover fill on a touch screen ([#1633](https://github.com/janhesters/remixcn/issues/1633)). **Resizable** has nothing open. **Scroll Area** has nothing open. [`245.json`](245.json) says what each keeps, and why. The text below is the record of the first comparison. Its *Settled since* lines say what later changes made of it.

At that comparison, no row counted as identical. Each still differs in the shared font, line height, grays and radii, and Carousel in the Card's spacing and the button's size. Those belong to the shared styles: [#232](https://github.com/janhesters/remixcn/issues/232)'s [PR #260](https://github.com/janhesters/remixcn/pull/260) changes them, and under R-1302 the single sweep in [#410](https://github.com/janhesters/remixcn/issues/410) checks its effect, so each row stays Pending until that sweep verifies it.

### Base styles on the current base

Measured on the submitted build, at 1280×800 and 390×844, in light and dark: [`base-styles.md`](https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/base-styles.md), from [`after.json`](https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/after.json), with every pair's differences in [`measured-after.md`](https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/measured-after.md). The four combinations read alike, apart from shadcn's Resizable labels, which grow on its mobile page.

| What | shadcn | RemixCN | Where it belongs |
| --- | --- | --- | --- |
| Font | Geist | The system sans stack (`ui-sans-serif`) | Shared styles (#410); RemixCN loads no font ([R-1228](../../../AGENTS.md#accepted-decisions)) |
| Type sizes | Slide numbers 36/40px, 30/36px and 24/32px, 600; Scroll Area heading 14/14px 500, tags 14/20px, captions 12/16px | The same | Same |
| Resizable labels | 15px on a 26.25px line at 1280px, 18.9px on 33.075px at 390px, 600 | 16px on a 24px line at both sizes, 600 | Shared styles (#410) |
| Text color | Black in light, `rgb(250 250 250)` in dark | `rgb(10 10 10)` in light, the same in dark | Shared styles (#410) |
| Muted captions | `rgb(115 115 115)` in light, `rgb(161 161 161)` in dark | `rgb(110 111 111)` in light, the same in dark | Accessibility: 4.5:1 text |
| Card and borders | White and `rgb(23 23 23)` cards; Resizable and Scroll Area borders in `--border` | The same colors | Same |
| Radii | Card 14px, Resizable group 10px, Scroll Area 8px, picture frame 8px | 10px, 6px, 4px and 4px | Shared styles (#410) |
| Carousel Card | 16px block padding and gap, a 1px ring, no shadow | 24px padding and gap, a 1px border and a small shadow; content padding 24px on both | Shared styles (#410) |
| Carousel buttons | 28×28px, round, no shadow; in dark a 15% white outline on a 4% white fill | 32×32px, round, a small shadow; in dark a 3:1 outline on a gray fill | Size and shadow: shared styles (#410); dark outline: accessibility, 3:1 control border |
| Resizable handle and Scroll Area thumb | `rgb(229 229 229)` in light, `--border` in dark | `rgb(134 134 134)` in light, `rgb(115 115 115)` in dark | Accessibility: 3:1 |

### View Code

DB-Kent I checked all 20 View Code panes on round 4's build ([review](https://github.com/janhesters/remixcn/pull/288#pullrequestreview-6157676603)). On the submitted build each of the 20 still shows its export's source exactly, colored as TSX ([`view-code-panes.json`](https://github.com/janhesters/remixcn/blob/aca449ead53da85c00b35ab3f965e63788108b9e/view-code-panes.json)); main changed no source pane, highlighter or source reader since.

## Carousel

shadcn's page shows a lead and six examples. RemixCN now shows them in the same order, then two of its own. Sizes are measured at 1280×800 in light.

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| `carousel-demo`, the lead | `CarouselBasic`, the lead | Fixed | 320px wide, as shadcn's `max-w-xs`, where it was 384px. Each slide is a Card with its number, as shadcn's. Previous and Next are round, where they were square. |
| `carousel-size` | `CarouselSizes` | Fixed | Cards with the number at `text-3xl`, three in view from 64rem and two below, in a 384px carousel, as shadcn's `basis-1/2 lg:basis-1/3` and `max-w-sm`. Next, ArrowRight and the end show the same slides as shadcn's at 1280px (1–3, 2–4, 3–5) and 390px (1–2, 2–3, 3–4, then 4–5). |
| `carousel-spacing` | `CarouselSpacing` | Fixed | Three in view from 64rem with a 4px gap, where it showed two 190px slides. Next, the arrow keys and the end show the same slides as shadcn's at 1280px and 390px. |
| `carousel-orientation` | `CarouselVertical` | Fixed; differs for accessibility | 320px wide with two cards in view, as shadcn's. The viewport was 270px tall, where shadcn's is 266px; since [#1512](../carousel.md#nova-comparison) both are 266px. Up and Down move it too; shadcn's moves only with Left and Right, which RemixCN's takes as well since #1512. On a phone, its slides fill the room since [#1627](https://github.com/janhesters/remixcn/issues/1627), as shadcn's do. |
| `carousel-api` | `CarouselWithApi` | Fixed | The extra slide picker (five "Go to slide" buttons) is gone. The count reads "Slide 1 of 5", then 2 and 3 after Next, as shadcn's. |
| `carousel-plugin` | `CarouselAutoplay` | Fixed; differs for accessibility | 320px wide, where it was 384px. It rotates every 2 seconds and holds while hovered, as shadcn's. It has a stop button (WCAG 2.2.2), and since [#1512](../carousel.md#nova-comparison) it stays stopped once the pointer leaves, as shadcn's. |
| `carousel-rtl` | `CarouselRightToLeft` | Fixed; differs for direction | It now comes right after the plugin example, as shadcn's, where it came last. The arrow keys follow the reading direction: ArrowLeft moves forward in Arabic. shadcn's ArrowRight always moves forward. |
| — | `CarouselLoop`, `CarouselInvoices` | RemixCN only | Looping, and slides with links and a field. |

*Settled since:* the cards have Nova's 16px of padding ([#1536](https://github.com/janhesters/remixcn/issues/1536)), Previous and Next are 28px without a shadow ([#1490](https://github.com/janhesters/remixcn/issues/1490)), the previews have shadcn's padding ([#1482](https://github.com/janhesters/remixcn/issues/1482)), and [#1621](https://github.com/janhesters/remixcn/issues/1621) put the arrows below the slides where shadcn's are cut off.

Still different:

- **Accessibility, kept:** at the last slide, Next is disabled with `aria-disabled` and keeps focus, where shadcn's disabled button drops focus to the page. So after the end, ArrowLeft moves RemixCN's carousel back a slide, and shadcn's not at all. The carousel is a tab stop for the arrow keys, and a live status announces the slide.
- **Shared styles** (#410): Cards are 24px padded with a border and a small shadow, where Nova's are 16px with a ring; Previous and Next are 32px with a shadow, where shadcn's are 28px; type, grays and radii.
- **Page renderer:** shadcn pads each preview by 40px, RemixCN's by 24px. shadcn's slides add 16px of padding inside a negative margin, RemixCN's use a gap, with the same slide width.

## Resizable

shadcn's page shows a lead and three examples. RemixCN now leads with the same nested demo and shows the three in shadcn's order, then three of its own.

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| `resizable-demo`, the lead | `ResizableNested`, now the lead | Fixed | One beside Two over Three, 384px wide, with grips on both handles. The lead was Horizontal, 590px wide and without grips: Sidebar and Content with one handle, 147 and 440px at the start. The arrow keys, Home, End, Enter and a 40px drag give the same panel widths as shadcn's (171 and 210px after the arrows, 231 and 151px after the drag). The nested divider moves the same way: Down and Up step 5%, Home and End close Two or Three, and a 40px drag moves it 40px on both sites. Its share differs (45% against 42%) only because shadcn's group is taller. |
| `resizable-vertical` | `ResizableVertical` | Fixed | 384px wide, as shadcn's `max-w-sm`, where it filled the preview at 590px. |
| `resizable-handle` | `ResizableWithHandle` | Fixed | 384px wide, with the grip. |
| `resizable-rtl` | `ResizableRightToLeft` | Fixed; differs for accessibility | It now sets `dir="rtl"` itself. On the site it rendered left to right, because only the test fixture set the direction. It is the nested demo in Arabic: One starts on the right, and the keys and a drag give shadcn's panel sizes. Each handle's `aria-valuenow` is the share of the panel it controls (45 after ArrowRight), where shadcn's reads 55 for the same layout. |
| — | `ResizableHorizontal`, `ResizableControlled`, `ResizableCollapsible` | RemixCN only | From shadcn's `resizable-example.tsx`. They follow the matched examples. |

*Settled since:* [#1513](../resizable.md#nova-comparison) matched the groups' heights, the line, the grip and the press area, so the four points below read as they do now.

Still different:

- **Reflow:** a label breaks once its panel is narrower than the word, such as at 320px with text at 200%, so no text is lost; shadcn's labels stay on one line, clipped by the panel. Since [#1513](../resizable.md#nova-comparison), Sidebar no longer breaks at the default size.
- **Upstream library:** shadcn's demo sets One to `h-[200px]`, but react-resizable-panels renders its group 240px tall. RemixCN's group is as tall since #1513.
- **Accessibility, kept:** focus shows a 2px outline, where shadcn's shows a 1px ring. Each handle has a name, such as "Resize one". The line and the grip have shadcn's color, and a stronger one for readers who ask for more contrast.
- **The docs page:** shadcn's text is 15px, and 18.9px on a phone. RemixCN's follows it since [#1518](https://github.com/janhesters/remixcn/issues/1518), and the previews have the same padding since [#1482](https://github.com/janhesters/remixcn/issues/1482).

## Scroll Area

shadcn's page shows a lead and two examples. RemixCN now shows them in shadcn's order, then one of its own.

| shadcn | RemixCN | Result | Observed |
| --- | --- | --- | --- |
| `scroll-area-demo`, the lead | `ScrollAreaVertical`, the lead | Same; differs for accessibility | 192 by 288px. The wheel, PageDown and End scroll to the same offsets, and the scrollbar and thumb sit in the same boxes. The viewport is a named region, where shadcn's has `role="presentation"`. |
| `scroll-area-horizontal-demo` | `ScrollAreaHorizontal` | Fixed | 384 by 458px, as shadcn's, where it was 250px tall. Three 300 by 400px pictures with captions, padded inside the viewport, so the scrollbar runs along the border. The wheel and End scroll to shadcn's offsets (200 and 240px). |
| `scroll-area-rtl` | `ScrollAreaRightToLeft` | Fixed | It now comes before Both axes, as shadcn's, and sets `dir="rtl"` itself. On the site it rendered left to right, with its scrollbar on the right. |
| — | `ScrollAreaBothAxes` | RemixCN only | A table with both scrollbars and their corner. |

*Settled since:* [#1481](https://github.com/janhesters/remixcn/issues/1481) gave the thumb shadcn's color, and the stronger one shows to readers who ask for more contrast. [#1482](https://github.com/janhesters/remixcn/issues/1482) gave the previews shadcn's padding.

Still different:

- **Repository contract:** the pictures are invented gray gradients, where shadcn's are Unsplash photos. The repository is public and uses invented data.
- **Upstream preview:** shadcn's docs preview is shorter than its horizontal demo, so it clips the captions and the scrollbar. RemixCN's preview shows the whole demo.
- **Accessibility, kept:** the thumb uses a 3:1 gray, where shadcn's `--border` thumb is about 1.3:1, and focus shows a 2px outline.
- **Shared styles** (#410): type, grays and radii.

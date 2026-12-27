# Pagination

**Result: Differs, for Remix or accessibility.** [#1478's comparison](batches/1478/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its controls keep no hover look since [#1633](batches/1633/README.md#results) and [#1653](batches/1653/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: real page links (row 51), focus that stays on the control (row 70), and Previous is off on page 1.

**Its own batch.** RemixCN's Pagination page now has the reference's RTL example, and its gaps, ellipsis and arrow padding take Nova's measures. What still differed then came from Button, whose size, radius and shadow belong to the shared styles that the single sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies once #260 lands, and from RemixCN's real links, which stay on purpose. The row stayed Pending then until that sweep.

## Capture inputs

| Input | After the fix | Baseline |
| --- | --- | --- |
| Captured | 3 December 2026, 18:10 Europe/Zurich, by `bun run parity:capture pagination` and [the batch's script](batches/248/README.md) | 3 December 2026, 18:19 Europe/Zurich |
| Reference | https://ui.shadcn.com/docs/components/base/pagination, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`, uncustomized Base UI view (`base-nova`, Lucide), in a fresh context | The same |
| RemixCN | The Pages build of commit `f74515d3ccac74422b817145680128b4a4a26207`, rebased on main's `d0574af`, from `bun run build:site` and `bun run preview:site`, at http://localhost:4461/docs/components/pagination/ | https://remixcn.com/docs/components/pagination/, the deployed site, the deployment of main's `d0574af`, last modified Thu, 03 Dec 2026 15:54 GMT, the same before and after the baseline |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 | The same |
| Windows | 1280×800 and 390×844, device scale 1 | The same |
| Themes | `prefers-color-scheme` light and dark, each read back from the preview's background | The same |
| Motion | `prefers-reduced-motion: no-preference` | The same |

The evidence after the fix is in [`evidence/pagination/`](evidence/pagination/): [`summary.md`](evidence/pagination/summary.md) with every pair, [`capture.json`](evidence/pagination/capture.json) with every measured value, and [`interactions.json`](evidence/pagination/interactions.json) with each link's address and state and the scripted steps, with the [pairs](evidence/pagination/interaction-pairs/) of hovered and focused links. The baseline is in [`evidence/pagination/baseline/`](evidence/pagination/baseline/), with its own [summary](evidence/pagination/baseline/summary.md).

## Example inventory

| Reference | Before | After | Pairs at 1280 in light, at rest | At 390 in dark | Scripted states at 1280: hovered, focused |
| --- | --- | --- | --- | --- | --- |
| Lead preview: Previous, 1, 2 (current), 3, more, Next | Basic | Lead preview: `PaginationBasic` on page 2 | [rest](evidence/pagination/pairs/lead-desktop-light-rest.webp) | [rest](evidence/pagination/pairs/lead-mobile-dark-rest.webp) | [hover](evidence/pagination/interaction-pairs/lead-desktop-hover.webp), [focus](evidence/pagination/interaction-pairs/lead-desktop-focus.webp) |
| Simple: pages 1 to 5 | Simple | Simple | [rest](evidence/pagination/pairs/simple-desktop-light-rest.webp) | [rest](evidence/pagination/pairs/simple-mobile-dark-rest.webp) | [hover](evidence/pagination/interaction-pairs/simple-desktop-hover.webp), [focus](evidence/pagination/interaction-pairs/simple-desktop-focus.webp) |
| Icons Only: rows per page, Previous and Next | With rows | With rows | [rest](evidence/pagination/pairs/icons-only-desktop-light-rest.webp) | [rest](evidence/pagination/pairs/icons-only-mobile-dark-rest.webp) | [hover](evidence/pagination/interaction-pairs/icons-only-desktop-hover.webp), [focus](evidence/pagination/interaction-pairs/icons-only-desktop-focus.webp) |
| RTL: Arabic labels and digits | **Missing** | RTL: `PaginationRtl` | [rest](evidence/pagination/pairs/rtl-desktop-light-rest.webp) | [rest](evidence/pagination/pairs/rtl-mobile-dark-rest.webp) | [hover](evidence/pagination/interaction-pairs/rtl-desktop-hover.webp), [focus](evidence/pagination/interaction-pairs/rtl-desktop-focus.webp) |

The examples keep their headings, With rows too, so earlier links to them still work.

## Findings

Each finding is a measurement in the evidence. It held in both themes and both windows unless it says otherwise.

1. **RTL (fixed).** Before, RemixCN had no RTL example. Now it shows the reference's Arabic labels and digits, right to left, with the arrows mirrored. It pages as Basic does: the page the server picked is current, the three pages around it show, and Previous and Next turn off at the ends, so following Next from ٢ makes ٣ current.
2. **Gaps, ellipsis and arrows (fixed).** Before, RemixCN's items were 4px apart, its ellipsis 36px square, and Previous and Next had 8px beside their arrows, Vega's measures. Now the gap is 2px, the ellipsis 32px, and the arrows have 6px beside them, as in `style-nova.css`.
3. **Button look (shared styles, [#410](https://github.com/janhesters/remixcn/issues/410)).** Each link is a Button: 36px square on RemixCN, 32px on the reference, with a 4px radius against 10px, and the current page's outline button has a small shadow the reference's lacks. The page links' text is centered with `text-align` on RemixCN and by the flex box on the reference, which renders the same. The ellipsis' dots are about half the reference's size, since `icons.tsx` draws them as points where Lucide draws circles. These are Button's sizes, the theme's radius and the shared icons, which #232 brings to Nova.
4. **Type.** The reference uses Geist at 15px, RemixCN the system font stack at 16px. C-977 no longer supports this: [R-1228](../../AGENTS.md#accepted-decisions) replaced its system fonts and small radii with shadcn's default look, and loads no font. In light mode, text is `rgb(10, 10, 10)` on RemixCN and `rgb(0, 0, 0)` on the reference; The shared styles own the color tokens, and the sweep in #410 checks them.
5. **Links.** The reference's links all go to `#` and carry `role="button"`, so Enter on one adds `#` to the page's address. RemixCN's are real links to `?page=N`, without a role, so they work without JavaScript and the server picks the page. In the docs preview, Enter on the current page's link stays on the page and the preview says where it would go. Tab reaches the same links in the same order on both sites, and hovering a page link gives it the same `rgb(245, 245, 245)` background.
6. **With rows.** The reference's Icons Only puts a Field and a Select for the rows per page beside the pagination. RemixCN's With rows uses a Label and a Native Select in a GET form with a Show button, so the choice works without JavaScript. It starts on page 1, where Previous has no page to go to, so RemixCN turns it off (`aria-disabled="true"`, no address) and Tab reaches Next first; the reference's Previous stays a link to `#`. Since #1545, the example uses Select: see [Nova comparison](#nova-comparison).
7. **Names.** The reference keeps English `aria-label`s, "Go to previous page" and "Go to next page", over its Arabic labels in RTL, so the name doesn't match the visible label. RemixCN's RTL links are named by their visible text, "السابق" and "التالي". The reference's ellipsis is `aria-hidden` around its "More pages" text, which hides that text too; RemixCN keeps "More pages" readable and hides only the icon. RemixCN names each navigation, such as "Pagination" or "Report pages", and hides decorative icons.
8. **Focus ring.** The reference draws a 3px ring shadow, RemixCN the theme's 2px outline, which forced colors keep. The shared styles own that choice, and the sweep in #410 checks it.

## Checks that don't apply

- Pagination opens no panel, so the shared capture's open and closed states don't apply. The batch's script drives the links instead.
- Hover on a phone-sized window uses the mouse. The capture doesn't emulate touch.

## What completes this row

Nothing: every difference is settled in [the shared records](README.md#outstanding-differences), fixed or kept with its reason.

## Nova comparison

[#1545](https://github.com/janhesters/remixcn/issues/1545) compared the With rows example and the links on a phone with shadcn's page before and after its fix.

| Input | Value |
| --- | --- |
| Captured | `2026-12-23T19:00:41.649Z` |
| Reference | https://ui.shadcn.com/docs/components/base/pagination, deployment `dpl_3LvEYYSF1JjP7io1C2mJJeS51ta2`, in Nova, the deployment the findings were recorded on |
| RemixCN | Static builds of `7c7b2af16`, before, and `723823cc5`, after. The findings were recorded on `ac6133cc5` |
| Browser | Chromium 156.0.8078.4, headless, at 1280×800 and 390×844 with touch, in light and dark |
| Reproduce | [`batches/1545/`](batches/1545/README.md) |

After the review, `4d1f699ef` moved the label and Select into a client entry of their own, so the page links are server HTML again and take the caller's `href`. A second run on its build, `2026-12-23T19:40:40.747Z`, read the same RemixCN values throughout. One of shadcn's readings differed: its control showed no pressed fill in dark, where the first run and the recorded `pagination-49954` have 4% white.

[`summary.md`](evidence/pagination/1545/summary.md) lists every value, and [`pagination.json`](evidence/pagination/1545/pagination.json) every reading. Each picture shows the reference, before and after side by side at one scale. Before, the open list was the browser's own, which a page's picture leaves out.

| State | 1280×800, light | 1280×800, dark | 390×844, light | 390×844, dark |
| --- | --- | --- | --- | --- |
| Lead, RTL, With rows at rest and focused | [picture](evidence/pagination/1545/pairs/rest-desktop-light.webp) | [picture](evidence/pagination/1545/pairs/rest-desktop-dark.webp) | [picture](evidence/pagination/1545/pairs/rest-phone-light.webp) | [picture](evidence/pagination/1545/pairs/rest-phone-dark.webp) |
| Rows per page, open | [picture](evidence/pagination/1545/pairs/open-desktop-light.webp) | [picture](evidence/pagination/1545/pairs/open-desktop-dark.webp) | [picture](evidence/pagination/1545/pairs/open-phone-light.webp) | [picture](evidence/pagination/1545/pairs/open-phone-dark.webp) |

### What it measured

| ID | What | Nova | Before | After | Result |
| --- | --- | --- | --- | --- | --- |
| - | Control | 80×32px, 10px corners | 80×28px, 8px corners | 80×32px, 10px corners | Fixed |
| `pagination-9a36f` | Pressed, light | Nothing changes | Border and outline | Nothing changes | Fixed |
| `pagination-49954` | Pressed, dark | Fill to 4% white | Border and outline | Fill to 4% white | Fixed |
| `pagination-274eb`, `pagination-af486` | Click, in the middle and at the edge | Opens, 25 active, focus on the option | The browser's list, focus on the control | Opens, 25 active, focus on the control | Kept: focus |
| `pagination-97d0c`, `pagination-e3301` | Tap, in the middle and at the edge | The same | The same | The same | Kept: focus |
| `pagination-ff1ad`, `pagination-427f7` | Space, Enter | The same | The same | The same | Kept: focus |
| `pagination-5ab2e` | Arrow Down | Opens, 25 active, focus on the option | Stays closed, changes 25 to 50 | Opens, 25 active, focus on the control | Kept: focus |
| `pagination-66ca2`, `pagination-f2cc1`, `pagination-95230` | Escape after Space, Enter and Arrow Down | Closes, 25, focus on the control | The same, but 50 after Arrow Down | Closes, 25, focus on the control | Fixed |
| `pagination-815f1` | Arrow Right | Nothing | Changes 25 to 50 | Nothing | Fixed |
| `pagination-b5369` | Click beside the article | Closes, focus on the control | Closes, focus on nothing | Closes, focus on the control | Fixed |
| `pagination-7a959` | Tab order | Rows per page, Previous, Next | Rows per page, Show, Next | Rows per page, Show, Next | Kept |
| `pagination-9c958` | Line of the lead's and RTL's first text, phone | 20px | 0px | 20px | Fixed |

- **Choosing.** 10, 50, 100 and 25 each show once chosen, on all three pages.
- **Reader settings.** The 2px focus outline stays with more contrast and forced colors, and the color change takes 0s with reduced motion.
- **Without a script.** The form shows a native select, 80×32px with the same four choices, and Show sends `?rows=N`. Next is a real link.

### What stays different

- **Focus stays on the control** while the list is open, and `aria-activedescendant` names the active option, where shadcn's moves focus to it. The list, its active option and every key do the same. It's Select's own pattern, which [#1494](https://github.com/janhesters/remixcn/issues/1494) [measured and kept](select.md#nova-measures-1494).
- **Tab skips Previous on page 1.** It has no page to go to, so it's off, and Tab lands only on controls that do something. shadcn's Previous takes focus there and goes to `#`. On page 2, RemixCN's Previous is a link again.
- **Show** sends the form, so the choice works without a script. shadcn's Select changes nothing on its page.
- **The control keeps its 80px on a phone**, where shadcn's shrinks to 73.75px and its label wraps. RemixCN's pagination wraps below instead.
- **A click on the article closes the list and leaves focus on the page's `<main>`** on a desktop window, where shadcn's returns it to the control. A tap on a phone keeps it on the control. Select's own page does the same, so it isn't Pagination's; the [batch's table](batches/1545/README.md#shared-records-left-to-1547) hands it on.

## After a tap (#1653)

[#1653](batches/1653/README.md) compared these controls with shadcn's live page, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, on two builds of 27 December 2026: `77bbf33b8` before and `68cefa951` after. This is the hover look each keeps on a phone's screen once a tap left the pointer on it:

| Control | shadcn | Before | After |
| --- | --- | --- | --- |
| The current page | Nothing | Fill `rgb(245, 245, 245)`; dark: fill `rgba(255, 255, 255, 0.07)` | **Nothing** |

Each tap still does what it did. The mouse's hover and press, the keyboard's focus and Enter read the same before and after. The pictures show each control and state at one scale, shadcn, before and after:

| 390×844, light | 390×844, dark | 1280×800, light | 1280×800, dark |
| --- | --- | --- | --- |
| [picture](evidence/family/1653/pairs/pagination-phone-light.webp) | [picture](evidence/family/1653/pairs/pagination-phone-dark.webp) | [picture](evidence/family/1653/pairs/pagination-desktop-light.webp) | [picture](evidence/family/1653/pairs/pagination-desktop-dark.webp) |

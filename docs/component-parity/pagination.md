# Pagination

**Result: Pending.** RemixCN's Pagination page now has the reference's RTL example, and its gaps, ellipsis and arrow padding take Nova's measures. What still differs comes from Button, whose size, radius and shadow belong to the shared styles that the single sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies once #260 lands, and from RemixCN's real links, which stay on purpose. The row stays Pending until that sweep.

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
6. **With rows.** The reference's Icons Only puts a Field and a Select for the rows per page beside the pagination. RemixCN's With rows uses a Label and a Native Select in a GET form with a Show button, so the choice works without JavaScript. It starts on page 1, where Previous has no page to go to, so RemixCN turns it off (`aria-disabled="true"`, no address) and Tab reaches Next first; the reference's Previous stays a link to `#`.
7. **Names.** The reference keeps English `aria-label`s, "Go to previous page" and "Go to next page", over its Arabic labels in RTL, so the name doesn't match the visible label. RemixCN's RTL links are named by their visible text, "السابق" and "التالي". The reference's ellipsis is `aria-hidden` around its "More pages" text, which hides that text too; RemixCN keeps "More pages" readable and hides only the icon. RemixCN names each navigation, such as "Pagination" or "Report pages", and hides decorative icons.
8. **Focus ring.** The reference draws a 3px ring shadow, RemixCN the theme's 2px outline, which forced colors keep. The shared styles own that choice, and the sweep in #410 checks it.

## Checks that don't apply

- Pagination opens no panel, so the shared capture's open and closed states don't apply. The batch's script drives the links instead.
- Hover on a phone-sized window uses the mouse. The capture doesn't emulate touch.

## What completes this row

The sweep in #410 checks Button, the radius, the colors and the focus ring once #260 brings them to Nova, and sets the result, with each remaining difference's reason, such as the real links, the With rows form and the RTL names.

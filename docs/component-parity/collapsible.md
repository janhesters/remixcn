# Collapsible

**Result: Pending.** RemixCN's Collapsible page now shows the reference's five examples, in its order and with its text, and RemixCN's triggers stay where they are while a panel opens. What still differs is the shared look. Button's size, radius and focus ring belong to the shared styles, which the single sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies once #260 lands, and the Card's padding belongs to Card's row in [#244](https://github.com/janhesters/remixcn/issues/244). This batch's own differences are fixed or have their reason below. The row stays Pending until that sweep.

## Capture inputs

| Input | After the fix | Baseline |
| --- | --- | --- |
| Captured | 3 December 2026, 18:05 Europe/Zurich, by `bun run parity:capture collapsible` and [the batch's script](batches/248/README.md) | 3 December 2026, 18:16 Europe/Zurich |
| Reference | https://ui.shadcn.com/docs/components/base/collapsible, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`, uncustomized Base UI view (`base-nova`, Lucide), in a fresh context | The same |
| RemixCN | The Pages build of commit `f74515d3ccac74422b817145680128b4a4a26207`, rebased on main's `d0574af`, from `bun run build:site` and `bun run preview:site`, at http://localhost:4461/docs/components/collapsible/ | https://remixcn.com/docs/components/collapsible/, the deployed site, the deployment of main's `d0574af`, last modified Thu, 03 Dec 2026 15:54 GMT, the same before and after the baseline |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 | The same |
| Windows | 1280×800 and 390×844, device scale 1 | The same |
| Themes | `prefers-color-scheme` light and dark, each read back from the preview's background | The same |
| Motion | `prefers-reduced-motion: no-preference` | The same |

The evidence after the fix is in [`evidence/collapsible/`](evidence/collapsible/): [`summary.md`](evidence/collapsible/summary.md) with every pair, [`capture.json`](evidence/collapsible/capture.json) with every measured value, and [`interactions.json`](evidence/collapsible/interactions.json) with the chevron's turn and the hover and open backgrounds, with their [pairs](evidence/collapsible/interaction-pairs/). The baseline is in [`evidence/collapsible/baseline/`](evidence/collapsible/baseline/), with its own [summary](evidence/collapsible/baseline/summary.md).

## Example inventory

| Reference | Before | After | Pairs at 1280 in light: as shipped, closed, open, focused | At 390 in dark |
| --- | --- | --- | --- | --- |
| Lead preview: the order | Recovery keys | Lead preview: `CollapsibleDemo` | [rest](evidence/collapsible/pairs/lead-desktop-light-rest.webp), [closed](evidence/collapsible/pairs/lead-desktop-light-closed.webp), [open](evidence/collapsible/pairs/lead-desktop-light-open.webp), [focus](evidence/collapsible/pairs/lead-desktop-light-focus.webp) | [rest](evidence/collapsible/pairs/lead-mobile-dark-rest.webp), [open](evidence/collapsible/pairs/lead-mobile-dark-open.webp) |
| Basic | **Missing** | Basic | [rest](evidence/collapsible/pairs/basic-desktop-light-rest.webp), [closed](evidence/collapsible/pairs/basic-desktop-light-closed.webp), [open](evidence/collapsible/pairs/basic-desktop-light-open.webp), [focus](evidence/collapsible/pairs/basic-desktop-light-focus.webp) | [rest](evidence/collapsible/pairs/basic-mobile-dark-rest.webp), [open](evidence/collapsible/pairs/basic-mobile-dark-open.webp) |
| Settings Panel | Settings, with RemixCN's own fields | Settings | [rest](evidence/collapsible/pairs/settings-desktop-light-rest.webp), [closed](evidence/collapsible/pairs/settings-desktop-light-closed.webp), [open](evidence/collapsible/pairs/settings-desktop-light-open.webp), [focus](evidence/collapsible/pairs/settings-desktop-light-focus.webp) | [rest](evidence/collapsible/pairs/settings-mobile-dark-rest.webp), [open](evidence/collapsible/pairs/settings-mobile-dark-open.webp) |
| File Tree | File tree, with RemixCN's own files | File tree | [rest](evidence/collapsible/pairs/file-tree-desktop-light-rest.webp), [closed](evidence/collapsible/pairs/file-tree-desktop-light-closed.webp), [open](evidence/collapsible/pairs/file-tree-desktop-light-open.webp), [focus](evidence/collapsible/pairs/file-tree-desktop-light-focus.webp) | [rest](evidence/collapsible/pairs/file-tree-mobile-dark-rest.webp), [open](evidence/collapsible/pairs/file-tree-mobile-dark-open.webp) |
| RTL | **Missing** | RTL | [rest](evidence/collapsible/pairs/rtl-desktop-light-rest.webp), [closed](evidence/collapsible/pairs/rtl-desktop-light-closed.webp), [open](evidence/collapsible/pairs/rtl-desktop-light-open.webp), [focus](evidence/collapsible/pairs/rtl-desktop-light-focus.webp) | [rest](evidence/collapsible/pairs/rtl-mobile-dark-rest.webp), [open](evidence/collapsible/pairs/rtl-mobile-dark-open.webp) |
| None | Recovery keys | Recovery keys (RemixCN only), after the reference's examples | [rest](evidence/collapsible/pairs/recovery-keys-desktop-light-rest.webp) | [rest](evidence/collapsible/pairs/recovery-keys-mobile-dark-rest.webp) |

Each pair is one of four states: as each page ships it (`rest`), with every panel closed, with the same trigger opened by the pointer, and with the trigger Tab reaches focused. The [summary](evidence/collapsible/summary.md) links all 96 pairs.

Recovery keys stays: it is Base UI's own demo of `keepMounted`, its links and the fixture's tests use it, and it comes after the reference's examples, so the reference's order holds.

## Findings

Each finding is a measurement in the evidence. It held in both themes and both windows unless it says otherwise.

1. **Examples (fixed).** Before, RemixCN led with Recovery keys and had no Basic or RTL example, and its Settings and File Tree held its own fields and files. Now the lead is the reference's order card, Basic, Settings Panel, File Tree and RTL follow in the reference's order, with its text, files and fields, and the same rendered structure: a `collapsible` root with `data-open` or `data-closed`, a button trigger with `aria-expanded`, and `collapsible-content`. The Settings fields carry `field-group` and `field-label` like the reference's.
2. **Position.** With the trigger 200px from the window's top, opening and closing by pointer and by keyboard moved neither RemixCN's example nor its trigger, nor the page, in any example (0px). The reference centers each preview: its File Tree moved up 48px as a folder opened, and opening its Settings Panel scrolled the page 20px. RemixCN keeps every collapsible at the top of its preview, as [#231](https://github.com/janhesters/remixcn/issues/231) decided for disclosure examples, so a trigger stays under the pointer.
3. **Starting state.** Every example starts closed on both sites.
4. **Button look (shared styles, [#410](https://github.com/janhesters/remixcn/issues/410)).** The triggers are Buttons. RemixCN's are 36px tall where the reference's are 32px (28px in File Tree), with a 4px radius where the reference's is 10px, and File Tree's icons are 16px where the reference's are 14px. Settings' outline button has a small shadow the reference's lacks. These are Button's sizes and the theme's radius, which #232 brings to Nova.
5. **Card padding ([#244](https://github.com/janhesters/remixcn/issues/244)).** Basic, Settings Panel and File Tree sit in a Card. RemixCN's Card leaves its content 10px to 18px less room, since its padding is 24px, or 16px small, where Nova's is 16px, or 12px small. Card's row owns that.
6. **Type.** The reference uses Geist at 15px, RemixCN the system font stack at 16px. C-977 no longer supports this: [R-1228](../../AGENTS.md#accepted-decisions) replaced its system fonts and small radii with shadcn's default look, and loads no font. In light mode, text is `rgb(0, 0, 0)` on the reference and `rgb(10, 10, 10)` on RemixCN; The shared styles own the color tokens, and the sweep in #410 checks them.
7. **Chevrons.** Basic's chevron turns 180° on both sites when its panel opens. File Tree's folder chevrons turn 90° on RemixCN and not on the reference: its class, `group-data-[state=open]:rotate-90`, waits for a `data-state` attribute Base UI never sets. RemixCN turns them, as the class intends. Basic's root takes the muted background, `rgb(245, 245, 245)`, while open on both sites, and hovering a trigger gives it the same background on both.
8. **Motion.** The reference's panel appears at once. RemixCN's grows and shrinks its height over `--duration-normal`, which reduced motion sets to 0s, as [the component's map](../components/collapsible.md) records from its first ticket.
9. **Accessibility.** Both sites expose the trigger as a button with `aria-expanded`, and Enter and Space open and close it. The Arrow keys, Home and End don't move focus on either. The reference's Settings trigger has no name; RemixCN's says "Show the bottom corners" or "Hide the bottom corners". RemixCN hides decorative icons (`aria-hidden="true"`). Base UI adds `tabindex="0"` and `aria-disabled="false"` to its triggers; RemixCN's native buttons need neither. The reference draws focus as a 3px ring shadow, RemixCN as the theme's 2px outline, which forced colors keep; The shared styles own that choice, and the sweep in #410 checks it.
10. **Data slots.** The reference renders Basic's and File Tree's triggers through Button's `render`, so they keep `data-slot="button"`. RemixCN's are `collapsible-trigger` styled with `button()`.
11. **File Tree's files and tabs.** The reference's files are link-styled Buttons that do nothing when pressed. RemixCN's are links, styled the same way, so each one goes somewhere: here to `#` and its name, and in an app to the file. Both sites put Explorer and Outline tabs over the tree. The reference's tabs have no panels, so choosing Outline changes nothing below them. On RemixCN, each tab has its panel: Explorer holds the tree, and Outline a hint in its place. A hidden panel leaves the page, as Base UI's do, so the tree comes back with its folders closed.

## Checks that don't apply

- Recovery keys has no reference counterpart, so it's measured on RemixCN only.
- Hover on a phone-sized window uses the mouse. The capture doesn't emulate touch.

## What completes this row

The sweep in #410 checks Button, the radius, the colors and the focus ring once #260 brings them to Nova, and Card's row in #244 brings Card's padding. The sweep then sets the result: Fixed where the evidence matches, or Differs for Remix or accessibility where a stated reason stays, such as the Settings trigger's name and the File Tree's links.

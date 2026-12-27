# Collapsible

**Result: Differs, for Remix or accessibility.** [#1478's comparison](batches/1478/README.md#results-by-component) measured it beside shadcn's live page after the move to Nova. After a tap on a touch screen, its controls keep no hover look since [#1633](batches/1633/README.md#results) and [#1653](batches/1653/README.md#results). Kept on purpose, beside the focus outline, the theme's colors, the font and the examples' content that every page shares: the File Tree's files are links with the pointer.

**Its own batch.** RemixCN's Collapsible page now shows the reference's five examples, in its order and with its text, and RemixCN's triggers stay where they are while a panel opens. What still differed then was the shared look. Button's size, radius and focus ring belong to the shared styles, which the single sweep in [#410](https://github.com/janhesters/remixcn/issues/410) verifies once #260 lands, and the Card's padding belongs to Card's row in [#244](https://github.com/janhesters/remixcn/issues/244). This batch's own differences are fixed or have their reason below. The row stayed Pending then until that sweep.

## Nova comparison

[#1508](https://github.com/janhesters/remixcn/issues/1508) compared Collapsible and the AI Elements File Tree, which shares its panel, with shadcn's live pages again. It settles the motion and the icons of rows 22 and 53, and File Tree's sizes from row 23. The capture and the findings below it are from 3 December 2026, before this change.

| Input | Value |
| --- | --- |
| Reference | shadcn's [Collapsible page](https://ui.shadcn.com/docs/components/base/collapsible), drawn in Nova, and its [File Tree page](https://ui.shadcn.com/docs/ai-elements/base/file-tree), drawn in Rhea, read on 23 December 2026 |
| Before | `e5aedfb51` |
| After | `1a624e16f` ([PR #1572](https://github.com/janhesters/remixcn/pull/1572)) |
| Windows | 1280×800 with a mouse and 390×844 by touch, each in light and dark |
| Reproduce | [`batches/1508/`](batches/1508/README.md) |

[`summary.md`](evidence/collapsible/1508/summary.md) lists every value, and [`collapsible.json`](evidence/collapsible/1508/collapsible.json) every reading. Each picture shows shadcn, before and after at one scale.

shadcn's File Tree page isn't in Nova. Its rows are Nova's small ghost Button in code, and the File Tree on its Collapsible page shows that Button in Nova: 28px tall, 12.8px text, 14px icons. So "File Tree in Nova" compares with shadcn's own demo in those measures, and "the page as it is" with what the page shows.

| State | Window | Light | Dark |
| --- | --- | --- | --- |
| Demo, closed | 1280×800 | [picture](evidence/collapsible/1508/pairs/demo-closed-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/demo-closed-desktop-dark.webp) |
| Demo, closed | 390×844 | [picture](evidence/collapsible/1508/pairs/demo-closed-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/demo-closed-phone-dark.webp) |
| Demo, open | 1280×800 | [picture](evidence/collapsible/1508/pairs/demo-open-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/demo-open-desktop-dark.webp) |
| Demo, open | 390×844 | [picture](evidence/collapsible/1508/pairs/demo-open-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/demo-open-phone-dark.webp) |
| Demo, open and focused | 1280×800 | [picture](evidence/collapsible/1508/pairs/demo-open-and-focused-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/demo-open-and-focused-desktop-dark.webp) |
| Demo, open and focused | 390×844 | [picture](evidence/collapsible/1508/pairs/demo-open-and-focused-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/demo-open-and-focused-phone-dark.webp) |
| Basic, closed | 1280×800 | [picture](evidence/collapsible/1508/pairs/basic-closed-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/basic-closed-desktop-dark.webp) |
| Basic, closed | 390×844 | [picture](evidence/collapsible/1508/pairs/basic-closed-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/basic-closed-phone-dark.webp) |
| Basic, open | 1280×800 | [picture](evidence/collapsible/1508/pairs/basic-open-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/basic-open-desktop-dark.webp) |
| Basic, open | 390×844 | [picture](evidence/collapsible/1508/pairs/basic-open-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/basic-open-phone-dark.webp) |
| Basic, open and focused | 1280×800 | [picture](evidence/collapsible/1508/pairs/basic-open-and-focused-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/basic-open-and-focused-desktop-dark.webp) |
| Basic, open and focused | 390×844 | [picture](evidence/collapsible/1508/pairs/basic-open-and-focused-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/basic-open-and-focused-phone-dark.webp) |
| Settings Panel, closed | 1280×800 | [picture](evidence/collapsible/1508/pairs/settings-closed-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/settings-closed-desktop-dark.webp) |
| Settings Panel, closed | 390×844 | [picture](evidence/collapsible/1508/pairs/settings-closed-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/settings-closed-phone-dark.webp) |
| Settings Panel, open | 1280×800 | [picture](evidence/collapsible/1508/pairs/settings-open-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/settings-open-desktop-dark.webp) |
| Settings Panel, open | 390×844 | [picture](evidence/collapsible/1508/pairs/settings-open-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/settings-open-phone-dark.webp) |
| Settings Panel, open and focused | 1280×800 | [picture](evidence/collapsible/1508/pairs/settings-open-and-focused-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/settings-open-and-focused-desktop-dark.webp) |
| Settings Panel, open and focused | 390×844 | [picture](evidence/collapsible/1508/pairs/settings-open-and-focused-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/settings-open-and-focused-phone-dark.webp) |
| RTL, closed | 1280×800 | [picture](evidence/collapsible/1508/pairs/rtl-closed-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/rtl-closed-desktop-dark.webp) |
| RTL, closed | 390×844 | [picture](evidence/collapsible/1508/pairs/rtl-closed-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/rtl-closed-phone-dark.webp) |
| RTL, open | 1280×800 | [picture](evidence/collapsible/1508/pairs/rtl-open-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/rtl-open-desktop-dark.webp) |
| RTL, open | 390×844 | [picture](evidence/collapsible/1508/pairs/rtl-open-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/rtl-open-phone-dark.webp) |
| RTL, open and focused | 1280×800 | [picture](evidence/collapsible/1508/pairs/rtl-open-and-focused-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/rtl-open-and-focused-desktop-dark.webp) |
| RTL, open and focused | 390×844 | [picture](evidence/collapsible/1508/pairs/rtl-open-and-focused-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/rtl-open-and-focused-phone-dark.webp) |
| Collapsible's File Tree, closed | 1280×800 | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-closed-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-closed-desktop-dark.webp) |
| Collapsible's File Tree, closed | 390×844 | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-closed-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-closed-phone-dark.webp) |
| Collapsible's File Tree, two folders open | 1280×800 | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-two-folders-open-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-two-folders-open-desktop-dark.webp) |
| Collapsible's File Tree, two folders open | 390×844 | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-two-folders-open-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-two-folders-open-phone-dark.webp) |
| Collapsible's File Tree, an open folder hovered | 1280×800 | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-an-open-folder-hovered-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-an-open-folder-hovered-desktop-dark.webp) |
| Collapsible's File Tree, an open folder focused | 1280×800 | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-an-open-folder-focused-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-an-open-folder-focused-desktop-dark.webp) |
| Collapsible's File Tree, an open folder focused | 390×844 | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-an-open-folder-focused-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/collapsibles-file-tree-an-open-folder-focused-phone-dark.webp) |
| File Tree in Nova, at rest | 1280×800 | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-at-rest-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-at-rest-desktop-dark.webp) |
| File Tree in Nova, at rest | 390×844 | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-at-rest-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-at-rest-phone-dark.webp) |
| File Tree in Nova, a file hovered | 1280×800 | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-a-file-hovered-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-a-file-hovered-desktop-dark.webp) |
| File Tree in Nova, a file picked | 1280×800 | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-layout-tsx-picked-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-layout-tsx-picked-desktop-dark.webp) |
| File Tree in Nova, a file picked | 390×844 | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-layout-tsx-picked-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-layout-tsx-picked-phone-dark.webp) |
| File Tree in Nova, a folder focused | 1280×800 | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-a-folder-focused-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-a-folder-focused-desktop-dark.webp) |
| File Tree in Nova, a folder focused | 390×844 | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-a-folder-focused-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-in-nova-a-folder-focused-phone-dark.webp) |
| File Tree, the page as it is in Rhea, at rest | 1280×800 | [picture](evidence/collapsible/1508/pairs/file-tree-page-at-rest-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-page-at-rest-desktop-dark.webp) |
| File Tree, the page as it is in Rhea, at rest | 390×844 | [picture](evidence/collapsible/1508/pairs/file-tree-page-at-rest-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-page-at-rest-phone-dark.webp) |
| File Tree, the page as it is in Rhea, a file hovered | 1280×800 | [picture](evidence/collapsible/1508/pairs/file-tree-page-a-file-hovered-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-page-a-file-hovered-desktop-dark.webp) |
| File Tree, the page as it is in Rhea, a file picked | 1280×800 | [picture](evidence/collapsible/1508/pairs/file-tree-page-layout-tsx-picked-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-page-layout-tsx-picked-desktop-dark.webp) |
| File Tree, the page as it is in Rhea, a file picked | 390×844 | [picture](evidence/collapsible/1508/pairs/file-tree-page-layout-tsx-picked-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-page-layout-tsx-picked-phone-dark.webp) |
| File Tree, the page as it is in Rhea, a folder focused | 1280×800 | [picture](evidence/collapsible/1508/pairs/file-tree-page-a-folder-focused-desktop-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-page-a-folder-focused-desktop-dark.webp) |
| File Tree, the page as it is in Rhea, a folder focused | 390×844 | [picture](evidence/collapsible/1508/pairs/file-tree-page-a-folder-focused-phone-light.webp) | [picture](evidence/collapsible/1508/pairs/file-tree-page-a-folder-focused-phone-dark.webp) |

### What changed

Numbers are the rows of [the earlier decisions](prior-decisions.md#decisions), and IDs those of [the recorded comparison](style-differences.md). Values hold in both themes and windows unless a row says otherwise.

| Row | Part | Nova | Before | After |
| --- | --- | --- | --- | --- |
| 53 | Panel of every Collapsible example, of File Tree's folders and of Sidebar 11's | Opens and closes at once | Moves over 200ms | Opens and closes at once |
| 53 | Basic's chevron | Turns at once | Turns over 200ms | Turns at once |
| 53 | Both File Trees' chevrons | Turn over 150ms | Turn over 200ms | Turn over 150ms |
| 22 | Folder, file, up-down, expand and shrink icons | Lucide | Drawn by hand | Lucide 0.474.0 |
| `collapsible-36c14` | Collapsible's File Tree, closed folder's text under the mouse, light | rgb(23, 23, 23) | rgb(10, 10, 10) | rgb(23, 23, 23) |
| 23 | File Tree's rows: height | 28px | 32px | 28px |
| 23 | Seven rows together | 196px | 227px | 196px |
| 23 | Rows' text | 12.8px on 18.29px, 400 | 14px on 20px, 400, and 500 when selected | 12.8px on 18.29px, 400 |
| 23 | Rows' gap, side padding and border | 4px, 10px, 1px clear | 6px, 8px, none | 4px, 10px, 1px clear |
| 23 | Rows' chevron and file icon | 14px | 16px | 14px |
| 23 | A file's icon, from the first row's start: second and third level | 27px, 43px | 46px, 62px | 27px, 43px |
| Found here | Cursor over File Tree's rows | default | pointer | default |
| Found here | A pressed row moves down | 1px | 0px | 1px |
| Found here | Pixels between File Tree's rows that reach no row, at 390px | 0px | 3px | 0px |

`collapsible-0c3de` and `collapsible-de37c` needed no change: Settings' fields were 32px tall already, as in Nova.

**No growth to keep.** Row 53 kept the panel's growth only if it measured better than shadcn's. No measurement showed that: on RemixCN the trigger stays where it is either way, and the content only settled 200ms later. Trace and Code Block still move over 200ms, because shadcn's do. An app that wants the growth gives its panel a transition of `height`, as [the component's page](../components/collapsible.md) shows.

### Pointer, keyboard and touch

- **Edges.** A press 1px inside each of a trigger's four edges toggles it, by mouse and by touch. The one miss is the same on all three: a tap on the bottom edge of Basic's open trigger at 390px doesn't close it.
- **Keys.** Enter and Space toggle every trigger on both sites, and every folder.
- **Between File Tree's rows.** At 390px, a pixel between two rows reached neither. Now the rows touch, as shadcn's do, so each row's 28px is all its own.
- **Reduced motion.** Panels and chevrons change at once. shadcn's Trace still moves over 200ms there, and RemixCN's doesn't.
- **Without JavaScript**, the server's HTML shows each folder and panel in its first state, as before. `test/disclosure.test.e2e.ts` and `test/references.test.e2e.ts` check it.

### What still differs

| Difference | Why | Owner |
| --- | --- | --- |
| Collapsible's folder chevrons turn 90° while open. shadcn's stay | shadcn's class asks for the turn, but waits for an attribute Base UI never sets. The turn shows which folders are open | Row 53, kept |
| Collapsible's files are links with the pointer cursor. shadcn's are buttons that do nothing | Each file goes somewhere | Finding 11, kept |
| File Tree is one Tab stop, and Arrow Right and Left open and close folders. shadcn's has a Tab stop on every row and no arrow keys | A long tree takes one press of Tab to pass, not one per row | [Its map](../components/file-tree.md), kept |
| File Tree's rows pad 3.86px above and below, against 0 | Both are 28px tall. A long name wraps inside its row | Row 23, kept |
| The selected file's text is heavier for readers who ask for more contrast | shadcn's fill alone is faint. By default it's shadcn's 400 | Kept |
| File Tree on shadcn's page has 14px text, 16px icons, 18px corners and 12px side padding | That page is in Rhea. RemixCN's reference is Nova | None |
| Light text is rgb(10, 10, 10), against rgb(0, 0, 0), and a selected row in dark is rgb(38, 38, 38), against rgb(64, 64, 64) | shadcn's docs site sets its own colors. RemixCN has Neutral's, as shadcn installs them | [#1479](https://github.com/janhesters/remixcn/issues/1479), row 8 |
| Basic's trigger is 350px wide, against 352px, and a File Tree row in a Card 230px, against 232px | Card's border takes room, where shadcn's ring takes none | [#1478](https://github.com/janhesters/remixcn/issues/1478), row 10 |
| Focus is a 2px outline, against a 3px ring | It stays visible in forced colors | [#1478](https://github.com/janhesters/remixcn/issues/1478), row 5 |
| Text is in the system's font | RemixCN loads no font | [#1478](https://github.com/janhesters/remixcn/issues/1478), row 9 |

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
7. **Chevrons.** Basic's chevron turns 180° on both sites when its panel opens. File Tree's folder chevrons turn 90° on RemixCN and not on the reference: its class, `group-data-[state=open]:rotate-90`, waits for a `data-state` attribute Base UI never sets. RemixCN turns them, as the class intends. Since [#1508](#nova-comparison), Basic's turns at once and File Tree's over 150ms, as the reference's classes ask. Basic's root takes the muted background, `rgb(245, 245, 245)`, while open on both sites, and hovering a trigger gives it the same background on both.
8. **Motion (fixed in [#1508](#nova-comparison)).** The reference's panel appears at once. RemixCN's grew and shrank its height over `--duration-normal`. It now opens and closes at once too.
9. **Accessibility.** Both sites expose the trigger as a button with `aria-expanded`, and Enter and Space open and close it. The Arrow keys, Home and End don't move focus on either. The reference's Settings trigger has no name; RemixCN's says "Show the bottom corners" or "Hide the bottom corners". RemixCN hides decorative icons (`aria-hidden="true"`). Base UI adds `tabindex="0"` and `aria-disabled="false"` to its triggers; RemixCN's native buttons need neither. The reference draws focus as a 3px ring shadow, RemixCN as the theme's 2px outline, which forced colors keep; The shared styles own that choice, and the sweep in #410 checks it.
10. **Data slots.** The reference renders Basic's and File Tree's triggers through Button's `render`, so they keep `data-slot="button"`. RemixCN's are `collapsible-trigger` styled with `button()`.
11. **File Tree's files and tabs.** The reference's files are link-styled Buttons that do nothing when pressed. RemixCN's are links, styled the same way, so each one goes somewhere: here to `#` and its name, and in an app to the file. Both sites put Explorer and Outline tabs over the tree. The reference's tabs have no panels, so choosing Outline changes nothing below them. On RemixCN, each tab has its panel: Explorer holds the tree, and Outline a hint in its place. A hidden panel leaves the page, as Base UI's do, so the tree comes back with its folders closed.

## Checks that don't apply

- Recovery keys has no reference counterpart, so it's measured on RemixCN only.
- Hover on a phone-sized window uses the mouse. The capture doesn't emulate touch.

## What completes this row

Nothing: every difference is settled in [the shared records](README.md#outstanding-differences), fixed or kept with its reason.

## After a tap (#1653)

[#1653](batches/1653/README.md) compared these controls with shadcn's live page, deployment `dpl_96Q3VidUjjzUaJScKS3SQAQ5vfov`, on two builds of 27 December 2026: `77bbf33b8` before and `68cefa951` after. This is the hover look each keeps on a phone's screen once a tap left the pointer on it:

| Control | shadcn | Before | After |
| --- | --- | --- | --- |
| A closed folder | Nothing | Fill `rgb(245, 245, 245)`, text `rgb(23, 23, 23)`; dark: fill `rgba(38, 38, 38, 0.5)` | **Nothing** |
| An open folder | Nothing | Fill `rgb(245, 245, 245)`, text `rgb(23, 23, 23)`; dark: fill `rgba(38, 38, 38, 0.5)` | **Nothing** |

Each tap still does what it did. The mouse's hover and press, the keyboard's focus and Enter read the same before and after. The pictures show each control and state at one scale, shadcn, before and after:

| 390×844, light | 390×844, dark | 1280×800, light | 1280×800, dark |
| --- | --- | --- | --- |
| [picture](evidence/family/1653/pairs/collapsible-phone-light.webp) | [picture](evidence/family/1653/pairs/collapsible-phone-dark.webp) | [picture](evidence/family/1653/pairs/collapsible-desktop-light.webp) | [picture](evidence/family/1653/pairs/collapsible-desktop-dark.webp) |

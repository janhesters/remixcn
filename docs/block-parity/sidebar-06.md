# Sidebar 06

**Result: Fixed, with recorded differences.** Sidebar 06 now has shadcn's layout, sizes, placement and interactions at 1280, 768 and 390 pixels wide, in light and dark, on its own page and in the gallery's frame. Five things differed in the block itself, and [#388](https://github.com/janhesters/remixcn/issues/388) fixes them. What still differs comes from the shared components' Nova style (R-1228), from Base UI's menu and dialog behavior (R-1191), or from RemixCN's accessibility rules. Each is listed below with its reason.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-04 at 01:36 Europe/Zurich (`2026-12-04T00:36:45Z`): shadcn, before and after in the same run, with the same script, browser and windows. shadcn's page at RemixCN's narrow frame sizes followed at `00:37:20Z` |
| Reference | https://ui.shadcn.com/view/new-york-v4/sidebar-06 and its gallery entry at https://ui.shadcn.com/blocks/sidebar#sidebar-06, deployment `dpl_FzaGdjxhdgDsTJ1CBcwht5vVXz84`. shadcn serves its blocks only in the New York v4 style. The Base UI source at the pinned commit is [`apps/v4/registry/bases/base/blocks/sidebar-06`](https://github.com/shadcn-ui/ui/tree/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/blocks/sidebar-06), drawn in the Nova style |
| RemixCN before | `bun run build:site` at [`4265cb1`](https://github.com/janhesters/remixcn/commit/4265cb1bb249e011e99bc89a757290f23762bc2a), main with [#238](https://github.com/janhesters/remixcn/issues/238)'s gallery and [PR #260](https://github.com/janhesters/remixcn/pull/260)'s shared styles. Its Sidebar 06 files are those of [`285fb9f`](https://github.com/janhesters/remixcn/commit/285fb9fa), the head of #260 |
| RemixCN after | The same, at [`53a7759`](https://github.com/janhesters/remixcn/commit/53a775926b7fab41fca921d1fd7420c2e4da3d3f): this PR's block files on that same main, so both sides differ only in Sidebar 06's files |
| Serving | Each build served by `apps/docs/preview.ts`, as `bun run preview:site` does, both pages and gallery from the same build |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1, device scale 1. Every state starts in a fresh context, and each screenshot checks the theme its frame paints first |
| Windows | 1280×800, 768×1024 and 390×844 |
| Themes | `prefers-color-scheme` light and dark, which both sites follow by default |
| Motion | `prefers-reduced-motion: no-preference`, so the transitions run |
| Scripts | [The capture scripts](https://github.com/janhesters/remixcn/pull/422#issuecomment-7397077925), run from scratch |

The evidence is in [`evidence/sidebar-06/`](evidence/sidebar-06/). [`capture.json`](evidence/sidebar-06/capture.json) holds every measured value: for each site, view, width and theme, the computed styles and boxes of 39 parts at rest, in the sheet, with the menu open and collapsed, the accessibility trees, the focus order, the menu's placement, every keyboard step, the scroll, the sheet's motion, the opt-in's outcome and the theme each screenshot painted. Colors there are the bytes Chromium paints.

## Views and states

Each image shows shadcn, RemixCN before and RemixCN after, side by side.

| View | Light | Dark |
| --- | --- | --- |
| Page, 1280×800 | [rest](evidence/sidebar-06/pairs/standalone-desktop-light-rest.webp), [menu open](evidence/sidebar-06/pairs/standalone-desktop-light-dropdown.webp), [focused row](evidence/sidebar-06/pairs/standalone-desktop-light-focus.webp), [collapsed](evidence/sidebar-06/pairs/standalone-desktop-light-collapsed.webp), [after a scroll](evidence/sidebar-06/pairs/standalone-desktop-light-scrolled.webp) | [rest](evidence/sidebar-06/pairs/standalone-desktop-dark-rest.webp), [menu open](evidence/sidebar-06/pairs/standalone-desktop-dark-dropdown.webp), [focused row](evidence/sidebar-06/pairs/standalone-desktop-dark-focus.webp), [collapsed](evidence/sidebar-06/pairs/standalone-desktop-dark-collapsed.webp), [after a scroll](evidence/sidebar-06/pairs/standalone-desktop-dark-scrolled.webp) |
| Page, 768×1024 | [rest](evidence/sidebar-06/pairs/standalone-tablet-light-rest.webp), [menu open](evidence/sidebar-06/pairs/standalone-tablet-light-dropdown.webp), [focused row](evidence/sidebar-06/pairs/standalone-tablet-light-focus.webp), [collapsed](evidence/sidebar-06/pairs/standalone-tablet-light-collapsed.webp), [after a scroll](evidence/sidebar-06/pairs/standalone-tablet-light-scrolled.webp) | [rest](evidence/sidebar-06/pairs/standalone-tablet-dark-rest.webp), [menu open](evidence/sidebar-06/pairs/standalone-tablet-dark-dropdown.webp), [focused row](evidence/sidebar-06/pairs/standalone-tablet-dark-focus.webp), [collapsed](evidence/sidebar-06/pairs/standalone-tablet-dark-collapsed.webp), [after a scroll](evidence/sidebar-06/pairs/standalone-tablet-dark-scrolled.webp) |
| Page, 390×844 | [rest](evidence/sidebar-06/pairs/standalone-phone-light-rest.webp), [sheet](evidence/sidebar-06/pairs/standalone-phone-light-sheet.webp), [menu in the sheet](evidence/sidebar-06/pairs/standalone-phone-light-dropdown.webp), [after a scroll](evidence/sidebar-06/pairs/standalone-phone-light-scrolled.webp) | [rest](evidence/sidebar-06/pairs/standalone-phone-dark-rest.webp), [sheet](evidence/sidebar-06/pairs/standalone-phone-dark-sheet.webp), [menu in the sheet](evidence/sidebar-06/pairs/standalone-phone-dark-dropdown.webp), [after a scroll](evidence/sidebar-06/pairs/standalone-phone-dark-scrolled.webp) |
| Gallery, 1280×800 | [rest](evidence/sidebar-06/pairs/gallery-desktop-light-rest.webp), [menu open](evidence/sidebar-06/pairs/gallery-desktop-light-dropdown.webp), [focused row](evidence/sidebar-06/pairs/gallery-desktop-light-focus.webp), [collapsed](evidence/sidebar-06/pairs/gallery-desktop-light-collapsed.webp) | [rest](evidence/sidebar-06/pairs/gallery-desktop-dark-rest.webp), [menu open](evidence/sidebar-06/pairs/gallery-desktop-dark-dropdown.webp), [focused row](evidence/sidebar-06/pairs/gallery-desktop-dark-focus.webp), [collapsed](evidence/sidebar-06/pairs/gallery-desktop-dark-collapsed.webp) |
| Gallery, 768×1024 | [rest](evidence/sidebar-06/pairs/gallery-tablet-light-rest.webp), [sheet](evidence/sidebar-06/pairs/gallery-tablet-light-sheet.webp), [menu in the sheet](evidence/sidebar-06/pairs/gallery-tablet-light-dropdown.webp) | [rest](evidence/sidebar-06/pairs/gallery-tablet-dark-rest.webp), [sheet](evidence/sidebar-06/pairs/gallery-tablet-dark-sheet.webp), [menu in the sheet](evidence/sidebar-06/pairs/gallery-tablet-dark-dropdown.webp) |
| Gallery, 390×844 | [rest](evidence/sidebar-06/pairs/gallery-phone-light-rest.webp), [sheet](evidence/sidebar-06/pairs/gallery-phone-light-sheet.webp), [menu in the sheet](evidence/sidebar-06/pairs/gallery-phone-light-dropdown.webp) | [rest](evidence/sidebar-06/pairs/gallery-phone-dark-rest.webp), [sheet](evidence/sidebar-06/pairs/gallery-phone-dark-sheet.webp), [menu in the sheet](evidence/sidebar-06/pairs/gallery-phone-dark-dropdown.webp) |

**Gallery frames.** At 1280, all three galleries show the block in a 1186×930 frame. Below 1024 pixels, shadcn's gallery shows a picture of the block, not a live frame: 718×449 at 768 and 340×213 at 390. RemixCN's gallery keeps a live frame, 718×817 and 340×673, the same before and after. So below 1024, the images at rest show shadcn's picture first, and every image puts shadcn's own page beside RemixCN, opened in a window exactly the frame's size, for the live states.

**Screenshots.** A frame taller than the window is shot in slices the window holds, below the gallery's sticky header, then stitched, with the pointer off the frame. Chromium's capture beyond the window resizes the frame, and in two of eleven tries that closed RemixCN's open menu before its picture.

## Fixes

1. **The newsletter card was 6 pixels too tall.** The line that thanks the reader sat in the fields' grid, so even empty it added the grid's 10px gap below Subscribe: the card was 190px tall, shadcn's 184px. It now sits below the fields and takes room only once it shows: 180px. The 4px left is the card header's gap, which Nova draws at 4px and New York at 8px.
2. **The field grew to 34px on a phone.** RemixCN's Input sets a minimum height and 16px text below 48rem, so it grew 2px, and the card to 192px. shadcn's stays 32px at every width, and now RemixCN's does too.
3. **The dark field was darker than the card.** RemixCN's Sidebar Input paints the page's background, `rgb(10, 10, 10)`, in the dark theme. shadcn's is tinted lighter than the card, as its input's 30% of 15% white paints. The block now tints it with 4.5% of the text color, which paints the same: `rgba(255, 255, 255, 0.04)` on both.
4. **The description read "Opt in".** It now reads "Opt-in to receive updates and news about the sidebar.", shadcn's text.
5. **The logo's tile and text were `span`s.** They're `div`s, as shadcn's, inside the same link.

`test/blocks/sidebar-06.ts`, which `test/blocks.test.e2e.ts` runs, keeps the menu's placement on both widths, the focus Escape gives back, the 32px field and the card's height.

## What matches

On every width and theme, after the fixes:

- **Layout.** The sidebar is 255px wide, its header 64px with the 48px logo row, the 32px logo tile and the 16px icon, the four section rows 239×32 at the same places, and the 16px Ellipsis icon at the row's end. The header of the page is 64px with the trigger, the 16px separator and the breadcrumb, which drops its first item below 768px. The three tiles and the panel have the same boxes and the `muted` color at 50%.
- **The menu.** It opens beside the row on a wide window, 224px wide, its top level with the row's (side right, align start), and below the row, aligned to its end, in the narrow sheet (side bottom, align end), at the same coordinates on both sites, also in the frames. It lists the 12 pages as links with the `menuitem` role, and the open row takes the `muted` background.
- **The sheet.** Below 768px, and in the 718 and 340 frames, the trigger opens the sidebar as a 288px sheet from the left, over a backdrop, with the same content. Escape closes the menu first and the sheet next.
- **Icons.** Lucide's `GalleryVerticalEnd` and `Ellipsis` (shadcn's `MoreHorizontal`), at lucide-react 0.474.0, the version shadcn pins, checked path for path. Lucide's license is in `THIRD_PARTY_NOTICES.md`, which installs with the block through `@remixcn/licenses`, and every icon file's header credits it.
- **Focus order.** Logo link, the four sections, the field, Subscribe, the trigger and the breadcrumb link, then out of the page, on both sites, on the page at 1280 and 768 and in the 1280 gallery frame, in both themes. In the narrow sheet, Tab cycles through the logo link, the four sections, the field and Subscribe and stays in the sheet on both.
- **Keyboard.** On the page at 1280 and 768 and in the 1280 gallery frame: Enter and Space open a section's menu and focus Routing, its first page, Arrow Down moves to Data Fetching, End to Examples, Home back to Routing, D to Data Fetching, the next page starting with it, and Escape closes the menu and gives focus back to its row. Arrow Down on a closed row opens its menu and focuses Routing. Ctrl+B collapses the sidebar and expands it again. In the narrow sheet, on the page and in both narrow frames, Enter, Arrow Down, End, Home and Escape do the same. A pointer click opens the menu, and Escape gives focus back to the row.
- **Focused and collapsed.** A row focused from the keyboard shows a 2px ring around its box on both, and the trigger collapses the sidebar off the page, leaving the header and the panels the whole width.
- **Scroll.** At 1280 and 768, the page fits the window, so it doesn't scroll on either site; in the 1280 gallery, the frame fits its content, so the wheel scrolls the gallery page on both. At 390, and in the 718 and 340 frames, the page scrolls 600px for a 600px turn of the wheel on both, out of 1592, 2119 and 1337 pixels, and the header scrolls away with it.

## Differences that remain

[#1507](../component-parity/sidebar.md#nova-comparison) has since matched the shared Sidebar to Nova: its spacing, rail, sub-lists, search field, cursors and layout below 768px. Where a row below names one of these, that record has the current values.

| Difference | shadcn | RemixCN | Reason |
| --- | --- | --- | --- |
| Menu rows | 32px tall, 8px side padding, 6px corners; the menu is 394px tall | 28px, 6px, 8px; 346px | Nova's menu item (`py-1 px-1.5 rounded-md`), which the pinned Base block uses. New York pads them more. R-1228 keeps Nova |
| Card header | 8px between title and description; title at weight 600 | 4px; weight 500 | Nova's card header (`gap-1`) and title (`font-medium`). R-1228 |
| Field and button | 8px corners, 12px side padding | 10px, 10px | Nova's Input and Button. R-1228 |
| Font | Geist, the font of shadcn's site | Inter, then the system's | R-1228 follows shadcn's default view, Inter. RemixCN loads no font, so Inter shows where it's installed. Text widths differ by a few pixels |
| Field border, muted text | `rgb(229, 229, 229)`, `rgb(115, 115, 115)` | `rgb(134, 134, 134)`, `rgb(110, 111, 111)` | RemixCN's contrast rules: control borders 3:1 and text 4.5:1 (WCAG 2.2 AA) |
| Focus ring | A 2px box shadow in the ring color | A 2px outline in the ring color | RemixCN draws focus as an outline, which forced colors keep and box shadows don't (R-1228 keeps it) |
| Field name | Only its placeholder, Email | A visually hidden label, Email | A placeholder isn't a label |
| Sections | A list | A list in a `nav` landmark named Documentation | Lets screen reader users jump to the page links |
| Subscribe | The form has no handler, so the browser submits it: the page, or the gallery's frame, loads again, the field empties and focus falls to the page. No request carries the address, since the field has no name | Nothing loads or is sent. A status line under the fields says what an app would send, and focus stays on Subscribe | The demo writes nothing and says so, as every RemixCN block does. Its button waits for the script, so nothing is sent before it runs |
| Icons in the accessibility tree | Shown as images | Hidden | They're decoration beside a text label |
| Tab with a menu open | Focus stays in the menu | The menu closes and focus moves on to the next section | Base UI's menu (R-1191). shadcn's public block runs Radix |
| Opening the sheet | Focus goes to the first section, Getting Started | Focus goes to the logo link, the sheet's first element | RemixCN's Sheet is a native modal `dialog`, which focuses its first focusable element. shadcn's public block runs Radix's Dialog |
| Closing the sheet with Escape | Focus falls to the page | Focus goes back to the trigger | Base UI's Dialog gives focus back to what opened it, so a keyboard user keeps their place (WCAG 2.4.3). shadcn's trigger isn't the Radix sheet's own trigger, so nothing gets focus back |
| The sheet's motion | Slides the whole 288px in from the left in 500ms and out in about 300ms, while its backdrop fades | Slides 40px and fades in about 200ms both ways, over the dialog's backdrop | RemixCN's Sheet ports the pinned Base UI Sheet's 2.5rem slide, timed by `--duration-normal`, which reduced motion sets to 0. shadcn's public block runs New York's Radix Sheet |
| D in an open menu | Moves to the next page starting with D, and also switches the site's theme | Moves to the next page starting with D | shadcn's site binds D to its theme switch, around the block. RemixCN's block binds no theme key |
| Sample pages | next.config.js Options, Next.js Compiler, Turbopack | Configuration Options, Compiler, Bundler | A Remix library names no Next.js feature, as in Sidebar 01 to 05 |
| Shared parts | The sheet is a `div`, the trigger has no `aria-expanded`, link items are `dropdown-menu-item`, rows have the default cursor, the separator is a background | A native `dialog`, `aria-expanded`, `dropdown-menu-link-item`, the pointer cursor, a border | RemixCN's Sidebar, Dropdown Menu and Separator. Each paints the same, or tells assistive technology more |

## Corrections to the first capture

The first capture, at `925429129`, put shadcn's dark theme beside RemixCN's light one in the light focused and collapsed images, and listed Home as matching while its own log disagreed. Both came from the capture, not the sites:

- The keyboard checks pressed D in shadcn's open menu, which switched shadcn's site to dark, and the focused and collapsed states then ran in that same window. Each state now runs in a fresh context, each screenshot checks the theme it paints, and the dark pairs are there too.
- The checks read the focus right after each key, before shadcn's menu had moved it, so its light run showed Examples after Home, and its Arrow Down on a closed row seemed to leave focus on the row. With each read waiting for the key's effect, Home focuses Routing and Arrow Down opens the menu on Routing on both sites, in every view.
- Its before gallery came from 285fb9f, without #238's gallery, so its frame was 920×640. Both sides now come from the same main.

## Follow-ups

- RemixCN's Sidebar Input grows to 34px on a phone and paints the page's background in the dark theme, unlike shadcn's. This block sets both itself. Fixing them in `registry/ui/sidebar.tsx` would fix every block with a Sidebar Input, and would let this block drop its own rule. Fixed in [#1507](../component-parity/sidebar.md#nova-comparison).
- Each section in `app-sidebar.tsx`'s data keeps an unused `url`: `NavMain` links only the pages. Removing it would show which links an app customizes.

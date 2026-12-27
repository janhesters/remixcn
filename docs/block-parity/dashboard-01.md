# Dashboard 01

**Result: matched, with the differences below kept on purpose.** RemixCN's Dashboard 01 now follows shadcn's public example in its parts, icons, table, pager, chart and states, on its own page and in the gallery's frame, at 1280×800, 768×1024 and 390×844, in light and dark. `$1,250.00` no longer wraps in the Featured frame. What still differs comes from RemixCN's tokens and fonts, from shared components that follow shadcn's Base UI variant and Nova measures (R-1191, R-1228), or from accessibility. Each is listed below with its reason.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 4 December 2026; the run finished at 03:34 Europe/Zurich (`2026-12-04T02:34:50Z`, `date` in `capture.json`) |
| Reference | https://ui.shadcn.com/view/new-york-v4/dashboard-01, and its frame in https://ui.shadcn.com/blocks, the live site on that day, in a fresh browser context without cookies or storage |
| RemixCN before | `6e2e23f`, main and the base of this change, with R-1228's default look (#232) and Nova's Card spacing and footer (`ab0e87a`), built with `bun run build:site` and served as GitHub Pages would at `http://localhost:4462/` |
| RemixCN after | `e872857`, this change rebased onto `6e2e23f`, built and served the same way at `http://localhost:4461/` (`bun run preview:site`). Later commits change only the capture tool, docs and evidence |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1 |
| Windows | 1280×800, 768×1024 and 390×844, device scale 1 |
| Themes | `prefers-color-scheme` light and dark |
| Motion | `prefers-reduced-motion: reduce`, so screenshots don't catch an animation halfway |
| Starting state | Each view and state starts on the chart's default range for its document's width on all three sites: Last 3 months from 768px and Last 7 days below it, as both sites' mobile check picks. The capture records the range and first date label each site showed first, brings it to that range where it started elsewhere (Last 30 days, then the one it wants, so a Radix group can't clear itself), and reads both again right after the screenshot (`initial` and `final` in `capture.json`, "Started as" in `summary.md`) |
| Still image | Below 64rem, shadcn's gallery shows a still image whose chart shows Last 30 days. In the four gallery views at 768 and 390, each RemixCN frame picks Last 30 days before its screenshot, so all three panels show the same days (`matchedStill` in `capture.json`, ["Frames compared with shadcn's still image"](evidence/dashboard-01/summary.md#frames-compared-with-shadcns-still-image) in `summary.md`) |
| Window and whole page | Each view of the block's own page has two images. The window image is the 1280×800, 768×1024 or 390×844 window at the top of the page, as a user first sees it, with the sidebar's account at the window's foot. The whole-page image grows the window to the page's height to show what's below the fold, so there the sidebar's footer moves to the page's foot. Chromium's own full-page screenshot isn't used: it changes the window's metrics while it captures, which tripped both sites' mobile check and switched the 768 chart to 7 days. The measurements are taken at the window's size, where the account button sits at the same place on all three sites: 16,736 at 1280×800, 16,960 at 768×1024 and 16,936 in the gallery's frame, as `capture.json` records; on a phone it's in the closed sheet |
| Reproduce | `bun run parity:blocks dashboard-01 --remixcn http://localhost:4441 --ref <commit> --before http://localhost:4451 --before-ref <commit>`; [`specs.ts`](specs.ts) holds the measured parts and the states |

The evidence is in [`evidence/dashboard-01/`](evidence/dashboard-01/): [`summary.md`](evidence/dashboard-01/summary.md) lists every computed difference from shadcn, before and after, and [`capture.json`](evidence/dashboard-01/capture.json) every measured value, each part's tag, role and ARIA and state attributes, the accessibility trees and focus orders of both views, and what each state read. Each screenshot shows shadcn, RemixCN before and RemixCN after side by side. All 87 screenshots come from one run. The keyboard pager states have no before side, since the before build paged with links.

## Screenshots

| View or state | 1280×800 light | 1280×800 dark | 768×1024 light | 768×1024 dark | 390×844 light | 390×844 dark |
| --- | --- | --- | --- | --- | --- | --- |
| Its own page, the window at the top | [shot](evidence/dashboard-01/shots/standalone-window-desktop-light.webp) | [shot](evidence/dashboard-01/shots/standalone-window-desktop-dark.webp) | [shot](evidence/dashboard-01/shots/standalone-window-tablet-light.webp) | [shot](evidence/dashboard-01/shots/standalone-window-tablet-dark.webp) | [shot](evidence/dashboard-01/shots/standalone-window-phone-light.webp) | [shot](evidence/dashboard-01/shots/standalone-window-phone-dark.webp) |
| Its own page, whole | [shot](evidence/dashboard-01/shots/standalone-desktop-light.webp) | [shot](evidence/dashboard-01/shots/standalone-desktop-dark.webp) | [shot](evidence/dashboard-01/shots/standalone-tablet-light.webp) | [shot](evidence/dashboard-01/shots/standalone-tablet-dark.webp) | [shot](evidence/dashboard-01/shots/standalone-phone-light.webp) | [shot](evidence/dashboard-01/shots/standalone-phone-dark.webp) |
| Gallery frame (shadcn: its still image below 1280) | [shot](evidence/dashboard-01/shots/gallery-desktop-light.webp) | [shot](evidence/dashboard-01/shots/gallery-desktop-dark.webp) | [shot](evidence/dashboard-01/shots/gallery-tablet-light.webp) | [shot](evidence/dashboard-01/shots/gallery-tablet-dark.webp) | [shot](evidence/dashboard-01/shots/gallery-phone-light.webp) | [shot](evidence/dashboard-01/shots/gallery-phone-dark.webp) |
| Quick Create under the pointer | [shot](evidence/dashboard-01/shots/quick-create-hover-desktop-light.webp) | [shot](evidence/dashboard-01/shots/quick-create-hover-desktop-dark.webp) |  |  |  |  |
| Account menu, by pointer | [shot](evidence/dashboard-01/shots/account-menu-desktop-light.webp) | [shot](evidence/dashboard-01/shots/account-menu-desktop-dark.webp) | [shot](evidence/dashboard-01/shots/account-menu-tablet-light.webp) |  | [shot](evidence/dashboard-01/shots/account-menu-phone-light.webp) |  |
| Account menu, by pointer, in the gallery frame | [shot](evidence/dashboard-01/shots/account-menu-gallery-desktop-light.webp) | [shot](evidence/dashboard-01/shots/account-menu-gallery-desktop-dark.webp) |  |  |  |  |
| Account menu, opened with Enter | [shot](evidence/dashboard-01/shots/account-menu-enter-desktop-light.webp) | [shot](evidence/dashboard-01/shots/account-menu-enter-desktop-dark.webp) | [shot](evidence/dashboard-01/shots/account-menu-enter-tablet-light.webp) |  |  |  |
| Account menu, opened with Enter, in the gallery frame | [shot](evidence/dashboard-01/shots/account-menu-enter-gallery-desktop-light.webp) | [shot](evidence/dashboard-01/shots/account-menu-enter-gallery-desktop-dark.webp) |  |  |  |  |
| Account menu, opened with Space | [shot](evidence/dashboard-01/shots/account-menu-space-desktop-light.webp) | [shot](evidence/dashboard-01/shots/account-menu-space-desktop-dark.webp) |  |  |  |  |
| Account menu closed with Escape | [shot](evidence/dashboard-01/shots/account-menu-escape-desktop-light.webp) | [shot](evidence/dashboard-01/shots/account-menu-escape-desktop-dark.webp) |  |  |  |  |
| A document's menu, by pointer | [shot](evidence/dashboard-01/shots/document-menu-desktop-light.webp) | [shot](evidence/dashboard-01/shots/document-menu-desktop-dark.webp) |  |  |  |  |
| A document's menu, from the keyboard | [shot](evidence/dashboard-01/shots/document-menu-keyboard-desktop-light.webp) | [shot](evidence/dashboard-01/shots/document-menu-keyboard-desktop-dark.webp) |  |  |  |  |
| Sidebar collapsed | [shot](evidence/dashboard-01/shots/sidebar-collapsed-desktop-light.webp) | [shot](evidence/dashboard-01/shots/sidebar-collapsed-desktop-dark.webp) |  |  |  |  |
| Sidebar as a sheet |  |  | [shot](evidence/dashboard-01/shots/sidebar-sheet-tablet-light.webp) |  | [shot](evidence/dashboard-01/shots/sidebar-sheet-phone-light.webp) |  |
| Last 30 days | [shot](evidence/dashboard-01/shots/range-30-days-desktop-light.webp) | [shot](evidence/dashboard-01/shots/range-30-days-desktop-dark.webp) |  |  |  |  |
| Last 30 days, in the gallery frame | [shot](evidence/dashboard-01/shots/range-30-days-gallery-desktop-light.webp) | [shot](evidence/dashboard-01/shots/range-30-days-gallery-desktop-dark.webp) |  |  |  |  |
| Last 7 days | [shot](evidence/dashboard-01/shots/range-7-days-desktop-light.webp) | [shot](evidence/dashboard-01/shots/range-7-days-desktop-dark.webp) |  |  |  |  |
| Last 30 days from the keyboard | [shot](evidence/dashboard-01/shots/range-keyboard-desktop-light.webp) | [shot](evidence/dashboard-01/shots/range-keyboard-desktop-dark.webp) |  |  |  |  |
| Range select open |  |  | [shot](evidence/dashboard-01/shots/range-select-open-tablet-light.webp) |  | [shot](evidence/dashboard-01/shots/range-select-open-phone-light.webp) |  |
| Last 30 days picked in the select |  |  | [shot](evidence/dashboard-01/shots/range-select-30-days-tablet-light.webp) |  | [shot](evidence/dashboard-01/shots/range-select-30-days-phone-light.webp) |  |
| Last 30 days picked in the select from the keyboard |  |  |  |  | [shot](evidence/dashboard-01/shots/range-select-keyboard-phone-light.webp) |  |
| Chart tooltip, 3 months | [shot](evidence/dashboard-01/shots/chart-tooltip-desktop-light.webp) | [shot](evidence/dashboard-01/shots/chart-tooltip-desktop-dark.webp) |  |  | [shot](evidence/dashboard-01/shots/chart-tooltip-phone-light.webp) |  |
| Chart tooltip, in the gallery frame | [shot](evidence/dashboard-01/shots/chart-tooltip-gallery-desktop-light.webp) | [shot](evidence/dashboard-01/shots/chart-tooltip-gallery-desktop-dark.webp) |  |  |  |  |
| Chart tooltip, 30 days | [shot](evidence/dashboard-01/shots/chart-tooltip-30-days-desktop-light.webp) | [shot](evidence/dashboard-01/shots/chart-tooltip-30-days-desktop-dark.webp) |  |  |  |  |
| Chart tooltip, 7 days | [shot](evidence/dashboard-01/shots/chart-tooltip-7-days-desktop-light.webp) | [shot](evidence/dashboard-01/shots/chart-tooltip-7-days-desktop-dark.webp) |  |  |  |  |
| Chart from the keyboard | [shot](evidence/dashboard-01/shots/chart-keyboard-desktop-light.webp) | [shot](evidence/dashboard-01/shots/chart-keyboard-desktop-dark.webp) |  |  |  |  |
| Columns menu | [shot](evidence/dashboard-01/shots/columns-menu-desktop-light.webp) | [shot](evidence/dashboard-01/shots/columns-menu-desktop-dark.webp) | [shot](evidence/dashboard-01/shots/columns-menu-tablet-light.webp) |  | [shot](evidence/dashboard-01/shots/columns-menu-phone-light.webp) |  |
| Columns menu, in the gallery frame | [shot](evidence/dashboard-01/shots/columns-menu-gallery-desktop-light.webp) | [shot](evidence/dashboard-01/shots/columns-menu-gallery-desktop-dark.webp) |  |  |  |  |
| Two rows selected | [shot](evidence/dashboard-01/shots/rows-selected-desktop-light.webp) | [shot](evidence/dashboard-01/shots/rows-selected-desktop-dark.webp) |  |  |  |  |
| Second page | [shot](evidence/dashboard-01/shots/page-2-desktop-light.webp) | [shot](evidence/dashboard-01/shots/page-2-desktop-dark.webp) |  |  | [shot](evidence/dashboard-01/shots/page-2-phone-light.webp) |  |
| Back to page 1 from the keyboard | [shot](evidence/dashboard-01/shots/pager-keyboard-desktop-light.webp) | [shot](evidence/dashboard-01/shots/pager-keyboard-desktop-dark.webp) |  |  |  |  |
| Back to page 1 from the keyboard, in the gallery frame | [shot](evidence/dashboard-01/shots/pager-keyboard-gallery-desktop-light.webp) | [shot](evidence/dashboard-01/shots/pager-keyboard-gallery-desktop-dark.webp) |  |  |  |  |
| A row's drawer | [shot](evidence/dashboard-01/shots/row-drawer-desktop-light.webp) | [shot](evidence/dashboard-01/shots/row-drawer-desktop-dark.webp) |  |  | [shot](evidence/dashboard-01/shots/row-drawer-phone-light.webp) |  |
| A row's drawer, in the gallery frame | [shot](evidence/dashboard-01/shots/row-drawer-gallery-desktop-light.webp) | [shot](evidence/dashboard-01/shots/row-drawer-gallery-desktop-dark.webp) |  |  |  |  |

Below 64rem, shadcn's gallery shows a still image of the block, not a frame: a 718×449 picture at 768 and a 340×213 one at 390, named "dashboard-01", in the theme's version. The 768 and 390 gallery shots show that image on shadcn's side, with Last 30 days chosen, and RemixCN's frames choose the same range before theirs. It has no controls, so no markup, focus order or state compares with it there. RemixCN's gallery runs the block in its frame at every width (#238), and its frame is measured as on the wide window. shadcn's live frame shows only from 64rem, so the gallery's states are compared at 1280×800.

## Rendered markup and focus order

The capture records each measured part's tag, role and ARIA and state attributes, the accessibility tree, and the first 45 Tab stops, on the block's own page and inside the gallery's frame. Both views give the same results on each site, apart from the chart's labels, which follow the frame's width.

**Focus order.** Tab reaches the same controls in the same order on both sites:
- the sidebar: Acme Inc., Quick Create, Inbox, the five pages, each document with its More button, More, Settings, Get Help, Search, and the account;
- the header: Toggle Sidebar and GitHub;
- the chart: the pressed range button, one stop for the group, then the chart;
- the table: the view tabs or select, Columns, Add Section, the tab panel, Select all, and per row the handle, the checkbox, the header's drawer button, Target, Limit and the row menu.

It differs in three ways. Dashboard, Lifecycle, Analytics, Projects and Team are links, not buttons. Row controls and More buttons are named by their row or document, such as "Reorder Cover page" and "More for Reports". And the table's scroll region adds one stop before Select all. Each has its reason under [Accessibility](#differences-kept-with-reasons). At 390, both start at Toggle Sidebar, the range select and the chart.

**Tags, roles and attributes.** Most parts render the same tag and role:
- The range items are `button`s with `aria-pressed`, where shadcn's Radix group renders `role="radio"` with `aria-checked` (R-1191).
- The row checkboxes are native `input type="checkbox"`, where shadcn renders `button role="checkbox"`.
- The handles are native buttons named by their row with `aria-pressed` while lifted, where shadcn's dnd-kit handle adds `role="button"`, `aria-roledescription="sortable"` and `aria-disabled`.
- The selection count and the page number are `p role="status"`, so a screen reader hears them change, where shadcn's are plain `div`s.
- Selects add `aria-haspopup="listbox"`, and triggers name what they control with `aria-controls`. Radix's `data-state` and `data-active` attributes don't render, since RemixCN's parts mark state with `data-open` and `data-active`.
- Decorative icons carry `aria-hidden="true"`. shadcn's don't, so its tree lists 66 unnamed images where RemixCN's lists none.

**Accessibility tree.** Beyond those, RemixCN's tree adds:
- a "Main" navigation landmark around the sidebar's pages, with the lists "Pages", "Documents" and "Help";
- the chart's data table for screen readers, with its caption and a row header per day;
- a row header for each section's name;
- status regions for the selection, the page and a reorder's announcement.

[`capture.json`](evidence/dashboard-01/capture.json) keeps both full trees for each view.

## What changed

| Area | Before | Now |
| --- | --- | --- |
| Icons | RemixCN's own drawings | The Tabler Icons drawings the reference draws, from @tabler/icons 3.34.1, unchanged, in RemixCN's `Icon`. The filled ones (Quick Create, Done) fill in the text color. The MIT notice ships in `icons.tsx`'s header and in `THIRD_PARTY_NOTICES.md` |
| Header | No link | The GitHub link, a ghost small button from 40rem, opens the block's RemixCN source in a new tab |
| Account | Initials only | A portrait drawn for RemixCN, round on the trigger in grays and rounded in the menu, as the reference crops its photo, with the initials as its fallback. It's ours, so it ships under the MIT license with no other permission needed. It's decorative (`alt=""`), since the name beside it says who it is |
| KPI cards | `$1,250.00` wrapped onto two lines in a 233px card until main's Nova Card (`ab0e87a`) padded it by 16px | The figure stays on one line once its card is 14rem wide, as the reference's does. A narrower card, such as at 320px with text at 200%, still lets it wrap rather than scroll sideways |
| Chart | Flat fills, a 12px margin, every date label that fit | The reference's gradients, solid near the top and faint at the foot, under the areas' 0.6 fill opacity as Recharts draws them, its default 5px margin, and its 32px gap between date labels. Like the reference's Recharts axis, the last label moves inside the chart instead of being cut off at its edge, and a label that would cross the chart's start hides |
| Range buttons | 8px padding | The reference's 16px padding, on each item's own rule so it wins over the item's |
| Table | The Data Table recipe's markup: checkbox first, links for paging, a native select | The reference's table: the handle before the checkbox, a sticky muted header, a rounded border around the table, Customize Columns from 64rem and Columns below it, the menu named by column ids (Type, Status, Target, Limit, Reviewer), 2rem inline inputs, and a footer with the selection and Rows per page from 64rem and first, previous, next and last page buttons, the first and last from 64rem. It keeps the recipe's model for paging, selection and hidden columns |
| Pager at 320px with text at 200% | (didn't exist) | The page buttons wrap below the page number, so the page doesn't scroll sideways |
| Pager from the keyboard | (didn't exist) | When the button you pressed turns off at the first or last page, focus moves to the one that leads back, as the Data Table recipe's pager does |

### The `$1,250.00` wrap

The wrap showed in the Featured gallery at a 1440px window, where both galleries give the block a 1322px frame and each card is 233px wide, and on the block's own page at a 1440px window, where its cards are 262px wide. It needed the system font, which is a little wider than shadcn's Geist, the shared Card header's `minmax(0, 1fr)` column, which let the figure break at its comma, and the 24px card padding main had until `ab0e87a`. Main's Nova Card pads by 16px since then, so main at `6e2e23f` no longer wraps at these widths either. The before column below is main at `44eea64`, as the previous capture measured it; the current main and this change were measured again on 4 December 2026 with the same widths.

| Window | Frame | Card | shadcn | Main at `44eea64` | Main at `6e2e23f` | RemixCN after |
| --- | --- | --- | --- | --- | --- | --- |
| 1440 | 1322px | 233px | one line | **two lines** | one line | one line |
| 1536 | 1322px | 233px | one line | **two lines** | one line | one line |
| 1680 | 1458px | 267px | one line | one line | one line | one line |
| 1920 | 1458px | 267px | one line | one line | one line | one line |
| 1440, own page | none | 262px | one line | **two lines** | one line | one line |

At 1280×800, 768×1024 and 390×844 every figure stays on one line on all three, on the page and in the frame ([summary](evidence/dashboard-01/summary.md#fit-of-the-figures)). `test/dashboard-blocks.test.e2e.ts` checks each figure's line count at the 1322px frame width; it failed on the old cards and passes now. The block's own fix still keeps the figure whole in a card at least 14rem wide, whatever the card's padding.

## Differences kept, with reasons

Each is measured in [`summary.md`](evidence/dashboard-01/summary.md).

**Tokens and fonts (R-1228).**
- RemixCN loads no font. Its stack names Inter first and falls back to the system's, where shadcn loads Geist, so text widths differ by a few pixels, such as the page title, 81px against 86px.
- Cards, the inset and the sidebar's links take shadcn's radii. Controls drawn with `--radius-md`'s Nova step, such as Inbox, the row's title button, Target and the page buttons, have 10px corners against 8px, and the row checkboxes 8px against 4px.
- Foreground and border colors come from RemixCN's tokens. Control borders, such as the range buttons' and the selects', are darker, so they reach 3:1 contrast (WCAG 2.2 AA, `registry/lib/theme.test.ts`).
- Card and table text inherits 14px where shadcn's inherits 16px. Every visible text sets its own size, so it renders the same.

**Shared components that follow shadcn's Base UI variant (R-1191) and Nova measures (R-1228).** The block uses RemixCN's shared parts unchanged, and those follow the Base variant's Nova style where the public example is New York. So:
- sidebar buttons have 6px 8px padding against 8px, and Acme Inc. is 36px tall against 32px;
- small buttons, such as GitHub, Customize Columns and Add Section, are 28px tall with 12.8px text and 6–10px padding, against 32px, 14px and 10–12px;
- badges are 20px tall against 22px;
- the row's title button is 32px tall against 36px, so each row is 49px against 53px, and the table 40px shorter;
- the tabs list is 32px tall against 36px;
- the chart's title is medium at 22px line height against semibold at 16px;
- a control that differs is 3 or 4px lower than the reference's, apart from the row actions, 24px against 20px, and Acme Inc. ([every control, measured on 27 December 2026](../component-parity/batches/1547/README.md#dashboard-01s-controls));
- cards space their parts by 16px against 24px, as main's Card has since `ab0e87a`, and lay their footer on a muted band with a top border along the bottom edge, 79px tall against the reference's 46px without a band. So a KPI card is 173px tall against 184px, and the chart's card 370px against 392px.

The block doesn't override them, so it stays in step with RemixCN's other components.

**Accessibility.**
- Navigation items are links, since they go somewhere, where the reference uses buttons.
- The pressed range button has a 2px bar along its bottom only for readers who ask for more contrast. Since [#1498](../component-parity/toggle-group.md#nova-measures-1498), everyone else sees the reference's fill alone.
- The range group uses pressed buttons, as Base UI's Toggle Group does, where the reference's Radix group uses radios.
- Checkboxes, handles and row menus are named by their row, such as "Select Cover page", "Reorder Cover page" and "Open menu for Cover page", where the reference repeats "Select row", "Drag to reorder" and "Open menu".
- Below 64rem, Add Section keeps its name for screen readers. The reference's button has no name there, so the capture can't find it on shadcn.
- The table's scroll region takes focus with Tab, so a keyboard can scroll it (axe-core's `scrollable-region-focusable`). That adds one stop before the first row.
- Before the script runs, the table's controls are disabled, so nothing changes that hydration would undo.
- At the first or last page, focus moves from the page button that turned off to the one that leads back. In the reference, focus falls to the page's body there, on its own page and in its frame.
- A row's drawer takes focus when it opens. The reference's leaves focus on the row's button.
- The range select and the table's selects keep focus on their button while their list is open and mark the highlighted option with `aria-activedescendant`, as RemixCN's Select does (R-1191). Since [#1494](../component-parity/select.md#nova-measures-1494) they have Nova's 28px small size, and the button's focus outline hides while an option is highlighted. The reference's Radix select moves focus onto the option.
- The sidebar's sheet on a phone puts focus on its first link, Acme Inc. The reference's starts on Quick Create.

**Behavior.**
- Each range shows exactly the dates it names, through June 30, counted once: Last 7 days shows 7 dates and Last 30 days 30. The reference's filter counts back from June 30 and keeps the day it reaches too, so it shows one date more. Last 3 months shows April to June, 91 days, as before.
- The save notices show at the top center, so they never cover the table's pager. The reference's show at the bottom right, over its Previous, Next and Last buttons on a desktop window.
- A drawer save changes only the fields the drawer changed, so an unsaved edit in the row's table field stays as typed.
- Unsaved Target and Limit text stays through paging: the table keeps each field's draft in memory by row and field, apart from the saved rows, so a recreated field shows its draft, an empty one too, and paging saves nothing. Enter, or a drawer save of that field, replaces the draft with the saved value. The reference's table recreates the fields with the data's values, so the typed text is gone.
- The chart's description follows the range shown, such as "Total for the last 30 days" after picking it, and "Last 7 days" on a phone. The reference's keeps saying "Last 3 months" whatever the range.
- Rows reorder by dragging the handle, which runs on RemixCN's `drag()` mixin, or from the keyboard (Space, the arrow keys, Space or Escape) with a spoken status, without dnd-kit.
- The invented account is Alex Morgan. Every link but GitHub points at `#`.
- On its own page at 1280, the reference sometimes starts on the last 7 days, as its mobile check races its first render: its toggle group then marks Last 7 days checked while Last 3 months keeps `data-state="on"`. RemixCN started on 3 months at that width in every run of the capture. The capture brings every site to the same range before it compares them, and records where each started.
- The date labels land a day or a few apart from the reference's, and a phone's 30 days shows four labels where the reference's shows five, since the system font's labels are wider and the 32px gap counts from them. The days, values and tooltips are the same.

## Pointer and keyboard checks

The capture opens each state on both sites with the input a person would use and records what has focus and what the state reads ([summary](evidence/dashboard-01/summary.md#states)). The states marked "and frame" open in the gallery's live frame at 1280×800 too.

| Check | Input | shadcn | RemixCN after |
| --- | --- | --- | --- |
| Account menu | Pointer, on the page and in the frame | Opens with Account, Billing, Notifications, Log out | The same |
| Account menu | Enter, on the page and in the frame, and Space | Opens with focus on Account | The same |
| Account menu | Escape | Closes, focus back on the account's button | The same |
| A document's menu | Tab from Data Library to its More button, then Enter | Opens with focus on Open; Open, Share, Delete | The same; Open is a link item |
| Range buttons | Pointer, on the page and in the frame | Last 30 days and Last 7 days show 30 and 7 days, with their date labels | The same days; the labels land a day apart on 30 days, see Behavior |
| Range buttons | Arrow to Last 30 days, then Enter | Shows the last 30 days | The same |
| Range select at 768 and 390 | Pointer, and Enter, Arrow Up, Enter | Picks Last 30 days; the chart shows 30 days | The same; the description follows the range |
| Range select at 768 and 390 | Opened by pointer | Lists Last 3 months, Last 30 days, Last 7 days; focus on the chosen option | The same list; focus stays on the select's button |
| Chart tooltip | Pointer at 60% of the chart, at 3 months, 30 days and 7 days, and in the frame | May 25, Jun 18 and Jun 27, each with Mobile and Desktop | The same days and values |
| Chart | Tab from the range buttons, then Arrow Right twice | Focus on the chart; the tooltip reads Jun 25, Mobile 190, Desktop 141 | The same |
| Columns menu | Pointer, on the page and in the frame | Type, Status, Target, Limit, Reviewer | The same |
| Rows | Pointer on two checkboxes | Two rows selected | The same |
| Pager | Pointer on Next | Page 2 of 7 | The same |
| Pager | Enter on Next, then Enter on Previous, on the page and in the frame | Page 1 of 7; focus falls to the page's body | Page 1 of 7; focus moves to Next |
| A row's drawer | Pointer on Cover page, on the page and in the frame | Opens; focus stays on the row's button | Opens with focus in the drawer |
| Sidebar | Its trigger at 1280; its sheet at 768 and 390 | Collapses; the sheet opens on Quick Create | Collapses; the sheet opens on Acme Inc. |

`test/dashboard-blocks.test.e2e.ts` passes 18 tests in Chromium and Firefox. It checks:
- axe-core at 1280 and 390 in both themes;
- 320px with text at 200%;
- the sidebar by trigger and Ctrl+B;
- a document's menu and the account's menu, each opened with Enter, with focus on the first item and back on the trigger after Escape;
- the ranges by button and from the keyboard by select;
- the chart from the keyboard;
- the pager from the keyboard, where focus moves to a pager button that's still on at the first and last pages;
- selection, paging, rows per page and Columns;
- keyboard and pointer reordering;
- the drawer and inline edits with their toasts, sending nothing;
- the server's HTML without JavaScript;
- the figure fit and the GitHub link.

`test/site-blocks.test.e2e.ts` runs the block in the gallery frame. `test/shadcn.test.e2e.ts` installs every block with shadcn's CLI into fresh apps, checks that they type-check and render, and drives the installed dashboard.

## Builds

The registry builds with the block's new `@remixcn/checkbox` and `@remixcn/table` dependencies. The site builds 260 pages and files with the block in the gallery and on its own page. The capture compares those static builds, served as GitHub Pages serves them.

Jan's recording and frames aren't part of this record and stay private.

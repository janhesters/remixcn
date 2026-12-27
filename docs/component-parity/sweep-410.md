# The #410 parity sweep

**Result:** one pass over all 66 components and 27 blocks on the same build, after #232, #260 and the parity batches #235 and #241 to #256 landed on main. It found six regressions in shared styles: four came from #260's smaller Nova sizes, and two were older shared-rule bugs that the batches had logged for this sweep. It also found two icon triggers in examples that #260 shrank. This PR fixes all eight, and the after captures show each fix. Every other difference is either kept on purpose, with its reason below, or an open finding. Each open finding predates #260 and belongs to a component's own measures or its batch's port. Those measures are mostly the Vega measures that AGENTS.md's R-1228 entry keeps, so their rows stayed Pending. The move to Nova settled them: see [Since this sweep](#since-this-sweep).

## What was compared

| | Before | After |
| --- | --- | --- |
| RemixCN | main at [e41a89e9](https://github.com/janhesters/remixcn/commit/e41a89e9), its Pages build from `bun run build:site` served by `bun run preview:site` | this PR's code at [e96ad073](https://github.com/janhesters/remixcn/commit/e96ad073), built and served the same way; later commits change only these records |
| Components | `bun run parity:capture <name>` against shadcn's live Base UI docs (`/docs/components/base/<name>`): Nova, Neutral, Inter, Lucide, as #232 pinned them, uncustomized, in a fresh context | the eight components this PR changes, captured the same way |
| Blocks | `bun run parity:blocks-sweep` against shadcn's live block views (`/view/new-york-v4/<name>`), the only style shadcn serves blocks in | every block again, at [bacf3bec](https://github.com/janhesters/remixcn/commit/bacf3bec): no block uses the one later change, a Spinner in a small Button |

Captured 6 December 2026 in headless Chromium. Components were captured in light and dark at 1280×800 and 390×844, and blocks at 1280×800, 768×1024 and 390×844. Each capture records its URLs, builds and settings in its `capture.json`. The block sweep fixes both sides' clocks at 2026-10-08 12:00, the day RemixCN's previews call today (`blockToday`), so Sidebar 12's and Sidebar 15's calendars open on October 2026 with the 8th as today on both; without it shadcn's opened on the current month. Firefox ran the browser tests of every fix; WebKit runs them in CI.

## Inventories

- **Components:** 66 rows, as `inventory.json` lists shadcn's Components index and sitemap, all compared on main's build. 64 have a capture of their docs pages; [`batches/410/specs.ts`](batches/410/specs.ts) adds the specs for the 11 whose batches compared them with scripts of their own. shadcn's Base UI Typography page redirects, so each Typography example is compared with its standalone view, `/view/new-york-v4/typography-<view>`, as #256 did: 14 captures under [`evidence/sweep-410/typography/`](evidence/sweep-410/typography/). Sidebar's reference shows its demo in a frame, so it's compared as the [Sidebar 07 block](../block-parity/sweep-410.md#sidebar-07), and [#251's record](rows/251-dialog-drawer-sheet-sidebar.md#sidebar) holds the rest.
- **Blocks:** shadcn's Base blocks index at the pinned commit lists 16 Sidebar, 5 Login, 5 Signup and 1 Dashboard block, plus 3 preview blocks. The preview blocks are shadcn/create's canvases, which RemixCN ports as Create's Canvas 01 and 02 and the style sample (#263, #264, #265), so they aren't blocks here. `registry/catalog.json` lists the same 27 blocks, and all 27 ship.

## Fixed in this PR

| Screen | Before | After | Cause |
| --- | --- | --- | --- |
| Input Group's `sm` and icon buttons | `sm` 28px tall with 8px corners against 32px with 10px; `icon-xs` icons 12px against 16px | 32px with 10px corners; 16px icons | #260 made Button's `sm` and `icon-sm` Nova's smaller sizes, but shadcn's InputGroupButton keeps Button's default size. Now `sm` and `icon-sm` take Button's default and `icon` sizes, and `data-size` still names the group's size, as shadcn's does. |
| A trigger that ends a Button Group, such as Split's menu or Popover's | lost its outer corners to its popup's content, which renders after it; each example drew them back itself | keeps them through the shared rule, so the examples drop their own fix | `buttonGroupItem` counted a popup's content as a neighbor, though it shows in the top layer. Now it skips `[popover]`. |
| A full-width Input in a Button Group row | wrapped below its neighbors; each example set `width: auto` itself | shares the row, as shadcn's `flex-1` | `buttonGroupItem` grew inputs from their own width. Now it grows them from 0. |
| Alert with an action and no icon, at 390px | 492px tall, with its title one letter per line | 114px: the text keeps its width and the action moves below it, as #235 chose | The text took the grid's second column once the action moved below. Now it keeps the first. |
| Collapsible's order trigger and Table's Actions triggers | 28px with 8px corners against 32px with 10px | 32px with 10px | #260 shrank `icon-sm`, and shadcn draws these with `size="icon"`. |
| A Spinner in a small Button, such as Spinner's Button example | 14px against 16px | 16px | #260 gave `xs` and `sm` buttons Nova's 12px and 14px icons. shadcn's rule skips an icon with a `size-*` class of its own, as its Spinner's `size-4` is, so Button now skips a Spinner. |

The before and after captures, with side-by-side pairs of each changed screen, are under [`evidence/sweep-410/`](evidence/sweep-410/), one folder per changed component. `registry/ui/alert.test.browser.tsx`, `button.test.browser.tsx`, `button-group.test.browser.tsx` and `input-group.test.browser.tsx` hold a test for each shared fix; each failed on main for the reason above.

## Kept on purpose

These show up in many components' captures. Each keeps a decision that AGENTS.md records:

Since this sweep, [#1481](https://github.com/janhesters/remixcn/issues/1481) gave muted text, destructive text and control borders shadcn's default colors, and the stronger ones only to readers who ask for more contrast. [`colors.md`](colors.md) has the comparison.

- **Muted text** is rgb(110, 111, 111), against shadcn's rgb(115, 115, 115), and destructive text and borders are darker. This keeps 4.5:1 contrast for text and 3:1 for control borders in both themes (`theme.test.ts`).
- **Text** is rgb(10, 10, 10) on the docs page against shadcn's page color. The font is Inter where it's installed, since RemixCN loads no font.
- **Buttons keep 4px of block padding,** so a label that wraps at 200% text still has room. They are as tall as shadcn's at rest.
- **Full corners** are written as 9999px, and **lines** as borders where shadcn uses a ring or a background. Both paint the same.
- **Focus** draws an outline, which forced colors keeps.

## Open findings

The components marked Open below differ in their own measures, not through a regression. Most keep Vega's measures, which R-1228 left in place: 36px controls with `shadow-xs` against Nova's 32px, Field's 12px gaps, Item's padding, Menubar's bar and Navigation Menu's triggers. The others carry port differences their batch recorded. Moving them to Nova would change R-1228's accepted decision, so this PR doesn't. The PR lists them as follow-ups.

## Since this sweep

The table below is the sweep of 6 December 2026. Every open finding in it is settled, in [the shared records](README.md#outstanding-differences). Where its row would mislead today:

| Component | Now |
| --- | --- |
| Badge | Its badges are 20px tall on both sites. The padding is only written another way ([#1535](https://github.com/janhesters/remixcn/issues/1535)) |
| Card | Its inputs have shadcn's size, and its edge shadcn's painted color in light and dark ([#1536](https://github.com/janhesters/remixcn/issues/1536)) |
| Checkbox, Date Picker, Field, Label, Radio Group, Switch, Textarea | Field has Nova's gaps, and its Select example shows Select ([#1499](https://github.com/janhesters/remixcn/issues/1499)) |
| Item | Nova's padding and gap ([#1509](https://github.com/janhesters/remixcn/issues/1509)) |
| Kbd, Typography | Kbd's and inline code's corners match ([#1510](https://github.com/janhesters/remixcn/issues/1510)) |
| Table, Data Table | Measured again: rows, text, filter, buttons and footer have shadcn's sizes ([#1514](https://github.com/janhesters/remixcn/issues/1514)) |
| Navigation Menu | Its triggers have 6px by 10px of padding and stay on one row at 390 ([#1505](https://github.com/janhesters/remixcn/issues/1505)) |
| Message, Message Scroller, Trace, Attachment, Bubble, Code Block, Drawer, Marker | shadcn's page draws its Rhea style, and RemixCN Nova (row 38) |
| Every other component with an open finding | Its Vega measures are Nova's ([#1477](batches/1477/README.md), [#1478](batches/1478/README.md), [#1479](batches/1479/README.md)) |

## Components

| # | Component | Sweep result | What the sweep shows | Evidence |
| ---: | --- | --- | --- | --- |
| 1 | <a id="accordion"></a>Accordion | Open finding | Trigger gap 16px against shadcn's normal; panels 20px shorter at rest. Port difference from #235. | [summary](evidence/sweep-410/accordion/summary.md), [capture](evidence/sweep-410/accordion/capture.json), [record](accordion.md) |
| 2 | <a id="alert"></a>Alert | Fixed here | A narrow alert with an action and no icon wrapped its title one letter per line (492px tall against 80px at 390px). Fixed here. The action now moves under the text, 114px against 80px, as #235 chose. | [before](evidence/sweep-410/alert/before/summary.md), [after](evidence/sweep-410/alert/after/summary.md), [after capture](evidence/sweep-410/alert/after/capture.json), [record](alert.md) |
| 3 | <a id="alert-dialog"></a>Alert Dialog | Differs on purpose | Only Button's 4px block padding differs. | [summary](evidence/sweep-410/alert-dialog/summary.md), [capture](evidence/sweep-410/alert-dialog/capture.json), [record](alert-dialog.md) |
| 4 | <a id="aspect-ratio"></a>Aspect Ratio | Differs on purpose | No difference beyond the recorded RTL alt text. | [summary](evidence/sweep-410/aspect-ratio/summary.md), [capture](evidence/sweep-410/aspect-ratio/capture.json), [record](aspect-ratio.md) |
| 5 | <a id="attachment"></a>Attachment | Open finding | Action and attachment corners 8px and 14px against 18px; port differences from #254. | [summary](evidence/sweep-410/attachment/summary.md), [capture](evidence/sweep-410/attachment/capture.json), [record](attachment.md) |
| 6 | <a id="avatar"></a>Avatar | Differs on purpose | Full corners written as 9999px against 33554400px; both paint a circle. | [summary](evidence/sweep-410/avatar/summary.md), [capture](evidence/sweep-410/avatar/capture.json), [record](avatar.md) |
| 7 | <a id="badge"></a>Badge | Open finding | Badge padding 0 8px against 2px 8px, so badges are 4px shorter; corners 999px against 26px paint the same pill. | [summary](evidence/sweep-410/badge/summary.md), [capture](evidence/sweep-410/badge/capture.json), [record](badge.md) |
| 8 | <a id="breadcrumb"></a>Breadcrumb | Open finding | List 24px against 20px tall; the ellipsis weighs 500 against 400. Port differences from #241. | [summary](evidence/sweep-410/breadcrumb/summary.md), [capture](evidence/sweep-410/breadcrumb/capture.json), [record](breadcrumb.md) |
| 9 | <a id="bubble"></a>Bubble | Open finding | Bubble corners 14px against 22px and padding 8px against 10px; port differences from #254. | [summary](evidence/sweep-410/bubble/summary.md), [capture](evidence/sweep-410/bubble/capture.json), [record](bubble.md) |
| 10 | <a id="button"></a>Button | Fixed here | Only Button's 4px block padding differs. The Button Group example no longer needs its own corner fix, since the shared group rule keeps a popup trigger's corners. | [before](evidence/sweep-410/button/before/summary.md), [after](evidence/sweep-410/button/after/summary.md), [after capture](evidence/sweep-410/button/after/capture.json), [record](button.md) |
| 11 | <a id="button-group"></a>Button Group | Fixed here | A trigger that ended a group lost its outer corners to its popup's content, and a full-width input wrapped below its neighbors. Both fixed here in the shared rule. Inputs and selects in a group stay 36px against 32px (Vega). | [before](evidence/sweep-410/button-group/before/summary.md), [after](evidence/sweep-410/button-group/after/summary.md), [after capture](evidence/sweep-410/button-group/after/capture.json), [record](button-group.md) |
| 12 | <a id="calendar"></a>Calendar | Open finding | Day corners 8px against 10px; the Persian/Hijri/Jalali example has no counterpart. Recorded in #243. | [summary](evidence/sweep-410/calendar/summary.md), [capture](evidence/sweep-410/calendar/capture.json) |
| 13 | <a id="card"></a>Card | Differs on purpose | A 1px border where shadcn draws a ring; both paint the same line. Content 8px taller from its inputs (Vega). | [summary](evidence/sweep-410/card/summary.md), [capture](evidence/sweep-410/card/capture.json), [record](card.md) |
| 14 | <a id="carousel"></a>Carousel | Differs on purpose | The cards' border against shadcn's ring, and full corners written as 9999px. | [summary](evidence/sweep-410/carousel/summary.md), [capture](evidence/sweep-410/carousel/capture.json) |
| 15 | <a id="chart"></a>Chart | Open finding | Legend padding and gap differ, and ticks and tooltips render only on one side at rest. Recorded in #246. | [summary](evidence/sweep-410/chart/summary.md), [capture](evidence/sweep-410/chart/capture.json), [record](chart.md) |
| 16 | <a id="checkbox"></a>Checkbox | Open finding | Box corners 8px against 4px; field gap 12px against 8px and group gap 28px against 20px (Vega). | [summary](evidence/sweep-410/checkbox/summary.md), [capture](evidence/sweep-410/checkbox/capture.json), [record](checkbox.md) |
| 17 | <a id="code-block"></a>Code Block | Open finding | Corners 10px against 18px and a border against a ring. The reference page renders in another style (Rhea, Geist). | [summary](evidence/sweep-410/code-block/summary.md), [capture](evidence/sweep-410/code-block/capture.json), [record](code-block.md) |
| 18 | <a id="collapsible"></a>Collapsible | Fixed here | The order's icon trigger was 28px with 8px corners against 32px with 10px since #260's smaller icon-sm. Fixed here with Button's icon size. | [before](evidence/sweep-410/collapsible/before/summary.md), [after](evidence/sweep-410/collapsible/after/summary.md), [after capture](evidence/sweep-410/collapsible/after/capture.json), [record](collapsible.md) |
| 19 | <a id="combobox"></a>Combobox | Open finding | Input 34px against 32px inside a 36px group; borders 3:1 for contrast. | [summary](evidence/sweep-410/combobox/summary.md), [capture](evidence/sweep-410/combobox/capture.json), [record](combobox.md) |
| 20 | <a id="command"></a>Command | Open finding | Search input 30px against 20px tall; icon weight. Port differences from #249. | [summary](evidence/sweep-410/command/summary.md), [capture](evidence/sweep-410/command/capture.json), [record](command.md) |
| 21 | <a id="context-menu"></a>Context Menu | Open finding | At 390px its right-click area is 308px wide and 173px tall against 260px and 146px. | [summary](evidence/sweep-410/context-menu/summary.md), [capture](evidence/sweep-410/context-menu/capture.json), [record](context-menu.md) |
| 22 | <a id="data-table"></a>Data Table | Open finding | Filter input 36px against 32px (Vega); toolbar gap 12px against normal. | [summary](evidence/sweep-410/data-table/summary.md), [capture](evidence/sweep-410/data-table/capture.json) |
| 23 | <a id="date-picker"></a>Date Picker | Open finding | Field gap 12px against 8px and the Input example's group 36px against 32px (Vega). The Input example types `YYYY-MM-DD` and writes the day below it, as AGENTS.md's Dates rule asks, so it's 100px tall against 59px. Natural Language has no counterpart (#243). | [summary](evidence/sweep-410/date-picker/summary.md), [capture](evidence/sweep-410/date-picker/capture.json), [record](rows/243-calendar-date-picker-direction.md#date-picker) |
| 24 | <a id="dialog"></a>Dialog | Differs on purpose | Only the trigger's 4px block padding differs at rest; #251's record holds the open dialogs. | [summary](evidence/sweep-410/dialog/summary.md), [capture](evidence/sweep-410/dialog/capture.json) |
| 25 | <a id="direction"></a>Direction | Open finding | The demo card renders without shadcn's 14px corners and 16px padding at its root. Recorded in #243. | [summary](evidence/sweep-410/direction/summary.md), [capture](evidence/sweep-410/direction/capture.json) |
| 26 | <a id="drawer"></a>Drawer | Open finding | Trigger corners 10px against 18px and padding 4px 10px against 0 12px at rest; #251's record holds the open drawers. | [summary](evidence/sweep-410/drawer/summary.md), [capture](evidence/sweep-410/drawer/capture.json) |
| 27 | <a id="dropdown-menu"></a>Dropdown Menu | Differs on purpose | Only the trigger's 4px block padding differs at rest. | [summary](evidence/sweep-410/dropdown-menu/summary.md), [capture](evidence/sweep-410/dropdown-menu/capture.json), [record](dropdown-menu.md) |
| 28 | <a id="empty"></a>Empty | Open finding | Header 23px shorter: the description wraps to one line against two. Port difference from #244. | [summary](evidence/sweep-410/empty/summary.md), [capture](evidence/sweep-410/empty/capture.json), [record](empty.md) |
| 29 | <a id="field"></a>Field | Open finding | Field gap 12px against 8px, group gap 28px against 20px, set gap 24px against 16px, controls 36px against 32px (Vega). | [summary](evidence/sweep-410/field/summary.md), [capture](evidence/sweep-410/field/capture.json), [record](field.md) |
| 30 | <a id="hover-card"></a>Hover Card | Open finding | Trigger padding only at rest; content padding and gap differ when open (#252). | [summary](evidence/sweep-410/hover-card/summary.md), [capture](evidence/sweep-410/hover-card/capture.json), [record](hover-card.md) |
| 31 | <a id="input"></a>Input | Fixed here | Inputs 36px against 32px with shadow-xs (Vega). The Button Group example's input no longer needs its own width, since the shared group rule grows it as shadcn's flex-1. | [before](evidence/sweep-410/input/before/summary.md), [after](evidence/sweep-410/input/after/summary.md), [after capture](evidence/sweep-410/input/after/capture.json), [record](input.md) |
| 32 | <a id="input-group"></a>Input Group | Fixed here | Since #260, sm buttons were 28px with 8px corners against 32px with 10px, and icon-xs icons 12px against 16px. Fixed here. The group stays 36px against 32px (Vega), with 34px controls. | [before](evidence/sweep-410/input-group/before/summary.md), [after](evidence/sweep-410/input-group/after/summary.md), [after capture](evidence/sweep-410/input-group/after/capture.json), [record](input-group.md) |
| 33 | <a id="input-otp"></a>Input OTP | Open finding | Slots 36px against 32px (Vega). | [summary](evidence/sweep-410/input-otp/summary.md), [capture](evidence/sweep-410/input-otp/capture.json), [record](input-otp.md) |
| 34 | <a id="item"></a>Item | Open finding | Padding 14px 16px against 10px 12px and gap 14px against 10px (Vega). | [summary](evidence/sweep-410/item/summary.md), [capture](evidence/sweep-410/item/capture.json), [record](item.md) |
| 35 | <a id="kbd"></a>Kbd | Open finding | Kbd in an input group 6px against 5px; holder padding. | [summary](evidence/sweep-410/kbd/summary.md), [capture](evidence/sweep-410/kbd/capture.json), [record](kbd.md) |
| 36 | <a id="label"></a>Label | Open finding | The paired checkbox's corners 8px against 4px. | [summary](evidence/sweep-410/label/summary.md), [capture](evidence/sweep-410/label/capture.json), [record](label.md) |
| 37 | <a id="marker"></a>Marker | Differs on purpose | No measured difference at rest. | [summary](evidence/sweep-410/marker/summary.md), [capture](evidence/sweep-410/marker/capture.json), [record](marker.md) |
| 38 | <a id="menubar"></a>Menubar | Open finding | Bar 38px against 32px, triggers 28px against 24px, gap and padding (Vega). | [summary](evidence/sweep-410/menubar/summary.md), [capture](evidence/sweep-410/menubar/capture.json), [record](menubar.md) |
| 39 | <a id="message"></a>Message | Open finding | Bubbles 4px shorter from their padding; port difference from #254. | [summary](evidence/sweep-410/message/summary.md), [capture](evidence/sweep-410/message/capture.json), [record](message.md) |
| 40 | <a id="message-scroller"></a>Message Scroller | Open finding | Content padding 16px against 20px, button and root corners; port differences from #254. | [summary](evidence/sweep-410/message-scroller/summary.md), [capture](evidence/sweep-410/message-scroller/capture.json), [record](message-scroller.md) |
| 41 | <a id="native-select"></a>Native Select | Open finding | Select 36px against 32px (Vega). | [summary](evidence/sweep-410/native-select/summary.md), [capture](evidence/sweep-410/native-select/capture.json), [record](native-select.md) |
| 42 | <a id="navigation-menu"></a>Navigation Menu | Open finding | Triggers and links padded 8px 16px against 6px 10px (Vega), so the list wraps at 390px. | [summary](evidence/sweep-410/navigation-menu/summary.md), [capture](evidence/sweep-410/navigation-menu/capture.json), [record](navigation-menu.md) |
| 43 | <a id="pagination"></a>Pagination | Differs on purpose | Only Button's 4px block padding differs. | [summary](evidence/sweep-410/pagination/summary.md), [capture](evidence/sweep-410/pagination/capture.json), [record](pagination.md) |
| 44 | <a id="popover"></a>Popover | Open finding | Trigger padding only at rest; content padding and gap differ when open (#252). | [summary](evidence/sweep-410/popover/summary.md), [capture](evidence/sweep-410/popover/capture.json), [record](popover.md) |
| 45 | <a id="progress"></a>Progress | Differs on purpose | Full corners written as 9999px; both paint a pill. | [summary](evidence/sweep-410/progress/summary.md), [capture](evidence/sweep-410/progress/capture.json), [record](progress.md) |
| 46 | <a id="questionnaire"></a>Questionnaire | Open finding | Actions 36px against 32px; the reference page renders in another style (Rhea, Geist). | [summary](evidence/sweep-410/questionnaire/summary.md), [capture](evidence/sweep-410/questionnaire/capture.json), [record](questionnaire.md) |
| 47 | <a id="radio-group"></a>Radio Group | Open finding | Indicator 8px against 16px; field gap 12px against 8px (Vega). | [summary](evidence/sweep-410/radio-group/summary.md), [capture](evidence/sweep-410/radio-group/capture.json), [record](radio-group.md) |
| 48 | <a id="resizable"></a>Resizable | Open finding | Groups 200px against 238px tall; handle border. Recorded in #245. | [summary](evidence/sweep-410/resizable/summary.md), [capture](evidence/sweep-410/resizable/capture.json) |
| 49 | <a id="scroll-area"></a>Scroll Area | Open finding | Root border and corners and the separators differ. Recorded in #245. | [summary](evidence/sweep-410/scroll-area/summary.md), [capture](evidence/sweep-410/scroll-area/capture.json) |
| 50 | <a id="select"></a>Select | Open finding | Trigger 36px against 32px with 4px block padding (Vega). | [summary](evidence/sweep-410/select/summary.md), [capture](evidence/sweep-410/select/capture.json), [record](select.md) |
| 51 | <a id="separator"></a>Separator | Differs on purpose | A border where shadcn paints a background; both draw the same 1px line. | [summary](evidence/sweep-410/separator/summary.md), [capture](evidence/sweep-410/separator/capture.json), [record](separator.md) |
| 52 | <a id="sheet"></a>Sheet | Differs on purpose | Trigger only at rest; #251's record holds the open sheets. | [summary](evidence/sweep-410/sheet/summary.md), [capture](evidence/sweep-410/sheet/capture.json) |
| 53 | <a id="sidebar"></a>Sidebar | Differs on purpose | Compared as the Sidebar 07 block, whose RemixCN values didn't change in this PR; #251's record holds the demo's other states. | [Sidebar 07](../block-parity/sweep-410.md#sidebar-07), [record](rows/251-dialog-drawer-sheet-sidebar.md#sidebar) |
| 54 | <a id="skeleton"></a>Skeleton | Differs on purpose | A transparent border and full corners written as 9999px; both paint the same. | [summary](evidence/sweep-410/skeleton/summary.md), [capture](evidence/sweep-410/skeleton/capture.json), [record](skeleton.md) |
| 55 | <a id="slider"></a>Slider | Differs on purpose | Full corners written as 9999px; the thumb's ring is an outline for forced colors. | [summary](evidence/sweep-410/slider/summary.md), [capture](evidence/sweep-410/slider/capture.json), [record](slider.md) |
| 56 | <a id="spinner"></a>Spinner | Fixed here | In a small Button it was 14px against 16px since #260's smaller icon sizes. Fixed here; nothing else differs. | [before](evidence/sweep-410/spinner/before/summary.md), [after](evidence/sweep-410/spinner/after/summary.md), [after capture](evidence/sweep-410/spinner/after/capture.json), [record](spinner.md) |
| 57 | <a id="switch"></a>Switch | Open finding | Field gap 12px against 8px and group gap 28px against 20px (Vega). | [summary](evidence/sweep-410/switch/summary.md), [capture](evidence/sweep-410/switch/capture.json), [record](switch.md) |
| 58 | <a id="table"></a>Table | Fixed here | The Actions trigger was 28px with 8px corners against 32px with 10px since #260. Fixed here. Cell weight 400 against 500 in the footer. | [before](evidence/sweep-410/table/before/summary.md), [after](evidence/sweep-410/table/after/summary.md), [after capture](evidence/sweep-410/table/after/capture.json) |
| 59 | <a id="tabs"></a>Tabs | Differs on purpose | Panel 2px taller; nothing else differs. | [summary](evidence/sweep-410/tabs/summary.md), [capture](evidence/sweep-410/tabs/capture.json), [record](tabs.md) |
| 60 | <a id="textarea"></a>Textarea | Open finding | Field gap 12px against 8px and shadow-xs (Vega). | [summary](evidence/sweep-410/textarea/summary.md), [capture](evidence/sweep-410/textarea/capture.json), [record](textarea.md) |
| 61 | <a id="toast"></a>Toast | Differs on purpose | Only the trigger's 4px block padding differs at rest; #252's record holds the toasts. | [summary](evidence/sweep-410/toast/summary.md), [capture](evidence/sweep-410/toast/capture.json), [record](toast.md) |
| 62 | <a id="toggle"></a>Toggle | Open finding | Toggles 4px taller with 16px icons against 14px (Vega). | [summary](evidence/sweep-410/toggle/summary.md), [capture](evidence/sweep-410/toggle/capture.json), [record](toggle.md) |
| 63 | <a id="toggle-group"></a>Toggle Group | Open finding | Items 4px taller with 16px icons against 14px (Vega). | [summary](evidence/sweep-410/toggle-group/summary.md), [capture](evidence/sweep-410/toggle-group/capture.json), [record](toggle-group.md) |
| 64 | <a id="tooltip"></a>Tooltip | Differs on purpose | Only the trigger's 4px block padding differs at rest; #252's record holds the tooltips. | [summary](evidence/sweep-410/tooltip/summary.md), [capture](evidence/sweep-410/tooltip/capture.json), [record](tooltip.md) |
| 65 | <a id="trace"></a>Trace | Open finding | Icons 20px against 16px, trigger corners 8px against 10px; the reference page renders in another style. | [summary](evidence/sweep-410/trace/summary.md), [capture](evidence/sweep-410/trace/capture.json), [record](trace.md) |
| 66 | <a id="typography"></a>Typography | Open finding | Compared with each standalone view, as #256 did. Inline code's corners are 6px (`--radius-sm`) against shadcn's fixed 4px. Heights differ only where shadcn's view fills the window and wraps less; sizes, weights and margins match. | [views](evidence/sweep-410/typography/), [record](rows/256-table-data-table-typography.md#typography) |

## Blocks

Each block's record compares its states and interactions with shadcn's, after #260. This sweep checked every block again: the page in light and dark at three widths, with each data-slot's visible count, its first part's measures, and each calendar's month and today. [`../block-parity/sweep-410.md`](../block-parity/sweep-410.md) lists each window's values. No block scrolls sideways at any width, before or after, and no RemixCN value of any block changed in this PR, compared value by value between the two builds. The counts that differ come from closed menus and from New York v4's structure, which each block's record explains. Sidebar 12 and Sidebar 15 show the same month and today on both sides; RemixCN also fills its picked day, the 12th, and draws today muted, as the pinned Base block does ([Sidebar 12's record](../block-parity/sidebar-12.md)).

| Block | Page height at 1280, 768 and 390, shadcn / RemixCN | Calendars, shadcn / RemixCN | RemixCN values that changed in this PR | Records |
| --- | --- | --- | --- | --- |
| <a id="dashboard-01"></a>dashboard-01 | 1616 / 1528, 2012 / 1906, 1956 / 1850 | none | none | [dashboard-01.md](../block-parity/dashboard-01.md), [sweep](../block-parity/sweep-410.md#dashboard-01) |
| <a id="login-01"></a>login-01 | 800 / 800, 1024 / 1024, 844 / 844 | none | none | [login-01.md](../block-parity/login-01.md), [sweep](../block-parity/sweep-410.md#login-01) |
| <a id="login-02"></a>login-02 | 800 / 800, 1024 / 1024, 844 / 844 | none | none | [login-02.md](../block-parity/login-02.md), [sweep](../block-parity/sweep-410.md#login-02) |
| <a id="login-03"></a>login-03 | 800 / 800, 1024 / 1024, 844 / 844 | none | none | [login-03.md](../block-parity/login-03.md), [sweep](../block-parity/sweep-410.md#login-03) |
| <a id="login-04"></a>login-04 | 800 / 800, 1024 / 1024, 844 / 844 | none | none | [login-04.md](../block-parity/login-04.md), [sweep](../block-parity/sweep-410.md#login-04) |
| <a id="login-05"></a>login-05 | 800 / 800, 1024 / 1024, 844 / 844 | none | none | [login-05.md](../block-parity/login-05.md), [sweep](../block-parity/sweep-410.md#login-05) |
| <a id="sidebar-01"></a>sidebar-01 | 800 / 800, 1024 / 1024, 1592 / 1592 | none | none | [sidebar-01.md](../block-parity/sidebar-01.md), [sweep](../block-parity/sweep-410.md#sidebar-01) |
| <a id="sidebar-02"></a>sidebar-02 | 1616 / 1616, 1616 / 1616, 1616 / 1616 | none | none | [sidebar-02.md](../block-parity/sidebar-02.md), [sweep](../block-parity/sweep-410.md#sidebar-02) |
| <a id="sidebar-03"></a>sidebar-03 | 800 / 800, 1024 / 1024, 1592 / 1592 | none | none | [sidebar-03.md](../block-parity/sidebar-03.md), [sweep](../block-parity/sweep-410.md#sidebar-03) |
| <a id="sidebar-04"></a>sidebar-04 | 800 / 800, 1024 / 1024, 1576 / 1576 | none | none | [sidebar-04.md](../block-parity/sidebar-04.md), [sweep](../block-parity/sweep-410.md#sidebar-04) |
| <a id="sidebar-05"></a>sidebar-05 | 800 / 800, 1024 / 1024, 1592 / 1592 | none | none | [sidebar-05.md](../block-parity/sidebar-05.md), [sweep](../block-parity/sweep-410.md#sidebar-05) |
| <a id="sidebar-06"></a>sidebar-06 | 800 / 800, 1024 / 1024, 1592 / 1592 | none | none | [sidebar-06.md](../block-parity/sidebar-06.md), [sweep](../block-parity/sweep-410.md#sidebar-06) |
| <a id="sidebar-07"></a>sidebar-07 | 800 / 800, 1024 / 1024, 1576 / 1576 | none | none | [sidebar-07.md](../block-parity/sidebar-07.md), [sweep](../block-parity/sweep-410.md#sidebar-07) |
| <a id="sidebar-08"></a>sidebar-08 | 800 / 800, 1024 / 1024, 1576 / 1576 | none | none | [sidebar-08.md](../block-parity/sidebar-08.md), [sweep](../block-parity/sweep-410.md#sidebar-08) |
| <a id="sidebar-09"></a>sidebar-09 | 1613 / 1613, 1613 / 1613, 1613 / 1613 | none | none | [sidebar-09.md](../block-parity/sidebar-09.md), [sweep](../block-parity/sweep-410.md#sidebar-09) |
| <a id="sidebar-10"></a>sidebar-10 | 800 / 800, 1024 / 1024, 844 / 844 | none | none | [sidebar-10.md](../block-parity/sidebar-10.md), [sweep](../block-parity/sweep-410.md#sidebar-10) |
| <a id="sidebar-11"></a>sidebar-11 | 800 / 800, 1024 / 1024, 1592 / 1592 | none | none | [sidebar-11.md](../block-parity/sidebar-11.md), [sweep](../block-parity/sweep-410.md#sidebar-11) |
| <a id="sidebar-12"></a>sidebar-12 | 886 / 886, 1024 / 1024, 7560 / 7560 | October 2026, today 8 / October 2026, today 8 | none | [sidebar-12.md](../block-parity/sidebar-12.md), [sweep](../block-parity/sweep-410.md#sidebar-12) |
| <a id="sidebar-13"></a>sidebar-13 | 800 / 800, 1024 / 1024, 844 / 844 | none | none | [sidebar-13.md](../block-parity/sidebar-13.md), [sweep](../block-parity/sweep-410.md#sidebar-13) |
| <a id="sidebar-14"></a>sidebar-14 | 800 / 800, 1024 / 1024, 1592 / 1592 | none | none | [sidebar-14.md](../block-parity/sidebar-14.md), [sweep](../block-parity/sweep-410.md#sidebar-14) |
| <a id="sidebar-15"></a>sidebar-15 | 1000 / 1000, 1224 / 1224, 1044 / 1044 | October 2026, today 8 / October 2026, today 8 | none | [sidebar-15.md](../block-parity/sidebar-15.md), [sweep](../block-parity/sweep-410.md#sidebar-15) |
| <a id="sidebar-16"></a>sidebar-16 | 800 / 800, 1024 / 1024, 1585 / 1585 | none | none | [sidebar-16.md](../block-parity/sidebar-16.md), [sweep](../block-parity/sweep-410.md#sidebar-16) |
| <a id="signup-01"></a>signup-01 | 836 / 800, 1024 / 1024, 844 / 844 | none | none | [signup-01.md](../block-parity/signup-01.md), [sweep](../block-parity/sweep-410.md#signup-01) |
| <a id="signup-02"></a>signup-02 | 870 / 862, 1024 / 1024, 844 / 844 | none | none | [signup-02.md](../block-parity/signup-02.md), [sweep](../block-parity/sweep-410.md#signup-02) |
| <a id="signup-03"></a>signup-03 | 800 / 800, 1024 / 1024, 844 / 844 | none | none | [signup-03.md](../block-parity/signup-03.md), [sweep](../block-parity/sweep-410.md#signup-03) |
| <a id="signup-04"></a>signup-04 | 800 / 800, 1024 / 1024, 844 / 844 | none | none | [signup-04.md](../block-parity/signup-04.md), [sweep](../block-parity/sweep-410.md#signup-04) |
| <a id="signup-05"></a>signup-05 | 800 / 800, 1024 / 1024, 844 / 844 | none | none | [signup-05.md](../block-parity/signup-05.md), [sweep](../block-parity/sweep-410.md#signup-05) |

## Reproduce

```sh
bun run build:site && bun run preview:site   # serves the build at http://localhost:4441/
bun run parity:capture <component> --remixcn http://localhost:4441 --ref <commit> --out <scratch>
bun run parity:blocks-sweep --remixcn http://localhost:4441 --ref <commit> --out <scratch>
```

Both reach shadcn's live site, so no check lane runs them. The raw captures and every pair stay in scratch. This folder keeps each component's `summary.md` and `capture.json`, which holds every measured value, and for the changed components both captures and the pairs of the screens this PR changes, before and after. The summaries name the other pairs as plain text, since those screenshots stay in scratch.

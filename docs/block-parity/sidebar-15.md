# Sidebar 15

**Result: Fixed, with recorded differences.** Sidebar 15 is the two-sidebar layout: a left sidebar with teams, navigation, favorites and workspaces, and a right sidebar with the account, a month calendar and calendar lists. It now has shadcn's layout, sections, menus and interactions at 1280, 768 and 390 pixels wide, in light and dark, on its own page and in the gallery's frame. [#398](https://github.com/janhesters/remixcn/issues/398) fixes what differed in the block's own files:

- the workspaces and calendar lists were native `<details>`;
- the workspace toggle came after its add button in the focus order;
- the team menu had radio items without shadcn's shortcuts;
- Inbox showed a count shadcn doesn't;
- Acme Inc's logo was a copy of the Terminal drawing under another name;
- the left sidebar had lost its edge line.

What still differs comes from:

- the shared components' Nova style (R-1228);
- the pinned Base UI source (R-1191), where shadcn's live page shows the New York style;
- the fonts;
- RemixCN's accessibility rules.

Each is listed below with its reason.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-04 from 02:44 to 03:24 Europe/Zurich, with the same script, browser and windows for all three: shadcn, the before build and the after build. A second pass recaptured only the states whose first try had failed: the menus that opened hidden, and the before build's `<summary>` rows. That pass changed neither script's measures nor any build. After the first review, a third pass from 04:06 to 04:19, with both builds made again from the same commits, captured the keyboard states of every menu and of the drawer. It also captured every view's rest state again, on all three sides, to measure the Favorites list's own More row, and traced the gallery's focus again from inside its frame. The first passes had measured the first favorite's More button twice on shadcn, and the gallery traces had started outside RemixCN's frame and left it at once. The other states kept their first captures |
| Reference | https://ui.shadcn.com/view/new-york-v4/sidebar-15 and its gallery entry at https://ui.shadcn.com/blocks/sidebar#sidebar-15. shadcn serves its blocks only in the New York v4 style. The Base UI source at the pinned commit is [`apps/v4/registry/bases/base/blocks/sidebar-15`](https://github.com/shadcn-ui/ui/tree/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/blocks/sidebar-15), drawn in the Nova style |
| RemixCN before | `bun run build:site` at [`0a71673`](https://github.com/janhesters/remixcn/commit/0a7167351c2af2445cbed89f3fd84a8dc49050df), main when this work started, served by `bun run preview:site` |
| RemixCN after | The same, at [`737b93c`](https://github.com/janhesters/remixcn/commit/737b93cc1d913777b0850d437a2d82759d682585), whose block files this PR keeps |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1, a fresh context per view and state, device scale 1 |
| Windows | 1280×800, 768×1024 and 390×844 |
| Frame sizes | RemixCN's gallery frame measures 1186×930 inside at 1280×800, 718×817 at 768×1024 and 340×673 at 390×844. shadcn's gallery shows a static picture at the two narrow widths, so its live page was also captured at exactly those two sizes, as the view `frame` |
| Themes | `prefers-color-scheme` light and dark, which both sites follow by default |
| Motion | `prefers-reduced-motion: no-preference`, so the transitions run |

The evidence is in [`evidence/sidebar-15/`](evidence/sidebar-15/).

[`capture.json`](evidence/sidebar-15/capture.json) holds every measured value, under `sides.shadcn`, `sides.before` and `sides.after`. For each site, view, width, theme and state, it records:

- the computed styles and boxes of the block's parts;
- the rendered structure and the accessibility tree;
- the focus order;
- each menu's placement and items;
- the pointer and keyboard steps;
- the wheel scrolls, with every scroll offset;
- every animation and transition a step starts, with its property, duration and easing.

Colors there are the bytes Chromium paints. Each focus trace presses Tab until focus comes back to a stop it reached already, or leaves the gallery's frame. In the gallery, it starts on the block's first control inside the frame, Acme Inc on a wide window and the trigger below 768 pixels, and records every stop until focus leaves the frame.

[`summary.md`](evidence/sidebar-15/summary.md) lists, for each view, width and theme:

- the sidebars shown and the left content's height;
- the focus traces by the controls' names;
- each state's result and motion on both sites;
- every value that differs between shadcn and the after build.

At 768 and 390 it compares RemixCN's gallery frame with shadcn's live page at the frame's size.

## Views and states

Each image shows shadcn, RemixCN before and RemixCN after, side by side. In the gallery at 768 and 390, it shows shadcn's static picture and then its live page at the frame's measured size, 718×817 or 340×673, in the same state. The states are:

- **rest**: the page as it loads, with the first calendar list open.
- **team menu**: the team switcher's menu, opened by the pointer.
- **team keyboard**: with focus on Acme Inc, Enter opens the menu, ArrowDown moves on, and Enter picks that team. Then ArrowDown on the trigger opens the menu again, and Escape closes it. The image shows the end.
- **favorite menu**: the first favorite's More menu, opened by the pointer.
- **favorite keyboard**: Tab from the first favorite's link reaches its More button. Enter opens the menu, ArrowDown moves on, and Escape closes it.
- **workspace pointer**: Personal Life Management's pages, opened by clicking its toggle.
- **workspace keyboard**: Tab from Creative Projects' link reaches its toggle, then its add button; Enter on the toggle opens its pages.
- **scrolled**: the mouse wheel over the left sidebar's content, 240 pixels a turn, until it reaches its end, and then one turn more.
- **collapsed**: the trigger collapses the left sidebar off the canvas.
- From 1024 pixels, where the right sidebar shows:
  - **account menu**: the account menu, opened by the pointer;
  - **account keyboard**: Enter on the account opens it, ArrowDown moves on, and Escape closes it;
  - **calendars pointer**: Favorites opened by a click;
  - **calendars keyboard**: Other opened with Enter;
  - **date pick**: the 20th picked.
- On a phone, and in RemixCN's gallery frame below 768 pixels:
  - **drawer**: the drawer opened;
  - **drawer keyboard**: Enter on the trigger opens the drawer, Tab goes through it until it wraps, and Escape closes it;
  - **drawer team menu**: its team menu;
  - **drawer team keyboard**: in the drawer opened from the keyboard, Enter on Acme Inc opens the team menu, ArrowDown moves on, and Enter picks that team;
  - **drawer workspace**: a workspace opened in it;
  - **drawer scrolled**: the wheel over it to its end;
  - **drawer closed**: Escape closes it, and where focus goes then.

| View | Light | Dark |
| --- | --- | --- |
| Page, 1280×800 | [rest](evidence/sidebar-15/pairs/standalone-desktop-light-rest.webp), [team menu](evidence/sidebar-15/pairs/standalone-desktop-light-teamMenu.webp), [team keyboard](evidence/sidebar-15/pairs/standalone-desktop-light-teamKeyboard.webp), [favorite menu](evidence/sidebar-15/pairs/standalone-desktop-light-favoriteMenu.webp), [favorite keyboard](evidence/sidebar-15/pairs/standalone-desktop-light-favoriteKeyboard.webp), [workspace pointer](evidence/sidebar-15/pairs/standalone-desktop-light-workspacePointer.webp), [workspace keyboard](evidence/sidebar-15/pairs/standalone-desktop-light-workspaceKeyboard.webp), [scrolled](evidence/sidebar-15/pairs/standalone-desktop-light-scrolled.webp), [collapsed](evidence/sidebar-15/pairs/standalone-desktop-light-collapsed.webp), [account menu](evidence/sidebar-15/pairs/standalone-desktop-light-userMenu.webp), [account keyboard](evidence/sidebar-15/pairs/standalone-desktop-light-userKeyboard.webp), [calendars pointer](evidence/sidebar-15/pairs/standalone-desktop-light-calendarsPointer.webp), [calendars keyboard](evidence/sidebar-15/pairs/standalone-desktop-light-calendarsKeyboard.webp), [date pick](evidence/sidebar-15/pairs/standalone-desktop-light-datePick.webp) | [rest](evidence/sidebar-15/pairs/standalone-desktop-dark-rest.webp), [team menu](evidence/sidebar-15/pairs/standalone-desktop-dark-teamMenu.webp), [team keyboard](evidence/sidebar-15/pairs/standalone-desktop-dark-teamKeyboard.webp), [favorite menu](evidence/sidebar-15/pairs/standalone-desktop-dark-favoriteMenu.webp), [favorite keyboard](evidence/sidebar-15/pairs/standalone-desktop-dark-favoriteKeyboard.webp), [workspace pointer](evidence/sidebar-15/pairs/standalone-desktop-dark-workspacePointer.webp), [workspace keyboard](evidence/sidebar-15/pairs/standalone-desktop-dark-workspaceKeyboard.webp), [scrolled](evidence/sidebar-15/pairs/standalone-desktop-dark-scrolled.webp), [collapsed](evidence/sidebar-15/pairs/standalone-desktop-dark-collapsed.webp), [account menu](evidence/sidebar-15/pairs/standalone-desktop-dark-userMenu.webp), [account keyboard](evidence/sidebar-15/pairs/standalone-desktop-dark-userKeyboard.webp), [calendars pointer](evidence/sidebar-15/pairs/standalone-desktop-dark-calendarsPointer.webp), [calendars keyboard](evidence/sidebar-15/pairs/standalone-desktop-dark-calendarsKeyboard.webp), [date pick](evidence/sidebar-15/pairs/standalone-desktop-dark-datePick.webp) |
| Page, 768×1024 | [rest](evidence/sidebar-15/pairs/standalone-tablet-light-rest.webp), [team menu](evidence/sidebar-15/pairs/standalone-tablet-light-teamMenu.webp), [team keyboard](evidence/sidebar-15/pairs/standalone-tablet-light-teamKeyboard.webp), [favorite menu](evidence/sidebar-15/pairs/standalone-tablet-light-favoriteMenu.webp), [favorite keyboard](evidence/sidebar-15/pairs/standalone-tablet-light-favoriteKeyboard.webp), [workspace pointer](evidence/sidebar-15/pairs/standalone-tablet-light-workspacePointer.webp), [workspace keyboard](evidence/sidebar-15/pairs/standalone-tablet-light-workspaceKeyboard.webp), [scrolled](evidence/sidebar-15/pairs/standalone-tablet-light-scrolled.webp), [collapsed](evidence/sidebar-15/pairs/standalone-tablet-light-collapsed.webp) | [rest](evidence/sidebar-15/pairs/standalone-tablet-dark-rest.webp), [team menu](evidence/sidebar-15/pairs/standalone-tablet-dark-teamMenu.webp), [team keyboard](evidence/sidebar-15/pairs/standalone-tablet-dark-teamKeyboard.webp), [favorite menu](evidence/sidebar-15/pairs/standalone-tablet-dark-favoriteMenu.webp), [favorite keyboard](evidence/sidebar-15/pairs/standalone-tablet-dark-favoriteKeyboard.webp), [workspace pointer](evidence/sidebar-15/pairs/standalone-tablet-dark-workspacePointer.webp), [workspace keyboard](evidence/sidebar-15/pairs/standalone-tablet-dark-workspaceKeyboard.webp), [scrolled](evidence/sidebar-15/pairs/standalone-tablet-dark-scrolled.webp), [collapsed](evidence/sidebar-15/pairs/standalone-tablet-dark-collapsed.webp) |
| Page, 390×844 | [rest](evidence/sidebar-15/pairs/standalone-phone-light-rest.webp), [drawer](evidence/sidebar-15/pairs/standalone-phone-light-drawer.webp), [drawer keyboard](evidence/sidebar-15/pairs/standalone-phone-light-drawerKeyboard.webp), [drawer team menu](evidence/sidebar-15/pairs/standalone-phone-light-drawerTeamMenu.webp), [drawer team keyboard](evidence/sidebar-15/pairs/standalone-phone-light-drawerTeamKeyboard.webp), [drawer workspace](evidence/sidebar-15/pairs/standalone-phone-light-drawerWorkspace.webp), [drawer scrolled](evidence/sidebar-15/pairs/standalone-phone-light-drawerScrolled.webp), [drawer closed](evidence/sidebar-15/pairs/standalone-phone-light-drawerClosed.webp) | [rest](evidence/sidebar-15/pairs/standalone-phone-dark-rest.webp), [drawer](evidence/sidebar-15/pairs/standalone-phone-dark-drawer.webp), [drawer keyboard](evidence/sidebar-15/pairs/standalone-phone-dark-drawerKeyboard.webp), [drawer team menu](evidence/sidebar-15/pairs/standalone-phone-dark-drawerTeamMenu.webp), [drawer team keyboard](evidence/sidebar-15/pairs/standalone-phone-dark-drawerTeamKeyboard.webp), [drawer workspace](evidence/sidebar-15/pairs/standalone-phone-dark-drawerWorkspace.webp), [drawer scrolled](evidence/sidebar-15/pairs/standalone-phone-dark-drawerScrolled.webp), [drawer closed](evidence/sidebar-15/pairs/standalone-phone-dark-drawerClosed.webp) |
| Gallery, 1280×800 | [rest](evidence/sidebar-15/pairs/gallery-desktop-light-rest.webp), [team menu](evidence/sidebar-15/pairs/gallery-desktop-light-teamMenu.webp), [team keyboard](evidence/sidebar-15/pairs/gallery-desktop-light-teamKeyboard.webp), [favorite menu](evidence/sidebar-15/pairs/gallery-desktop-light-favoriteMenu.webp), [favorite keyboard](evidence/sidebar-15/pairs/gallery-desktop-light-favoriteKeyboard.webp), [workspace pointer](evidence/sidebar-15/pairs/gallery-desktop-light-workspacePointer.webp), [workspace keyboard](evidence/sidebar-15/pairs/gallery-desktop-light-workspaceKeyboard.webp), [scrolled](evidence/sidebar-15/pairs/gallery-desktop-light-scrolled.webp), [collapsed](evidence/sidebar-15/pairs/gallery-desktop-light-collapsed.webp), [account menu](evidence/sidebar-15/pairs/gallery-desktop-light-userMenu.webp), [account keyboard](evidence/sidebar-15/pairs/gallery-desktop-light-userKeyboard.webp), [calendars pointer](evidence/sidebar-15/pairs/gallery-desktop-light-calendarsPointer.webp), [calendars keyboard](evidence/sidebar-15/pairs/gallery-desktop-light-calendarsKeyboard.webp), [date pick](evidence/sidebar-15/pairs/gallery-desktop-light-datePick.webp) | [rest](evidence/sidebar-15/pairs/gallery-desktop-dark-rest.webp), [team menu](evidence/sidebar-15/pairs/gallery-desktop-dark-teamMenu.webp), [team keyboard](evidence/sidebar-15/pairs/gallery-desktop-dark-teamKeyboard.webp), [favorite menu](evidence/sidebar-15/pairs/gallery-desktop-dark-favoriteMenu.webp), [favorite keyboard](evidence/sidebar-15/pairs/gallery-desktop-dark-favoriteKeyboard.webp), [workspace pointer](evidence/sidebar-15/pairs/gallery-desktop-dark-workspacePointer.webp), [workspace keyboard](evidence/sidebar-15/pairs/gallery-desktop-dark-workspaceKeyboard.webp), [scrolled](evidence/sidebar-15/pairs/gallery-desktop-dark-scrolled.webp), [collapsed](evidence/sidebar-15/pairs/gallery-desktop-dark-collapsed.webp), [account menu](evidence/sidebar-15/pairs/gallery-desktop-dark-userMenu.webp), [account keyboard](evidence/sidebar-15/pairs/gallery-desktop-dark-userKeyboard.webp), [calendars pointer](evidence/sidebar-15/pairs/gallery-desktop-dark-calendarsPointer.webp), [calendars keyboard](evidence/sidebar-15/pairs/gallery-desktop-dark-calendarsKeyboard.webp), [date pick](evidence/sidebar-15/pairs/gallery-desktop-dark-datePick.webp) |
| Gallery, 768×1024 | [rest](evidence/sidebar-15/pairs/gallery-tablet-light-rest.webp), [drawer](evidence/sidebar-15/pairs/gallery-tablet-light-drawer.webp), [drawer keyboard](evidence/sidebar-15/pairs/gallery-tablet-light-drawerKeyboard.webp), [drawer team menu](evidence/sidebar-15/pairs/gallery-tablet-light-drawerTeamMenu.webp), [drawer team keyboard](evidence/sidebar-15/pairs/gallery-tablet-light-drawerTeamKeyboard.webp), [drawer workspace](evidence/sidebar-15/pairs/gallery-tablet-light-drawerWorkspace.webp), [drawer scrolled](evidence/sidebar-15/pairs/gallery-tablet-light-drawerScrolled.webp), [drawer closed](evidence/sidebar-15/pairs/gallery-tablet-light-drawerClosed.webp) | [rest](evidence/sidebar-15/pairs/gallery-tablet-dark-rest.webp), [drawer](evidence/sidebar-15/pairs/gallery-tablet-dark-drawer.webp), [drawer keyboard](evidence/sidebar-15/pairs/gallery-tablet-dark-drawerKeyboard.webp), [drawer team menu](evidence/sidebar-15/pairs/gallery-tablet-dark-drawerTeamMenu.webp), [drawer team keyboard](evidence/sidebar-15/pairs/gallery-tablet-dark-drawerTeamKeyboard.webp), [drawer workspace](evidence/sidebar-15/pairs/gallery-tablet-dark-drawerWorkspace.webp), [drawer scrolled](evidence/sidebar-15/pairs/gallery-tablet-dark-drawerScrolled.webp), [drawer closed](evidence/sidebar-15/pairs/gallery-tablet-dark-drawerClosed.webp) |
| Gallery, 390×844 | [rest](evidence/sidebar-15/pairs/gallery-phone-light-rest.webp), [drawer](evidence/sidebar-15/pairs/gallery-phone-light-drawer.webp), [drawer keyboard](evidence/sidebar-15/pairs/gallery-phone-light-drawerKeyboard.webp), [drawer team menu](evidence/sidebar-15/pairs/gallery-phone-light-drawerTeamMenu.webp), [drawer team keyboard](evidence/sidebar-15/pairs/gallery-phone-light-drawerTeamKeyboard.webp), [drawer workspace](evidence/sidebar-15/pairs/gallery-phone-light-drawerWorkspace.webp), [drawer scrolled](evidence/sidebar-15/pairs/gallery-phone-light-drawerScrolled.webp), [drawer closed](evidence/sidebar-15/pairs/gallery-phone-light-drawerClosed.webp) | [rest](evidence/sidebar-15/pairs/gallery-phone-dark-rest.webp), [drawer](evidence/sidebar-15/pairs/gallery-phone-dark-drawer.webp), [drawer keyboard](evidence/sidebar-15/pairs/gallery-phone-dark-drawerKeyboard.webp), [drawer team menu](evidence/sidebar-15/pairs/gallery-phone-dark-drawerTeamMenu.webp), [drawer team keyboard](evidence/sidebar-15/pairs/gallery-phone-dark-drawerTeamKeyboard.webp), [drawer workspace](evidence/sidebar-15/pairs/gallery-phone-dark-drawerWorkspace.webp), [drawer scrolled](evidence/sidebar-15/pairs/gallery-phone-dark-drawerScrolled.webp), [drawer closed](evidence/sidebar-15/pairs/gallery-phone-dark-drawerClosed.webp) |

Below 1024 pixels, shadcn's gallery shows a static picture of the block, not a live frame, so it has no drawer or menu there. RemixCN keeps a live frame at every width, and inside it the block opens as a drawer below 768 pixels, as it does on a phone. So those images keep shadcn's picture as the evidence of what its gallery does, and put shadcn's live page beside it at the frame's own size. There it opens the same 288px drawer, and RemixCN's frame is measured against that page.

## Which side shows at each width

| Window | shadcn | RemixCN |
| --- | --- | --- |
| 1280×800, page | Left sidebar at x 0 and right sidebar at x 1024, both 256px | The same |
| 1280×800, gallery frame (1186 wide) | Left at x 0, right at x 930 | The same |
| 768×1024, page | Left sidebar only; the right one shows from 1024px (`lg`) | Left only; the right one shows from 64rem |
| 390×844, and the 718 and 340 frames | No sidebar; the trigger opens the left one as a 288px drawer from the left. The right sidebar has no drawer | The same |

Collapsing moves only the left sidebar, off the canvas to x −256. The right one stays where it is, on both.

## Fixes

1. **Workspaces and calendar lists were native `<details>`.** shadcn opens them with Collapsible: a button with `aria-expanded` and a chevron that turns 90 degrees. RemixCN's were `<details>` with a `<summary>`. That gave them a different role, a different keyboard model, and focus on the whole row. They are now RemixCN's Collapsible, a native button with `aria-expanded`, as in Sidebar 02. The first calendar list starts open, as upstream's `defaultOpen={index === 0}` does. Compare the [workspace pointer](evidence/sidebar-15/pairs/standalone-desktop-light-workspacePointer.webp) and [calendars keyboard](evidence/sidebar-15/pairs/standalone-desktop-light-calendarsKeyboard.webp) pairs.
2. **The workspace toggle came after its add button.** shadcn's row is the link, the toggle at its start, then the add button at its end, and Tab visits them in that order. RemixCN's add button came before the toggle. Tab now goes link, toggle, add, as the [workspace keyboard](evidence/sidebar-15/pairs/standalone-desktop-light-workspaceKeyboard.webp) pairs show.
3. **The team menu had radio items.** shadcn's lists the teams as plain items with ⌘1, ⌘2 and ⌘3 at their end, under a Teams label, then Add team. RemixCN's were radio items with a check that sat where the shortcuts go. They are now plain items with the same shortcuts, and picking one still switches the team.
4. **Inbox showed a count of 10.** shadcn's block passes the count in its data but never renders it in the main navigation. The count is gone from the data. Since [#902](https://github.com/janhesters/remixcn/issues/902), `NavMain` shows a `badge` an app passes, with Sidebar's shared badge at the row's end as `NavSecondary` does, so the type's `badge` isn't silently dropped; the block's own page still passes none, as shadcn's shows none.
5. **Acme Inc's logo was a copy of the Terminal drawing.** The block's `icons.tsx` drew Terminal twice, once as `GalleryIcon`. The copy is gone, and Acme Inc uses Terminal, as the Base block names it.
6. **The left sidebar had no edge line.** The block removed the sidebar's inline border. Upstream's `border-r-0` loses to the container's own `border-r`, so shadcn shows the line. RemixCN now does too.

`test/blocks.test.e2e.ts` keeps these behaviors:

- the workspace toggle as a button between the link and the add button in the focus order;
- opening a workspace by pointer, Enter and Space, with the chevron turned;
- the three calendar lists as buttons, the first open, opened by pointer and Enter;
- no Inbox count;
- the team menu's items with their shortcuts, and switching the team.

It fails on the block's files before this change, at the workspace toggle.

## What matches

On every width and theme, after the fixes:

- **Layout.**
  - The Favorites list ends with its own More row, 239×32 at x 8, with the muted text color, on both. It sits 180px lower on RemixCN, where the names above it wrap.
  - Both sidebars are 256px wide, and the drawer 288px.
  - The team switcher opens a 256px menu at x 8, y 44.
  - The page's header carries the trigger, the separator and the breadcrumb.
  - The right sidebar's header holds the account; below it come the calendar, a full-width separator, the three calendar lists and New Calendar.
- **Sections.**
  - Each workspace starts closed and each calendar list but the first.
  - A click, Enter and Space each toggle one. The chevron turns 90 degrees while it's open, and focus stays on the toggle.
  - The same lists are open on both sites after each step, on the page, in the gallery's frame and in the drawer.
- **Menus.**
  - The team menu lists Teams, Acme Inc ⌘1, Acme Corp. ⌘2, Evil Corp. ⌘3 and Add team, and focus moves into it.
  - Each favorite's More menu opens at x 247 with Remove from Favorites, Copy Link, Open in New Tab and Delete.
  - The account menu opens beside the account and ends at the same edge, x 1029, with the account, Upgrade to Pro, Account, Billing, Notifications and Log out.
  - From the keyboard, all three menus work the same on both sites, on the page and in the gallery's frame:
    - Enter on a trigger opens its menu with focus on the first item: Acme Inc, Remove from Favorites or Upgrade to Pro.
    - ArrowDown moves focus to the next item.
    - In the team menu, Enter then picks Acme Corp., closes the menu, gives focus back to the switcher and shows Acme Corp. there. ArrowDown on the trigger opens the menu again on its first item.
    - Escape closes each menu and gives focus back to its trigger.

    The same happens whether focus reached Acme Inc by Tab, by a script or after a click and Escape, and whether ArrowDown follows Enter at once or after 400ms. A probe tried all five ways on both sites, and each picked Acme Corp.
- **Scroll.**
  - The mouse wheel over the left sidebar moves its content first, to its end. In the same turn, the rest of the wheel scrolls the page behind it, 200px, while the fixed sidebar stays: on the page and inside the gallery's frame, on both.
  - In the drawer, the content scrolls and the page behind it stays at 0, on both.
  - RemixCN's content reaches its end 164px later, everywhere, because its long names wrap: see below.
- **Collapse.** The trigger moves the left sidebar off the canvas to x −256 (`data-collapsible="offcanvas"`), and focus stays on the trigger. Both move it linearly over 200ms: the gap's width, and the sidebar's position, which shadcn animates as `left` and RemixCN as `translate`, the same path.
- **The drawer.**
  - Below 768px the trigger opens the left sidebar as a 288px drawer from the left, over a backdrop. This happens on the page and at both of the gallery frame's narrow sizes, with focus on Acme Inc.
  - The team menu and the workspaces work in it as on a wide window. From the keyboard, Enter on Acme Inc, ArrowDown and Enter pick Acme Corp. there too.
  - Enter on the trigger opens it from the keyboard, with focus on Acme Inc. Tab then goes through its 47 controls in the same order on both sites and wraps back to Acme Inc, so focus stays inside. This holds on the page and in the 718 and 340 frames.
  - Escape closes it. Where focus goes then differs: see below.
- **Icons.** Every icon is Lucide's at lucide-react 0.474.0, the version shadcn pins, and matches the Base block's drawing path for path at the same size, 12px in the logo and the calendar checks and 16px elsewhere, with stroke width 2. The icons are:
  - Terminal for Acme Inc and Evil Corp., Audio Lines for Acme Corp., and Chevron Down in the team switcher, Plus for Add team;
  - Search, Sparkles, House, Inbox, Calendar, Settings 2, Blocks, Trash 2 and Message Circle Question in the navigation;
  - Ellipsis, Star Off, Link, Arrow Up Right and Trash 2 for the favorites and their menus;
  - Chevron Right and Plus in the workspaces and the calendar lists' labels;
  - Badge Check, Credit Card, Bell, Sparkles, Log Out and Chevrons Up Down in the account;
  - Check in the calendar items, and Plus for New Calendar.

  Only the trigger's Panel Left differs, below. Lucide's ISC license is in `THIRD_PARTY_NOTICES.md`, which installs with the block through `@remixcn/licenses`, and the block's `icons.tsx` credits it in its header. The block ships no other asset: no image, font or photo.
- **Focus order.** On a wide window, the left sidebar's trace has the same stops in the same order by role on both. It goes the team switcher, Search, Ask AI, Home, Inbox, each favorite and its More button, More, each workspace's link, toggle and add button, More, Calendar, Settings, Templates, Trash and Help. It then reaches the trigger and the breadcrumb, then the right sidebar: the account, the calendar, each list and its items, and New Calendar.
  - shadcn has 58 stops at 1280 and RemixCN 61: the Base calendar's month and year selects, and its picked day. Each trace in `summary.md` lists one entry more, its last, where focus leaves the page or the frame.
  - At 768 both have 48.
  - In the gallery's 1280 frame, the trace starts on Acme Inc inside the frame and reaches the same 58 and 61 stops as on the page, in the same order. It then leaves the frame, on both.
  - On a phone, and in the gallery's 718 and 340 frames, the trigger is the block's one stop while the drawer is closed. Tab from it leaves the page or the frame, on both.
  - Only names differ: shadcn's workspace toggle and add buttons have no name, and its month buttons read Go to the Previous Month and Go to the Next Month, where RemixCN's Calendar reads Previous month and Next month.
- **Gallery frames.** At 1280, both galleries show the block live in a frame 1186 pixels wide, with both sidebars. At 768 and 390, RemixCN's frame and shadcn's live page at the frame's size draw the same drawer, menus and workspaces, as their pairs show.

## Differences that remain

[#1507](../component-parity/sidebar.md#nova-comparison) has since matched the shared Sidebar to Nova: its spacing, rail, sub-lists, search field, cursors and layout below 768px. Where a row below names one of these, that record has the current values.

[#1508](../component-parity/collapsible.md#nova-comparison) has since made the panels open and close at once, as shadcn's do, and the chevrons turn over 150ms. Section opening below still has the values of this capture.

| Difference | shadcn | RemixCN | Reason |
| --- | --- | --- | --- |
| Long names | Favorites and workspaces truncate to one line with an ellipsis; the left content is 908px tall | They wrap; the content is 1072px, so a favorite row is 52px, everything below sits lower, and the content scrolls 164px further | RemixCN's shared Sidebar Menu Button lets a label wrap rather than hide its end. A follow-up for the shared Sidebar |
| Calendar | New York's: a static month, no dropdowns, nothing picked, today highlighted, weekdays Su to Sa | The pinned Base block's: Month and Year dropdowns, the 12th picked, the preview's fixed today, 8 October 2026, weekdays Sun to Sat, and a transparent background | R-1191: the Base block sets `captionLayout="dropdown"`, picks the 12th of the month and makes the calendar `bg-transparent`. The site's previews fix `today` so the HTML and hydration agree. Sun to Sat come from RemixCN's shared Calendar |
| Calendar cells | 33px wide, 12px around the calendar | 2.1rem cells and 8px around it, so the calendar is 251px wide against 255px | The Base block's `[--cell-size:2.1rem]` and Nova's calendar padding |
| Picking a day | Nothing is picked; focus goes to the page's body | The day is picked and keeps focus | The Base calendar's `mode="single"` |
| Team logo | Command, New York's | Terminal, the Base block's | R-1191 |
| Account | A photo | The invented initials AM in a round avatar | RemixCN's blocks ship no photo, and their data is invented. The Base block's Avatar has no `rounded-lg`, so it's round |
| Account menu | As wide as its trigger, 239px; 243px tall | As wide as its trigger since [#1488](../component-parity/dropdown-menu.md#nova-comparison), 224px before; 222px tall | Nova's menu rows. Both end at the same edge |
| Menu rows | 32px tall, 8px side padding; the team menu 207px tall and a favorite's 156px | 28px, 6px; 203px and 140px | Nova's menu item (`py-1 px-1.5`), which the pinned Base block uses. R-1228 keeps Nova |
| Menu motion | Each menu fades in and grows from 95% over 150ms | It fades in over 100ms | Nova's menu (`duration-100`) is RemixCN's measure. RemixCN's popups animate only their opacity, since a transform moves the box `anchor-position.ts` measures |
| Favorite menu's name | The menu is named by its items' text | Named by its favorite, such as Project Management & Task Tracking | The block names each menu by its favorite, so a screen reader says which one it acts on |
| Calendar items | Static rows with a check box | Native check boxes in each row's label, the same box and check, which turn on and off also without JavaScript | The box looks like a control, so RemixCN makes it one a screen reader announces. Which ones start on, Personal and Work, stays upstream's |
| Toggle and add buttons | Unnamed | Named, such as Creative Projects pages and Add a page to Creative Projects, in hidden text | A screen reader names each control |
| Action buttons | 20px | 24px; the add button at x 219 instead of 223 | RemixCN's shared Sidebar Menu Action |
| Section opening | The items appear and leave at once; the chevron turns over 150ms, `cubic-bezier(0.4, 0, 0.2, 1)` | The panel's height grows and shrinks over 200ms, `cubic-bezier(0, 0, 0.2, 1)`, and the chevron turns over 100ms | RemixCN's Collapsible animates its panel, and the block turns the chevron with the motion tokens, which reduced motion sets to 0s |
| Drawer motion | The panel slides in over 500ms and out over 300ms; its backdrop fades over 150ms (New York's Sheet) | The panel slides 2.5rem and fades over 200ms both ways; its backdrop fades over 100ms and is lighter | The pinned Base Sheet in Nova, which RemixCN's Sheet keeps with its motion tokens |
| Focus after Escape closes the drawer | The page's body | The trigger | RemixCN's Sheet gives focus back to what opened it |
| Collapsed focus | Tab still reaches the hidden sidebar's controls | They're inert | RemixCN's Sidebar keeps an off-canvas sidebar out of the focus order |
| Collapsed motion of the rail | `right` and `translate` over 150ms | `translate` over 100ms | RemixCN's shared Sidebar Rail uses the fast motion token |
| Calendar list labels | Padding 0, centered text in the button | 1px from the native button, start-aligned, a pointer, the same 32px height | RemixCN's shared Sidebar Group Label on a native button |
| Right sidebar's header | 64px | 65px, so the calendar sits 1px lower | It keeps a minimum height of 4rem and adds its 1px line, so text at 200% can grow it |
| Header separator | Full height, drawn with a background | 16px, drawn with a 1px border | The pinned Base block gives it `data-vertical:h-4 data-vertical:self-auto`, and RemixCN's shared Separator draws a border |
| Sidebar trigger icon | A newer drawing of `PanelLeft` | Lucide 0.474.0's | The pinned Lucide version (R-1228) |
| Sidebar trigger | 28px, no border | 28px, a transparent 1px border | RemixCN's shared Button |
| Rows' padding | 8px | 6px 8px, the same 32px height | RemixCN's shared Sidebar Menu Button |
| Cursor | `default` over rows and toggles | `pointer` | RemixCN's shared Sidebar rows |
| Font | Geist, the font of shadcn's site | Inter, then the system's | R-1228 follows shadcn's default view, Inter. RemixCN loads no font, so text widths differ by a few pixels, such as Acme Inc at 58px against 63px, and the emoji take 14px against 17px |
| Text color | `rgb(0, 0, 0)`; white in dark | `rgb(10, 10, 10)`; `rgb(250, 250, 250)` | RemixCN's foreground token. The calendar's muted weekdays are `rgb(110, 111, 111)` against `rgb(115, 115, 115)`, for their contrast |
| Focus | A box-shadow ring | A 2px outline, 2px outside | RemixCN draws focus as an outline, which forced colors keeps |
| Without JavaScript | Not compared | The server's HTML shows the first calendar list open and the others and the workspaces closed; they open once the script runs | The `<details>` opened without scripting, but behaved unlike shadcn's buttons. Collapsible is what Sidebar 02 and 11 use |

## Follow-ups

- RemixCN's shared Sidebar Menu Button wraps a long label where shadcn's truncates it with an ellipsis. So in every block with long names, such as Sidebar 15's favorites and workspaces, the rows grow and the content scrolls further. Truncating in `registry/ui/sidebar.tsx` with the full name kept for screen readers and a tooltip would fix them all. That is Jan's call, since it hides text.
- RemixCN's shared Sidebar Trigger draws Lucide 0.474.0's Panel Left, where shadcn's site draws a newer one. This stays while R-1228 pins Lucide.

# Sidebar 10

**Result: Fixed, with recorded differences.** Sidebar 10, the notes app's sidebar with a popover of page actions, now has shadcn's layout, content and interactions at 1280, 768 and 390 pixels wide, in light and dark, on its own page and in the gallery's frame. Nine things differed in the block's own files, and [#393](https://github.com/janhesters/remixcn/issues/393) fixes them all. The biggest: the page actions' popover now opens as the page loads, as shadcn's does. What still differs comes from the shared components' Nova style (R-1228), from the pinned Base UI source (R-1191), from the fonts, or from RemixCN's accessibility rules. Each difference is listed below with its reason.

## Capture inputs

| Input | Value |
| --- | --- |
| Captured | 2026-12-04, 02:45 to 02:49 Europe/Zurich. shadcn, the before build and the after build ran side by side, with the same script, browser and windows. The before build's light 1280×800 gallery view was captured again alone at 02:48, because its first run timed out on a hover while the three captures shared the machine |
| Reference | https://ui.shadcn.com/view/new-york-v4/sidebar-10 and its gallery entry at https://ui.shadcn.com/blocks/sidebar#sidebar-10. shadcn serves its blocks only in the New York v4 style. The Base UI source at the pinned commit is [`apps/v4/registry/bases/base/blocks/sidebar-10`](https://github.com/shadcn-ui/ui/tree/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/blocks/sidebar-10), drawn in the Nova style |
| RemixCN before | `bun run build:site` at [`18f5edb`](https://github.com/janhesters/remixcn/commit/18f5edbe3953163f4a197667a1a384af79025551), main when this work started, built from its source and served as `bun run preview:site` serves it |
| RemixCN after | The same, at [`be5cdb8`](https://github.com/janhesters/remixcn/commit/be5cdb834621156151182f570f774e6a710c6c9a), whose block files this PR keeps |
| Browser | Chromium 156.0.8078.4, headless, through Playwright 1.64.1, with a fresh context per view and a device scale of 1 |
| Windows | 1280×800, 768×1024 and 390×844 |
| Frame sizes | Inside, RemixCN's gallery frame measures 1186×930 at 1280×800, 718×817 at 768×1024 and 340×673 at 390×844. shadcn's gallery shows a static picture at the two narrower widths, so its live page was also captured at exactly 718×817 and 340×673 |
| Themes | `prefers-color-scheme` light and dark. Both sites follow it by default |
| Motion | `prefers-reduced-motion: no-preference`, so the transitions run |

The evidence is in [`evidence/sidebar-10/`](evidence/sidebar-10/).

[`capture.json`](evidence/sidebar-10/capture.json) holds every measured value, under `sides.shadcn`, `sides.shadcnAtFrameSize`, `sides.before` and `sides.after`. For each site, view, width and theme, it records:

- the computed styles and boxes of the block's parts: at rest, with the popover closed, in the drawer, and with the popover, team menu and favorite menu open;
- the rendered structure, the accessibility tree and the focus order;
- the popover's state at load, after Escape, after a click and after a press outside;
- the popover's Tab order;
- the workspaces' toggles by pointer, Enter and Space;
- the wheel scrolls;
- every animation and transition that the popover, the menus, the collapse and the drawer start, with its property, duration and easing.

Colors there are the bytes Chromium paints.

[`summary.md`](evidence/sidebar-10/summary.md) lists, for each view, width and theme:

- the behavior that's the same on both sites;
- every behavior and value that differs between shadcn and the after build.

In the gallery at 768 and 390, it compares RemixCN's frame with shadcn's live page at the frame's size.

## Views and states

Each image shows shadcn, RemixCN before and RemixCN after, side by side. In the gallery at 768 and 390, it also puts shadcn's live page at the frame's size next to shadcn's static picture. The states are:

- **rest**: as the page loads, with the page actions' popover open, and on its own page focus on Customize Page.
- **closed**: after Escape closed that popover. In RemixCN after's gallery frame, where the popover opens without focus, Escape can't reach it, so its button closed it, as `popoverClosedByButton` records.
- **actions**: the popover opened again by a click on its button.
- **team menu**: the team switcher's menu.
- **favorite menu**: the first favorite's More menu, opened from its row's action.
- **workspace**: Personal Life Management opened with the pointer, showing its pages.
- **workspace keyboard**: Professional Development opened with Enter.
- **scrolled**: the wheel turned over the sidebar's content to its end.
- **collapsed**: the trigger slides the sidebar off the canvas.
- On a phone, and in RemixCN's gallery frame below 768 pixels: the **drawer**, then the same menus, workspaces and scroll inside it.

| View | Light | Dark |
| --- | --- | --- |
| Page, 1280×800 | [rest](evidence/sidebar-10/pairs/standalone-desktop-light-rest.webp), [closed](evidence/sidebar-10/pairs/standalone-desktop-light-closed.webp), [actions](evidence/sidebar-10/pairs/standalone-desktop-light-actions.webp), [team menu](evidence/sidebar-10/pairs/standalone-desktop-light-teamMenu.webp), [favorite menu](evidence/sidebar-10/pairs/standalone-desktop-light-favoriteMenu.webp), [workspace](evidence/sidebar-10/pairs/standalone-desktop-light-workspace.webp), [workspace keyboard](evidence/sidebar-10/pairs/standalone-desktop-light-workspaceKeyboard.webp), [scrolled](evidence/sidebar-10/pairs/standalone-desktop-light-scrolled.webp), [collapsed](evidence/sidebar-10/pairs/standalone-desktop-light-collapsed.webp) | [rest](evidence/sidebar-10/pairs/standalone-desktop-dark-rest.webp), [closed](evidence/sidebar-10/pairs/standalone-desktop-dark-closed.webp), [actions](evidence/sidebar-10/pairs/standalone-desktop-dark-actions.webp), [team menu](evidence/sidebar-10/pairs/standalone-desktop-dark-teamMenu.webp), [favorite menu](evidence/sidebar-10/pairs/standalone-desktop-dark-favoriteMenu.webp), [workspace](evidence/sidebar-10/pairs/standalone-desktop-dark-workspace.webp), [workspace keyboard](evidence/sidebar-10/pairs/standalone-desktop-dark-workspaceKeyboard.webp), [scrolled](evidence/sidebar-10/pairs/standalone-desktop-dark-scrolled.webp), [collapsed](evidence/sidebar-10/pairs/standalone-desktop-dark-collapsed.webp) |
| Page, 768×1024 | [rest](evidence/sidebar-10/pairs/standalone-tablet-light-rest.webp), [closed](evidence/sidebar-10/pairs/standalone-tablet-light-closed.webp), [actions](evidence/sidebar-10/pairs/standalone-tablet-light-actions.webp), [team menu](evidence/sidebar-10/pairs/standalone-tablet-light-teamMenu.webp), [favorite menu](evidence/sidebar-10/pairs/standalone-tablet-light-favoriteMenu.webp), [workspace](evidence/sidebar-10/pairs/standalone-tablet-light-workspace.webp), [workspace keyboard](evidence/sidebar-10/pairs/standalone-tablet-light-workspaceKeyboard.webp), [scrolled](evidence/sidebar-10/pairs/standalone-tablet-light-scrolled.webp), [collapsed](evidence/sidebar-10/pairs/standalone-tablet-light-collapsed.webp) | [rest](evidence/sidebar-10/pairs/standalone-tablet-dark-rest.webp), [closed](evidence/sidebar-10/pairs/standalone-tablet-dark-closed.webp), [actions](evidence/sidebar-10/pairs/standalone-tablet-dark-actions.webp), [team menu](evidence/sidebar-10/pairs/standalone-tablet-dark-teamMenu.webp), [favorite menu](evidence/sidebar-10/pairs/standalone-tablet-dark-favoriteMenu.webp), [workspace](evidence/sidebar-10/pairs/standalone-tablet-dark-workspace.webp), [workspace keyboard](evidence/sidebar-10/pairs/standalone-tablet-dark-workspaceKeyboard.webp), [scrolled](evidence/sidebar-10/pairs/standalone-tablet-dark-scrolled.webp), [collapsed](evidence/sidebar-10/pairs/standalone-tablet-dark-collapsed.webp) |
| Page, 390×844 | [rest](evidence/sidebar-10/pairs/standalone-phone-light-rest.webp), [closed](evidence/sidebar-10/pairs/standalone-phone-light-closed.webp), [actions](evidence/sidebar-10/pairs/standalone-phone-light-actions.webp), [drawer](evidence/sidebar-10/pairs/standalone-phone-light-drawer.webp), [drawer team menu](evidence/sidebar-10/pairs/standalone-phone-light-drawerTeamMenu.webp), [drawer favorite menu](evidence/sidebar-10/pairs/standalone-phone-light-drawerFavoriteMenu.webp), [drawer workspace](evidence/sidebar-10/pairs/standalone-phone-light-drawerWorkspace.webp), [drawer workspace keyboard](evidence/sidebar-10/pairs/standalone-phone-light-drawerWorkspaceKeyboard.webp), [drawer scrolled](evidence/sidebar-10/pairs/standalone-phone-light-drawerScrolled.webp) | [rest](evidence/sidebar-10/pairs/standalone-phone-dark-rest.webp), [closed](evidence/sidebar-10/pairs/standalone-phone-dark-closed.webp), [actions](evidence/sidebar-10/pairs/standalone-phone-dark-actions.webp), [drawer](evidence/sidebar-10/pairs/standalone-phone-dark-drawer.webp), [drawer team menu](evidence/sidebar-10/pairs/standalone-phone-dark-drawerTeamMenu.webp), [drawer favorite menu](evidence/sidebar-10/pairs/standalone-phone-dark-drawerFavoriteMenu.webp), [drawer workspace](evidence/sidebar-10/pairs/standalone-phone-dark-drawerWorkspace.webp), [drawer workspace keyboard](evidence/sidebar-10/pairs/standalone-phone-dark-drawerWorkspaceKeyboard.webp), [drawer scrolled](evidence/sidebar-10/pairs/standalone-phone-dark-drawerScrolled.webp) |
| Gallery, 1280×800 | [rest](evidence/sidebar-10/pairs/gallery-desktop-light-rest.webp), [closed](evidence/sidebar-10/pairs/gallery-desktop-light-closed.webp), [actions](evidence/sidebar-10/pairs/gallery-desktop-light-actions.webp), [team menu](evidence/sidebar-10/pairs/gallery-desktop-light-teamMenu.webp), [favorite menu](evidence/sidebar-10/pairs/gallery-desktop-light-favoriteMenu.webp), [workspace](evidence/sidebar-10/pairs/gallery-desktop-light-workspace.webp), [workspace keyboard](evidence/sidebar-10/pairs/gallery-desktop-light-workspaceKeyboard.webp), [scrolled](evidence/sidebar-10/pairs/gallery-desktop-light-scrolled.webp), [collapsed](evidence/sidebar-10/pairs/gallery-desktop-light-collapsed.webp) | [rest](evidence/sidebar-10/pairs/gallery-desktop-dark-rest.webp), [closed](evidence/sidebar-10/pairs/gallery-desktop-dark-closed.webp), [actions](evidence/sidebar-10/pairs/gallery-desktop-dark-actions.webp), [team menu](evidence/sidebar-10/pairs/gallery-desktop-dark-teamMenu.webp), [favorite menu](evidence/sidebar-10/pairs/gallery-desktop-dark-favoriteMenu.webp), [workspace](evidence/sidebar-10/pairs/gallery-desktop-dark-workspace.webp), [workspace keyboard](evidence/sidebar-10/pairs/gallery-desktop-dark-workspaceKeyboard.webp), [scrolled](evidence/sidebar-10/pairs/gallery-desktop-dark-scrolled.webp), [collapsed](evidence/sidebar-10/pairs/gallery-desktop-dark-collapsed.webp) |
| Gallery, 768×1024 | [rest](evidence/sidebar-10/pairs/gallery-tablet-light-rest.webp), [closed](evidence/sidebar-10/pairs/gallery-tablet-light-closed.webp), [actions](evidence/sidebar-10/pairs/gallery-tablet-light-actions.webp), [drawer](evidence/sidebar-10/pairs/gallery-tablet-light-drawer.webp), [drawer team menu](evidence/sidebar-10/pairs/gallery-tablet-light-drawerTeamMenu.webp), [drawer favorite menu](evidence/sidebar-10/pairs/gallery-tablet-light-drawerFavoriteMenu.webp), [drawer workspace](evidence/sidebar-10/pairs/gallery-tablet-light-drawerWorkspace.webp), [drawer workspace keyboard](evidence/sidebar-10/pairs/gallery-tablet-light-drawerWorkspaceKeyboard.webp), [drawer scrolled](evidence/sidebar-10/pairs/gallery-tablet-light-drawerScrolled.webp) | [rest](evidence/sidebar-10/pairs/gallery-tablet-dark-rest.webp), [closed](evidence/sidebar-10/pairs/gallery-tablet-dark-closed.webp), [actions](evidence/sidebar-10/pairs/gallery-tablet-dark-actions.webp), [drawer](evidence/sidebar-10/pairs/gallery-tablet-dark-drawer.webp), [drawer team menu](evidence/sidebar-10/pairs/gallery-tablet-dark-drawerTeamMenu.webp), [drawer favorite menu](evidence/sidebar-10/pairs/gallery-tablet-dark-drawerFavoriteMenu.webp), [drawer workspace](evidence/sidebar-10/pairs/gallery-tablet-dark-drawerWorkspace.webp), [drawer workspace keyboard](evidence/sidebar-10/pairs/gallery-tablet-dark-drawerWorkspaceKeyboard.webp), [drawer scrolled](evidence/sidebar-10/pairs/gallery-tablet-dark-drawerScrolled.webp) |
| Gallery, 390×844 | [rest](evidence/sidebar-10/pairs/gallery-phone-light-rest.webp), [closed](evidence/sidebar-10/pairs/gallery-phone-light-closed.webp), [actions](evidence/sidebar-10/pairs/gallery-phone-light-actions.webp), [drawer](evidence/sidebar-10/pairs/gallery-phone-light-drawer.webp), [drawer team menu](evidence/sidebar-10/pairs/gallery-phone-light-drawerTeamMenu.webp), [drawer favorite menu](evidence/sidebar-10/pairs/gallery-phone-light-drawerFavoriteMenu.webp), [drawer workspace](evidence/sidebar-10/pairs/gallery-phone-light-drawerWorkspace.webp), [drawer workspace keyboard](evidence/sidebar-10/pairs/gallery-phone-light-drawerWorkspaceKeyboard.webp), [drawer scrolled](evidence/sidebar-10/pairs/gallery-phone-light-drawerScrolled.webp) | [rest](evidence/sidebar-10/pairs/gallery-phone-dark-rest.webp), [closed](evidence/sidebar-10/pairs/gallery-phone-dark-closed.webp), [actions](evidence/sidebar-10/pairs/gallery-phone-dark-actions.webp), [drawer](evidence/sidebar-10/pairs/gallery-phone-dark-drawer.webp), [drawer team menu](evidence/sidebar-10/pairs/gallery-phone-dark-drawerTeamMenu.webp), [drawer favorite menu](evidence/sidebar-10/pairs/gallery-phone-dark-drawerFavoriteMenu.webp), [drawer workspace](evidence/sidebar-10/pairs/gallery-phone-dark-drawerWorkspace.webp), [drawer workspace keyboard](evidence/sidebar-10/pairs/gallery-phone-dark-drawerWorkspaceKeyboard.webp), [drawer scrolled](evidence/sidebar-10/pairs/gallery-phone-dark-drawerScrolled.webp) |

Below 1024 pixels, shadcn's gallery shows a static picture of the block, not a live frame. So it has no popover, menu or drawer there.

RemixCN keeps a live frame at every width. Inside it, the block opens as a drawer, as it does on a phone. Those images keep shadcn's picture as evidence of what its gallery does, and put shadcn's live page beside it at the frame's own size, where it opens the same 288px drawer. The summary measures RemixCN's frame against that page.

At 768×1024, the page itself is wide enough for the sidebar on both sites: shadcn's `md` breakpoint and RemixCN's 48rem are both 768 pixels.

## Fixes

1. **The page actions now open as the page loads.** shadcn's `NavActions` opens its popover on mount, so the page shows it at once with focus on Customize Page. RemixCN's opened only when pressed. It now starts open through the Popover's `defaultOpen`, at the same place (224×545 at x 1044, y 46 on a 1280 window), with focus on Customize Page. Escape closes it and gives focus back to its button, and a press reopens it. Compare the [rest pairs](evidence/sidebar-10/pairs/standalone-desktop-light-rest.webp).

   Inside a frame, such as the gallery's preview, it opens without taking focus. The gallery loads each preview as the reader nears it. So a preview that took focus as it loaded would pull the gallery to it, away from the block the reader was on or had linked to, and take their keyboard place. Once the popover closes, it takes focus each time it opens, as on its own page.
2. **The star does nothing on its own.** It was a toggle with `aria-pressed` that filled when pressed. shadcn's is a plain ghost button. RemixCN's is now a plain button, named Favorite for screen readers, for an app to wire up.
3. **Two popover icons were wrong.** Copy Link drew Copy and Show delete pages drew Trash 2. shadcn's draw Lucide's Link and Trash. Both now use those, from Lucide 0.474.0.
4. **Inbox showed a badge.** The block's data gives Inbox a badge of 10, but shadcn's `NavMain` never renders it. RemixCN's did, so its Inbox showed 10; now it doesn't.
5. **The first team's logo.** The pinned Base block draws Acme Inc and Evil Corp. with Terminal, and Acme Corp. with Audio Lines. RemixCN drew Acme Inc with Gallery Vertical End. The logo icon is now 16px, as Nova's sidebar button draws every icon (`[&_svg]:size-4`), not 12px.
6. **Favorites and workspace pages wrapped.** RemixCN's shared Sidebar lets a long label wrap onto two lines. shadcn's block cuts favorites and workspace pages short on one line. The block now does the same and keeps each name whole in the link's title and accessible name. So each favorite row is 32px tall again, and the Favorites group is 440px on both sites, not 584px.
7. **The team menu.** RemixCN listed the teams as radio items with a check at the current one. shadcn's block lists plain items, each with its ⌘1 to ⌘3 label at the end, then Add team in a group of its own after a separator. RemixCN's now has the same items, labels and groups. Choosing a team still switches the button's name and logo. The ⌘ labels are text only, as in shadcn's block, which binds no keys.
8. **The sidebar's border.** The block set `border-r-0`, but in Base the sidebar's own `group-data-[side=left]:border-r` wins, so shadcn draws a 1px border at the sidebar's edge. RemixCN's block had removed it. It now keeps the shared Sidebar's border.
9. **The page's two tiles.** shadcn's text tile is `h-full`, as tall as the page's body. That makes the 96px row above it give up some of its height: 82px at 1280×800 and 85px at 768×1024. RemixCN's tile grew into the room left over, so the row stayed 96px. It now takes the body's height too, with the same 82 and 85px row and 566 and 787px tile. Below 768px, RemixCN's shared Sidebar lays the page out in a column, so the body's height isn't definite and the percentage has nothing to resolve against. There the tile grows into the body as before, 96px and 596px at 390×844, where shadcn's are 83px and 609px.

`test/blocks/sidebar-10.ts`, which `test/blocks.test.e2e.ts` runs, and `test/site-blocks.test.e2e.ts` cover these changes:

- The popover opens at load with focus on Customize Page, Escape gives focus back to its button, and a press reopens it.
- A favorite is one 32px row with its whole name in the title.
- A workspace's page is one 28px row.
- The team menu lists Acme Inc ⌘1, Acme Corp. ⌘2, Evil Corp. ⌘3 and Add team, and switches the team.
- The page's tiles fill it at 1280 and 390 pixels.
- In the gallery, at 768 and 390 pixels, Sidebar 10's preview loads late while the reader is on Sidebar 09, opened from its link, with focus on its Code tab. That tab keeps focus, and the gallery doesn't move.

On the block's files before this change, the tests fail: the popover isn't open at load, the favorite wraps onto two lines, and the first tile stays 96px. The tile test also fails on a version that gives the tile `h-full` alone, because its tile collapses to 0px at 390.

The block-wide test that every Sidebar block hides its sidebar on a narrow window now leaves out sidebars inside a popover. Sidebar 10's actions popover is one, open from the start.

## What matches

On every width and theme, after the fixes:

- **Layout.** The sidebar is 256px wide and the drawer 288px. The team switcher is 32px tall at x 8, y 8, with its 20px logo tile. The main links (Search, Ask AI, Home and Inbox) are 32px rows from y 48, with Home marked current. The Favorites group is 440px tall with ten favorites and More, and the Workspaces group lists five workspaces and More. Calendar, Settings, Templates, Trash and Help sit at the bottom. The header is 56px tall, with the trigger at x 268, the 16px separator, and the page title on one line. Edited Oct 08, the star and the actions button sit at the end of the header, in the same 28px boxes. The two tiles are 768px wide at 1280.
- **Popover.** It opens as the page loads, 224×545 below and at the end of its button (at x 1044 on a 1280 window, x 532 at 768, x 154 at 390). It holds the same 13 actions in the same five groups, in a sidebar of its own, with the button marked expanded with the accent background. On its own page, focus goes to Customize Page. Escape closes it and gives focus back to its button. A click reopens it, and a press outside closes it.
- **Team menu.** It opens below the switcher, 256px wide at x 8, y 44. It holds the Teams label, the three teams with their ⌘ labels, and Add team after a separator. Arrow Down moves through the teams, and Enter switches to one, closes the menu and gives focus back to the switcher.
- **Favorite menu.** Hovering a favorite shows its More action, and pressing it opens the menu at the row's end, 224px wide, with Remove from Favorites, Copy Link, Open in New Tab and Delete, in three groups. Escape closes it and gives focus back to the action.
- **Workspaces.** A workspace's toggle shows its chevron on hover and opens its two pages. Enter and Space toggle it from the keyboard, the chevron turns while it's open, and the same workspaces are open on both sites after each step.
- **Scroll.** The wheel over the sidebar's content scrolls it to its end, and the page behind it stays where it was.
- **Collapse.** The trigger moves the sidebar off the canvas to x −256 (`data-collapsible="offcanvas"`), the page takes the whole width, and Ctrl+B brings it back. Both sites move it linearly over 200ms.
- **The drawer.** Below 768px, the trigger opens the sidebar as a 288px drawer from the left, over a backdrop, with focus on the team switcher. That holds on the page and at the gallery frame's sizes. Tab then reaches the main links, each favorite and its action, each workspace, More and the bottom links, and wraps back round. It makes 48 stops in the same order on both, with focus kept inside.
- **Focus order.** On a wide window, the whole page's trace makes 51 stops in the same order on both: the team switcher, the main links, each favorite and its More action, More, each workspace with its toggle and add button, More, the bottom links, the trigger, the star and the actions button. Then it leaves the page. On a phone, the trigger, the star and the actions button are the page's three stops while the drawer is closed.
- **Icons.** Every icon is Lucide's at lucide-react 0.474.0, the version shadcn pins, and matches the Base block's choice for each place. Lucide's ISC license is in `THIRD_PARTY_NOTICES.md`, which installs with the block through `@remixcn/licenses`, and `icons.tsx` credits it in its header. The block ships no other asset. The emoji are text.
- **Gallery frames.** At 1280, both galleries show the block live in a 1186×930 frame. At 768 and 390, RemixCN's frame and shadcn's live page at the frame's size draw the same popover, drawer and menus, as their pairs show.

## Differences that remain

[#1507](../component-parity/sidebar.md#nova-comparison) has since matched the shared Sidebar to Nova: its spacing, rail, sub-lists, search field, cursors and layout below 768px. Where a row below names one of these, that record has the current values.

| Difference | shadcn | RemixCN | Reason |
| --- | --- | --- | --- |
| Team logo icon | 12px, at x 18 | 16px, at x 16 | Nova's sidebar button sizes every icon 16px (`[&_svg]:size-4`). The New York page draws 12px. Sidebar 15's comparison ([#424](https://github.com/janhesters/remixcn/issues/424)) chose the same |
| Team logos | Command, Audio Waveform, Command | Terminal, Audio Lines, Terminal | The pinned Base block's Lucide names. The New York page draws older icons |
| Space between groups | 8px, so Workspaces starts at y 644 and the content scrolls 908px | None; Workspaces starts at y 636 and the content scrolls 892px | Nova's `cn-sidebar-content` sets `gap-0`. R-1228 |
| Menu rows | 32px tall with 6px 8px padding; the favorite menu is 156px tall | 28px, 4px 6px; 140px | Nova's menu item, which the pinned Base block uses. R-1228 keeps Nova |
| Team menu label | 28px | 24px; the menu is 203px tall where shadcn's is 207px | Nova's menu label |
| Menu separators | A 1px background | A 1px top border, the same color | RemixCN's Dropdown Menu draws its separator as a border, which forced colors keeps |
| Row actions and workspace toggles | 20px | 24px, 4px further in | RemixCN's shared Sidebar Menu Action keeps a 24px pointer target (WCAG 2.2 target size) |
| Favorite action while its menu is open | No background | The muted background | Base's `aria-expanded:bg-muted`, which RemixCN's shared action keeps |
| Workspace Tab order | The toggle, then the add button | The add button, then the toggle | RemixCN's workspaces are native `<details>`, so their summary, the toggle, comes after the add button in the row. Both are named: "Add a page to Professional Development" and "Professional Development pages" |
| Action names | The row actions and the star have no name | More for each favorite, Add a page to each workspace, the workspace pages' toggle, Favorite and Page actions | Each control has a name screen readers can announce |
| Tab past the popover's last action | Wraps to Customize Page | Leaves the popover, which stays open | RemixCN's shared Popover doesn't keep focus inside it. A follow-up for the shared Popover |
| Focus as the gallery's preview loads | The frame takes focus, on Customize Page | The gallery keeps focus, and the popover shows open | A frame that took focus as it loaded would pull the gallery to it, away from where the reader is, as the review of #475 showed |
| Focus after a press outside the popover | The page's body | The actions button | RemixCN's Popover gives focus back to what opened it |
| Focus after Escape closes the drawer | The page's body | The trigger | RemixCN's Sheet gives focus back to what opened it |
| Team menu in the drawer | Two presses of Arrow Down left focus on Acme Inc, so Enter kept it | Two presses focused Acme Corp., and Enter switched to it | On a wide window, both sites reach Acme Corp. after two presses. Inside its sheet, shadcn's menu doesn't move on the first press |
| Drawer | A `div` with role `dialog`, a backdrop of black at 50% | A native modal `<dialog>`, black at 10% | RemixCN's Sheet is a native dialog, and Nova's overlay is `bg-black/10` |
| Drawer and popover motion | The drawer slides over 500ms in and 300ms out; the popover fades and grows over 150ms | The drawer slides and fades over 200ms; the popover fades over 100ms | The pinned Base Sheet and Nova's `duration-100`, as Sidebar 02's comparison records. RemixCN's popups animate only their opacity |
| Rows' padding | 8px | 6px 8px, the same height | RemixCN's shared Sidebar Menu Button |
| Emoji | 17px wide | 14px | The fonts: on the capture machine, shadcn's font stack reaches Noto Color Emoji and RemixCN's reaches another emoji font. The emoji are the same text |
| Font | Geist, the font of shadcn's site | Inter, then the system's | R-1228 follows shadcn's default view, Inter. RemixCN loads no font, so text widths differ by a few pixels |
| Text color | `rgb(0, 0, 0)`; white in dark | `rgb(10, 10, 10)`; `rgb(250, 250, 250)` | RemixCN's foreground token |
| Focus | A 2px box-shadow ring | A 2px outline, 2px outside | RemixCN draws focus as an outline, which forced colors keeps |
| Cursor | `default` over buttons | `pointer` | RemixCN's shared Sidebar rows and Button |
| Collapse motion | The container moves by `left` | By `translate`, the same path and timing | RemixCN's shared Sidebar |
| Scrollbar | `auto` | `thin` | RemixCN's shared Sidebar Content |
| Tiles below 768px | 83px and 609px at 390×844 | 96px and 596px | RemixCN's shared Sidebar lays the page out in a column there, so the text tile can't take the body's height; see fix 9 |

`summary.md` lists one more apparent difference that isn't one: a label and a shortcut "present" in RemixCN's favorite menu. With no match in the open menu, the parts map measured the closed team menu's label and shortcut. The favorite menu's items are the same on both, as listed under `favoriteMenu`.

## Follow-ups

- Sidebar 13's preview also takes focus as it loads, on its settings dialog's Close button, while the reader is on another block of the gallery. The gallery test for Sidebar 10 keeps that preview out, so the follow-up can fix it on its own. The gallery's frame has since started Sidebar 13 closed, and `test/site-blocks.test.e2e.ts` checks that the reader keeps focus while it loads.

- RemixCN's shared Popover lets Tab leave a non-modal popover that stays open. shadcn's wraps focus inside it. A change in `registry/ui/popover.tsx` would bring every block and example with a popover in line.
- RemixCN's shared Sidebar lays the page out in a column below 768px, so a block's `h-full` tile there can't take the body's height. A change in `registry/ui/sidebar.tsx` would match shadcn's page in every block with such a tile. Fixed in [#1507](../component-parity/sidebar.md#nova-comparison).

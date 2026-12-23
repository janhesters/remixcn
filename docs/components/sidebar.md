# Sidebar

An app's column of navigation beside the page. On a wide screen it expands and collapses, off the screen or to icons whose labels show in tooltips. Below 48rem the same parts open in a Sheet. A button, a click on its edge and Ctrl+B or ⌘B toggle it. Its links are native links, so navigation works before any script runs.

- Source: `registry/ui/sidebar.tsx`, the `Sidebar` component, and `registry/lib/sidebar-mixins.tsx`, its Context and role mixins, which `sidebar.tsx` exports again. They need `registry/ui/dialog.tsx`, `input.tsx`, `sheet.tsx` and `tooltip.tsx`, and `registry/lib/focus-scope.ts`, `separator-mixins.ts`, `skeleton-mixin.ts`, `state.ts`, `styles.ts`, `use-mobile.ts` and `theme.css`. Add Button for the trigger's look.
- Examples: `registry/examples/sidebar-example.tsx`. Run them with `bun run sidebar-examples`: `/` shows each in a frame, and `/demo`, `/docs`, `/icons`, `/floating`, `/inset`, `/controlled` and `/settings` each on a page of its own.
- Upstream: shadcn/ui [`sidebar.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/sidebar.tsx), [`use-mobile.ts`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/hooks/use-mobile.ts), its [example](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/examples/sidebar-example.tsx) and [docs](https://ui.shadcn.com/docs/components/base/sidebar), and the Sidebar classes in `style-nova.css`. [The parity record](../component-parity/sidebar.md) compares it with shadcn's page.

## Usage

```tsx
import { clientEntry } from 'remix/component'
import type { Handle } from 'remix/component'

import { button } from '#remixcn/ui/button.tsx'
import { Sidebar, sidebar } from '#remixcn/ui/sidebar.tsx'
import { tooltip } from '#remixcn/ui/tooltip.tsx'

export const AppLayout = clientEntry(import.meta.url, function AppLayout(handle: Handle<{ path: string }>) {
  return () => (
    <sidebar.Context>
      <div mix={sidebar.wrapper()}>
        <Sidebar collapsible="icon">
          <div mix={sidebar.content()}>
            <div mix={sidebar.group()}>
              <div mix={sidebar.groupLabel()}>Billing</div>
              <ul mix={sidebar.menu()}>
                <li mix={sidebar.menuItem()}>
                  <sidebar.TooltipContext>
                    <a
                      href="/invoices"
                      data-rmx-prefetch="intent"
                      mix={[
                        sidebar.menuButton({ isActive: handle.props.path === '/invoices' }),
                        tooltip.trigger({ describe: false }),
                      ]}
                    >
                      <ReceiptIcon />
                      <span>Invoices</span>
                    </a>
                    <tooltip.Portal>
                      <div mix={sidebar.tooltip()}>Invoices</div>
                    </tooltip.Portal>
                  </sidebar.TooltipContext>
                </li>
              </ul>
            </div>
          </div>
          <button mix={sidebar.rail()} />
        </Sidebar>
        <main mix={sidebar.inset()}>
          <header>
            <button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger()]} />
          </header>
          …
        </main>
      </div>
    </sidebar.Context>
  )
})
```

You render every element but Sidebar's own, and give each its role through `mix`. The parts run in the browser inside your client entry, like `button()`: they take your mixins and live children, which a client entry's props can't carry. Give the entry serializable props, such as the current path.

## How it runs

- **On the server**, Sidebar renders the wide layout with the state you pass. The server doesn't know the viewport.
- **In the browser**, the Context asks `matchMedia('(width < 48rem)')`. Below it, Sidebar renders its parts in a modal Sheet on the sidebar's side, closed until the trigger opens it, and the page takes the whole width. From 40rem, the rail sits on the sheet's inner edge. The wide and narrow states are separate: opening the sheet leaves `open` alone, and leaving the narrow layout closes the sheet.
- **Before it runs, and without scripting**, the links stay reachable. Without scripting the sidebar shows expanded, with a narrow screen showing it above the page, as it shows a sidebar that never collapses, and the trigger and rail hide, since nothing could run them. With scripting, a sidebar that would hide its links, on a narrow screen or collapsed off the screen, shows them the same way when its script still hasn't run two seconds later.
- **The wide state is remembered**, as in shadcn, in the `sidebar_state` cookie: `true` or `false`, at `path=/`, for seven days (`max-age=604800`). The Context writes it when a wide change takes effect: at once for a sidebar that keeps its own state, and for a controlled one when your `open` renders the state it was asked for in the render that answers the request, so set it in the `onSidebarChange()` listener itself. A controlled `open` never restores from the cookie, so start your state from `readSidebarCookie()`. A canceled or ignored request saves nothing, and neither does a value you render later, such as after a fetch or a confirmation: it changes the sidebar, but the cookie keeps the state saved before. A change of `open` the page makes itself, the first render and the narrow sheet write nothing. When the Context starts in the browser, a valid cookie takes the place of `defaultOpen`, before the first layout that runs, so a static page restores it without a request; a controlled `open` stays as you pass it. A missing, expired or other value keeps `defaultOpen`, and a browser that blocks cookies keeps the state for the page. A server that renders each request reads the cookie with `readSidebarCookie()` and passes it as `defaultOpen`, so the page starts in that state; without scripting the sidebar still shows expanded, since nothing could open it.

## API

### `sidebar.Context`

Holds the state and shares it with the parts inside. It renders nothing.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` | | Whether the sidebar is expanded on a wide screen, for a sidebar you control |
| `defaultOpen` | `boolean` | `true` | Whether it starts expanded |
| `openMobile` | `boolean` | | Whether the sheet is open on a narrow screen, for a sheet you control |
| `defaultOpenMobile` | `boolean` | `false` | Whether the sheet starts open |
| `keyboardShortcut` | `string \| false` | `'b'` | The key that toggles it with Ctrl or Cmd, or `false` for none |

### `sidebar.wrapper()`

Lays out Sidebar and the page beside it, on your element around both, inside the Context. It sets three custom properties: `--sidebar-width` (16rem), `--sidebar-width-icon` (3rem) and `--sidebar-width-mobile` (18rem, the sheet's width). Change them with `style={{ '--sidebar-width': '20rem' }}` on it or a rule in `@layer app`. It carries `data-slot="sidebar-wrapper"` and `data-portal-container`, so the sheet and the collapsed labels' tooltips render at its end through Remix's `Portal`, where these properties, the theme around it and its shortcut still reach them. The change events are dispatched on it.

**The shortcut.** Ctrl+B or ⌘B, without Shift or Alt, toggles the sheet on a narrow screen and the sidebar on a wide one, and keeps the browser's own Ctrl+B from running. The Context listens on its wrapper and on the document while it runs, and stops once it unmounts. The nearest sidebar around focus owns the press, also when it has no shortcut or another key, so a nested sidebar's press never reaches the one around it; outside every sidebar, the first one on the page takes it. A text field, a select, an editable element and an input method that composes keep the press, and so does a modal dialog outside the sidebar. `keyboardShortcut={false}` turns it off, and then a press inside that sidebar does nothing.

### `onSidebarChange()`, `onSidebarMobileChange()`

`SidebarChangeEvent` (`remixcn:sidebar-change`) runs before the sidebar expands or collapses on a wide screen, and `SidebarMobileChangeEvent` (`remixcn:sidebar-mobile-change`) before the sheet opens or closes. Listen on the wrapper or around it, such as `mix={[sidebar.wrapper(), onSidebarChange((event) => …)]}`. `event.open` is the next state, `event.cause` the event that asked for it, if any, and `event.preventDefault()` keeps the current state. Both bubble, so compare `event.target` with your wrapper when another sidebar sits inside.

`event.reason` is `'trigger-press'`, `'rail-press'`, `'keyboard-shortcut'`, `'link-press'`, `'viewport-change'`, `'none'` for a call of your own, or one of Dialog's reasons for the sheet, such as `'escape-key'` and `'outside-press'`.

### `getSidebarContext(handle)`

The state of the nearest Context, in place of shadcn's `useSidebar()` hook. Read it during render, as parts you build on the sidebar do; the Context renders its children again when it changes. It throws outside a Context.

| Field | Type | What it is |
| --- | --- | --- |
| `state` | `'expanded' \| 'collapsed'` | The wide layout's state |
| `open`, `setOpen(open, request?)` | | The wide state, and a way to change it. Returns `false` when a listener canceled |
| `openMobile`, `setOpenMobile(open, request?)` | | The sheet's state, and a way to change it |
| `isMobile` | `boolean` | Whether the viewport is narrower than 48rem. `false` until it runs |
| `toggleSidebar(request?)` | | Toggles the sheet on a narrow screen, the sidebar on a wide one |
| `running` | `boolean` | Whether the Context runs in the browser yet |

`request` takes a `reason` and the `event`, which reach the change event as `reason` and `cause`.

### `Sidebar`

The one component: it renders several elements, and picks them by the viewport.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `side` | `'left' \| 'right'` | `'left'` | The edge it sits on. Physical, as for Sheet: `'right'` stays right in right-to-left text, and the sheet opens from that side |
| `variant` | `'sidebar' \| 'floating' \| 'inset'` | `'sidebar'` | A column with a border, a panel with a border, rounded corners and a shadow, or a column beside an inset page |
| `collapsible` | `'offcanvas' \| 'icon' \| 'none'` | `'offcanvas'` | Collapses off the screen, to a column of icons, or not at all |

On a wide screen it renders `<div data-slot="sidebar">` with `data-state`, `data-collapsible` (the kind while collapsed, else empty), `data-variant`, `data-side`, and `data-pending` until it runs, around a gap that keeps its room in the page and a fixed container with the parts. Your props and `mix` reach the container, which `aria-controls` names. Its order in the wrapper follows its side and the text direction, so a right sidebar sits on the right wherever it comes in the markup. Collapsed off the screen, the parts are `inert` and hide once they slid out. `collapsible="none"` renders a plain column, which doesn't collapse or turn into a sheet: use it inside a page, such as for settings.

On a narrow screen it renders a modal Sheet named "Sidebar" with `data-mobile="true"`, without a close button. Your props, except `role`, and `mix` reach the sheet as they reach the wide container, so `aria-label` names it and your handlers keep running. Escape, a press outside, the rail and the trigger close it. Its parts scroll inside it, and the rail stays put beside them. Focus moves to its first control and returns to the trigger. A press on a link in it that navigates this tab closes it, because Remix's runtime navigates in place and the sheet would stay over the new page; cancel it in `onSidebarMobileChange()` to keep it open.

### The roles

Each role writes `data-sidebar` with its name, such as `data-sidebar="menu-button"`, and `data-slot="sidebar-menu-button"` unless a mixin before it in the list named the slot: `[button(), sidebar.trigger()]` keeps `data-slot="button"`. Find a role by `data-sidebar`. Only the wrapper and the inset, which shadcn gives no `data-sidebar`, have the slot alone. Attributes you write win over a role's.

| Role | Goes on | What it does |
| --- | --- | --- |
| `sidebar.trigger()` | A `<button>`, with `button()`'s look | Toggles the sidebar |
| `sidebar.rail()` | A `<button>` directly in Sidebar | A strip on the edge that toggles it with a click |
| `sidebar.inset()` | `<main>` | The page. Beside the inset variant on a wide screen it sits in a rounded panel with a margin |
| `sidebar.header()`, `sidebar.footer()` | `<div>` | A padded column at the top and one at the bottom, which stay put |
| `sidebar.content()` | `<div>` | The part between them that scrolls |
| `sidebar.separator(options?)` | `<hr>` | `separator()` in the sidebar's border color |
| `sidebar.input()` | `<input>` | `input()`'s look on the page's background, or on its own tint in the dark theme. Give it a label, such as `aria-label` |
| `sidebar.group()`, `sidebar.groupContent()` | `<div>` | A section and its content |
| `sidebar.groupLabel()` | `<div>`, or the `<button>` or `<summary>` that opens the group | The section's label, which fades out while collapsed to icons and keeps one row's height, so the icons sit right under the header |
| `sidebar.groupAction()` | `<button>` or `<a>` | An action at the label's end. It hides while collapsed to icons |
| `sidebar.menu()`, `sidebar.menuItem()` | `<ul>`, `<li>` | The menu and its items |
| `sidebar.menuButton(options?)` | `<a>`, `<button>` or `<summary>` | A row |
| `sidebar.tooltip(options?)` | `<div>` in a `tooltip.Portal` | A row's label while collapsed to icons |
| `sidebar.menuAction(options?)` | `<button>` or `<a>` after the row | An action at the row's end |
| `sidebar.menuBadge()` | `<div>` after the row | A count or short status at the row's end |
| `sidebar.menuSkeleton()`, `sidebar.menuSkeletonIcon()`, `sidebar.menuSkeletonText()` | `<div>`s | A placeholder row, and its icon's and label's places |
| `sidebar.menuSub()`, `sidebar.menuSubItem()` | `<ul>`, `<li>` | A nested menu with a line at its start. It hides while collapsed to icons |
| `sidebar.menuSubButton(options?)` | `<a>` | A row of it |

The trigger, the rail, rows and actions write `type="button"` on a `<button>`, so none submits a form by accident.

**`sidebar.trigger()`.** Left empty, the button draws a panel icon on the sidebar's side and is named "Toggle Sidebar". An `aria-label` or `aria-labelledby` of yours names it instead: write one when you put text in it, or the name hides that text. Once it runs, it has `aria-expanded` for the current layout, `aria-controls`, and `aria-haspopup="dialog"` on a narrow screen. A click listener before it in the list can cancel the toggle with `preventDefault()`. It hides without scripting.

**`sidebar.rail()`.** It's `tabindex="-1"` and named "Toggle Sidebar". Sidebar finds it among its direct children and renders it outside the parts that go inert, so it stays usable at the screen's edge while the sidebar is off it. In a narrow screen's sheet it sits on the inner edge and closes the sheet. It's 1rem wide, from 7px past the edge to 9px inside it. It hides without scripting and below 40rem, where the backdrop beside the sheet is the closer target. Beside a sheet that scrolls with a visible scrollbar, it covers most of that scrollbar, as it does on a wide screen; the wheel, touch and the keyboard scroll it.

**`sidebar.content()`.** When a control in it takes keyboard focus near the edge of its scroll area, the content scrolls so the whole focus ring shows. The browser alone brings in only the control's box, and Firefox can leave the control partly hidden.

**`sidebar.menuButton()`.** Put an icon and the label, in a `<span>`, inside.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `isActive` | `boolean` | `false` | Marks the current row with `data-active`, and a link with `aria-current="page"` unless you set your own |
| `variant` | `'default' \| 'outline'` | `'default'` | A plain row, or one with an outline |
| `size` | `'default' \| 'sm' \| 'lg'` | `'default'` | 2rem, 1.75rem or 3rem tall, at least |

The label wraps instead of being cut short, so a narrow screen or large text never hides it. Collapsed to icons, the row, a large one too, is a 2rem square that clips its label, which stays its accessible name.

**`sidebar.TooltipContext` and `sidebar.tooltip()`.** A `tooltip.Context` that opens only while the sidebar is collapsed to icons on a wide screen, and `tooltip.content()` on the side away from the sidebar's edge. Stack `tooltip.trigger({ describe: false })` on the row: the tooltip repeats the row's name, so it's hidden from assistive technology and doesn't describe the row a second time. `sidebar.tooltip()` takes `tooltip.content()`'s options.

**`sidebar.menuAction()`.** 24px, beside the row and never inside it. `showOnHover` hides it until its row is hovered or has focus, on a wide screen whose primary pointer can hover, as `(hover: hover)` reports it; elsewhere it shows. A laptop with a trackpad and a touchscreen usually counts as hovering; a tablet with a mouse attached counts either way, depending on which pointer its browser treats as primary. The action and the badge hide while collapsed to icons. The row makes room for them, also when a disclosure's element, such as a native `<details>`, wraps the row and its action. Name the action, such as with visually hidden text.

**`sidebar.menuSkeleton()`.** Hidden from assistive technology. Its label's width follows its place in the menu, or `--skeleton-width`. Mark the menu `aria-busy="true"` and say what loads in text.

**`sidebar.menuSubButton()`.** Takes `size` (`'md'` or `'sm'`) and `isActive`, as a row does.

### `use-mobile.ts`

shadcn's `useIsMobile()` hook as plain functions: `isMobile(view?)` asks once, and `watchMobile(onChange, signal, view?)` calls `onChange` each time the viewport crosses the breakpoint until `signal` aborts, and returns where it starts. `MOBILE_BREAKPOINT` is `'48rem'` and `mobileQuery` is `'(width < 48rem)'`, the query the sidebar's CSS uses too, so scripts and styles agree, also when the browser's text size changes.

## Composition

- **Navigation.** A row is your own `<a href>`; mark the page on screen with `isActive` from your route. The links work without JavaScript, and Remix's runtime navigates them in place. `data-rmx-prefetch="intent"` on one lets it fetch the page when its row is hovered, focused or pressed; add it only where a GET has no side effect.
- **Stacked roles.** A popover or menu that opens from a row stacks its trigger on the row's button, such as `mix={[sidebar.menuButton(), menu.trigger()]}`, as the docs example's version switcher does, never a button inside a row. Actions sit beside the row. The rail is out of the tab order, so each control has one tab stop.
- **Collapsible groups and submenus.** shadcn wraps them in Collapsible. RemixCN's collapsible works the same way, with `<button mix={[sidebar.menuButton(), collapsible.trigger()]}>` or `sidebar.groupLabel()`. A native `<details>` does too, and opens without JavaScript: give its `<summary>` the same mixins. A collapsible's trigger opens and closes only once the client entry around it runs: Sidebar 11's folders show as the server rendered them until its `Page` runs. The icons example shows one with a tooltip while collapsed to icons.
- **Two sidebars.** Nest a second Context and wrapper in the first one's inset; each wrapper takes the shortcut for its own sidebar.
- **Remembering the state.** The Context writes shadcn's `sidebar_state` cookie itself (#435). In a request-rendered app, pass `readSidebarCookie(request.headers.get('Cookie')) ?? true` to your client entry and on to `defaultOpen`, as the Usage section of the docs page shows. Several sidebars on one site share the cookie, as in shadcn.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `SidebarProvider` with `defaultOpen`, `open`, `onOpenChange` | `sidebar.Context`, `sidebar.wrapper()` on your element, and `onSidebarChange()` | The event has the reason and can be canceled |
| Provider's `openMobile` state | `openMobile`, `defaultOpenMobile`, `onSidebarMobileChange()` | The sheet's state is yours to control too, and separate from `open` |
| `SIDEBAR_COOKIE_NAME`, `SIDEBAR_COOKIE_MAX_AGE`, the cookie write in `setOpen` | `sidebarCookieName`, `sidebarCookieMaxAge`, the write in the Context, `readSidebarCookie()` | The same name, values, path and lifetime (#435). It writes once a change takes effect, so not for a canceled or uncommitted controlled request, and reads the cookie when it starts in the browser, as shadcn leaves to the app's server. A blocked cookie leaves toggling as it was |
| `SIDEBAR_WIDTH`, `SIDEBAR_WIDTH_MOBILE`, `SIDEBAR_WIDTH_ICON` | `--sidebar-width`, `--sidebar-width-mobile`, `--sidebar-width-icon` on the wrapper | shadcn's docs name `--sidebar-width-mobile`; its source never reads it. Here the sheet does |
| `SIDEBAR_KEYBOARD_SHORTCUT` and the `window` keydown listener | `keyboardShortcut` | Scoped to the nearest sidebar, ignores text fields, input methods, Shift and Alt, and turns off with `false` |
| `useSidebar()` | `getSidebarContext(handle)` | Plus `running` |
| `useIsMobile()` | `isMobile()` and `watchMobile()` in `use-mobile.ts` | In rem, matching the CSS |
| `Sidebar` with `side`, `variant`, `collapsible`, `dir` | Same | `dir` passes to the sheet. The order follows the side, so a left or right sidebar works in either direction |
| Mobile `Sheet` with a hidden header and no close button | Same, `sheet.content()` on a native `<dialog>` in `dialog.Context` | The rail sits on the inner edge on both sides; shadcn's sits there on the right, and on the screen's edge on the left. A link that navigates in place closes it (`'link-press'`); leaving the narrow layout closes it (`'viewport-change'`) |
| `hidden md:block` until hydration | The wide layout on the server, the narrow one once it runs | Without scripting, or two seconds after a script that doesn't run, the links show above the page or expanded |
| Off-canvas container with `left`/`right` | `translate` | The parts go `inert` and hide once they slid out; focus inside moves to the trigger |
| `SidebarTrigger` | `sidebar.trigger()` on your button, with `button()` | Adds `aria-expanded`, `aria-controls` and, on a narrow screen, `aria-haspopup`; keeps the ghost look while expanded; draws its icon in CSS, also in forced colors. Hides without scripting |
| `SidebarRail` | `sidebar.rail()` on your button | Rendered outside the inert parts and outside the part of the sheet that scrolls; hides without scripting |
| `SidebarInset`, `SidebarInput`, `SidebarHeader`, `SidebarFooter`, `SidebarSeparator`, `SidebarContent`, `SidebarGroup`, `SidebarGroupContent`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuSub`, `SidebarMenuSubItem`, `SidebarMenuBadge` | The role of the same name, such as `sidebar.menuItem()` | On the elements you render |
| `SidebarContent`'s hidden scrollbar | A thin scrollbar | So a long menu shows that it scrolls. Collapsed to icons it still scrolls up and down |
| `SidebarGroupLabel`, `SidebarGroupAction`, `SidebarMenuAction`, `SidebarMenuSubButton` with `render` | The role on the element you'd render | |
| `SidebarMenuButton` with `render`, `isActive`, `variant`, `size` | `sidebar.menuButton()` with `isActive`, `variant` and `size` on your link or button | Labels wrap instead of truncating; links get `aria-current="page"` |
| `SidebarMenuButton`'s `tooltip` | `sidebar.TooltipContext`, `tooltip.trigger()` stacked on the row, and `sidebar.tooltip()` | Shows only collapsed to icons on a wide screen, on the side away from the sidebar, without describing the row twice |
| `SidebarMenuAction` 20px | 24px | WCAG 2.5.8: it sits over its row's link. `showOnHover` applies only where the primary pointer can hover |
| `SidebarMenuSkeleton` with `showIcon` and a random width | `sidebar.menuSkeleton()` around your own places for the icon and the label, with a width from its place in the menu, or `--skeleton-width` | The server and the browser draw the same |
| Classes in `style-nova.css` | Same measures and colors: rows and sections touch, and only a link shows the hand | Edges are borders, so forced colors keep them; the current row draws an outline there |
| Docs: the demo | `SidebarDemo` | The team switcher is a Dropdown Menu whose radio items say which team is picked, with shadcn's ⌘1 to ⌘3, which no key backs on either site. The sidebar collapses to icons |
| Example | `SidebarDocs` | The version switcher is a Popover of links; the search is a native form |
| Docs: SidebarHeader, SidebarFooter, SidebarGroup, collapsible group, SidebarMenuAction, SidebarMenuSub, SidebarMenuBadge, SidebarMenuSkeleton, controlled, RTL | `SidebarIcons`, `SidebarSettings`, `SidebarControlled`, `SidebarRtl`, the fixture's `?dir=rtl` | The example uses a native `<details>`; RemixCN's Collapsible works too |
| — | `SidebarFloatingRight`, `SidebarInsetLayout` | The floating and inset variants |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit:

- The server HTML has the links, the current page's `aria-current="page"`, no `inert`, and a rail out of the tab order; every part has its native element and slot, and actions are buttons beside their rows.
- Without JavaScript at 320px, the links show above the page and navigate, the trigger hides, and nothing scrolls sideways; a sidebar collapsed off the screen shows expanded; with a script that never loads, a narrow screen shows the links after two seconds.
- The trigger, the rail and Ctrl+B or ⌘B toggle it, with `aria-expanded` and `aria-controls`; a canceled change keeps the state; a controlled sidebar follows its prop, also when it changes without a press.
- The shortcut skips text fields, an editable element, an input method that composes, Shift and Alt; it takes another key or none and follows a change; the sidebar around focus owns it, also a nested one without a shortcut or with another key, and outside every sidebar the first one takes it; it stops once the Context unmounts, as does the viewport listener.
- Collapsed off the screen, Tab skips its links and focus inside moves to the trigger; collapsed to icons, focus stays on a row and moves from an action that hides to its row.
- Collapsed to icons, each label shows in a tooltip on hover and keyboard focus, also for rows added later, without `aria-describedby`; expanded, none opens.
- Tab to the last link of a sheet whose content scrolls shows that link's whole focus ring (Sidebar 08's Feedback at 390 by 673, `test/blocks/sidebar-08.ts`).
- On a narrow screen the sheet is modal, keeps Tab inside, and Escape returns focus to the trigger; the wide and narrow states stay apart; a link that navigates in place closes it, a modified click doesn't; resizing moves between the column and the sheet with focus on the trigger, and leaves nothing inert.
- At 718px, a press 4px outside a left or right sheet's inner edge and 1px and 8px inside it closes it, and from 10px in the rows take theirs; at 390px the rail stays out. Two rows leave no gap a press could miss.
- Each role works on a plain element: what it writes on the server, the caller's own attributes and listeners, a click it doesn't take after `preventDefault()`, changed options, and nothing left once it's removed.
- A link with `data-rmx-prefetch="intent"` fetches its page on hover and stays a link.
- Rows added and removed keep their tooltips and focus; the current page follows `isActive`; several Contexts on a page run on their own; nothing is written to storage.
- The wide state lasts across reloads in the `sidebar_state` cookie at `path=/` for seven days, after a collapse and after an expand, with the visible sidebar and the trigger's `aria-expanded` in step, also on a block that renders the Context without props, as an installed app does; a missing or invalid cookie keeps `defaultOpen`, a blocked one keeps toggling for the page; a canceled change, a controlled request its caller ignores, a change the page makes itself, the first render and the narrow sheet write nothing, and a controlled `open` beats the cookie; the sheet closes on a reload and leaves the saved wide state; without scripting the links stay reachable at 1280px and 320px with a collapsed state saved.
- Each example reflows at 320px, also with text at 200%; axe-core finds no WCAG 2.2 A or AA violation in each example in both themes, collapsed to icons with a tooltip, as a sheet, and before the scripts run; the current row draws an outline and focus a 2px ring in forced colors; transitions stop for reduced motion.

Not checked, so not claimed:

- Screen readers weren't tested.
- Safari itself, Windows forced colors and touch input weren't tested.
- This isn't an accessibility certification.

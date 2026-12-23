# Navigation Menu

A site's main links in a `<nav>` landmark: a list of links and of buttons that each show a panel of more links. It is no ARIA menu: the links stay links in the tab order, and each panel is a disclosure its button controls. Resting the pointer on a button opens its panel, and once one is open the pointer opens the others at once. A click opens or closes a panel; Enter, Space and Arrow Down open it and move to its first link.

- Source: `registry/ui/navigation-menu.tsx`. Needs `registry/lib/theme.css`, `styles.ts`, `state.ts`, `composite.ts`, `layer.ts`, `focus-scope.ts`, `anchor-position.ts`, `hover-intent.ts`, `portal.tsx` and `top-layer.ts`.
- Examples: `registry/examples/navigation-menu-example.tsx`. Run them with `bun run menu-examples`.
- Upstream: shadcn/ui [`navigation-menu.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/navigation-menu.tsx), its [docs](https://ui.shadcn.com/docs/components/base/navigation-menu), and [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu.md).

## Usage

```tsx
import { navMenu } from '#remixcn/ui/navigation-menu.tsx'

<navMenu.Context>
  <nav aria-label="Main" mix={navMenu.root()}>
    <ul mix={navMenu.list()}>
      <li>
        <a href="/reports" mix={navMenu.trigger({ value: 'reports' })}>Reports</a>
        <navMenu.Portal>
          <div mix={navMenu.content({ value: 'reports' })}>
            <a href="/reports/revenue" mix={navMenu.link({ active: true })}>Revenue</a>
            <a href="/reports/tax" mix={navMenu.link()}>Tax</a>
          </div>
        </navMenu.Portal>
      </li>
      <li>
        <a href="/settings" mix={[navMenu.link(), navMenu.triggerStyle()]}>Settings</a>
      </li>
    </ul>
    <div mix={navMenu.viewport()} />
  </nav>
</navMenu.Context>
```

You render every element: the `<nav>`, its `<ul>` and `<li>`s, each button and its panel, the links, and the shared surface. Each takes the role of `navMenu` that fits it, and a button and its panel share a `value`. Put it in a component you mark with `clientEntry(...)`, as the examples do. Rendered outside any client entry, its links, its section links and its buttons' native panels still work.

## API

### `navMenu.Context`

Holds the open item, which the menu's parts share, and the settings they read. It renders no element.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string \| null` | | The open item's value, or `null`, for a menu you control. Update it from `NavigationMenuValueChangeEvent` |
| `defaultValue` | `string \| null` | `null` | The item whose panel starts open |
| `delay` | `number` | `50` | Milliseconds the pointer rests on a button before its panel opens |
| `closeDelay` | `number` | `50` | Milliseconds before a panel closes once the pointer has left |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | The direction the list runs |
| `side` | as Dropdown Menu's | `'bottom'`, `'inline-end'` when vertical | The side of its button a panel shows on |
| `sideOffset` | `number` | `8` | The gap between a panel and its button |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | How a panel aligns with its button |
| `alignOffset` | `number` | `0` | A shift away from the aligned edge |

### `navMenu.root()`

Makes the `<nav>` you render the menu's root, with its layout. Give it an `aria-label` when the page has more than one; a panel in the body takes its name from it. It renders `data-orientation`, and `data-open` while a panel is open.

### `navMenu.list()`

Makes the `<ul>` you render the list. Its items are plain `<li>`s. The arrow keys move between the list's buttons and links and stop at its ends, Home and End go to the ends, mirrored in right-to-left text; Tab still reaches each of them. The list wraps on a narrow screen.

### `navMenu.trigger()`

`navMenu.trigger({ value })` makes the element you render the button that shows the panel of the same `value`, with a chevron, drawn in its `::after`, that turns while its panel is open. It renders an `id`, or keeps your own, `aria-controls`, `aria-expanded` once the menu runs, `data-value`, and `data-popup-open` while open. It never opens on focus alone. A click opens or closes the panel with focus kept on it. Enter, Space and Arrow Down (the arrow toward the panel when vertical) open it and move focus to its first link; back on the button, Enter and Space close it. A disabled button opens nothing, also on hover, and so does one a disabled `<fieldset>` disables before or during the hover delay.

- **A `<button>`** gets `type="button"`, and until the menu runs, `popovertarget`, so the browser opens its panel natively.
- **An `<a href>`** is a link to the section's page until the menu runs, so a reader without JavaScript, or before it runs, goes there. Once it runs, it's a button: `role="button"`, Space presses it once, as the key comes up, and a click shows the panel and stays on the page. A click that opens a new tab or window, such as with Ctrl or the middle button, still follows it.

### `navMenu.content()`

`navMenu.content({ value })` makes the element you render the panel of the item with that `value`, usually a `<div>` in a native popover, below its button. It stays in the document while closed, hidden, so its links are in the server HTML. Inside it, the arrow keys go around the links, and Shift+Tab from the first link goes back to its button. Tab from the last link moves on to whatever can take focus after its button, such as the next button or link; the panel closes once focus leaves the menu. It renders `data-open` or `data-closed`, and once the menu switched from one open panel to another, `data-activation-direction` (`'left'` or `'right'`), for an animation that follows; the panel that goes has it too. Its look is a rule of its own, so a `css()` you mix in after it wins.

### `navMenu.Portal`

Moves the panel it holds to the end of the page once the script runs, as Base UI's `Portal` does, and keeps Tab moving from the button into the panel. See Where it renders below. Leave it out to keep the panel in its item.

### `navMenu.viewport()`

Makes the `<div>` you render inside the `<nav>` the surface the open panel shows on, which every panel of the menu shares, as shadcn's positioner, popup and viewport are. It draws the background, radius, and the shadow with its hairline ring itself, sits below the open panel's button with the Context's `side`, `sideOffset`, `align` and `alignOffset`, takes the panel's size, and on a switch to another panel glides to it. Style it with a `mix` after it or from `@layer app`.

- Leave it out and each panel draws its own surface, as shadcn's `viewport={false}` does.
- It's decoration only: `aria-hidden`, it takes no presses, and without JavaScript it never shows, so a natively opened panel keeps its own surface.
- While it runs, each panel renders `data-viewport` and draws no surface of its own.
- Adding or removing it while a panel is open keeps a surface under it: the shared one shows below the open panel, with focus kept in it, or the panel draws its own again.
- It renders `data-open` while a panel is open, `data-activation-direction` like the panel, and `data-instant` while it takes the first panel's size at once.

### `navMenu.link()`

`navMenu.link({ active, closeOnClick })` makes the `<a>` you render a link of the menu. `active` marks the page you're on with `aria-current="page"` and `data-active`. `closeOnClick` (`false`, as in Base UI) closes the open panel when the link is followed, as in an app that navigates without loading a page.

### `navMenu.triggerStyle()`

The buttons' look for a link beside them: `<a href="/docs" mix={[navMenu.link(), navMenu.triggerStyle()]}>`.

### `navMenu.indicator()`

`navMenu.indicator({ value })` makes the element you render a small arrow, hidden from assistive technology, below the open panel's button. With a `value`, it shows while that item's panel is open; without one, it follows whichever button has its panel open, and stays under it when the list reflows, such as when the button wraps onto the next row on a narrow screen or with larger text. The list is a `<ul>`, which holds only items, so place it in an item or after the list, never in the list itself.

### `NavigationMenuValueChangeEvent` and `onNavigationMenuValueChange()`

Dispatched on the `<nav>` before a panel opens or the open one closes, with `value` (`null` when every panel closes), `reason` and `cause`. Cancelable, and it bubbles. `reason` is `'trigger-press'`, `'trigger-hover'`, `'outside-press'`, `'list-navigation'`, `'focus-out'`, `'escape-key'`, `'link-press'` or `'trigger-removed'`. `onNavigationMenuValueChange(listener)` is its mixin.

### Also exported

The types `NavigationMenuContextProps`, `NavigationMenuTriggerOptions`, `NavigationMenuContentOptions`, `NavigationMenuLinkOptions`, `NavigationMenuIndicatorOptions` and `NavigationMenuValueChangeReason`.

## Composition

- **Without JavaScript.** Every link works, and a button that's a link goes to its section's page. Until the menu runs, a `<button>` opens its panel natively with `popovertarget`, in the middle of the screen; Escape or a press elsewhere closes it. A panel opened that way before the script ran stays open, now below its button.
- **Closing.** Escape closes the open panel, with focus back on its button when focus was in the panel. A press elsewhere closes it too, and so does focus once it leaves the menu: while it moves between the list and the open panel, the panel stays, as Base UI's does. In a list that wrapped onto a second row, a panel closes as focus moves to a button or link it covers, so focus never hides under it. A press on another button switches to its panel.
- **Pointer.** A panel stays open while the pointer crosses the gap to it. A click on a button whose panel the pointer opened keeps it open until the next click. Touch doesn't hover: a tap on a button opens its panel, and a tap on a link follows it.
- **Where it renders.** Once its client entry runs, each panel in a `navMenu.Portal` renders through Remix's `Portal` at the end of the body, or of the dialog, popover or form around the menu, or an element marked with `data-portal-container`. The list, its links and buttons, and the shared surface stay in place, and Tab still moves from a button into its open panel and through its links, as if the panel sat in its item: Shift+Tab from the first link goes back to the button, and Tab from the last link moves on to whatever can take focus after the button, such as the next button or link. A panel in the body is a navigation landmark, as Base UI's Popup is a `<nav>`, named after its button and the menu, so its links stay in a landmark of their own: in a menu named Billing, Getting started's panel is Getting started in Billing, and in a menu without a name, Getting started. Its `aria-labelledby` points at the button by the id it renders, your own `id` too, or at the elements the button's own `aria-labelledby` names that exist, in their order, then at a hidden `in` and the menu's `aria-label`, or at the elements its `aria-labelledby` names, since a name never follows a second reference. When none of the button's references exist, it points at the button, so the button's `aria-label` or text names it. While its panel is open, it follows those references as they appear in or leave the button's document or shadow root, so the panel's name keeps the button's; once the panel closes, it watches nothing and takes them again as it opens. The `in` is English: give the panel its own `aria-label` or `aria-labelledby` for another wording or language, which it keeps; an empty or blank one counts as none, so the panel keeps the name it makes. A panel keeps the `dir`, `lang` and `data-theme` of its item. Server HTML stays in place, and so does a panel the browser opened or focused before the script runs. Without `navMenu.Portal`, the panels render in their items.
- **Placement.** Each panel sits below its own button, in the top layer, so a box that clips its overflow doesn't clip it. It's never wider than the window, and scrolls what doesn't fit.
- **Shared surface.** Once the menu runs, the open panel shows on the `navMenu.viewport()` surface, which enters the top layer just before it. On a switch, the surface glides from one button to the next and takes the next panel's size, over 350ms by default (seven thirds of `--duration-fast`), while the panel it replaces fades out, `inert`, and the next fades in, as shadcn's do; with reduced motion it changes at once. The menu opens as shadcn's does: the panel and the surface fade and grow from 90% out of their button together, over 350ms by default. When it closes, they fade and shrink back together in 150ms where they were, `inert` meanwhile, with `top-layer.ts`, and a panel opened during that takes the surface back at its own size. Each panel stays its own popover above the surface and lays out at its own size from the start, so its text never wraps anew on the way. While the surface moves, both panels move with it and show only over it, as Base UI's viewport clips them: a taller panel shows its lower part as the surface grows to it. Without the shared surface, the panel a switch replaces goes at once.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `NavigationMenu` on Base UI's `NavigationMenu.Root` | `navMenu.Context`, and `navMenu.root()` on your `<nav>` | `value`, `defaultValue`, `delay`, `closeDelay`, `orientation` on the Context |
| Root `onValueChange` | `NavigationMenuValueChangeEvent` on the `<nav>`, with `onNavigationMenuValueChange()` | Cancelable, bubbles |
| Root `actionsRef`, `onOpenChangeComplete` | Not ported | `top-layer.ts` ends the exit on its own, so nothing waits for it |
| A nested Root, rendered as a `<div>` in a panel | Not ported | shadcn's examples don't nest menus; a panel holds links |
| shadcn's `align` on `NavigationMenu` for the positioner | `side`, `sideOffset`, `align`, `alignOffset` on `navMenu.Context` | The positioner's props move to the Context |
| shadcn's `NavigationMenuPositioner`, Base UI's `Portal`, `Positioner`, `Popup` and `Viewport` | `navMenu.viewport()` on a `<div>` you render in the `<nav>`, a popover that draws the surface itself; `navMenu.Portal` around each panel | Leave the viewport out for shadcn's `viewport={false}`. One surface below the open panel takes its size and moves and resizes on a switch. Each panel renders through `portal.tsx`, not into the surface, and stays its own popover above it, carried along and clipped to the surface while it moves, as the viewport does. `data-activation-direction` is there for an animation of your own |
| `Backdrop`, `Arrow` | Not ported | shadcn doesn't render them |
| `NavigationMenuList`, `NavigationMenuItem` | `navMenu.list()` on your `<ul>`, and plain `<li>`s | An item's `value` is a string the button and panel share |
| `NavigationMenuTrigger` with its chevron | `navMenu.trigger({ value })` on your `<button>` or `<a href>` | The chevron is drawn in `::after`; `data-popup-open`, `aria-expanded`. Base UI's `nativeButton={false}` becomes a link to the section's page, which works before the script runs |
| `NavigationMenuContent` | `navMenu.content({ value })` on your `<div>` | Always mounted, so `keepMounted` is always on; `data-starting-style` and `data-ending-style` aren't ported. In the body, it's a navigation landmark named after its button and the menu, such as Reports in Billing, where Base UI's Popup repeats the menu's name, unless it has an `aria-label` or `aria-labelledby` of its own |
| `NavigationMenuLink` with `active`, `closeOnClick` | `navMenu.link({ active, closeOnClick })` on your `<a>` | `render` with a router's link becomes the router's own link handling: Remix follows a plain `<a>` |
| `navigationMenuTriggerStyle()` from `cva` | `navMenu.triggerStyle()` | |
| `NavigationMenuIndicator` on `NavigationMenu.Icon` | `navMenu.indicator({ value })` on your element | Placed inside an item with its `value`, or beside the list without one, where it follows the open button |
| Classes in `style-nova.css` | Same measures and colors | `ring-1` is part of the surface's shadow, with a `CanvasText` outline in forced colors; a focused button or link keeps an outline; the list wraps on a narrow screen; in forced colors an open button and the current page are underlined |
| Docs: the demo | `NavigationMenuDemo` | |
| Docs: RTL | `NavigationMenuRtl` | |
| Example: Basic | `NavigationMenuBasic` | |
| Home and End do nothing in the list | They go to the list's ends | One key reaches the last item |
| A click on a button whose panel the pointer opened closes it | It keeps the panel the pointer opened until the next click | A reader who aims and clicks doesn't close what the hover just opened |
| — | `NavigationMenuWithIndicator`, `NavigationMenuVertical`, `NavigationMenuSectionLinks` | The indicator, Base UI's vertical orientation, and buttons that are links to their sections' pages |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The root is a `nav` landmark with a list; an open panel in the body is a `navigation` landmark named after its button and the menu, such as Getting started in Billing, or its button alone in a menu without a name, and keeps a name you give it; links are plain links with no menu roles; the current page has `aria-current="page"`; each button has `aria-controls` and `aria-expanded`, in the server HTML too.
- Focus alone opens nothing; Enter, Space and Arrow Down open a panel and move to its first link; the arrows go around its links; Escape returns focus to its button.
- The arrows, Home and End move between the list's buttons and links and stop at its ends, mirrored in right-to-left text.
- The pointer opens a panel after the delay, switches at once to the next button, and a press-opened panel stays when the pointer leaves.
- A panel stays open while focus moves along the menu; focus leaving the menu, or moving to a button the panel covers, a press elsewhere and Escape close it; a controlled menu follows its owner and a canceled change keeps the panel as it is.
- Without JavaScript, the links work, a button that's a link goes to its section's page, and a `<button>` opens its panel natively; a panel opened that way before the script ran stays open after hydration, below its button; a tap follows a link on touch.
- axe-core finds no WCAG 2.2 A or AA violation with a panel open, in both themes.

Not checked, so not claimed:

- Screen readers weren't tested. This isn't an accessibility certification.

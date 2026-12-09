# Navigation Menu

A site's main links in a `<nav>` landmark: a list of links and of buttons that each show a panel of more links. It is no ARIA menu: the links stay links in the tab order, and each panel is a disclosure its button controls. Resting the pointer on a button opens its panel, and once one is open the pointer opens the others at once. A click or Enter opens or closes a panel, and Arrow Down moves into it.

- Source: `registry/ui/navigation-menu.tsx`. Needs `registry/lib/theme.css`, `styles.ts`, `icons.tsx`, `composite.ts`, `layer.ts`, `focus-scope.ts`, `anchor-position.ts`, `hover-intent.ts`, `portal.tsx` and `top-layer.ts`.
- Examples: `registry/examples/navigation-menu-example.tsx`. Run them with `bun run menu-examples`.
- Upstream: shadcn/ui [`navigation-menu.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/navigation-menu.tsx), its [docs](https://ui.shadcn.com/docs/components/base/navigation-menu), and [Base UI Navigation Menu](https://base-ui.com/react/components/navigation-menu.md).

## Usage

```tsx
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '#remixcn/ui/navigation-menu.tsx'

<NavigationMenu aria-label="Main">
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Reports</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/reports/revenue" active>Revenue</NavigationMenuLink>
        <NavigationMenuLink href="/reports/tax">Tax</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
    <NavigationMenuItem>
      <NavigationMenuLink href="/settings" mix={navigationMenuTriggerStyle()}>
        Settings
      </NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
```

Put it in a component you mark with `clientEntry(...)`, as the examples do. Rendered outside any client entry, its links and its buttons' native panels still work.

## API

### `NavigationMenu`

A native `<nav>`. Give it an `aria-label` when the page has more than one. It takes every `nav` prop, `mix`, and:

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
| `viewport` | `boolean` | `true` | Whether it renders a `NavigationMenuPositioner` after its children, the surface every panel shares. Turn it off to place and style your own, or to give each panel its own surface |

It renders `data-orientation`, and `data-open` while a panel is open.

### `NavigationMenuList` and `NavigationMenuItem`

A `<ul>` and its `<li>`s. The arrow keys move between the list's buttons and links, Home and End to the ends, mirrored in right-to-left text; Tab still reaches each of them. An item takes a `value` (a unique id by default) for a menu you control.

### `NavigationMenuTrigger`

A native `<button type="button">` with a chevron that turns while its panel is open. It renders `aria-expanded` once the menu runs, `aria-controls`, and `data-popup-open` while open. It never opens on focus alone. Enter, Space and a click open or close the panel with focus kept on the button; Arrow Down (the arrow toward the panel when vertical) opens it and moves focus to its first link. A disabled button opens nothing, also on hover, and so does one a disabled `<fieldset>` disables before or during the hover delay.

### `NavigationMenuContent`

The panel: a `<div>` in a native popover, below its button. It stays in the document while closed, hidden, so its links are in the server HTML. Inside it, the arrow keys move between the links, and Shift+Tab from the first link goes back to its button. Tab from the last link closes the panel and moves on to whatever can take focus after its button, such as the next button or link. It renders `data-open` or `data-closed`, and `data-activation-direction` (`'left'` or `'right'`) when another panel was open before it, for an animation that follows.

### `NavigationMenuPositioner`

The surface the open panel shows on, which every panel of the menu shares, as shadcn's positioner, popup and viewport are. It's a `<div>` in a native popover, with a `<div data-slot="navigation-menu-popup">` inside that draws the border, background, radius and shadow. It sits below the open panel's button with the root's `side`, `sideOffset`, `align` and `alignOffset`, takes the panel's size, and on a switch to another panel resizes and moves to it. It takes every `div` prop but `popover` and `children`, and `mix`; style the surface through `[data-slot="navigation-menu-popup"]` from `@layer app`, or with a `mix` on the positioner.

- `NavigationMenu` renders one after its children. With `viewport={false}`, render your own inside the `NavigationMenu`, or none: then each panel draws its own surface, as shadcn's `viewport={false}` does.
- It's decoration only: `aria-hidden`, it takes no presses, and without JavaScript it never shows, so a natively opened panel keeps its own surface.
- While it runs, each panel renders `data-viewport` and draws no surface of its own. Its border stays, unseen, so the two have one size.
- Turning `viewport` on or off while a panel is open keeps a surface under it: the shared one shows below the open panel, with focus kept in it, or the panel draws its own again.
- It renders `data-open` while a panel is open, `data-activation-direction` like the panel, and `data-instant` while it takes the first panel's size at once.

### `NavigationMenuLink`

A native `<a>`. `active` marks the page you're on with `aria-current="page"` and `data-active`. `closeOnClick` (`false`, as in Base UI) closes the open panel when the link is followed, as in an app that navigates without loading a page.

### `navigationMenuTriggerStyle()`

The buttons' look for a link beside them: `<NavigationMenuLink href="/docs" mix={navigationMenuTriggerStyle()}>`. It returns mixins, like `buttonVariants()`.

### `NavigationMenuIndicator`

A small arrow, hidden from assistive technology, below the open panel's button. Inside an item it shows while that item's panel is open; beside the list, in `NavigationMenu`, it follows whichever button has its panel open, and stays under it when the list reflows, such as when the button wraps onto the next row on a narrow screen or with larger text. The list is a `<ul>`, which holds only items, so place it in an item or after the list, never in the list itself.

### `NavigationMenuValueChangeEvent`

Dispatched on the `<nav>` before a panel opens or the open one closes, with `value` (`null` when every panel closes), `reason` and `cause`. It's cancelable and doesn't bubble. `reason` is `'trigger-press'`, `'trigger-hover'`, `'outside-press'`, `'list-navigation'`, `'focus-out'`, `'escape-key'`, `'link-press'` or `'trigger-removed'`.

### Also exported

`navigationMenuValueChangeType`, and the types `NavigationMenuProps`, `NavigationMenuItemProps`, `NavigationMenuLinkProps` and `NavigationMenuValueChangeReason`.

## Composition

- **Without JavaScript.** Every link works. Until the menu runs, a button opens its panel natively with `popovertarget`, in the middle of the screen; Escape or a press elsewhere closes it. A panel opened that way before the script ran stays open, now below its button.
- **Closing.** Escape closes the open panel, with focus back on its button when focus was in the panel. A press elsewhere, and focus leaving the button and its panel, close it too.
- **Pointer.** A panel stays open while the pointer crosses the gap to it. A click on a button whose panel the pointer opened keeps it open until the next click. Touch doesn't hover: a tap on a button opens its panel, and a tap on a link follows it.
- **Where it renders.** Once its client entry runs, each panel renders through Remix's `Portal` at the end of the body, or of the dialog, popover or form around the menu, or an element marked with `data-portal-container`. The list, its links and buttons, and the shared surface stay in place, and Tab still moves from a button into its open panel and through its links, as if the panel sat in its item: Shift+Tab from the first link goes back to the button, and Tab from the last link closes the panel and moves on to whatever can take focus after the button, such as the next button or link. A panel in the body is a navigation landmark, as Base UI's Popup is a `<nav>`, named after its button and the menu, so its links stay in a landmark of their own: in a menu named Billing, Getting started's panel is Getting started in Billing, and in a menu without a name, Getting started. Its `aria-labelledby` points at the button by the id it renders, your own `id` too, or at the elements the button's own `aria-labelledby` names that exist, in their order, then at a hidden `in` and the menu's `aria-label`, or at the elements its `aria-labelledby` names, since a name never follows a second reference. When none of the button's references exist, it points at the button, so the button's `aria-label` or text names it. While its panel is open, it follows those references as they appear in or leave the button's document or shadow root, so the panel's name keeps the button's; once the panel closes, it watches nothing and takes them again as it opens. The `in` is English: give the panel its own `aria-label` or `aria-labelledby` for another wording or language, which it keeps; an empty or blank one counts as none, so the panel keeps the name it makes. A panel keeps the `dir`, `lang` and `data-theme` of its item. Server HTML stays in place, and so does a panel the browser opened or focused before the script runs. Without `Portal`, as in an app locked to a `remix/component` from before Remix 3.4.0, the panels render in their items.
- **Placement.** Each panel sits below its own button, in the top layer, so a box that clips its overflow doesn't clip it. It's never wider than the window, and scrolls what doesn't fit.
- **Shared surface.** Once the menu runs, the open panel shows on the `NavigationMenuPositioner`, which enters the top layer just before it. On a switch, the surface resizes and moves to the next panel, over `--duration-fast`, while the panel fades in; with reduced motion it changes at once. The panel it replaces goes at once. When the menu closes, the open panel and the surface fade out together where they were, `inert` meanwhile, with `top-layer.ts`, and a panel opened during that fade takes the surface back at its own size. Each panel stays its own popover above the surface and lays out at its own size from the start, but while the surface resizes, the panel shows only over it, as Base UI's viewport clips the incoming panel: a taller panel shows its lower part as the surface grows to it.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `NavigationMenu` on Base UI's `NavigationMenu.Root` | `NavigationMenu`, a `<nav>` | `value`, `defaultValue`, `delay`, `closeDelay`, `orientation` |
| Root `onValueChange` | `NavigationMenuValueChangeEvent` on the `<nav>` | Cancelable |
| Root `actionsRef`, `onOpenChangeComplete` | Not ported | No exit animation to wait for |
| A nested Root, rendered as a `<div>` in a panel | Not ported | shadcn's examples don't nest menus; a panel holds links |
| shadcn's `align` on `NavigationMenu` for the positioner | `side`, `sideOffset`, `align`, `alignOffset` on `NavigationMenu` | The positioner's props move to the root |
| `NavigationMenuPositioner`, Base UI's `Portal`, `Positioner`, `Popup` and `Viewport` | `NavigationMenuPositioner`, a popover with `navigation-menu-popup` inside, which `NavigationMenu` renders unless `viewport={false}` | One surface below the open panel takes its size and moves and resizes on a switch. Each panel renders through `portal.tsx`, not into the surface, and stays its own popover above it, clipped to the surface while it resizes, as the viewport clips it. The panels' slide isn't ported. `data-activation-direction` is, for an animation of your own |
| `Backdrop`, `Arrow` | Not ported | shadcn doesn't render them |
| `NavigationMenuList`, `NavigationMenuItem` | Same, `<ul>` and `<li>` | Item `value` is a string |
| `NavigationMenuTrigger` with its chevron | Same | `nativeButton` isn't needed; `data-popup-open`, `aria-expanded` |
| `NavigationMenuContent` | Same | Always mounted, so `keepMounted` is always on; `data-starting-style` and `data-ending-style` aren't ported. In the body, it's a navigation landmark named after its button and the menu, such as Reports in Billing, where Base UI's Popup repeats the menu's name, unless it has an `aria-label` or `aria-labelledby` of its own |
| `NavigationMenuLink` with `active`, `closeOnClick` | Same | `render` with a router's link becomes the router's own link handling: Remix follows a plain `<a>` |
| `navigationMenuTriggerStyle()` from `cva` | `navigationMenuTriggerStyle()` returning mixins | |
| `NavigationMenuIndicator` on `NavigationMenu.Icon` | `NavigationMenuIndicator` | Placed inside an item, or beside the list, where it follows the open button |
| Classes in `style-vega.css` | Same measures and colors | `ring-1` becomes a border, `CanvasText` in forced colors; the list wraps on a narrow screen; in forced colors an open button and the current page are underlined |
| Example: Basic | `NavigationMenuBasic` | |
| — | `NavigationMenuWithIndicator`, `NavigationMenuVertical` | The indicator and Base UI's vertical orientation |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The root is a `nav` landmark with a list; an open panel in the body is a `navigation` landmark named after its button and the menu, such as Getting started in Billing, or its button alone in a menu without a name, and keeps a name you give it; links are plain links with no menu roles; the current page has `aria-current="page"`; each button has `aria-controls` and `aria-expanded`, in the server HTML too.
- Focus alone opens nothing; Enter opens a panel and keeps focus on its button; Arrow Down moves into it; the arrows move between its links; Escape returns focus to its button.
- The arrows, Home and End move between the list's buttons and links, mirrored in right-to-left text.
- The pointer opens a panel after the delay, switches at once to the next button, and a press-opened panel stays when the pointer leaves.
- Focus leaving, a press elsewhere and Escape close it; a controlled menu follows its owner and a canceled change keeps the panel as it is.
- Without JavaScript, the links work and a button opens its panel natively; a panel opened that way before the script ran stays open after hydration, below its button; a tap follows a link on touch.
- axe-core finds no WCAG 2.2 A or AA violation with a panel open, in both themes.

Not checked, so not claimed:

- Screen readers weren't tested. This isn't an accessibility certification.

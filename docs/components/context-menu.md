# Context Menu

A menu that opens where you right-click inside its area, at the focused element with Shift+F10 or the Context Menu key, and at your finger after a held touch. Inside, it is [Dropdown Menu](dropdown-menu.md)'s engine: the same items, groups, checkbox and radio items, submenus, keys and events.

- Source: `registry/ui/context-menu.tsx`. Needs `registry/ui/dropdown-menu.tsx` and its helpers, `registry/lib/theme.css`, `styles.ts` and `anchor-position.ts`.
- Examples: `registry/examples/context-menu-example.tsx`. Run them with `bun run menu-examples`.
- Upstream: shadcn/ui [`context-menu.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/context-menu.tsx), its [docs](https://ui.shadcn.com/docs/components/base/context-menu), and [Base UI Context Menu](https://base-ui.com/react/components/context-menu.md).

## Usage

```tsx
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '#remixcn/ui/context-menu.tsx'

<ContextMenu>
  <ContextMenuTrigger tabIndex={0}>Invoice INV-2041</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem mix={on('click', open)}>Open</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

Put it in a component you mark with `clientEntry(...)`, as the examples do. A context menu is a shortcut: offer its actions somewhere visible too, since touch and assistive technology users may never find it.

## API

### `ContextMenu`

Groups the parts and holds whether the menu is open. It renders no element. It takes Dropdown Menu's root props but `modal`: `open`, `defaultOpen` and `disabled`. A context menu is always modal. A disabled context menu leaves the browser's own menu.

### `ContextMenuTrigger` and `contextMenuTrigger()`

`ContextMenuTrigger` is the area, a `<div>` that takes every `div` prop and `mix`. `contextMenuTrigger()` makes any element the area, such as a table row: `<tr tabIndex={0} mix={contextMenuTrigger()}>`.

- A right press opens the menu at the pointer, before the button comes up, instead of the browser's menu, with focus on the menu. The press can go on to an item: letting go over it after the pointer moved more than 4 pixels or rested 300 ms runs it once, as in [Dropdown Menu](dropdown-menu.md#dropdownmenutrigger-and-dropdownmenutrigger), and letting go outside both the menu and its area closes it. The browser's `contextmenu` event that follows the press, at once on macOS and Linux or after the release on Windows, is canceled before any other listener hears it. A `pointerdown` listener of yours that calls `preventDefault()` before it, such as on an ancestor in the capture phase, keeps that press for the `contextmenu` event, and a `contextmenu` listener that calls `preventDefault()` before it then keeps the menu closed.
- A right press with Shift held waits for the browser's `contextmenu` event, which opens the menu at the pointer, or moves an open one there, without following the press to an item. Firefox keeps Shift+right-click for its own menu and sends the page no such event, so there the menu stays as it was and Firefox's menu shows.
- Shift+F10 and the Context Menu key open it below the start of the focused element in the area, at its first item. Make the area or something in it focusable, as with `tabIndex={0}`.
- A touch held still for half a second opens it at the finger. A touch that moves more than 10 pixels, scrolls the page or ends sooner is an ordinary touch, so the page scrolls and a tap follows a link; the tap that ends a held touch is swallowed.

The area renders `data-popup-open` and `data-pressed` while the menu is open, and `-webkit-touch-callout: none` with `user-select: none`, as shadcn's does.

### `ContextMenuContent` and the other parts

`ContextMenuContent` is an element with Dropdown Menu's `menu.content()` and the context menu's defaults: `side="inline-end"`, `sideOffset={0}`, `align="start"` and `alignOffset={4}`, against the point where it opened, and at least 9rem wide. Without a trigger button, the menu has no `aria-labelledby`; give it an `aria-label` when its items don't explain themselves.

`ContextMenuItem`, `ContextMenuLinkItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioGroup`, `ContextMenuRadioItem`, `ContextMenuGroup`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuSub`, `ContextMenuSubTrigger`, `ContextMenuSubContent` and `ContextMenuPortal` are Dropdown Menu's parts under these names. Inside a context menu they render `data-slot="context-menu-…"`. See [Dropdown Menu](dropdown-menu.md#api) for their props.

### Events

`MenuOpenChangeEvent`, `MenuSelectEvent`, `MenuCheckedChangeEvent` and `MenuValueChangeEvent`, with their `onMenuOpenChange()`, `onMenuSelect()`, `onMenuCheckedChange()` and `onMenuValueChange()` mixins, are re-exported. A right press or click or the keys open the menu with `reason: 'trigger-press'`, and a right press let go outside closes it with `'outside-press'`.

### Also exported

The types `ContextMenuProps`, `MenuOpenChangeReason`, and the props of every part under its context menu name, such as `ContextMenuItemProps`.

## Composition

- **While open.** The rest of the page waits, as behind a native context menu: it doesn't scroll, and a press elsewhere only closes the menu. Another right press inside the area moves the menu there, and can go on to an item; one outside closes it and lets the browser show its own menu.
- **A menu inside its area.** A menu can sit inside its area, such as in a table cell when the area is a row, since a row holds only cells. Its own right clicks, keys and touches don't reopen it.
- **Focus.** Escape and a chosen item return focus to the element focused when the menu opened. Tab and Shift+Tab close it and move focus on from there.
- **Without JavaScript.** A right click shows the browser's menu. Nothing in the area depends on the menu.
- **Where it renders.** Once its client entry runs, the menu renders through Remix's `Portal` at the end of the body, or of the dialog, popover or form around its area, as [Dropdown Menu](dropdown-menu.md)'s does, and a submenu at the end of its menu. It keeps the area's `dir`, `lang` and `data-theme`. Without `Portal`, it renders in place.
- **Edges.** Near the edges of the window, the menu flips to the other side of the pointer and shifts to stay in view.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `ContextMenu` on Base UI's `ContextMenu.Root` | `ContextMenu` on Dropdown Menu's `MenuRoot` | Root props as in [Dropdown Menu](dropdown-menu.md#source-and-behavior-map); `onOpenChange` becomes `MenuOpenChangeEvent` |
| `ContextMenuTrigger` on `ContextMenu.Trigger` | `ContextMenuTrigger` and `contextMenuTrigger()` | The mixin replaces `render` |
| Right click, long press | Same | The long press waits 500ms and gives way to scrolling and moving, as Base UI's does |
| Right press let go over an item | Same, on every system | Base UI opens on the browser's `contextmenu` event, which Windows sends only after the release; RemixCN opens on the press itself and cancels that event. Select's guard decides a release, as on Dropdown Menu's trigger |
| Shift+right-click opens on `contextmenu` | Same | A Shift press waits for that event, as Base UI's does, so Firefox's own Shift+right-click menu shows alone |
| — | Shift+F10 and the Context Menu key | Base UI waits for the browser's own `contextmenu` event, which not every browser sends for them |
| Trigger `data-popup-open`, `data-pressed` | Same | |
| `ContextMenuContent` on `Portal`, `Positioner` and `Popup` | Dropdown Menu's content, a native popover at the pointer, rendered through `portal.tsx` | shadcn's defaults; `side="right"` becomes `'inline-end'`, so it opens to the left in right-to-left text |
| `ContextMenuItem`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Group`, `Label`, `Separator`, `Shortcut`, `Sub`, `SubTrigger`, `SubContent`, `Portal` | Dropdown Menu's parts | shadcn's context menu is a copy of its dropdown menu; here it is the same code, named per family |
| — | `ContextMenuLinkItem` | Dropdown Menu's link item |
| Context Menu classes in `style-vega.css` | The trigger area's own styles; the menu and its items take Dropdown Menu's Nova measures and colors | One look for every menu of the engine, as Dropdown Menu settled it (#115) |
| Examples: Basic, With Icons, With Shortcuts, With Destructive Items | `ContextMenuBasic`, `ContextMenuWithIcons` | |
| Examples: With Submenu, With Groups, Labels & Separators, With Checkboxes, With Radio Group, With Inset | `ContextMenuWithGroups` | One menu with all of them |
| Example: With Sides | `ContextMenuSides` | |
| Example: In Dialog | Not repeated | The shared engine closes a menu before the dialog around it, as Dropdown Menu does |
| — | `ContextMenuOnRows` | `contextMenuTrigger()` on table rows |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- A right click opens the menu at the pointer instead of the browser's menu; near the window's edges it flips and shifts to stay in view; in right-to-left text it opens to the left of the pointer.
- Shift+F10 and the Context Menu key open it below the focused element at its first item, and Escape returns focus there. The `contextmenu` event a browser sends after those keys changes nothing.
- A right press opens it before the release in Chromium, Firefox and WebKit on Linux; letting go over an item after moving there runs it once, letting go outside the menu and its area closes it without a choice, and an ordinary right click keeps it open. Every `contextmenu` event of those presses is canceled, in either order of the browser's events. Shift+right-click leaves the menu closed in Firefox, which shows its own, and opens it at the pointer elsewhere.
- A right click elsewhere in the area moves the menu; one outside closes it and leaves the browser's menu.
- A held touch opens it at the finger and swallows the tap that ends it; a touch that moves, scrolls or ends early doesn't, and a tap follows a link. The held touch runs through Chromium's real touch input in the end-to-end tests, and through pointer events in every engine in the browser tests.
- A disabled context menu leaves the browser's menu alone, and a right click a listener canceled first opens nothing and leaves no modal layer.
- The keys, submenus and items behave as in [Dropdown Menu](dropdown-menu.md#accessibility-checks), and axe-core finds no WCAG 2.2 A or AA violation with one open.

Not checked, so not claimed:

- Screen readers weren't tested, nor a real phone's long press: iOS Safari, which sends no `contextmenu` event, and Android, which sends one after its own long press.
- This isn't an accessibility certification.

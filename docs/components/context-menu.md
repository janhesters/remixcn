# Context Menu

A menu that opens where you right-click inside its area, at the focused element with Shift+F10 or the Context Menu key, and at your finger after a held touch. Inside, it is [Dropdown Menu](dropdown-menu.md)'s engine: the same items, groups, checkbox and radio items, submenus, keys and events.

- Source: `registry/ui/context-menu.tsx`, which passes on `menu.contextTrigger()` from `registry/lib/context-menu-mixins.tsx` with Dropdown Menu's roles. Needs `registry/ui/dropdown-menu.tsx` and its helpers, `registry/lib/theme.css`, `styles.ts` and `anchor-position.ts`.
- Examples: `registry/examples/context-menu-example.tsx`. Run them with `bun run menu-examples`.
- Upstream: shadcn/ui [`context-menu.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/context-menu.tsx), its [docs](https://ui.shadcn.com/docs/components/base/context-menu), and [Base UI Context Menu](https://base-ui.com/react/components/context-menu.md).

## Usage

```tsx
import { on } from 'remix/component'
import { menu } from '#remixcn/ui/context-menu.tsx'

<menu.Context>
  <div tabIndex={0} mix={menu.contextTrigger()}>
    Invoice INV-2041
  </div>
  <div mix={menu.content()}>
    <button mix={[menu.item(), on('click', open)]}>Open</button>
    <hr mix={menu.separator()} />
    <button mix={menu.item({ variant: 'destructive' })}>Delete</button>
  </div>
</menu.Context>
```

You render every element. `menu` is [Dropdown Menu](dropdown-menu.md)'s namespace with one more role, `menu.contextTrigger()`, so the items, groups, checkbox and radio items, submenus, keys and events are the menu's, documented on its page. The mixins run inside your client entry, as the examples do. A context menu is a shortcut: offer its actions somewhere visible too, such as a `menu.trigger()` button in the same `menu.Context`, since touch and assistive technology users may never find it.

## API

### `menu.Context`

Dropdown Menu's Context: whether the menu is open, with `open`, `defaultOpen` and `disabled`. A context menu is always modal, whatever `modal` says. A disabled context menu leaves the browser's own menu. Its `menu.contextTrigger()` joins it to the context menu family as it renders, so its content and items render `data-slot="context-menu-…"`.

### `menu.contextTrigger()`

Makes the element you render the area, such as a `<div tabIndex={0}>` or a table row: `<tr tabIndex={0} mix={menu.contextTrigger()}>`. It renders `data-slot="context-menu-trigger"` and no ARIA of its own, so the server's HTML leaves the browser's menu alone.

- A right press opens the menu at the pointer, before the button comes up, instead of the browser's menu, with focus on the menu. The press can go on to an item: letting go over it after the pointer moved more than 4 pixels runs it once, and letting go outside both the menu and its area closes it. A release where the press began runs nothing, however long it was held, since near the window's edge the menu lies over that point. The browser's `contextmenu` event that follows the press, at once on macOS and Linux or after the release on Windows, is canceled before any other listener hears it. A `pointerdown` listener of yours that calls `preventDefault()` before it, such as on an ancestor in the capture phase, keeps that press for the `contextmenu` event, and a `contextmenu` listener that calls `preventDefault()` before it then keeps the menu closed.
- A right press with Shift held waits for the browser's `contextmenu` event, which opens the menu at the pointer, or moves an open one there, without following the press to an item. Firefox keeps Shift+right-click for its own menu and sends the page no such event, so there the menu stays as it was and Firefox's menu shows.
- Shift+F10 and the Context Menu key open it at the middle of the focused element in the area, at its first item. Make the area or something in it focusable, as with `tabIndex={0}`.
- A touch held still for half a second opens it at the finger. A touch that moves more than 10 pixels, scrolls the page or ends sooner is an ordinary touch, so the page scrolls and a tap follows a link; the click that ends a held touch is swallowed wherever it lands, so it runs no item of a menu that lies under the finger.

The area renders `data-popup-open` and `data-pressed` while the menu is open, and `-webkit-touch-callout: none` with `user-select: none`, as shadcn's does.

### `menu.trigger()`, a visible menu button

A `menu.trigger()` button in the same `menu.Context` opens the same menu below itself, as a dropdown menu does, and native `popovertarget` opens it before the script runs or without it. The rows example puts one in each row's last cell.

### `menu.content()` and the other roles

`menu.content()` takes the context menu's defaults against the point where it opened: `side="inline-end"`, `sideOffset={0}`, `align="start"` and `alignOffset={4}`, and at least 9rem wide. Opened from a menu button, it drops below the button as a dropdown menu does, also when the browser opened it before the script ran. With a `menu.trigger()` button in its `menu.Context`, the menu takes that button's text as its name through `aria-labelledby`, on the server too; without one, it has no `aria-labelledby`, so give it an `aria-label` when its items don't explain themselves. It stays where you write it, inside the `menu.Context`, and shows in the top layer.

`menu.item()`, `menu.checkboxItem()`, `menu.RadioContext`, `menu.radioGroup()`, `menu.radioItem()`, `menu.group()`, `menu.label()`, `menu.separator()`, `menu.shortcut()` and `menu.subTrigger()` are Dropdown Menu's roles. See [Dropdown Menu](dropdown-menu.md#api) for their options.

### Events

`MenuOpenChangeEvent`, `MenuSelectEvent`, `MenuCheckedChangeEvent` and `MenuValueChangeEvent`, with their `onMenuOpenChange()`, `onMenuSelect()`, `onMenuCheckedChange()` and `onMenuValueChange()` mixins, are re-exported. A right press or click or the keys open the menu with `reason: 'trigger-press'`, and a right press let go outside closes it with `'outside-press'`.

### Also exported

Dropdown Menu's types `MenuContextProps`, `MenuRadioContextProps`, `MenuOpenChangeReason`, `CollisionAvoidance` and the options of each role, such as `MenuItemOptions`.

## Composition

- **While open.** The rest of the page waits, as behind a native context menu: it doesn't scroll, and a press elsewhere only closes the menu. Another right press inside the area moves the menu there, and can go on to an item; one outside closes it and lets the browser show its own menu.
- **A menu inside its area.** A menu can sit inside its area, such as in a table cell when the area is a row, since a row holds only cells. Its own right clicks, keys and touches don't reopen it.
- **Focus.** Escape and a chosen item return focus to the element focused when the menu opened. Tab and Shift+Tab close it and move focus on from there.
- **Without JavaScript.** A right click shows the browser's menu. A `menu.trigger()` button in the same `menu.Context` still opens the menu natively, so its actions stay in reach.
- **Where it renders.** The menu stays where you write it and shows in the top layer while open, as [Dropdown Menu](dropdown-menu.md)'s does, so it keeps the `dir`, `lang` and `data-theme` around it.
- **Edges.** Where the menu lacks room beside the pointer, it keeps its side and shifts over the pointer, only as far as it needs to stay 5px inside the window. At the bottom it opens upward from the pointer where that fits. `collisionAvoidance: { side: 'flip' }` moves it to the pointer's other side instead, and `{ side: 'none' }` shifts it only along that side. Submenus, and the menu below a menu button, flip as Dropdown Menu's do.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `ContextMenu` on Base UI's `ContextMenu.Root` | Dropdown Menu's `menu.Context` | Root props as in [Dropdown Menu](dropdown-menu.md#source-and-behavior-map); `onOpenChange` becomes `MenuOpenChangeEvent` |
| `ContextMenuTrigger` on `ContextMenu.Trigger` | `menu.contextTrigger()` on the element you render | The mixin replaces `render` and the component |
| — | A `menu.trigger()` button in the same `menu.Context` | A visible way to the same actions, which also opens without JavaScript |
| Right click, long press | Same | The long press waits 500ms and gives way to scrolling and moving, as Base UI's does |
| Right press let go over an item | Same, on every system | Base UI opens on the browser's `contextmenu` event, which Windows sends only after the release; RemixCN opens on the press itself and cancels that event. A release within 4px of the press runs nothing; Base UI's limit is 1px |
| Shift+right-click opens on `contextmenu` | Same | A Shift press waits for that event, as Base UI's does, so Firefox's own Shift+right-click menu shows alone |
| — | Shift+F10 and the Context Menu key | Base UI waits for the browser's own `contextmenu` event, which not every browser sends for them |
| Trigger `data-popup-open`, `data-pressed` | Same | |
| `ContextMenuContent` on `Portal`, `Positioner` and `Popup` | `menu.content()`, a native popover at the pointer, in place | shadcn's defaults; `side="right"` becomes `'inline-end'`, so it opens to the left in right-to-left text |
| Positioner `collisionAvoidance` on a context menu | Same | It shifts on both axes and flips only its alignment, unless `side: 'flip'` asks for the other side |
| `ContextMenuItem`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Group`, `Label`, `Separator`, `Shortcut`, `Sub`, `SubTrigger`, `SubContent`, `Portal` | Dropdown Menu's roles | shadcn's context menu is a copy of its dropdown menu; here it is the same code, its slots named per family. A link item is an `<a>` with `menu.item()` |
| Context Menu classes in `style-vega.css` | The trigger area's own styles; the menu and its items take Dropdown Menu's Nova measures and colors | One look for every menu of the engine, as Dropdown Menu settled it (#115) |
| Docs: the demo | `ContextMenuDemo` | |
| Example: Basic | `ContextMenuBasic` | |
| Examples: With Icons, With Shortcuts, With Destructive Items | `ContextMenuIcons`, `ContextMenuShortcuts`, `ContextMenuDestructive` | `ContextMenuWithIcons` shows all three in one menu |
| Examples: With Submenu, With Groups, Labels & Separators, With Checkboxes, With Radio Group | `ContextMenuSubmenu`, `ContextMenuGroups`, `ContextMenuCheckboxes`, `ContextMenuRadio` | `ContextMenuWithGroups` shows all four in one menu |
| Example: With Inset | `ContextMenuWithGroups` | |
| Example: With Sides | `ContextMenuSides` | |
| Docs: RTL | `ContextMenuRtl` | |
| Example: In Dialog | Not repeated | The shared engine closes a menu before the dialog around it, as Dropdown Menu does |
| — | `ContextMenuOnRows` | `menu.contextTrigger()` on table rows, with a menu button in each row |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- A right click opens the menu at the pointer instead of the browser's menu; near the window's edges it shifts over the pointer to stay in view, on each side, and flips where asked to; in right-to-left text it opens to the left of the pointer.
- Shift+F10 and the Context Menu key open it at the middle of the focused element at its first item, and Escape returns focus there. The `contextmenu` event a browser sends after those keys changes nothing.
- A right press opens it before the release in Chromium, Firefox and WebKit on Linux; letting go over an item after moving there runs it once, letting go outside the menu and its area closes it without a choice, and an ordinary or a slow right click keeps it open and runs nothing, also with an item under the pointer. Every `contextmenu` event of those presses is canceled, in either order of the browser's events. Shift+right-click leaves the menu closed in Firefox, which shows its own, and opens it at the pointer elsewhere.
- A right click elsewhere in the area moves the menu; one outside closes it and leaves the browser's menu.
- A held touch opens it at the finger and swallows the click that ends it, also over an item near a phone's edge, where the next tap runs the item; a touch that moves, scrolls or ends early doesn't, and a tap follows a link. The held touch runs through Chromium's real touch input in the end-to-end tests, and through pointer events in every engine in the browser tests.
- Without JavaScript, the server's HTML leaves the browser's menu, and a row's menu button opens the menu natively; once the script runs, the button opens the same menu below itself and Escape returns focus to it.
- A disabled context menu leaves the browser's menu alone, and a right click a listener canceled first opens nothing and leaves no modal layer.
- The keys, submenus and items behave as in [Dropdown Menu](dropdown-menu.md#accessibility-checks), and axe-core finds no WCAG 2.2 A or AA violation with one open.

Not checked, so not claimed:

- Screen readers weren't tested, nor a real phone's long press: iOS Safari, which sends no `contextmenu` event, and Android, which sends one after its own long press.
- This isn't an accessibility certification.

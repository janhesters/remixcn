# Dropdown Menu

A button that opens a menu: actions, such as a row's Edit and Delete, options that turn on and off, such as a table's columns, or choices of which one is chosen, such as a theme picker with Light, Dark and System. The menu is a native `popover` element in the top layer. A mouse press, a tap, Enter, Space or an arrow key opens it. The arrow keys, Home, End and typed letters move between its items, disabled ones too, and Enter, Space or a click activates one. A press can go on to an item: letting go over it activates it, and letting go elsewhere closes the menu. An action, a choice and Escape close it and return focus to the trigger; an option keeps it open. Tab closes it and moves on from the trigger, and a press elsewhere closes it.

The port covers the single-choice picker approved on #83, the actions and options the Table and Data Table examples need (#21), and the parts [Context Menu](context-menu.md) and [Menubar](menubar.md) share with it (#16): the root, a trigger that composes with Button, the popup, actions, links, options, a radio group and its choices, groups with labels, separators, shortcuts and submenus. This file also holds the menu engine those two build on, and each part takes its `data-slot` from the menu it's in, such as `context-menu-item` inside a Context Menu.

- Source: `registry/ui/dropdown-menu.tsx`. Needs `registry/lib/theme.css`, `styles.ts`, `state.ts`, `composite.ts`, `focus-scope.ts`, `anchor-position.ts`, `hover-intent.ts` and `popup.tsx`, the shared popup, which composes `layer.ts`, `modal.ts`, `portal.tsx` and `top-layer.ts`.
- Example: `registry/examples/dropdown-menu-example.tsx`, which also uses `registry/ui/button.tsx` and, in one example, `avatar.tsx`. The item depends on `@remixcn/button`, so one `npx shadcn@latest add @remixcn/dropdown-menu` installs both; add `@remixcn/avatar` for that example. Run it with `bun run dropdown-menu-examples`.
- Upstream: shadcn/ui [`dropdown-menu.tsx`](https://github.com/shadcn-ui/ui/blob/055aa6b7837b1808456a24beb4c97a677864aa82/apps/v4/registry/bases/base/ui/dropdown-menu.tsx), the same file as at the catalog's pinned commit, its classes in [`style-nova.css`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), shadcn's default style (#232; Mira's before), its [docs](https://ui.shadcn.com/docs/components/base/dropdown-menu), and [Base UI 1.6.0's Menu](https://github.com/mui/base-ui/tree/b34551d644f2e58ebf8fc1050d949f6654ceca6c/packages/react/src/menu) ([docs](https://base-ui.com/react/components/menu.md)).

## Usage

```tsx
import { button } from '#remixcn/ui/button.tsx'
import { menu, onMenuValueChange } from '#remixcn/ui/dropdown-menu.tsx'

<menu.Context>
  <button aria-label={`Theme: ${label}`} mix={[button({ variant: 'outline', size: 'icon' }), menu.trigger()]}>
    <SunIcon />
  </button>
  <div mix={menu.content({ align: 'end' })}>
    <menu.RadioContext value={theme}>
      <div
        aria-label="Theme"
        mix={[
          menu.radioGroup(),
          onMenuValueChange((event) => {
            theme = event.value
            handle.update()
          }),
        ]}
      >
        <button mix={menu.radioItem({ value: 'light' })}>Light</button>
        <button mix={menu.radioItem({ value: 'dark' })}>Dark</button>
        <button mix={menu.radioItem({ value: 'system' })}>System</button>
      </div>
    </menu.RadioContext>
    <hr mix={menu.separator()} />
    <a href="/settings" mix={menu.item()}>
      Settings
    </a>
  </div>
</menu.Context>
```

You render every element: the trigger button, the menu's `<div>`, each item's `<button>` or `<a>`, and the separator's `<hr>`. The mixins of `menu` give each its role, keys, look and behavior, and two Context components hold the state the parts share: `menu.Context` whether the menu is open, and `menu.RadioContext` which choice is chosen. You supply the labels, the current value and what happens on a change. The mixins run in the browser inside your client entry: put the menu in a component you mark with `clientEntry(...)`, as the examples do.

## API

Everything comes from one namespace, `menu`, and the events beside it.

### `menu.Context`

Holds whether the menu is open, for the trigger, content and items inside it. It renders no element. Inside another menu's content, around a `menu.subTrigger()` and its content, it's a submenu.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` | | Whether it's open, for a menu you control. Update it from `MenuOpenChangeEvent` |
| `defaultOpen` | `boolean` | `false` | Whether it starts open. It takes no focus then |
| `modal` | `boolean` | `true` | Whether the page behind it waits: it can't be scrolled or used, and a press outside only closes the menu. A submenu leaves that to its menu |
| `disabled` | `boolean` | `false` | Disables its trigger, and the menu closes and stays closed |
| `closeParentOnEsc` | `boolean` | `false` | In a submenu, whether Escape closes every menu instead of only this one |

### `menu.trigger()`

Makes the element you render the trigger, such as `<button mix={[button({ variant: 'outline' }), menu.trigger()]}>`. On a native `<button>` it defaults to `type="button"`, and until the menu runs it opens the menu natively with `popovertarget`. It keeps the element's own `id` and `data-slot`, so a Button stays a Button; it marks a bare element `data-slot="dropdown-menu-trigger"`. It composes with other mixins on the same element, such as a tooltip's `tooltipTrigger()`.

A mouse press toggles the menu before the button comes up, and the click that ends a quick press keeps it as it is. Held on, the press goes on into the menu: letting go over an item after the pointer moved more than 4 pixels or rested 300 ms activates the item through its own click, once, so its listeners, link and closing run as on a click. Letting go over a disabled item, a submenu's item that opens it, a label or the trigger leaves the menu open, and letting go anywhere else closes it with `'outside-press'`. A canceled pointer, the menu closing and its removal end the press. The click that ends a press counts as the press's only while that same pointer's press lasts: another pointer's release doesn't end it, and a canceled press or a trigger that leaves does. A tap opens it on its click, and a `pointerdown` listener of yours that calls `preventDefault()` first leaves the trigger to its click. Enter and Space open it with focus on the first item; ArrowDown opens it on the first item and ArrowUp on the last. The trigger renders `aria-haspopup="menu"`, `aria-controls` with the content's id, `aria-expanded` once the menu runs, and `data-popup-open` while open.

### `menu.content(options?)`

Makes the element you render the menu, usually a `<div>`: `role="menu"`, a native `popover` in the top layer while it's open, named by its trigger. It stays where you wrote it, hidden while closed, so the trigger's `aria-controls` always points at it. Its id comes from its `menu.Context`, so the trigger names it on the server too. Its options:

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right' \| 'inline-start' \| 'inline-end'` | `'bottom'`, `'inline-end'` for a submenu | The side of the trigger. Inline sides follow the text direction |
| `sideOffset` | `number` | `4`, `0` for a submenu | The gap to the trigger, in pixels |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | The alignment along that side. Start and end follow the text direction |
| `alignOffset` | `number` | `0`, `-3` for a submenu | A shift away from the aligned edge, in pixels |
| `collisionPadding` | `number` | `5` | Space to keep from the viewport's edges, in pixels |
| `collisionBoundary` | `Element \| null` | | An element whose box also limits where it goes |
| `collisionAvoidance` | `{ side?: 'flip' \| 'none'; align?: 'shift' \| 'none'; fallbackAxisSide?: 'start' \| 'end' \| 'none' }` | flip and shift, and `'end'` for a submenu | Whether it flips to the other side and shifts along the edge to stay in view, and where it goes once neither side has room: for a submenu, `'end'` tries below, then above its item, and a menu stays with `'none'`. A [Context Menu](context-menu.md) at the pointer keeps its side and shifts over the pointer unless `side` says `'flip'` |
| `finalFocus` | `HTMLElement \| (() => HTMLElement \| null) \| false` | the trigger | What to focus when it closes, or `false` to leave focus alone |

It renders `data-open` or `data-closed`, and while open `data-side`, `data-align`, and the CSS variables `--anchor-width`, `--anchor-height`, `--available-width`, `--available-height` and `--transform-origin`. It's as wide as its trigger and at least 8rem, so a longer choice under a narrow trigger wraps, as in shadcn. Set a `width`, such as `css({ width: '10rem' })` or `'max-content'`, where that's too narrow. A submenu is as wide as its longest item and at least 6rem. Neither gets wider or taller than the room beside the trigger, and each scrolls what doesn't fit. A wider minimum you set, such as `min(14rem, var(--available-width, 100%))`, should keep that room as its limit.

### `menu.item(options?)`

An action on a `<button>`, or a native link on an `<a href>`: `role="menuitem"`, and `type="button"` on a button, so it submits no form. A click, Enter or Space activates it, and Space follows a link too. Activating it sends `MenuSelectEvent` on it, after your own click listeners, then closes the menu and every menu it's in, and returns focus to the trigger, or to the content's `finalFocus`. When the action removed the trigger, such as a row's Delete, focus goes to a neighbor of the trigger, never the page. Call `preventDefault()` on the click or on `MenuSelectEvent` to keep the menu open, such as when the action failed: a link then stays where it is. A link that isn't canceled navigates as any link does, also before the menu's script runs.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'destructive'` | `'default'` | `'destructive'` draws an action that deletes or can't be undone in the destructive color |
| `inset` | `boolean` | `false` | Indents its text to line up with items that show a mark at the start |
| `closeOnClick` | `boolean` | `true` | Whether activating it closes the menu |

A `disabled` button is natively disabled until the menu runs. Then it has `aria-disabled="true"` instead, so the arrow keys, Home, End and typed letters reach it and a screen reader reads it, and nothing activates it. The pointer passes over it, and the keys that open a menu start at an enabled item. One in a disabled `<fieldset>` stays natively disabled, and the keys skip it. Bind an action to what it acts on by a stable ID in your listener, such as `on('click', () => remove(row.id))`, never by its place on the page.

### `menu.checkboxItem(options?)`

An option that turns on and off, on a `<button>`: `role="menuitemcheckbox"` with `aria-checked`, `data-checked` and a check mark at its end while it's on, drawn in the button's own `::after` by `indicator()`, so it needs no icon child. A click, Enter or Space sends `MenuCheckedChangeEvent` on it with the next state, and the menu stays open for the next option.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `checked` | `boolean` | | Whether it's on, for an option you control. Update it from `MenuCheckedChangeEvent` |
| `defaultChecked` | `boolean` | `false` | Whether it starts on, for an option that keeps its own state |
| `inset` | `boolean` | `false` | As on `menu.item()` |
| `closeOnClick` | `boolean` | `false` | Whether turning it on or off closes the menu |

```tsx
<button
  mix={[
    menu.checkboxItem({ checked: !hidden.has('status') }),
    onMenuCheckedChange((event) => {
      hidden = event.checked ? without(hidden, 'status') : add(hidden, 'status')
      handle.update()
    }),
  ]}
>
  Status
</button>
```

### `menu.RadioContext`, `menu.radioGroup()` and `menu.radioItem(options)`

`menu.RadioContext` holds which choice is chosen: `value`, for a group you control, or `defaultValue`. It renders no element. Inside it, `menu.radioGroup()` makes the group's element `role="group"`; name it with `aria-label`, or a `menu.label()` inside it, when the trigger's name doesn't say what the choices are for.

`menu.radioItem({ value })` makes a `<button>` one choice: `role="menuitemradio"` with its `value`, `aria-checked`, `data-checked` and a check mark at its end while it's the chosen one. A click, Enter or Space chooses it, which sends `MenuValueChangeEvent` once, from the item, so it bubbles through the group, and keeps the menu open. Choosing the current one again sends nothing. It takes `inset` and `closeOnClick` (default `false`): set it to `true` to close the menu on a choice, as the theme picker example does.

### `menu.group()`, `menu.label(options?)` and `menu.separator()`

`menu.group()` makes an element around related items `role="group"`. `menu.label()` makes a heading for a group, which the keys skip; it takes `inset`. It names the `menu.group()` or `menu.radioGroup()` it's in through `aria-labelledby`, unless that group has an `aria-label` or `aria-labelledby` of your own. The server renders a group before its label, so the group names `<its id>-label`, which the label takes when it's the group's first part, and the browser then names the group after the label it holds, or drops the name when it holds none. A label further down a group names it once the browser runs it. `menu.separator()` draws a line between groups, on an `<hr>`, which is a separator already, or on another element, which gets `role="separator"`. The keys skip labels and separators.

### `menu.shortcut()`

Shows the keys that run an item at its end, such as `<span mix={menu.shortcut()}>⌘E</span>`. It only shows them: your app listens for the keys itself. In right-to-left text it still sits at the item's end, and its keys keep their order, so `⌘E` doesn't read as `E⌘`: it lays out its text in the direction of its first letter (`unicode-bidi: plaintext`).

### Submenus: `menu.subTrigger(options?)`

A submenu is a `menu.Context` inside a menu's content, around the item that opens it and its own content:

```tsx
<menu.Context>
  <button mix={menu.subTrigger()}>Invite users</button>
  <div mix={menu.content()}>
    <button mix={menu.item()}>Email</button>
  </div>
</menu.Context>
```

`menu.subTrigger()` makes a `<button>` the item that opens it: `role="menuitem"`, `aria-haspopup="menu"` and a chevron at its end that points at the submenu. The pointer resting on it opens it after `delay` (default `100` ms), unless `openOnHover` is `false`, or the item was disabled when the pointer arrived or is when the delay ends, such as by a disabled `<fieldset>` around it (an item in a disabled fieldset's first `<legend>` stays enabled, as the browser has it); a click, Enter, Space and the arrow that points at the submenu open it at its first item, and the other arrow closes it. It takes `inset` and `closeDelay` too. The submenu's content shows beside the item, on `'inline-end'` with shadcn's offsets, so in right-to-left text it opens to the left.

### Events

| Event | Listen with | Dispatched on | `preventDefault()` |
| --- | --- | --- | --- |
| `MenuOpenChangeEvent` | `onMenuOpenChange()` | the content, before it opens or closes | keeps the current state |
| `MenuSelectEvent` | `onMenuSelect()` | an item, after its click listeners, before the menu closes | keeps the menu open, and a link where it is |
| `MenuValueChangeEvent` | `onMenuValueChange()` | the radio item, before it's chosen | keeps the current choice and the menu open |
| `MenuCheckedChangeEvent` | `onMenuCheckedChange()` | the option, before it turns on or off | keeps its current state |

Each bubbles and has `cause`, the event that asked. `MenuOpenChangeEvent` has `open`, the next state, and `reason`: `'trigger-press'`, `'item-press'`, `'list-navigation'` (an arrow key), `'escape-key'`, `'outside-press'`, `'focus-out'` (Tab or focus leaving), `'trigger-hover'` (a submenu or a menubar menu under the pointer), `'sibling-open'` (another menubar menu opens), `'sibling-close-refused'` (a menubar menu stays closed because the open one refused to close), `'parent-dismissed'` (the menu around a submenu closed) or `'trigger-removed'`. A submenu's change bubbles through its menu's content, so `onMenuOpenChange()` on a content hears that menu alone. `MenuValueChangeEvent` has `value`, and `MenuCheckedChangeEvent` `checked`, the next state.

```tsx
<div mix={[menu.content(), onMenuOpenChange((event) => { open = event.open; handle.update() })]}>
```

### Also exported

The types `MenuContextProps`, `MenuRadioContextProps`, `MenuContentOptions`, `MenuItemOptions`, `MenuCheckboxItemOptions`, `MenuRadioItemOptions`, `MenuLabelOptions`, `MenuSubTriggerOptions`, `MenuOpenChangeReason` and `CollisionAvoidance`. `getMenu`, `menuOfTrigger` and their types are the engine Context Menu's `menu.contextTrigger()` and Menubar's `menubar.trigger()` build on: a trigger role joins its `menu.Context` to its family with `join()`. An app doesn't need them.

## Composition

- **Without JavaScript.** Until the menu runs, the trigger opens it natively with `popovertarget`. The browser shows it in the middle of the screen, and Escape or a press elsewhere closes it. Its button items have `type="button"`, so they submit no form around the menu, and do nothing else; a link item navigates. A menu of actions should keep its trigger off until it runs, as the table examples do, and say why. A page that renders a menu outside any client entry keeps this native menu.
- **Where it renders.** The content stays where you wrote it, usually beside its trigger, and a submenu inside its menu. While open it sits in the top layer, so a box with `overflow: hidden` around it doesn't clip it, and a menu inside a modal dialog stays usable. It takes the `dir`, `lang` and `data-theme` around it, and listeners and a disabled `<fieldset>` around it reach it, as for any element. It resets the text styles it would inherit from a trigger's wrapper, such as a bold heading's weight, to its own.
- **Stays in the document.** The content renders while closed, hidden, so the trigger's `aria-controls` always points at it.
- **Modal.** By default the rest of the page is inert while the menu is open and doesn't scroll, and a press or tap outside only closes the menu. The trigger stays usable, so it can close it. With `modal={false}`, the page stays usable, and a press outside closes the menu and still reaches what you pressed.
- **Several menus.** Each menu holds its own state and choice. A press in one non-modal menu is outside another, so it closes the other.
- **Pointer and touch.** The pointer focuses the item it rests on, unless it's disabled. On touch, a tap opens the menu and another chooses.
- **Focus.** The focused item gets the accent background, as in shadcn, and the shared 2px `--ring` outline from `focusRing()` when the keyboard moved focus there, so it stays easy to find when the check mark is on another choice.
- **Overrides.** Each role returns its own rule first, as `button()` does, so a `css()` made for your element and mixed in after the role wins, as in `mix={[menu.content(), css({ minWidth: 'min(14rem, var(--available-width, 100%))' })]}`. Put the role before your `css()`: a rule mixed in before it, or one that first rendered elsewhere, loses. For an override that always wins, write it in `@layer app` or set a token.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `DropdownMenu` on Base UI's `Menu.Root` | `menu.Context` | A Context component: it holds the open state and renders no element (R-1667) |
| Root `open`, `defaultOpen`, `modal` | Same | Base UI's default: modal. The arrows always loop |
| Root `onOpenChange` | `MenuOpenChangeEvent` on the content, with `onMenuOpenChange()` | Cancelable, like `eventDetails.cancel()` |
| Root `disabled` | Same | |
| Root `loopFocus`, `orientation`, `highlightItemOnHover`, `actionsRef`, `onOpenChangeComplete`, `handle`, `triggerId` | Not ported | A vertical menu with one trigger that loops, focused under the pointer; `top-layer.ts` ends the exit on its own, so nothing waits for it |
| `DropdownMenuTrigger` on `Menu.Trigger` | `menu.trigger()` on the element you render | The mixin replaces `render` and `nativeButton`, and composes with Button and Tooltip's `tooltipTrigger()` on one element |
| Trigger opens on press and drags to an item | Same | Select's guard decides a release: the pointer moved more than 4 pixels or rested 300 ms, where Base UI waits 200 ms. A release outside the menu and trigger closes it, as Base UI's `'cancel-open'` does, with `'outside-press'` |
| Trigger `openOnHover`, `delay`, `closeDelay` | On `menu.subTrigger()` only | A root menu opens on press; Menubar opens its menus under the pointer once one is open |
| Trigger `data-popup-open` | Same | `data-pressed` isn't ported |
| `DropdownMenuContent` on `Portal`, `Positioner` and `Popup` | `menu.content()` on the element you render, a native popover | It stays where you write it and shows in the top layer while open, so `Portal` and `container` aren't needed: an `overflow: hidden` box doesn't clip it, and a modal dialog around it keeps it usable |
| Positioner `side`, `align`, `sideOffset`, `alignOffset` | Same, with shadcn's defaults | Offsets are numbers; the offset functions aren't ported |
| Positioner `collisionPadding`, `collisionBoundary`, `collisionAvoidance` | Same as Popover | `collisionBoundary` takes an element |
| Positioner `sticky`, `positionMethod`, `disableAnchorTracking`, `arrowPadding`, `anchor` | Not ported | Always fixed, tracked, against its trigger |
| Popup `finalFocus` | Same | `initialFocus` isn't ported: keys focus the first or last choice, a click the menu itself |
| `w-(--anchor-width) min-w-32`, and a submenu's `w-auto min-w-[96px]` | Same | The menu also keeps to the room beside its trigger |
| `Menu.RadioGroup`, `RadioItem`, `RadioItemIndicator` | `menu.RadioContext`, `menu.radioGroup()`, `menu.radioItem()` with its check mark | The Context holds `value` and `defaultValue`; `onValueChange` becomes `MenuValueChangeEvent`; values are strings; the indicator is the item's own `::after`, drawn by `indicator()`. `closeOnClick` defaults to `false`, as in Base UI. The group's and items' `disabled` aren't ported |
| Item `label` | Not ported | Typed letters match the item's text |
| `Menu.Item`, shadcn's `DropdownMenuItem` with `variant` and `inset` | `menu.item()` on a `<button>` | `onClick` becomes your `on('click', …)`; `preventDefault()` there or on `MenuSelectEvent` keeps the menu open, like `eventDetails.cancel()`. `closeOnClick` defaults to `true`. A `disabled` item stays focusable with `aria-disabled` once the menu runs, as in Base UI, and is natively disabled before |
| `Menu.CheckboxItem`, `CheckboxItemIndicator`; shadcn's `DropdownMenuCheckboxItem` | `menu.checkboxItem()` with its check mark | `onCheckedChange` becomes `MenuCheckedChangeEvent`, cancelable. `closeOnClick` defaults to `false`, as in Base UI. The indicator is the item's own `::after` |
| `Menu.Group`, `GroupLabel`, `Separator`; shadcn's `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuSeparator` | `menu.group()`, `menu.label()`, `menu.separator()` | The label names its group with `aria-labelledby`, in the server's HTML when it comes first; the separator is an `<hr>` or gets `role="separator"` |
| `Menu.LinkItem` | `menu.item()` on an `<a href>` | One mixin for actions and links: a native link, which works before the script runs; Space follows it too, and a canceled `MenuSelectEvent` keeps it from navigating |
| shadcn's `DropdownMenuShortcut` | `menu.shortcut()` | Keeps its keys' order in right-to-left text, which shadcn's doesn't |
| `Menu.SubmenuRoot`, `SubmenuTrigger`; shadcn's `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent` | A `menu.Context` inside the content, with `menu.subTrigger()` and `menu.content()` | Opens on hover with Base UI's 100 ms delay, a click, Enter, Space or the inward arrow; closed with a key, it stays closed until the pointer leaves its item and comes back; the pointer's safe path comes from `hover-intent.ts`. The chevron is the item's own `::after` |
| shadcn's `DropdownMenuPortal` | Not ported | The content stays where you write it and shows in the top layer |
| `Menu.Arrow`, `Backdrop`, `Viewport` | Not ported | shadcn's menu doesn't draw them; `modal` makes the page inert instead of a backdrop |
| Classes in `style-nova.css` | Same measures and colors: `text-sm` items with `px-1.5 py-1` and `gap-1.5`, `size-4` icons, `text-xs` labels and shortcuts, `rounded-md` choices, `p-1`, `rounded-lg` popup. A `min-h-7` keeps each item 28px tall | `ring-1` becomes a border, drawn in `CanvasText` in forced colors, with a `Highlight` outline on the focused choice. Keyboard focus also draws the shared `--ring` outline, which shadcn's `focus:bg-accent` alone doesn't |
| Fade, zoom and slide in, fade and zoom out | `popupMotion()` from `styles.ts` | As in Popover, over 100ms. Once the script runs, `top-layer.ts` keeps a closing menu, a submenu too, shown and `inert` until it's out, so it takes no input meanwhile; a menu the browser opened before the script ran closes at once |
| Examples: With Radio Group, Radio with Icons | `DropdownMenuThemePicker` | A Light, Dark and System picker on an icon button, with icons drawn with `Icon`, that closes on a choice |
| Actions and checkboxes in use | Table's `TableWithActions`, the Data Table's Columns menu and `PaymentActions` | See [Table](table.md) and [Data Table](data-table.md); `bun run table-examples` shows them |
| Docs examples | `DropdownMenuDemo`, `DropdownMenuBasic`, `DropdownMenuSubmenu`, `DropdownMenuShortcuts`, `DropdownMenuIcons`, `DropdownMenuCheckboxes`, `DropdownMenuCheckboxesIcons`, `DropdownMenuRadioGroupDemo`, `DropdownMenuRadioIcons`, `DropdownMenuDestructive`, `DropdownMenuAvatar`, `DropdownMenuComplex`, `DropdownMenuRtl` | `bun run menu-examples` shows more menus of these parts |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The trigger is a button with `aria-haspopup="menu"`, `aria-controls` and `aria-expanded`; the content is a menu named by its trigger; choices are `menuitemradio` with `aria-checked` in a named group, in the server HTML too. The chosen one shows a check mark.
- Enter, Space and ArrowDown open it on the first choice, ArrowUp on the last; the arrows loop; Home, End and typing move focus; Enter and Space choose.
- A choice reports its value once, closes the menu and puts focus back on the trigger; the current choice again reports nothing. Escape closes it with focus back on the trigger; Tab and Shift+Tab close it and move on from the trigger.
- The focused choice draws a 2px `--ring` outline at 3:1 or more against the menu in both themes with more contrast, while the check sits on another choice.
- A press elsewhere closes it; a modal menu makes the page inert until it closes.
- Touch opens it, chooses and closes it with a tap elsewhere.
- Two pickers keep their own choice and ids.
- An action is a `menuitem`: a click, Enter or Space runs it once, closes the menu and puts focus back on the trigger; a listener that cancels keeps it open. A disabled action takes focus from the arrow keys and typed letters, not from the pointer, and never runs. When the action removes the trigger, focus stays on the page's controls, not the page itself.
- A mouse press opens it before the release in Chromium, Firefox and WebKit. Letting go over an action, an option or a link after moving there runs it once, with its own closing; a quick click keeps the menu open; letting go outside closes it without a choice, and over a disabled item runs nothing. A canceled press, one the menu closed under and one let go outside the window run nothing, and the next press opens and chooses as before. The trigger follows only the press that began on it: another pointer's release, a canceled press and a trigger that left mid-press leave each later click and key opening or closing its own menu once.
- An option is a `menuitemcheckbox` with `aria-checked`: a click, Enter or Space turns it on or off and keeps the menu open; a controlled option the owner declines keeps its state; Escape closes the menu with focus on the trigger.
- Without JavaScript, the trigger opens the menu natively, and neither it nor a choice submits a form.
- It stays beside its trigger at both edges of a phone screen, and fits 320px with text at 200%.
- In right-to-left text it lines up with the trigger's right edge, and the check sits at the left end.
- axe-core finds no WCAG 2.2 A or AA violation with menus open, in both themes.
- A submenu opens under the resting pointer after its delay, but not when its item became disabled meanwhile, and with a click, Enter, Space or the inward arrow at its first item; the other arrow and Escape close it with focus back on its item, and it stays closed while the pointer still rests there. In right-to-left text it opens to the left, and the arrows swap. Tab from a submenu closes every menu and moves on from the trigger.
- A group is named by its label once the menu runs, or on the server by the ids its caller writes; the keys skip labels and separators; Space follows a link item, and following it closes the menu.
- Each mixin works on the caller's own element: a plain button as the trigger, from the server's HTML and once it hydrates; a button item whose canceled `MenuSelectEvent` keeps the menu open; a real link item that navigates, or stays where it is when its select is canceled; a label that names its group and lets go of it when it leaves; an option that follows its `checked` option.
- A trigger that also carries a tooltip keeps `aria-haspopup` and the tooltip's description, and a press opens the menu and closes the tooltip.
- A disabled menu keeps its trigger disabled and stays closed.
- Without reduced motion it grows, slides and fades in and shrinks and fades out, and a closing menu takes no presses; its border is `CanvasText` and the focused choice's outline `Highlight` in forced colors.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested.
- Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated in Chromium and Firefox, not tested in Windows.
- This isn't an accessibility certification.

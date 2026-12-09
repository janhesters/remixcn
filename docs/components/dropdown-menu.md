# Dropdown Menu

A button that opens a menu: actions, such as a row's Edit and Delete, options that turn on and off, such as a table's columns, or choices of which one is chosen, such as a theme picker with Light, Dark and System. The menu is a native `popover` element in the top layer. A mouse press, a tap, Enter, Space or an arrow key opens it. The arrow keys, Home, End and typed letters move between its items, skipping disabled ones, and Enter, Space or a click activates one. A press can go on to an item: letting go over it activates it, and letting go elsewhere closes the menu. An action, a choice and Escape close it and return focus to the trigger; an option keeps it open. Tab closes it and moves on from the trigger, and a press elsewhere closes it.

The port covers the single-choice picker approved on #83, the actions and options the Table and Data Table examples need (#21), and the parts [Context Menu](context-menu.md) and [Menubar](menubar.md) share with it (#16): the root, a trigger that composes with Button, the popup, actions, links, options, a radio group and its choices, groups with labels, separators, shortcuts and submenus. This file also holds the menu engine those two build on, and each part takes its `data-slot` from the menu it's in, such as `context-menu-item` inside a Context Menu.

- Source: `registry/ui/dropdown-menu.tsx`. Needs `registry/lib/theme.css`, `styles.ts`, `icons.tsx`, `composite.ts`, `layer.ts`, `focus-scope.ts`, `modal.ts`, `anchor-position.ts`, `hover-intent.ts`, `portal.tsx` and `top-layer.ts`.
- Example: `registry/examples/dropdown-menu-example.tsx`, which also uses `registry/ui/button.tsx`, so the item depends on `@remixcn/button` and one `npx shadcn@latest add @remixcn/dropdown-menu` installs both. Run it with `bun run dropdown-menu-examples`.
- Upstream: shadcn/ui [`dropdown-menu.tsx`](https://github.com/shadcn-ui/ui/blob/055aa6b7837b1808456a24beb4c97a677864aa82/apps/v4/registry/bases/base/ui/dropdown-menu.tsx), the same file as at the catalog's pinned commit, its classes in [`style-nova.css`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/styles/style-nova.css), shadcn's default style (#232; Mira's before), its [docs](https://ui.shadcn.com/docs/components/base/dropdown-menu), and [Base UI 1.6.0's Menu](https://github.com/mui/base-ui/tree/b34551d644f2e58ebf8fc1050d949f6654ceca6c/packages/react/src/menu) ([docs](https://base-ui.com/react/components/menu.md)).

## Usage

```tsx
import { buttonVariants } from '#remixcn/ui/button.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
  dropdownMenuValueChangeType,
} from '#remixcn/ui/dropdown-menu.tsx'

<DropdownMenu>
  <DropdownMenuTrigger aria-label={`Theme: ${label}`} mix={buttonVariants({ variant: 'outline', size: 'icon' })}>
    <SunIcon />
  </DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuRadioGroup
      aria-label="Theme"
      value={theme}
      mix={on(dropdownMenuValueChangeType, (event) => {
        theme = event.value
        handle.update()
      })}
    >
      <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
      <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
    </DropdownMenuRadioGroup>
  </DropdownMenuContent>
</DropdownMenu>
```

You supply the labels, the current value and what happens on a change. The parts run in the browser inside your client entry, like Button: they take your mixins, which can't cross from the server into an entry. Put the menu in a component you mark with `clientEntry(...)`, as the example does.

## API

### `DropdownMenu`

Groups the parts and holds whether the menu is open. It renders no element.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` | | Whether it's open, for a menu you control. Update it from `DropdownMenuOpenChangeEvent` |
| `defaultOpen` | `boolean` | `false` | Whether it starts open. It takes no focus then |
| `modal` | `boolean` | `true` | Whether the page behind it waits: it can't be scrolled or used, and a press outside only closes the menu |
| `disabled` | `boolean` | `false` | Disables its trigger, and the menu closes and stays closed |

### `DropdownMenuTrigger` and `dropdownMenuTrigger()`

`DropdownMenuTrigger` is a native `<button type="button">` that opens and closes the menu. It takes every button prop and `mix`. Give it a Button's look with `mix={buttonVariants({ variant: 'outline' })}`.

`dropdownMenuTrigger()` makes any element the trigger, such as `<button type="button" mix={[buttonVariants(), dropdownMenuTrigger()]}>`. It keeps the element's own `id` and `data-slot`.

A mouse press toggles the menu before the button comes up, and the click that ends a quick press keeps it as it is. Held on, the press goes on into the menu: letting go over an item after the pointer moved more than 4 pixels or rested 300 ms activates the item through its own click, once, so its listeners, link and closing run as on a click. Letting go over a disabled item, a submenu's item that opens it, a label or the trigger leaves the menu open, and letting go anywhere else closes it with `'outside-press'`. A canceled pointer, the menu closing and its removal end the press. The click that ends a press counts as the press's only while that same pointer's press lasts: another pointer's release doesn't end it, and a canceled press or a trigger that leaves does. A tap opens it on its click, and a `pointerdown` listener of yours that calls `preventDefault()` first leaves the trigger to its click. Enter and Space open it with focus on the first choice; ArrowDown opens it on the first choice and ArrowUp on the last. The trigger renders `aria-haspopup="menu"`, `aria-controls` with the content's id, `aria-expanded` once the menu runs, and `data-popup-open` while open.

### `DropdownMenuContent`

The menu: a `<div role="menu">` in the top layer, named by its trigger. It takes every `div` prop and `mix`, and:

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right' \| 'inline-start' \| 'inline-end'` | `'bottom'` | The side of the trigger. Inline sides follow the text direction |
| `sideOffset` | `number` | `4` | The gap to the trigger, in pixels |
| `align` | `'start' \| 'center' \| 'end'` | `'start'` | The alignment along that side. Start and end follow the text direction |
| `alignOffset` | `number` | `0` | A shift away from the aligned edge, in pixels |
| `collisionPadding` | `number` | `5` | Space to keep from the viewport's edges, in pixels |
| `collisionBoundary` | `Element \| null` | | An element whose box also limits where it goes |
| `collisionAvoidance` | `{ side?: 'flip' \| 'none'; align?: 'shift' \| 'none' }` | flip and shift | Whether it flips to the other side and shifts along the edge to stay in view |
| `finalFocus` | `HTMLElement \| (() => HTMLElement \| null) \| false` | the trigger | What to focus when it closes, or `false` to leave focus alone |

It renders `data-open` or `data-closed`, and while open `data-side`, `data-align`, and the CSS variables `--anchor-width`, `--anchor-height`, `--available-width`, `--available-height` and `--transform-origin`. It's at least as wide as its trigger and 8rem, as wide as its longest choice, never wider or taller than the room beside the trigger, and scrolls what doesn't fit. A wider minimum you set, such as `min(14rem, var(--available-width, 100%))`, should keep that room as its limit.

### `DropdownMenuItem`

An action: `<button type="button" role="menuitem">`. Run it from your own `on('click', …)`, which a click, Enter or Space fires. Then the item closes the menu, and focus returns to the trigger, or to the content's `finalFocus`. When the action removed the trigger, such as a row's Delete, focus goes to a neighbor of the trigger, never the page. Call `preventDefault()` in your listener to keep the menu open, such as when the action failed. It takes every button prop, `mix`, and:

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'default' \| 'destructive'` | `'default'` | `'destructive'` draws an action that deletes or can't be undone in the destructive color |
| `inset` | `boolean` | `false` | Indents its text to line up with items that show a mark at the start |
| `closeOnClick` | `boolean` | `true` | Whether activating it closes the menu |
| `disabled` | `boolean` | | A native disabled button: the keys and the pointer skip it, and it can't be activated |

Bind an action to what it acts on by a stable ID in your listener, such as `on('click', () => remove(row.id))`, never by its place on the page.

### `DropdownMenuCheckboxItem`

An option that turns on and off: `<button type="button" role="menuitemcheckbox">` with `aria-checked`, `data-checked` and a check mark at its end while it's on. A click, Enter or Space sends `DropdownMenuCheckedChangeEvent` on it with the next state, and the menu stays open for the next option. It takes every button prop, `mix`, `inset` and `disabled` as `DropdownMenuItem` does, and:

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `checked` | `boolean` | | Whether it's on, for an option you control. Update it from `DropdownMenuCheckedChangeEvent` |
| `defaultChecked` | `boolean` | `false` | Whether it starts on, for an option that keeps its own state |
| `closeOnClick` | `boolean` | `false` | Whether turning it on or off closes the menu |

```tsx
<DropdownMenuCheckboxItem
  checked={!hidden.has('status')}
  mix={on(dropdownMenuCheckedChangeType, (event) => {
    hidden = event.checked ? without(hidden, 'status') : with(hidden, 'status')
    handle.update()
  })}
>
  Status
</DropdownMenuCheckboxItem>
```

### `DropdownMenuLinkItem`

A native link as an item: `<a role="menuitem">`. It navigates as any link does, also before the menu's script runs. Enter follows it natively, and Space too. Following it closes the menu. It takes every link prop, `mix`, `inset`, and `closeOnClick` (default `true`).

### `DropdownMenuGroup`, `DropdownMenuLabel` and `DropdownMenuSeparator`

`DropdownMenuGroup` is a `<div role="group">` around related items. A `DropdownMenuLabel` inside it names it, through `aria-labelledby`; inside a `DropdownMenuRadioGroup`, the label names the radio group. The label takes `inset`. `DropdownMenuSeparator` is a `<div role="separator">` between groups. The keys skip labels and separators, since they aren't items. Native markup, as in the Data Table's row actions, still works.

### `DropdownMenuShortcut`

A `<span>` at the end of an item that shows the keys that run it, such as `⌘E`. It only shows them: your app listens for the keys itself. In right-to-left text it still sits at the item's end, and its keys keep their order, so `⌘E` doesn't read as `E⌘`: it lays out its text in the direction of its first letter (`unicode-bidi: plaintext`).

### `DropdownMenuSub`, `DropdownMenuSubTrigger` and `DropdownMenuSubContent`

`DropdownMenuSub` groups a submenu: it renders no element and takes `open`, `defaultOpen`, `disabled` and `closeParentOnEsc` (default `false`: Escape closes only the submenu). `DropdownMenuSubTrigger` is the item that opens it, `<button type="button" role="menuitem" aria-haspopup="menu">` with a chevron that points at the submenu. The pointer resting on it opens it after `delay` (default `100` ms), unless `openOnHover` is `false`, or the item was disabled when the pointer arrived or is when the delay ends, such as by a disabled `<fieldset>` around it (an item in a disabled fieldset's first `<legend>` stays enabled, as the browser has it); a click, Enter, Space and the arrow that points at the submenu open it at its first item, and the other arrow closes it. It takes `inset` and `closeDelay` too. `DropdownMenuSubContent` is a `DropdownMenuContent` beside the item, on `'inline-end'` with shadcn's offsets, so in right-to-left text it opens to the left.

`DropdownMenuPortal` is shadcn's portal part. `DropdownMenuContent` renders through Remix's `Portal` itself once it runs, so this part renders its children where they are.

### `DropdownMenuRadioGroup` and `DropdownMenuRadioItem`

`DropdownMenuRadioGroup` is a `<div role="group">` that holds which choice is chosen: `value`, for a group you control, or `defaultValue`. Name it with `aria-label` when the trigger's name doesn't say what the choices are for. Choosing another choice sends `DropdownMenuValueChangeEvent` on it, once. Choosing the current one again closes the menu and sends nothing.

`DropdownMenuRadioItem` is `<button type="button" role="menuitemradio">` with its `value`, `aria-checked`, `data-checked` and a check mark at its end while it's the chosen one. A click, Enter or Space chooses it. It takes every button prop, `mix`, and `closeOnClick` (default `true`): set it to `false` to keep the menu open after a choice.

### Events

| Event | Dispatched on | Bubbles | `preventDefault()` |
| --- | --- | --- | --- |
| `DropdownMenuOpenChangeEvent` (`dropdownMenuOpenChangeType`) | the content, before it opens or closes | No | keeps the current state |
| `DropdownMenuValueChangeEvent` (`dropdownMenuValueChangeType`) | the radio group, before another choice is chosen | Yes | keeps the current choice and the menu open |
| `DropdownMenuCheckedChangeEvent` (`dropdownMenuCheckedChangeType`) | the option, before it turns on or off | Yes | keeps its current state |

Each has `cause`, the event that asked. `DropdownMenuOpenChangeEvent` has `open`, the next state, and `reason`: `'trigger-press'`, `'item-press'`, `'list-navigation'` (an arrow key), `'escape-key'`, `'outside-press'`, `'focus-out'` (Tab or focus leaving) `'trigger-hover'` (a submenu or a menubar menu under the pointer), `'sibling-open'` (another menubar menu opens), `'sibling-close-refused'` (a menubar menu stays closed because the open one refused to close), `'parent-dismissed'` (the menu around a submenu closed) or `'trigger-removed'`. `DropdownMenuValueChangeEvent` has `value`, and `DropdownMenuCheckedChangeEvent` `checked`, the next state.

```tsx
<DropdownMenuContent mix={on(dropdownMenuOpenChangeType, (event) => { open = event.open; handle.update() })}>
```

### Also exported

The types `DropdownMenuProps`, `DropdownMenuContentProps`, `DropdownMenuItemProps`, `DropdownMenuLinkItemProps`, `DropdownMenuCheckboxItemProps`, `DropdownMenuRadioGroupProps`, `DropdownMenuRadioItemProps`, `DropdownMenuLabelProps`, `DropdownMenuSubProps`, `DropdownMenuSubTriggerProps`, `DropdownMenuSubContentProps`, `DropdownMenuOpenChangeReason` and `CollisionAvoidance`. `MenuRoot`, `useMenu`, `menuOfTrigger` and their types are the engine Context Menu and Menubar build on; an app doesn't need them.

## Composition

- **Without JavaScript.** Until the menu runs, the trigger opens it natively with `popovertarget`. The browser shows it in the middle of the screen, and Escape or a press elsewhere closes it. Its items are `<button type="button">`, so they submit no form around the menu, and do nothing else. A menu of actions should keep its trigger off until it runs, as the table examples do, and say why. A page that renders a menu outside any client entry keeps this native menu.
- **Where it renders.** Once its client entry runs, the content renders through Remix's `Portal` into the body, or into the dialog, popover or form around its trigger, or an element marked with `data-portal-container`, and a submenu renders at the end of the menu that holds its item. So a menu inside a modal dialog stays usable, a submenu still counts as inside its menu, and Escape closes the submenu before its menu. It keeps the `dir`, `lang` and `data-theme` it had beside its trigger, and handles Tab itself, as before. A listener, theme token or disabled `<fieldset>` on a wrapper around the trigger reaches it only once you mark that wrapper with `data-portal-container`; a fieldset inside the menu, around a submenu's item, still disables it. Server HTML stays in place, and so does a menu the browser opened or focused before the script runs. Without `Portal`, as in an app locked to a `remix/component` from before Remix 3.4.0, it renders in place.
- **Stays in the document.** The content renders while closed, hidden, so the trigger's `aria-controls` always points at it.
- **Modal.** By default the rest of the page is inert while the menu is open and doesn't scroll, and a press or tap outside only closes the menu. The trigger stays usable, so it can close it. With `modal={false}`, the page stays usable, and a press outside closes the menu and still reaches what you pressed.
- **Several menus.** Each menu holds its own state and choice. A press in one non-modal menu is outside another, so it closes the other.
- **Pointer and touch.** The pointer focuses the item it rests on, unless it's disabled. On touch, a tap opens the menu and another chooses.
- **Focus.** The focused choice gets the accent background, as in shadcn, and the shared 2px `--ring` outline from `focusRing()` when the keyboard moved focus there, so it stays easy to find when the check mark is on another choice.
- **Clipping.** The menu sits in the top layer, so a box with `overflow: hidden` around the trigger doesn't clip it.
- **Overrides.** A `css()` you pass with `mix` renders after the part's own rule, so it wins, as in `mix={css({ minWidth: 'min(14rem, var(--available-width, 100%))' })}`.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `DropdownMenu` on Base UI's `Menu.Root` | `DropdownMenu` | |
| Root `open`, `defaultOpen`, `modal` | Same | Base UI's default: modal. The arrows always loop |
| Root `onOpenChange` | `DropdownMenuOpenChangeEvent` on the content | Cancelable, like `eventDetails.cancel()` |
| Root `disabled` | Same | |
| Root `loopFocus`, `orientation`, `highlightItemOnHover`, `actionsRef`, `onOpenChangeComplete`, `handle`, `triggerId` | Not ported | A vertical menu with one trigger that loops, focused under the pointer; no exit animation to wait for |
| `DropdownMenuTrigger` on `Menu.Trigger` | `DropdownMenuTrigger` and `dropdownMenuTrigger()` | `dropdownMenuTrigger()` replaces `render` and `nativeButton` |
| Trigger opens on press and drags to an item | Same | Select's guard decides a release: the pointer moved more than 4 pixels or rested 300 ms, where Base UI waits 200 ms. A release outside the menu and trigger closes it, as Base UI's `'cancel-open'` does, with `'outside-press'` |
| Trigger `openOnHover`, `delay`, `closeDelay` | On `DropdownMenuSubTrigger` only | A root menu opens on press; Menubar opens its menus under the pointer once one is open |
| Trigger `data-popup-open` | Same | `data-pressed` isn't ported |
| `DropdownMenuContent` on `Portal`, `Positioner` and `Popup` | `DropdownMenuContent`, a native popover, rendered through `portal.tsx` | Once its client entry runs, Remix's `Portal` renders it into the body, or the dialog, popover or form around its trigger, or an element marked with `data-portal-container`, which stand in for `container`; a submenu renders at the end of its menu. Server HTML, and a menu opened or focused before hydration, stays in place. Without `Portal`, it renders in place |
| Positioner `side`, `align`, `sideOffset`, `alignOffset` | Same, with shadcn's defaults | Offsets are numbers; the offset functions aren't ported |
| Positioner `collisionPadding`, `collisionBoundary`, `collisionAvoidance` | Same as Popover | `collisionBoundary` takes an element |
| Positioner `sticky`, `positionMethod`, `disableAnchorTracking`, `arrowPadding`, `anchor` | Not ported | Always fixed, tracked, against its trigger |
| Popup `finalFocus` | Same | `initialFocus` isn't ported: keys focus the first or last choice, a click the menu itself |
| `w-(--anchor-width)` | At least the trigger's width and 8rem, else as wide as its choices | shadcn's popup takes the trigger's width, which wraps choices under a narrow trigger |
| `Menu.RadioGroup`, `RadioItem`, `RadioItemIndicator` | `DropdownMenuRadioGroup`, `DropdownMenuRadioItem` with its check mark | `onValueChange` becomes `DropdownMenuValueChangeEvent`; values are strings; the indicator isn't a separate part. `closeOnClick` defaults to `true`, not `false`, since the approved picker closes on a choice. The group's and items' `disabled` aren't ported |
| Item `label` | Not ported | Typed letters match the item's text |
| `Menu.Item`, shadcn's `DropdownMenuItem` with `variant` and `inset` | `DropdownMenuItem` | `onClick` becomes your `on('click', …)`; `preventDefault()` there keeps the menu open, like `eventDetails.cancel()`. `closeOnClick` defaults to `true`. `disabled` is the native attribute, so a disabled item isn't focusable; Base UI keeps it focusable with `aria-disabled` |
| `Menu.CheckboxItem`, `CheckboxItemIndicator`; shadcn's `DropdownMenuCheckboxItem` | `DropdownMenuCheckboxItem` with its check mark | `onCheckedChange` becomes `DropdownMenuCheckedChangeEvent`, cancelable. `closeOnClick` defaults to `false`, as in Base UI. The indicator isn't a separate part |
| `Menu.Group`, `GroupLabel`, `Separator`; shadcn's `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuSeparator` | `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuSeparator` | The label names its group with `aria-labelledby`; the separator is a `div`, as in Base UI. Native markup, as in the Data Table's row actions, still works |
| `Menu.LinkItem` | `DropdownMenuLinkItem` | A native `<a>`, which works before the script runs; Space follows it too |
| shadcn's `DropdownMenuShortcut` | `DropdownMenuShortcut` | Keeps its keys' order in right-to-left text, which shadcn's doesn't |
| `Menu.SubmenuRoot`, `SubmenuTrigger`; shadcn's `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent` | `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent` | Opens on hover with Base UI's 100 ms delay, a click, Enter, Space or the inward arrow; the pointer's safe path comes from `hover-intent.ts` |
| shadcn's `DropdownMenuPortal` | `DropdownMenuPortal` | Renders its children in place: the content renders through `portal.tsx` itself |
| `Menu.Arrow`, `Backdrop`, `Viewport` | Not ported | shadcn's menu doesn't draw them; `modal` makes the page inert instead of a backdrop |
| Classes in `style-nova.css` | Same measures and colors: `text-sm` items with `px-1.5 py-1` and `gap-1.5`, `size-4` icons, `text-xs` labels and shortcuts, `rounded-md` choices, `p-1`, `rounded-lg` popup. A `min-h-7` keeps each item 28px tall | `ring-1` becomes a border, drawn in `CanvasText` in forced colors, with a `Highlight` outline on the focused choice. Keyboard focus also draws the shared `--ring` outline, which shadcn's `focus:bg-accent` alone doesn't |
| Fade, zoom and slide in and out | A fade in and out | A transform would move the box the positioning measures. Once the script runs, `top-layer.ts` keeps a closing menu, a submenu too, shown and `inert` until its fade ends, so it takes no input meanwhile; a menu the browser opened before the script ran closes at once |
| Examples: With Radio Group, Radio with Icons | `DropdownMenuThemePicker` | A Light, Dark and System picker on an icon button, with icons drawn with `Icon`, that closes on a choice |
| Actions and checkboxes in use | Table's `TableWithActions`, the Data Table's Columns menu and `PaymentActions` | See [Table](table.md) and [Data Table](data-table.md); `bun run table-examples` shows them |
| Examples with groups, shortcuts, submenus and links | Context Menu's and Menubar's examples | `bun run menu-examples` shows them, with the fixture's own Dropdown Menu of these parts |
| Every other example | Not ported | The theme picker stays the one Dropdown Menu example (#115) |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The trigger is a button with `aria-haspopup="menu"`, `aria-controls` and `aria-expanded`; the content is a menu named by its trigger; choices are `menuitemradio` with `aria-checked` in a named group, in the server HTML too. The chosen one shows a check mark.
- Enter, Space and ArrowDown open it on the first choice, ArrowUp on the last; the arrows loop; Home, End and typing move focus; Enter and Space choose.
- A choice reports its value once, closes the menu and puts focus back on the trigger; the current choice again reports nothing. Escape closes it with focus back on the trigger; Tab and Shift+Tab close it and move on from the trigger.
- The focused choice draws a 2px `--ring` outline at 3:1 or more against the menu in both themes, while the check sits on another choice.
- A press elsewhere closes it; a modal menu makes the page inert until it closes.
- Touch opens it, chooses and closes it with a tap elsewhere.
- Two pickers keep their own choice and ids.
- An action is a `menuitem`: a click, Enter or Space runs it once, closes the menu and puts focus back on the trigger; a listener that cancels keeps it open. A disabled action is skipped by the arrow keys and the pointer and never runs. When the action removes the trigger, focus stays on the page's controls, not the page itself.
- A mouse press opens it before the release in Chromium, Firefox and WebKit. Letting go over an action, an option or a link after moving there runs it once, with its own closing; a quick click keeps the menu open; letting go outside closes it without a choice, and over a disabled item runs nothing. A canceled press, one the menu closed under and one let go outside the window run nothing, and the next press opens and chooses as before. The trigger follows only the press that began on it: another pointer's release, a canceled press and a trigger that left mid-press leave each later click and key opening or closing its own menu once.
- An option is a `menuitemcheckbox` with `aria-checked`: a click, Enter or Space turns it on or off and keeps the menu open; a controlled option the owner declines keeps its state; Escape closes the menu with focus on the trigger.
- Without JavaScript, the trigger opens the menu natively, and neither it nor a choice submits a form.
- It stays beside its trigger at both edges of a phone screen, and fits 320px with text at 200%.
- In right-to-left text it lines up with the trigger's right edge, and the check sits at the left end.
- axe-core finds no WCAG 2.2 A or AA violation with menus open, in both themes.
- A submenu opens under the resting pointer after its delay, but not when its item became disabled meanwhile, and with a click, Enter, Space or the inward arrow at its first item; the other arrow and Escape close it with focus back on its item. In right-to-left text it opens to the left, and the arrows swap. Tab from a submenu closes every menu and moves on from the trigger.
- A group is named by its label; the keys skip labels and separators; Space follows a link item, and following it closes the menu.
- A disabled menu keeps its trigger disabled and stays closed.
- It fades in and out without reduced motion, and a closing menu takes no presses during its fade; its border is `CanvasText` and the focused choice's outline `Highlight` in forced colors.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested.
- Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated in Chromium and Firefox, not tested in Windows.
- This isn't an accessibility certification.

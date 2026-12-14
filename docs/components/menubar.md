# Menubar

A row of menu buttons, as at the top of a desktop app. The arrow keys move between the buttons and Arrow Down opens a menu; inside a menu, Arrow Left and Right move to the menu beside it. Once a menu is open, the pointer opens the others by moving onto their buttons. Inside, each menu is [Dropdown Menu](dropdown-menu.md)'s engine.

- Source: `registry/ui/menubar.tsx`. Needs `registry/ui/dropdown-menu.tsx` and its helpers, `registry/lib/theme.css`, `styles.ts` and `composite.ts`.
- Examples: `registry/examples/menubar-example.tsx`. Run them with `bun run menu-examples`.
- Upstream: shadcn/ui [`menubar.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/menubar.tsx), its [docs](https://ui.shadcn.com/docs/components/base/menubar), and [Base UI Menubar](https://base-ui.com/react/components/menubar.md).

## Usage

```tsx
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from '#remixcn/ui/menubar.tsx'

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>
        New invoice <MenubarShortcut>⌘N</MenubarShortcut>
      </MenubarItem>
    </MenubarContent>
  </MenubarMenu>
  <MenubarMenu>
    <MenubarTrigger>Edit</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>Undo</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

Put it in a component you mark with `clientEntry(...)`, as the examples do.

## API

### `Menubar`

A `<div role="menubar">` with one tab stop: the arrow keys move between its buttons, past disabled ones. It takes every `div` prop but `role`, `mix`, and:

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | The direction the buttons run, and the arrows that move between them |
| `loopFocus` | `boolean` | `true` | Whether the arrows wrap from the last button to the first, and from the last menu to the first |
| `modal` | `boolean` | `true` | Whether the page waits while a menu is open. The menubar itself stays usable |
| `disabled` | `boolean` | `false` | Keeps every menu closed |

It renders `aria-orientation`, `data-orientation`, `data-modal` and, while a menu is open, `data-has-submenu-open`. On a narrow screen its buttons wrap.

### `MenubarMenu`

Groups one menu: its `MenubarTrigger` and `MenubarContent`. It renders no element. Each menu holds whether it's open, as Base UI's `Menu.Root` in shadcn's Base UI Menubar does; `modal` comes from the menubar.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `open` | `boolean` | | Whether the menu is open, for a menu you control. Update it from `onOpenChange` |
| `defaultOpen` | `boolean` | `false` | Whether the menu starts open. It takes no focus then |
| `onOpenChange` | `(open, details) => void` | | Called before the menu opens or closes, after its `MenuOpenChangeEvent`, with the next state and `details`: `reason`, `cause` and `cancel()`, which keeps the menu as it is. See [Switching menus](#composition) |
| `disabled` | `boolean` | `false` | Disables its button; the menu closes and stays closed |

### `MenubarTrigger`

A native `<button type="button" role="menuitem">` with the menubar's button style. A mouse press opens its menu with focus on the menu, and the press can go on to an item, as on [Dropdown Menu](dropdown-menu.md#dropdownmenutrigger-and-dropdownmenutrigger)'s trigger; Enter, Space and Arrow Down open it at its first item, and Arrow Up at its last. In a vertical menubar, the arrow toward the menu opens it. It renders Dropdown Menu's trigger attributes.

### `MenubarContent` and the other parts

`MenubarContent` is an element with Dropdown Menu's `menu.content()` and the menubar's defaults: below its button with `sideOffset={8}` and `alignOffset={-4}`, or at `'inline-end'` in a vertical menubar, and at least 9rem wide.

`MenubarItem`, `MenubarLinkItem`, `MenubarCheckboxItem`, `MenubarRadioGroup`, `MenubarRadioItem`, `MenubarGroup`, `MenubarLabel`, `MenubarSeparator`, `MenubarShortcut`, `MenubarSub`, `MenubarSubTrigger`, `MenubarSubContent` and `MenubarPortal` are Dropdown Menu's parts under these names. Inside a menubar they render `data-slot="menubar-…"` and take shadcn's menubar styles: checkbox and radio items show their check at the start, and labels are as large as items. See [Dropdown Menu](dropdown-menu.md#api) for their props.

### Events and also exported

`MenuOpenChangeEvent`, `MenuSelectEvent`, `MenuCheckedChangeEvent` and `MenuValueChangeEvent`, with their `onMenu…()` mixins, are re-exported. Each menu dispatches `MenuOpenChangeEvent` on its content before `onOpenChange`. Canceling the event keeps the menu as it is and ends the request, so `onOpenChange` isn't called; `'sibling-close-refused'` is the one notice it gets either way. The arrows that move to the next menu ask with `'list-navigation'`, and the pointer with `'trigger-hover'`. The types `MenubarProps`, `MenubarMenuProps`, `MenubarMenuOpenChangeDetails`, `MenuOpenChangeReason` and the props of every part under its menubar name are exported too.

## Composition

- **Keys.** In the menubar, Arrow Left and Right (Up and Down when vertical), Home and End move between the buttons, mirrored in right-to-left text. Inside a menu, Arrow Left and Right first open or close a submenu, then move to the menu beside it, at its first item, wrapping past disabled menus. Escape closes the menu with focus back on its button. Tab leaves the menubar.
- **Switching menus.** Moving from File to Edit, by the arrows or the pointer, first asks Edit to open with its usual reason. If Edit declines, by canceling its event, calling `cancel()`, or, for an Edit you control, keeping `open` as `false` in the render that follows, nothing else happens: File keeps its focus, its layer and its open state. A controlled Edit stays closed until that render shows it open. Only then is File asked to close with `'sibling-open'`. If File closes, only Edit is open. If File cancels, or its owner keeps `open` as `true`, File stays the only open menu, with its layer and focus on its button, and Edit stays closed, also when its owner already set its `open` to `true`. Edit then hears `onOpenChange(false)` once with `'sibling-close-refused'`, so its owner can reset its state. A controlled Edit whose owner keeps `true` stays closed until it asks to open again.
- **Menus that change.** A menu that leaves the page while open is gone with its state, so it comes back closed. An uncontrolled menu that is disabled closes and stays closed once enabled again, as Dropdown Menu's does.
- **Pointer.** With a menu open, moving onto another button opens its menu at once and closes the first. A press on a button whose menu the pointer opened keeps it open, and can go on to an item; a second press closes it.
- **Modal.** By default, the page around the menubar is inert and doesn't scroll while a menu is open, however it opened: by a press, by the pointer moving onto its button, or by the keys. The menubar's buttons stay usable, so you can switch menus, also with a tap: a press or tap on another button asks its menu to open, as under Switching menus, and doesn't close the open one as a press outside it. With `modal={false}`, the page stays usable.
- **Without JavaScript.** Each button opens its menu natively, as Dropdown Menu's does.
- **Where it renders.** Once its client entry runs, each menu renders through Remix's `Portal` at the end of the body, or of the dialog, popover or form around the menubar, as [Dropdown Menu](dropdown-menu.md)'s does, and a submenu at the end of its menu. Its buttons stay in the menubar. Without `Portal`, the menus render in place.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Menubar` on Base UI's `Menubar` | `Menubar` | `orientation`, `loopFocus`, `modal`, `disabled` and its data attributes are ported; roving focus comes from `composite.ts` |
| `MenubarMenu` on shadcn's `DropdownMenu`, on Base UI's `Menu.Root` | `MenubarMenu` on Dropdown Menu's `MenuRoot` | `open`, `defaultOpen`, `onOpenChange(open, details)` and `disabled` per menu, as in shadcn's Base UI Menubar (R-1191). A refused `'sibling-open'` close keeps the open menu and tells the other `'sibling-close-refused'`, a reason RemixCN adds so a controlled menu can reset its state |
| `MenubarTrigger` on shadcn's `DropdownMenuTrigger` | `MenubarTrigger`, a button with role `menuitem` | shadcn's `cn-menubar-trigger` style. A tap on another button switches menus, as Base UI's does; a press on it asks with `'sibling-open'` rather than closing the open menu as a press outside, so a refused switch keeps it open |
| `MenubarContent` with `align="start"`, `alignOffset={-4}`, `sideOffset={8}` | Same defaults | A vertical menubar's menus show on `'inline-end'`, as Base UI's do |
| `MenubarItem`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Group`, `Label`, `Separator`, `Shortcut`, `Sub`, `SubTrigger`, `SubContent`, `Portal` | Dropdown Menu's parts | shadcn's menubar wraps its dropdown parts with other slots and classes; here the styles key on `data-slot` |
| — | `MenubarLinkItem` | Dropdown Menu's link item |
| Menubar classes in `style-vega.css` | Same measures and colors for the bar and its buttons; the menus and items take Dropdown Menu's Nova measures and colors | `h-9` becomes a minimum height, and the buttons wrap on a narrow screen |
| Examples: Basic, With Submenu, With Checkboxes, With Radio, With Shortcuts, Format, Insert, Destructive | `MenubarBasic` | One menubar with File, Edit, View and a disabled Share menu |
| Example: Sides | `MenubarSides` | |
| Examples: With Icons, With Inset, In Dialog | Not repeated | The parts are Dropdown Menu's, which `ContextMenuWithIcons` shows with icons |
| — | `MenubarVertical` | Base UI's vertical orientation |
| — | `MenubarControlled` | Two menus the app controls: a kept-open Invoices refuses to close for Reports, which resets on `'sibling-close-refused'` |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The menubar has role `menubar` with `aria-orientation` and one tab stop; its buttons have role `menuitem` with `aria-haspopup="menu"` and name their menus, in the server HTML too.
- The arrows, Home and End move between the buttons past a disabled one; Arrow Down opens a menu at its first item; Escape returns focus to its button.
- Arrow Left and Right move between the open menus, wrapping and skipping a disabled menu, after opening or closing a submenu first.
- Without reduced motion, the menu and submenu it leaves fade out where they were, out of reach: presses land on what's below, and the next menu keeps its keys and Escape; reopening during the fade keeps the menu.
- A press opens a menu before the release, and letting go over an item after moving there runs it once.
- The pointer switches menus once one is open, and a click keeps a menu it opened. A tap on another button switches menus, and a tap or click there leaves a menu that refuses the switch open.
- The page waits behind an open menu while the menubar stays usable; a disabled menubar opens nothing.
- A refused switch, by the keys and the pointer, keeps one open menu, its layer and focus on its button, also when the other menu's owner took the opening; a retry opens only the other menu.
- An open menu that is removed or disabled stays closed when it comes back, and the page stays usable.
- axe-core finds no WCAG 2.2 A or AA violation with a menu open, in both themes.

Not checked, so not claimed:

- Screen readers weren't tested. This isn't an accessibility certification.

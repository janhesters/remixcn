# Menubar

A row of menu buttons, as at the top of a desktop app. The arrow keys move between the buttons and Arrow Down opens a menu; inside a menu, Arrow Left and Right move to the menu beside it. Once a menu is open, the pointer opens the others by moving onto their buttons. Inside, each menu is [Dropdown Menu](dropdown-menu.md)'s engine.

- Source: `registry/ui/menubar.tsx`, which passes on the mixins of `registry/lib/menubar-mixins.tsx`. Needs `registry/ui/dropdown-menu.tsx` and its helpers, `registry/lib/theme.css`, `styles.ts` and `composite.ts`.
- Examples: `registry/examples/menubar-example.tsx`. Run them with `bun run menu-examples`.
- Upstream: shadcn/ui [`menubar.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/menubar.tsx), its [docs](https://ui.shadcn.com/docs/components/base/menubar), and [Base UI Menubar](https://base-ui.com/react/components/menubar.md).

## Usage

```tsx
import { menu, menubar } from '#remixcn/ui/menubar.tsx'

<menubar.Context>
  <div mix={menubar.root()}>
    <menu.Context>
      <button mix={menubar.trigger()}>File</button>
      <div mix={menu.content()}>
        <button mix={menu.item()}>
          New invoice <span mix={menu.shortcut()}>⌘N</span>
        </button>
      </div>
    </menu.Context>
    <menu.Context>
      <button mix={menubar.trigger()}>Edit</button>
      <div mix={menu.content()}>
        <button mix={menu.item()}>Undo</button>
      </div>
    </menu.Context>
  </div>
</menubar.Context>
```

You render every element. `menubar.Context` holds what the bar's menus share, `menubar.root()` makes your element the bar and `menubar.trigger()` each button. Each menu is a [Dropdown Menu](dropdown-menu.md) `menu.Context`, whose roles and events are documented on its page; `menubar.tsx` passes `menu` on, so one import serves. The mixins run inside your client entry, as the examples do.

## API

### `menubar.Context`

Holds the bar's settings and which of its menus is open. It renders no element.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | The direction the buttons run, and the arrows that move between them |
| `loopFocus` | `boolean` | `true` | Whether the arrows wrap from the last button to the first, and from the last menu to the first |
| `modal` | `boolean` | `true` | Whether the page waits while a menu is open. The menubar itself stays usable |
| `disabled` | `boolean` | `false` | Keeps every menu closed |

### `menubar.root()`

Makes the element you render the bar: `role="menubar"` with one tab stop, where the arrow keys move between its buttons, past disabled ones. It renders `aria-orientation`, `data-orientation`, `data-modal`, `data-slot="menubar"` and, while a menu is open, `data-has-submenu-open`. On a narrow screen its buttons wrap. Name it with `aria-label` when the page has more than one.

### `menu.Context` for each menu

Each menu holds whether it's open, as Base UI's `Menu.Root` in shadcn's Base UI Menubar does: `open`, `defaultOpen` and `disabled`, which disables its button and keeps the menu closed. `modal` comes from the bar. Its `menubar.trigger()` joins it to the bar as it renders.

### `menubar.trigger()`

Makes a native `<button>` a menu's button: `type="button"`, `role="menuitem"`, the menubar's button style and Dropdown Menu's trigger attributes, `popovertarget` too, so it opens its menu natively before the script runs. A mouse press opens its menu with focus on the menu, and the press can go on to an item, as on [Dropdown Menu](dropdown-menu.md)'s trigger; Enter, Space and Arrow Down open it at its first item, and Arrow Up at its last. In a vertical menubar, the arrow toward the menu opens it.

### `menu.content()` and the other roles

`menu.content()` takes the menubar's defaults: below its button with `sideOffset={8}` and `alignOffset={-4}`, or at `'inline-end'` in a vertical menubar, as wide as its button and at least 9rem, so a longer choice wraps, as in shadcn. Set a `width` for a wider one. It stays where you write it, inside the bar, and shows in the top layer.

`menu.item()`, `menu.checkboxItem()`, `menu.RadioContext`, `menu.radioGroup()`, `menu.radioItem()`, `menu.group()`, `menu.label()`, `menu.separator()`, `menu.shortcut()` and `menu.subTrigger()` are Dropdown Menu's roles. Inside a menubar they render `data-slot="menubar-…"` and take shadcn's menubar styles: checkbox and radio items show their check at the start, and labels are as large as items. See [Dropdown Menu](dropdown-menu.md#api) for their options.

### Events and also exported

`MenuOpenChangeEvent`, `MenuSelectEvent`, `MenuCheckedChangeEvent` and `MenuValueChangeEvent`, with their `onMenu…()` mixins, are re-exported. Each menu dispatches `MenuOpenChangeEvent` on its content before it opens or closes; listen with `onMenuOpenChange()` on `menu.content()`, and update a controlled `open` from it. Canceling the event keeps the menu as it is and ends the request; `'sibling-close-refused'` is a notice, whose cancel changes nothing. The arrows that move to the next menu ask with `'list-navigation'`, and the pointer with `'trigger-hover'`. The types `MenubarContextProps` and `MenuOpenChangeReason` are exported too.

## Composition

- **Keys.** In the menubar, Arrow Left and Right (Up and Down when vertical), Home and End move between the buttons, mirrored in right-to-left text. Inside a menu, Arrow Left and Right first open or close a submenu, then move to the menu beside it, wrapping past disabled menus. Focus lands on that menu itself, so Arrow Down goes to its first item. Escape closes the menu with focus back on its button. Tab leaves the menubar.
- **Switching menus.** Moving from File to Edit, by the arrows or the pointer, first asks Edit to open with its usual reason. If Edit declines, by canceling its event or, for an Edit you control, keeping `open` as `false` in the render that follows, nothing else happens: File keeps its focus, its layer and its open state. A controlled Edit stays closed until that render shows it open. Only then is File asked to close with `'sibling-open'`. If File closes, only Edit is open. If File cancels, or its owner keeps `open` as `true`, File stays the only open menu, with its layer and focus on its button, and Edit stays closed, also when its owner already set its `open` to `true`. Edit then gets one `MenuOpenChangeEvent` with `open: false` and `'sibling-close-refused'`, so its owner can reset its state. A controlled Edit whose owner keeps `true` stays closed until it asks to open again.
- **Menus that change.** A menu that leaves the page while open is gone with its state, so it comes back closed. An uncontrolled menu that is disabled closes and stays closed once enabled again, as Dropdown Menu's does.
- **Pointer.** With a menu open, moving onto another button opens its menu at once and closes the first. A press on a button whose menu the pointer opened keeps it open, and can go on to an item; a second press closes it.
- **Modal.** By default, the page around the menubar is inert and doesn't scroll while a menu is open, however it opened: by a press, by the pointer moving onto its button, or by the keys. The menubar's buttons stay usable, so you can switch menus, also with a tap: a press or tap on another button asks its menu to open, as under Switching menus, and doesn't close the open one as a press outside it. With `modal={false}`, the page stays usable.
- **Without JavaScript.** Each button opens its menu natively with `popovertarget`, as Dropdown Menu's does.
- **Where it renders.** Each menu stays where you write it, beside its button inside the bar, and shows in the top layer while open, so it keeps the `dir`, `lang` and `data-theme` around it.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Menubar` on Base UI's `Menubar` | `menubar.Context` with `menubar.root()` on the element you render | `orientation`, `loopFocus`, `modal`, `disabled` and its data attributes are ported; roving focus comes from `composite.ts` |
| `MenubarMenu` on shadcn's `DropdownMenu`, on Base UI's `Menu.Root` | Dropdown Menu's `menu.Context` | `open`, `defaultOpen` and `disabled` per menu, and `onOpenChange` as `MenuOpenChangeEvent`, as in shadcn's Base UI Menubar (R-1191). A refused `'sibling-open'` close keeps the open menu and tells the other `'sibling-close-refused'`, a reason RemixCN adds so a controlled menu can reset its state |
| `MenubarTrigger` on shadcn's `DropdownMenuTrigger` | `menubar.trigger()` on a `<button>`, with role `menuitem` | shadcn's `cn-menubar-trigger` style. A tap on another button switches menus, as Base UI's does; a press on it asks with `'sibling-open'` rather than closing the open menu as a press outside, so a refused switch keeps it open |
| `MenubarContent` with `align="start"`, `alignOffset={-4}`, `sideOffset={8}` | `menu.content()`, with the same defaults, in place | A vertical menubar's menus show on `'inline-end'`, as Base UI's do |
| `MenubarItem`, `CheckboxItem`, `RadioGroup`, `RadioItem`, `Group`, `Label`, `Separator`, `Shortcut`, `Sub`, `SubTrigger`, `SubContent`, `Portal` | Dropdown Menu's roles | shadcn's menubar wraps its dropdown parts with other slots and classes; here the styles key on `data-slot`. A link item is an `<a>` with `menu.item()` |
| Menubar classes in `style-nova.css` | Same measures and colors for the bar and its buttons; the menus and items take Dropdown Menu's Nova measures and colors | `h-8` becomes a minimum height, and the buttons wrap on a narrow screen |
| Examples: Basic, With Submenu, With Checkboxes, With Radio, With Shortcuts, Format, Insert, Destructive | `MenubarBasic`, `MenubarSubmenu`, `MenubarCheckbox`, `MenubarRadio` | `MenubarBasic` is one menubar with File, Edit, View and a disabled Share menu |
| Example: Sides | `MenubarSides` | |
| Example: With Icons | `MenubarWithIcons` | |
| Examples: With Inset, In Dialog | Not repeated | The roles are Dropdown Menu's |
| Docs: the demo, RTL | `MenubarDemo`, `MenubarRtl` | |
| — | `MenubarVertical` | Base UI's vertical orientation |
| — | `MenubarControlled` | Two menus the app controls: a kept-open Invoices refuses to close for Reports, which resets on `'sibling-close-refused'` |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The menubar has role `menubar` with `aria-orientation` and one tab stop; its buttons have role `menuitem` with `aria-haspopup="menu"` and name their menus, in the server HTML too.
- The arrows, Home and End move between the buttons past a disabled one; Arrow Down opens a menu at its first item; Escape returns focus to its button.
- Arrow Left and Right move between the open menus, with focus on the menu itself, wrapping and skipping a disabled menu, after opening or closing a submenu first.
- Without reduced motion, the menu and submenu it leaves shrink and fade out where they were, out of reach: presses land on what's below, and the next menu keeps its keys and Escape; reopening meanwhile keeps the menu.
- A press opens a menu before the release, and letting go over an item after moving there runs it once.
- The pointer switches menus once one is open, and a click keeps a menu it opened. A tap on another button switches menus, and a tap or click there leaves a menu that refuses the switch open.
- The page waits behind an open menu while the menubar stays usable; a disabled menubar opens nothing.
- A refused switch, by the keys and the pointer, keeps one open menu, its layer and focus on its button, also when the other menu's owner took the opening; a retry opens only the other menu.
- An open menu that is removed or disabled stays closed when it comes back, and the page stays usable.
- axe-core finds no WCAG 2.2 A or AA violation with a menu open, in both themes.

Not checked, so not claimed:

- Screen readers weren't tested. This isn't an accessibility certification.

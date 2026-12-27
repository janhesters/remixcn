# Command

A command menu: a search field over a list of commands, filtered and sorted as you type, with keyboard and pointer selection, and a command dialog. It replaces [cmdk](https://github.com/dip/cmdk), which shadcn's Command wraps, without its code.

- Source: `registry/ui/command.tsx`. Needs `registry/ui/dialog.tsx`, `registry/lib/composite.ts`, `state.ts`, `styles.ts` and `theme.css`.
- Examples: `registry/examples/command-example.tsx`. Run them with `bun run command-examples` (http://localhost:4419/), and `bun run capture:command-examples` writes the screenshots in `docs/images/command/`.
- Upstream: shadcn/ui [`command.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/command.tsx), its [examples](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/examples/command-example.tsx) and [docs](https://ui.shadcn.com/docs/components/base/command), and cmdk 1.1.1, the version shadcn pins, for the behavior.

## Usage

You render each element and mix in its role (R-1667):

```tsx
import { SearchIcon } from '#remixcn/lib/icons.tsx'
import { command, onCommandSelect } from '#remixcn/ui/command.tsx'

<command.Context label="Search commands">
  <div mix={[command.root(), onCommandSelect((event) => run(event.value))]}>
    <div mix={command.inputGroup()}>
      <SearchIcon />
      <input placeholder="Type a command or search…" mix={command.input()} />
    </div>
    <div mix={command.list()}>
      <p mix={command.empty()}>No results found.</p>
      <div mix={command.group({ heading: 'Suggestions' })}>
        <div mix={command.item()}>Calendar</div>
        <div mix={command.item()}>Calculator</div>
      </div>
      <div mix={command.separator()} />
      <div mix={command.group({ heading: 'Settings' })}>
        <div mix={command.item({ keywords: ['account'] })}>
          <span>Profile</span>
          <span mix={command.shortcut()}>⌘P</span>
        </div>
      </div>
    </div>
  </div>
</command.Context>
```

In a palette, put `command.dialog()` on a `<dialog>` of a [Dialog](dialog.md) Context, with a title that names it:

```tsx
<dialog.Context>
  <button mix={[button({ variant: 'outline' }), dialog.trigger()]}>Open Menu</button>
  <dialog mix={command.dialog()}>
    <h2 mix={[dialog.title(), css(visuallyHidden)]}>Command Palette</h2>
    <command.Context>
      <div mix={command.root()}>…</div>
    </command.Context>
  </dialog>
</dialog.Context>
```

## How it runs

- **A native input with the combobox role.** `command.input()` makes your `<input>` a `type="text"`, `role="combobox"` with `aria-autocomplete="list"`, `aria-expanded="true"` and `aria-controls` pointing at the list. Focus stays in it while you search. The keys move a highlight through the options with `aria-activedescendant`, through the shared `activeDescendant` helper of `composite.ts`.
- **The list is a listbox.** `command.list()` makes your element a `role="listbox"`, each `command.item()` an option with `aria-selected`, and each `command.group()` a `role="group"` named by its heading.
- **Nothing runs by itself.** Enter or a click sends a bubbling, cancelable `CommandSelectEvent` from the item, with its `value` and the `cause`, the click or the key. `onCommandSelect()` hears it on the item or any element around it. Command adds no global key, runs no command and sends no request. `command.shortcut()` is text.
- **Filtering and sorting.** Each item registers its value, keywords and state with `command.Context` as it renders, through `registerPart()` of `state.ts`. As you type, the root scores every item, hides those that score 0 with the `hidden` attribute, and shows the rest best first. It sorts with the CSS `order` of each item within its group and of each group within the list, so the DOM keeps your order and Remix keeps owning it. Equal scores keep your order. The keys follow the order on screen, and while a search sorts the list, each option carries `aria-posinset` and `aria-setsize` in that order.
- **On the server.** Command renders every item, nothing highlighted, a hidden empty state, and a disabled input, so a page whose script never runs shows the commands and doesn't promise a search. In the browser, inside your client entry, the input turns on and the first item lights up. A search a controlled input starts with shows in the input, and filters once the command runs.
- **In the browser.** The mixins run inside your client entry, as the examples do. `command.Context` isn't a client entry: Remix serializes an entry's props to JSON, which drops `filter`, and renders an entry's component children to static HTML, which would freeze the list.
- **Values.** Remix gives a mixin none of its host's children, so an item without `value` reads its text from the page once it runs, without its shortcut, and reads it again after each render. Give a stable, unique `value` when the text changes or repeats, or when you need it in the server's HTML.

## Keys

The keys work in the input. They work the same in the list once a press there focused it, except that letters, Space, Arrow Left and Arrow Right don't reach the search.

| Key | What it does |
| --- | --- |
| Arrow Down, Arrow Up | The next or previous item, past disabled ones. Without `loop`, the ends stay put |
| Home, End | The first or last item. In the input they don't move the caret, as in cmdk |
| Ctrl+N or Ctrl+J, Ctrl+P or Ctrl+K | Down or up, unless `vimBindings={false}` |
| Meta+Arrow Down, Meta+Arrow Up | The last or first item |
| Alt+Arrow Down, Alt+Arrow Up | The first item of the next or previous group, or the next or previous item when there's no other group |
| Enter | Selects the highlighted item with a `CommandSelectEvent`. It never sends a form around the command, also with nothing highlighted |
| Escape | Nothing in Command. In `command.dialog()`, the dialog closes and focus returns to its trigger |
| Arrow Left, Arrow Right, typing | Edit the search |

A key that finishes an input method composition stays with the input method. Your own `keydown` handler that comes before `command.input()` in `mix` runs first, and `preventDefault()` there keeps Command out of it.

## Filtering and ranking

`defaultCommandFilter(value, search, keywords)` scores from 0, which hides an item, to 1. Case, accents, repeated spaces and spaces around the search don't count.

| Match | Score |
| --- | --- |
| The whole value | 1 |
| The start of the value | 0.9 |
| The start of a word, after a space, a dash, a slash or other punctuation | 0.8 |
| Inside a word | 0.6 |
| Every word of the search, in any order | 0.5 |
| The letters of the search in order | 0.1 to 0.4, higher the closer they sit |
| None of that | 0 |

A search of nothing but spaces keeps the items whose value or a keyword holds a space, such as Search Emoji, each with a score of 1, as cmdk keeps them.

A keyword scores 0.95 of the same match on the value, so a value wins a tie. Items outside a group come first, then the groups, each sorted by its best item, as cmdk sorts them. Anything else in the list, such as a separator that always renders, keeps its place before them.

Pass `filter` to score items your way, with the same signature. Pass `shouldFilter={false}` to filter yourself: Command then hides and sorts nothing, and you render only the items that match, in your order.

## API

`command` holds `Context` and one mixin per role. Each role mixin writes its `data-slot`, which you can override, and its own `css()` rule, which a `css()` of yours that comes after it in `mix` beats.

### `command.Context`

Holds the search and the highlighted item that its parts share, and filters and sorts its items. It renders nothing.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | `'Command menu'`, or the title of a Dialog around it | Names the input for assistive technology |
| `shouldFilter` | `boolean` | `true` | With `false`, you filter: Command hides and sorts nothing |
| `filter` | `(value, search, keywords) => number` | `defaultCommandFilter` | Scores each item, from 0 to hide it to 1. A new filter during a search is like a new search for what shows; when the highlighted item stops showing, the first result lights up |
| `value` | `string` | | The highlighted item's value, for a command you control. Render the new value from `CommandValueChangeEvent` |
| `defaultValue` | `string` | | The value to highlight first, for a command that keeps its own state |
| `loop` | `boolean` | `false` | Whether the arrow keys wrap around |
| `disablePointerSelection` | `boolean` | `false` | Keeps the pointer from moving the highlight. A click still selects the item |
| `vimBindings` | `boolean` | `true` | Ctrl+N, Ctrl+J, Ctrl+P and Ctrl+K |

Inside a `dialog.Context`, it mounts its children afresh each time the dialog opens, so the search starts empty and the first item lights up, as when Base UI renders the popup again.

### `command.root()`

The command's box, `data-slot="command"`: a column with its surface and radius. Optional: the parts work without it.

### `command.inputGroup()`

The rounded, filled box around the input and your search icon, `data-slot="command-input-group"`, as shadcn's input group with its search addon. Render the icon, such as `SearchIcon`, before the input. It draws the focus ring while the input has keyboard focus. The input in it is one line of text tall, as shadcn's, and a press anywhere else in the 2rem box focuses it.

### `command.input()`

Makes your `<input>` the search field. It writes `type="text"`, `role="combobox"`, `aria-autocomplete="list"`, `aria-expanded="true"`, `aria-controls`, `aria-activedescendant` and `id`, which Command owns, and `autocomplete`, `autocorrect` and `spellcheck` off unless you set them. Alone, it draws its own filled box; in `command.inputGroup()`, the group does.

It's named by your `aria-label` or `aria-labelledby`, else by `label` on `command.Context`, else by the title of a Dialog around it. It's disabled until the command runs in the browser.

The search is the input's own value. To control it, render `value` and update it from an `input` listener of yours. In a form, a reset returns the input to its default value, and the search follows; the input sends an `input` event, so a controlled owner hears it, and an owner that keeps its search keeps it in the input too. The input has no `name` unless you give it one, and Enter never sends the form.

### `command.list()`

Makes your element the listbox, `role="listbox"`, which scrolls when it gets taller than 18rem. It scrolls itself, and never the page, so the highlighted item shows, its group's heading with the first item; a command that mounts or hydrates below the fold leaves the reader where they are. It's named `'Suggestions'`, as cmdk's, unless you give it an `aria-label`. A press in the list keeps focus in the input. When the input has no focus, the press focuses the list, as in cmdk, and the list takes the input's keys, with its own `aria-activedescendant`. Tab passes the list. While the input has focus, the list carries `data-input-focused`. While either has focus, the highlighted item shows the focus ring.

Beside it, Command adds a visually hidden `role="status"`, `data-slot="command-status"`, which says the empty state's text when it appears.

### `command.empty()`

Shows your element when no item matches, from the time the command runs, and hides it with `hidden` otherwise. A listbox holds only options, so the element is `aria-hidden` and the status says its text instead. Items with `forceMount` don't count as matches.

### `command.group(options)`

Makes your element a `role="group"`, hidden while none of its items show.

| Option | Type | What it does |
| --- | --- | --- |
| `heading` | `string` | Drawn above the items by the group's `::before`, for the eye only, and the group's `aria-label` unless you name it yourself. Written as `data-heading` |
| `value` | `string` | Written as `data-value` |
| `forceMount` | `boolean` | Keeps the group and its items in view whatever the search |

### `command.item(options)`

Makes your element one command: an option, `role="option"`, that lights up under the pointer and the keys.

| Option | Type | What it does |
| --- | --- | --- |
| `value` | `string` | What the search matches and `CommandSelectEvent` carries. Defaults to the item's text without its shortcut, read from the page once it runs |
| `keywords` | `string[]` | Other names the search matches |
| `disabled` | `boolean` | Shows the item dimmed, skips it with the keys and the pointer, and never selects it. `aria-disabled="true"` |
| `checked` | `boolean` | `true` draws a check at the end, `false` keeps its place. `aria-checked` tells assistive technology |
| `forceMount` | `boolean` | Keeps the item in view whatever the search. It doesn't count as a match |

It writes `data-slot="command-item"`, `data-value`, `data-selected` while highlighted, `data-disabled`, and `data-checked="true"` or `"false"`. Its check is drawn with `indicator()` from `styles.ts`, in its own `::after`, so a checked item needs no icon child. A click handler of yours that comes before it in `mix` cancels its selection with `preventDefault()`.

### `command.separator(options)`

Makes your element a line between groups, hidden while a search filters the list unless `alwaysRender`. It's `aria-hidden`, since a listbox holds only options and groups.

### `command.shortcut()`

Text at the end of an item for the keys of a command. Command listens for none of them: wire a key yourself, as the Keyboard shortcut example does, and say so in the text. A shortcut takes the place of the item's check.

### `command.dialog(options)`

`dialog.content()` with Command's place and padding, for your `<dialog>` in a `dialog.Context`: a third of the way down the screen, without padding, the command filling it. It opens with the input focused, after a touch too, as shadcn's does. It takes `dialog.content()`'s `initialFocus` and `finalFocus`, and writes `data-command-dialog`. Give it a title with `dialog.title()`, hidden on screen if you like, which names the dialog and the input. Escape closes it and focus returns to the trigger, as with Dialog.

### Events

- `CommandSelectEvent`, `'remixcn:command-select'`, with `value` and `cause`: an item was picked, from the item. `onCommandSelect()` listens for it. `preventDefault()` keeps the highlight where it was.
- `CommandValueChangeEvent`, `'remixcn:command-value-change'`, with `value`: another item lights up, through the keys, the pointer or a new search, from the item, or the list when none does. `onCommandValueChange()` listens for it. `preventDefault()` keeps the current highlight, and a command you control renders the new value.

### Also exported

- `defaultCommandFilter` and the type `CommandFilter`.
- `getCommandState(handle, part)`, in place of cmdk's `useCommandState()`. A part you build inside `command.Context` reads the `search`, the highlighted `value`, the `count` of matches and whether the command is `ready`, and renders again on every change.
- The types `CommandContextProps`, `CommandState`, `CommandGroupOptions`, `CommandItemOptions` and `CommandSeparatorOptions`.

## Composition

```text
dialog.Context with a <dialog mix={command.dialog()}>, optional
└── command.Context
    └── command.root()
        ├── command.inputGroup()
        │   └── command.input()
        └── command.list()
            ├── command.empty()
            ├── command.group()
            │   ├── command.item()
            │   │   └── command.shortcut()
            │   └── command.item()
            ├── command.separator()
            └── command.group()
```

- **One input.** Command needs its `command.input()` for the keyboard: Tab reaches the input alone, and the list takes the keys only after a press in it.
- **Items you render in your own component** register like any other, also in a component that updates by itself. Items that come, go, change or move during a search keep the highlight on a live item: when the highlighted one leaves, hides or is disabled, the first item lights up. A list whose items all leave has no highlight, and Enter runs nothing.
- **Items your styles hide**, such as with `display: none`, `visibility: hidden` or a hidden or inert box around them, never light up or run, also when they match the search. When an item stops showing, the highlight moves to the first item that shows, before any key: Command watches the `class`, `style`, `hidden`, `inert` and `open` attributes of the items, of the boxes inside the command and of every box around it, and the size of each item. A change no attribute or size shows, such as a style sheet's media query toggling `visibility`, is caught before the next key acts, and Enter never runs a hidden item. Hidden items still count as matches for `command.empty()`.
- **Your own filtering.** With `shouldFilter={false}`, keep the search in your state with an `input` listener and a rendered `value`, and render the matching items, as the Your filter example does. Command still moves the highlight, selects items and shows `command.empty()`.
- **A palette that closes.** Control the Dialog's `open`, and set it to `false` from `onCommandSelect()`, as the Keyboard shortcut example does. Focus returns to the trigger.
- **Opening without a script.** `dialog.trigger()` carries invoker commands, so the browser opens the palette before your script runs, and its commands show with the search off. Once the script runs, focus moves from the dialog to the search, so typing filters at once.
- **Overrides.** A `css()` you pass with `mix` after the role renders after its own rule, so it wins.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Command` on cmdk's `Command` | `command.Context` and `command.root()` | Same props, but `className` and the root's element are yours. `onValueChange` becomes `CommandValueChangeEvent`, which also fires for a command that keeps its own state, which cmdk skips |
| cmdk's hidden `<label>` | `aria-label` on the input, or `aria-labelledby` to a Dialog's title | `label` defaults to `'Command menu'`, so the input always has a name |
| cmdk's `tabIndex={-1}` root with the keys | The keys on the input and the list | Only those two take focus |
| cmdk's `command-score` | `defaultCommandFilter` | New code with its own ranking, above. The filter signature is cmdk's. Spaces around a search don't count, where cmdk finds nothing for `cal` with a space after it |
| Sorting by moving DOM nodes | CSS `order` on items and groups | The DOM keeps your order, which Remix owns. The keys, `aria-posinset` and `aria-setsize` follow the order on screen |
| `CommandInput` on `Command.Input` in an `InputGroup` with a search addon | `command.inputGroup()` around your icon and an input with `command.input()` | A native input with the same attributes. Disabled until the command runs |
| `value`, `onValueChange` on the input | The input's `value` and your `input` listener | The search is the input's own value |
| `CommandList` on `Command.List` | `command.list()` | Same `label` default, as `aria-label`. The `--cmdk-list-height` variable and its sizer aren't ported: the list's height comes from CSS. As in cmdk, the list has `tabIndex={-1}` and takes focus on a press, but only when the input has none: a press in the list keeps focus in the input |
| `CommandEmpty` on `Command.Empty` | `command.empty()` | `aria-hidden`, with its text said by a status beside the list, so axe-core passes and the empty state is announced |
| `CommandGroup` on `Command.Group` | `command.group()` | Same `heading`, `value` and `forceMount`. The heading is the group's `aria-label`, drawn by its `::before`, since a mixin renders no children |
| `CommandSeparator` on `Command.Separator` | `command.separator()` | Same `alwaysRender`. `aria-hidden` instead of `role="separator"`, which a listbox can't hold. shadcn's `-mx-1` isn't ported: the list clips it |
| `CommandItem` on `Command.Item` | `command.item()` | Same `value`, `keywords`, `disabled` and `forceMount`. `onSelect` becomes `CommandSelectEvent`, which also carries its cause. The value without an option leaves out the shortcut's text, which cmdk keeps |
| `data-[checked=true]` on an item shows its check | `checked` | Writes `data-checked` and `aria-checked`, and draws the check with `indicator()`. Only items with `checked` keep a place for the check, so a narrow item has room for its text |
| `data-selected="true"`, `data-disabled="true"` | `data-selected`, `data-disabled` while they apply | Plus `aria-selected` and `aria-disabled` |
| `CommandShortcut` | `command.shortcut()` | Text at the item's end, in its own direction (`unicode-bidi: plaintext`), so ⌘P stays ⌘P in right-to-left text. It wraps rather than overflow at 320px with text at 200% |
| `CommandDialog` on Base UI's Dialog | `command.dialog()` on your `<dialog>` in RemixCN's `dialog.Context` | You render the title, the description and any close button, as with Dialog. shadcn's defaults, Command Palette and Search for a command to run..., are the examples' |
| Base UI unmounting the popup when it closes | A fresh command each time the dialog opens | RemixCN's Dialog keeps its content in the document |
| `Command.Loading` | Not ported | shadcn exports no Loading part. Show your own status inside the list while you load |
| `Command.Dialog` (cmdk's Radix dialog) | Not ported | shadcn uses its own `CommandDialog` |
| `useCommandState(selector)` | `getCommandState(handle, part)` | Read during render; parts render again on every change |
| `asChild` on cmdk's parts | Not needed | You render each element |
| `cn-command-*` classes in `style-nova.css` | One `css()` rule per part with the same measures | Tailwind classes become theme tokens. `ml-auto` becomes `margin-inline-start: auto`, so shortcuts and checks sit at the end in right-to-left text |
| Docs: lead | `CommandInline` | Bordered and as wide as the preview allows, with Calculator disabled, as the docs' demo (#249); keywords, and a status for screen readers that says what you picked |
| Docs: Basic, Shortcuts, Groups, Scrollable | `CommandBasic`, `CommandWithShortcuts`, `CommandWithGroups`, `CommandManyItems` | The docs' items and icons, with Lucide's paths (#1533). A pick leaves the dialog open, as the docs' does, and Escape closes it. The status that says what ran sits in the dialog, since a modal dialog hides the rest of the page from assistive technology (#249) |
| Docs: Dialog with ⌘J | `CommandWithKeyboardShortcut` | The example listens for Ctrl+J or ⌘J itself, leaves keys the palette used alone, and stops listening when it leaves the page |
| Docs: RTL | `CommandRtl` | Arabic labels in a right-to-left Command, with the docs' disabled item and Settings shortcut |
| — | `CommandYourFilter`, `CommandChecked` | `shouldFilter={false}` with invented customers, and checked and disabled items |

### Where it looks different from shadcn

- **A focus ring around the search field**, which shadcn hides, and **on the highlighted item while the input or the list has focus**, besides its `--muted` fill. The highlight's fill alone is about 1.1:1 against the surface, below the 3:1 a focus indicator needs. In forced colors, the highlighted item has a thin outline, and a thick one while the input or the list has focus.
- **With more contrast, the light search field is filled with `--muted`**, close to what shadcn's `bg-input/30` makes. The light `--input` is darker there, for the 3:1 of control borders, so 30% of it would read as a gray bar.
- **The list shows a thin scrollbar** when it scrolls; shadcn hides it.
- **Long items wrap**, and shortcuts wrap rather than overflow, so the list fits 320px with text at 200%.
- **The dialog's top** sits a third of the way down, as in shadcn, and moves up on a short screen so the whole command fits; its list scrolls inside.

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- The server renders a disabled, named combobox that controls a named listbox, every option unhighlighted with its own id, groups named by their headings, the dialog's title and description inside the closed dialog, and no stale `aria-activedescendant`. Each instance has its own ids.
- Each role on plain elements of your choice, such as `<li>`, `<section>` and `<hr>`: its server HTML, its hydration, its events after new options, and its removal.
- Without JavaScript, the commands show, the search is off, and a palette's trigger opens its dialog natively. axe-core finds no WCAG 2.2 A or AA violation before hydration, after it, with a search in the dialog, and in the empty state.
- Searching, ranking, keywords, your filter, `shouldFilter={false}`, groups and separators that hide, `forceMount`, `alwaysRender`, and the empty state, which the status announces.
- The arrow keys, Home, End, Ctrl+N, Ctrl+J, Ctrl+P, Ctrl+K, Meta and Alt with the arrows, `loop`, disabled items skipped, Left and Right left to the caret, and keys during a composition left to the input method.
- Enter and clicks run only the highlighted, visible, enabled item; Enter never sends a form; your handlers cancel Command's keys and an item's click. `aria-activedescendant` never points at a hidden, removed or disabled item while items come, go, change, move or all leave during a search, nor at an item your styles or a hidden or inert box around it hide, also when they hide it later through a class, an inline style or `inert`, before any key. A filter replaced during a search lights up the result that shows. Mounting below the fold scrolls nothing, and the keys scroll only the list.
- Pointer hover, `disablePointerSelection`, a press in the list keeping focus in the input, or giving it to the list and its keys when the input has none, controlled values and searches, an owner that declines a change, a form reset, several commands on a page, and removal.
- `command.dialog()`: named by its title, input focused on open, also after a touch and when it starts open; Escape and a picked item close it and return focus; an owner can cancel the close; it starts afresh each time it opens.
- Text, shortcuts, headings and the placeholder keep 4.5:1 in both themes with more contrast. The focus rings show, also in forced colors. The icon, shortcuts and checks mirror in right-to-left text. The page and the open dialog fit 320px without scrolling sideways, also with text at 200%.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested, including how they read options that CSS sorts and the empty state's announcement.
- Safari itself wasn't run, only Playwright's WebKit. Forced colors were emulated in Chromium, not tested in Windows.
- Taps were emulated: one on the field's edge, also after a tap on a command, and one that opens a palette focus the input, and one on a command focuses the list when the input has no focus. No real touch screen or on-screen keyboard was tested.
- This isn't an accessibility certification.

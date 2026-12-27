# Combobox

A text input that filters a list of items to choose from, with one value or several shown as chips. The chosen value lives in a native `<select>`, which is also the control until the script runs and on a page without JavaScript.

- Source: `registry/ui/combobox.tsx`, which passes on the mixins and Context of `registry/lib/combobox-mixins.tsx`. Needs `registry/lib/theme.css`, `styles.ts`, `aria.ts`, `announce.tsx`, `state.ts`, `composite.ts`, `focus-scope.ts`, `anchor-position.ts`, `portal.tsx`, `popup.tsx`, which brings the layer, modal and top-layer helpers, `input-group-mixins.ts` and `select-mixins.tsx`, and `registry/ui/button.tsx`.
- Examples: `registry/examples/combobox-example.tsx`. Run them with `bun run combobox-examples`.
- Upstream: shadcn/ui [`combobox.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/combobox.tsx), its [examples](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/examples/combobox-example.tsx) and [docs](https://ui.shadcn.com/docs/components/base/combobox), and [Base UI Combobox](https://base-ui.com/react/components/combobox.md).

## Usage

```tsx
import { combobox, onComboboxChange } from '#remixcn/ui/combobox.tsx'
import { field } from '#remixcn/ui/field.tsx'
import { inputGroup } from '#remixcn/ui/input-group.tsx'

const frameworks = ['Next.js', 'SvelteKit', 'Nuxt.js', 'Remix', 'Astro']

<div mix={field()}>
  <label for="framework" mix={field.label()}>Framework</label>
  <combobox.Context name="framework" items={frameworks}>
    <div mix={[inputGroup(), combobox.box(), onComboboxChange((event) => console.log(event.value))]}>
      <input id="framework" placeholder="Select a framework" mix={[inputGroup.control(), combobox.input()]} />
      <div mix={inputGroup.addon({ align: 'inline-end' })}>
        <button aria-label="Show suggestions" mix={combobox.toggle()} />
      </div>
    </div>
    <combobox.Portal>
      <div mix={combobox.content()}>
        <div mix={combobox.empty()}>No items found.</div>
        <div mix={combobox.list()}>
          {frameworks.map((framework) => (
            <div key={framework} mix={combobox.item(framework)}>{framework}</div>
          ))}
        </div>
        <div mix={combobox.status()} />
      </div>
    </combobox.Portal>
    <select mix={combobox.hiddenInput()}>
      <combobox.Options />
    </select>
  </combobox.Context>
</div>
```

You render every element and give it its role with a mixin from the `combobox` namespace (R-1667). `combobox.Context` holds the items, the value, the input's text, the open state and the form props, and renders nothing of its own. Render every item: those that don't match the search hide. Render the input before the popup or inside it, and the native `<select>` last: it holds the form value. The behavior runs inside your client entry, so put the combobox in a component you mark with `clientEntry(...)`, as the examples do. A combobox the page renders outside any client entry stays a native select.

## How it runs

- **Server and no JavaScript.** The server renders your native `<select>`, through `<combobox.Options />`, with an option for every item of `items`, an optgroup for every labelled group, and the chosen options selected. In a multiple combobox it is a `<select multiple>`. The input, the chips and the trigger wait hidden. Without JavaScript, and while the script loads, that select is the control: the browser draws its list, checks `required`, submits and resets it.
- **Once it runs.** The input shows, and the native select moves out of sight: it loses its tab stop, hides from assistive technology, and gives focus on to the input, also focus it held when the script started. It keeps its name, so the form gets the chosen values from one control, in the order they were chosen. A choice made in it before the script ran, or that the browser restored, becomes the value.
- **Text and value.** The input's text is a search, never a value, as in Base UI. Typing filters the list; choosing an item writes its label into the input; when the list closes, the text goes back to the chosen item's label, or empties in a multiple combobox and in a popup's search. Text you edit while the list stays closed goes back once focus leaves the combobox. Emptying the input of a single combobox clears its value. A `name` on your input sends the text too, but only once the script runs, so a page without it never sends a text the native select doesn't match. Prefer `name` on `combobox.Context`.
- **Ids and ARIA.** The control's `id`, `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-invalid`, `aria-errormessage`, `aria-details` and `aria-description` go to whichever control shows: the native select before the script runs, then the input, or the trigger when the search sits in the popup. So a `<label for>`, a description and an error name and describe both. Your input's `disabled`, `required` and `placeholder` go to the native select too.
- **Validation.** A required combobox without a choice blocks the form, before and after the script runs. Once it runs, the browser's check moves the native select over the input, so its message points there, and focus goes on to the input, which turns `aria-invalid` until a valid choice.
- **Events.** Each proposed value first goes out as `ComboboxChangeEvent`, each new text as `ComboboxInputChangeEvent`, both from the input, and each proposed open change as `ComboboxOpenChangeEvent` from the popup. All bubble, and a listener cancels one with `preventDefault()`. A choice then dispatches `input` and `change` from the native select, so a form's change listener and `new FormData(form)` see the new value. They fire with the render that commits the value your owner keeps, while the list may still fade out, and the input reads the item's label by then. Choosing the chosen item again, a choice a listener cancels and one a controlled owner declines change nothing and fire nothing, and neither does a reset, as with a native select.
- **Reset.** A form reset returns to the default value, and the input to its label. A reset that a listener cancels changes nothing.
- **Results.** `combobox.status()` is the one live region: it says how many items match once a search rests for 600ms, such as "3 results available.", or reads the text of `combobox.empty()` when none does.

## Keys

Focus stays in the input, an editable combobox with list autocomplete, and `aria-activedescendant` points at the highlighted item, as the WAI-ARIA Authoring Practices describe.

| Key | Closed | Open |
| --- | --- | --- |
| Typing | Opens the list and filters it | Filters the list. Nothing is highlighted, or the first match with `autoHighlight` |
| ArrowDown | Opens with the chosen item highlighted, or the first | Moves down. With `loopFocus`, past the last item the highlight leaves for the input, then starts over |
| ArrowUp | Opens with the chosen item highlighted, or the last | Moves up, through the input in the same way |
| Enter | The form submits, as from any text field | Chooses the highlighted item. Without one, the list closes and the form may submit |
| Space | Types | Chooses the highlighted item while the input is empty |
| Escape | Clears the value and the text; with nothing to clear, Escape is the page's, such as the dialog's | Closes the list without choosing |
| Home, End | Move the caret | Move the caret. In a popup's search, highlight the first or the last item, as in Base UI; with a modifier, such as Shift, they stay the text's |
| Tab, Shift+Tab | Move on | Close the list and move on. A modal list keeps the page inert, so the combobox moves focus on itself |

The chevron is no tab stop, since the arrow keys open the same list from the input. A mouse press on it opens or closes the list and moves focus to the input. A tap leaves focus on the chevron, so no on-screen keyboard covers the list; there, Enter and Space open and close the list, and ArrowDown and ArrowUp open it and go on in the input. A tap on the trigger of a popup with a search moves focus to the popup, not its search, for the same reason, and a letter or an arrow key pressed there goes on in the search. A chip's remove button takes the chip's keys too, apart from Enter and Space, which press it.

The pointer highlights the item under it, and the highlight goes once it leaves the items, so Enter then chooses nothing. The keys' highlight stays.

In a multiple combobox, Enter, Space and a click toggle the highlighted item. The list stays open, unless you chose from a search: then the search clears and the list closes, as in Base UI. Disabled items are skipped. A press on the input, the chevron or the trigger, or an arrow key, opens the list with the chosen item highlighted, in a multiple combobox the last one chosen, as Base UI's selected index does (#249). A list in a popup takes that highlight once its items render.

Keys during an input method composition belong to it: the input shows each draft, the list keeps the matches of the last committed text until the composition commits, and Enter, the arrows and Escape there pick, move through or cancel the candidates, choosing, moving and closing nothing, as in Base UI. Safari may end the composition before the key that confirms it, which then carries only key code 229: the input and the list's layer leave that key alone too.

| Chips | |
| --- | --- |
| Backspace in an empty input | Removes the last chip |
| ArrowLeft at the start of the input (ArrowRight in right-to-left text) | Focuses the last chip |
| ArrowLeft, ArrowRight on a chip | Move between chips; past the last, back to the input |
| Backspace, Delete on a chip | Remove it, and focus the chip that takes its place, the one before, or the input |
| Enter, Space on a chip | Back to the input |
| ArrowDown, ArrowUp on a chip | Open the list from the input |
| Typing on a chip | Goes on in the input |

With the search in a popup, the trigger opens the list with Enter, Space, ArrowDown and ArrowUp and moves focus to the search. While positioning still hides the popup, such as for a trigger scrolled out of view, focus moves once the popup shows, unless you moved it to another control first. A choice, Escape and Tab close it, and focus goes back to the trigger. Typing on the closed trigger of a single combobox chooses the next item that starts with the letters, as a native select does.

## API

### `combobox.Context`

Holds the items, the value, the input's text, whether the list is open and the form props, which its parts share. It renders no element of its own.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `Item[]`, or groups `{ items: Item[] }` | | The items. Render all of them in the list: those that don't match the search hide. The native select offers all of them |
| `filteredItems` | Same shape | | Shows these in place of the ones the combobox filters, such as results you load. Render these, and keep the chosen items in `items` |
| `filter` | `(item, query, itemToString) => boolean`, or `null` | `contains` of `createComboboxFilter()` | Decides which items match; `null` shows every item |
| `limit` | `number` | `-1` | Shows at most this many items, also of `filteredItems` |
| `locale` | `string \| string[]` | | The locale of the default filter |
| `itemToStringLabel` | `(item) => string` | the item's `label`, or the item | The text in the input, in chips and for the default filter |
| `itemToStringValue` | `(item) => string` | the item's `value`, or its label | The text the form submits |
| `isItemEqualToValue` | `(item, value) => boolean` | `Object.is` | Whether an item stands for a value, for items that aren't the same object |
| `value` | `Item \| null`, or `Item[]` when `multiple` | | The chosen value, for a combobox you control. Render the new value from `onComboboxChange()` |
| `defaultValue` | `Item \| null`, or `Item[]` | `null` or `[]` | The value chosen at first. The server selects its options, and a form reset returns to it |
| `multiple` | `boolean` | `false` | Lets the user choose several items, in the order chosen |
| `inputValue`, `defaultInputValue` | `string` | the chosen item's label | The input's text, for an input you control, or at first |
| `open`, `defaultOpen` | `boolean` | `false` | Whether the list is open, for a list you control, or once the combobox runs |
| `autoHighlight` | `boolean \| 'always'` | `false` | Highlights the first match while you type, or whenever the list shows items |
| `highlightItemOnHover` | `boolean` | `true` | Whether the pointer moves the highlight |
| `openOnInputClick` | `boolean` | `true` | Whether a press on the input opens the list |
| `loopFocus` | `boolean` | `true` | Whether the arrow keys pass through the input between the last and the first item |
| `modal` | `boolean` | `false` | Whether the page stays still while the list is open: no scrolling, and the rest of the page is inert |
| `name`, `form`, `autocomplete`, `required`, `disabled` | | | Go to the native select. A disabled combobox leaves the form, as a native select does |
| `readOnly` | `boolean` | `false` | The list opens, but no other value can be chosen |

### Events

| Event | Mixin | Fields | Dispatched from |
| --- | --- | --- | --- |
| `ComboboxChangeEvent` (`remixcn:combobox-change`) | `onComboboxChange(handler)` | `value` (the chosen item or `null`), `values` (every chosen item, in the order chosen), `reason`, `cause` | The input, or the trigger when the search sits in the popup, before the value changes; `preventDefault()` keeps the current value |
| `ComboboxInputChangeEvent` (`remixcn:combobox-input-change`) | `onComboboxInputChange(handler)` | `text`, `reason`, `cause`, `signal`, which aborts once the text changes again or the combobox goes away, and `isItemPress`, which marks a clear after a choice in a multiple combobox | The input, before the text changes; `preventDefault()` keeps the current text |
| `ComboboxOpenChangeEvent` (`remixcn:combobox-open-change`) | `onComboboxOpenChange(handler)` | `open`, `reason`, `cause` | The popup, before it opens or closes; `preventDefault()` keeps it as it is |
| `ComboboxHighlightEvent` (`remixcn:combobox-highlight`) | `onComboboxHighlight(handler)` | `item`, or `undefined` for none, `reason`, `cause` | The input, once another item lit up; canceling it changes nothing |

They bubble, so a mixin on an element around the input hears them too. The popup renders at the end of the page once the combobox runs, so put `onComboboxOpenChange()` on the popup itself. Typing only searches, so it fires `ComboboxInputChangeEvent` alone; a value that commits fires `ComboboxChangeEvent`, and then the native select's `input` and `change`.

The value reasons are `'item-press'`, `'input-clear'`, `'clear-press'`, `'chip-remove-press'`, `'escape-key'`, `'native-change'`, `'reset'` and `'none'` (Backspace or Delete on a chip, typing on a closed trigger). The text reasons are `'input-change'`, `'input-clear'`, `'item-press'`, `'clear-press'`, `'escape-key'`, `'reset'` and `'none'`. The open reasons follow Base UI: `'trigger-press'`, `'input-press'`, `'input-change'`, `'input-clear'`, `'item-press'`, `'escape-key'`, `'outside-press'`, `'focus-out'`, `'list-navigation'`, `'parent-dismissed'`, `'disabled'`, `'trigger-removed'` and `'none'`. The highlight reasons are `'keyboard'`, `'pointer'` and `'none'`.

### `combobox.input()`

On your native `<input>`: `role="combobox"` with `aria-autocomplete="list"`, `aria-expanded`, `aria-controls` and, while open, `aria-activedescendant`. It renders `data-popup-open`, and `data-pending` until the combobox runs, which hides it. Its `id`, ARIA props, `required` and `placeholder` go to whichever control shows, as above, and `disabled` turns the whole combobox off. Give it its look with `inputGroup.control()` inside a box, with `input()` on its own, or put it in `combobox.chips()`, which needs neither.

Inside `combobox.content()` it is the popup's search: it takes focus while the popup is open and empties when it closes.

### `combobox.box()`

On the element around the input, such as one with `inputGroup()`: the list lines up with it, a press in it never closes the list, and it waits hidden until the combobox runs. Around a search in the popup, it takes the popup's quieter look.

### `combobox.toggle()`, `combobox.clear()`

On native buttons beside the input, in an `inputGroup.addon()`. The toggle is the chevron that opens and closes the list; it draws its own mark, so leave the button empty. The clear button clears the value and the text, and shows only while there is either; the toggle beside it gives way to it. Put an icon in it. Neither is a tab stop. A mouse press on the toggle, and any press on the clear button, moves focus to the input; a tap or a key leaves it on the toggle, and when a choice brings the clear button in its place, focus moves there. Name both with `aria-label`, such as "Show suggestions" and "Clear".

### `combobox.trigger()`

On your native `<button>`, for a combobox whose search sits in the popup, as in shadcn's "Combobox in Popup": `role="combobox"`, `aria-haspopup="dialog"`, a tab stop, a chevron of its own, and the id and ARIA props that go to the native select until the combobox runs. It renders `data-popup-open`, `data-placeholder` and `data-disabled`. Beside an input outside the popup, use `combobox.toggle()`.

### `combobox.value(options)`

On an empty `<span>` inside the trigger: the chosen item's label, or the labels with commas in a multiple combobox. Content you render in it yourself stays.

| Option | Type | What it does |
| --- | --- | --- |
| `placeholder` | `string` | What shows while nothing is chosen. It is also the native select's empty option |
| `format` | `(value) => string` | The text to show instead; it gets the item or `null`, or the list of items in a multiple combobox |

### `combobox.content(options)`

On your popup element: a native `popover` in the top layer, kept in the document while closed. With a search inside, it is a `role="dialog"` named like the trigger. It renders `data-open`, `data-closed`, `data-empty`, `data-side` and `data-align`. Wrap it in `combobox.Portal`.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right' \| 'inline-start' \| 'inline-end'` | `'bottom'` | The side of the input |
| `sideOffset`, `align`, `alignOffset` | `number`, `'start' \| 'center' \| 'end'`, `number` | `6`, `'start'`, `0` | Gap and alignment |
| `anchor` | `Element` or `() => Element \| null` | the chips, the box, the input or the trigger | What to line up with |
| `collisionPadding` | `number` | `5` | Space to keep from the viewport's edges |
| `collisionAvoidance` | `{ side?: 'flip' \| 'none'; align?: 'shift' \| 'none' }` | flip and shift | How to stay in view |

The popup is as wide as what it lines up with, and at most as wide as the viewport: long items wrap. It is at most 18rem tall, and the list scrolls.

### `combobox.list()`

On your list element: a `role="listbox"`, with `aria-multiselectable` in a multiple combobox, named by the control's label. It renders `data-empty`.

### `combobox.item(item, options)`

On each item: a `role="option"` with `aria-selected`, and a check in its own `::after` while chosen. `item` is one of `items`, or a value of your own. It hides with `hidden` while it doesn't match the search, and renders `data-selected`, `data-highlighted` and `data-disabled`. `{ disabled: true }` keeps it from being chosen; it still shows.

Enter on the highlighted item clicks it, so your click listeners hear the keyboard too. A link in an item handles its own click.

### `combobox.group(options)`, `combobox.label()`, `combobox.separator()`

A `role="group"` that its `combobox.label()` names, and in the native select an optgroup with the label's text. It hides while none of its items match. `{ label }` names the optgroup of a group inside a component of yours, whose label the server can't read. A separator is a line at the end of a group or between two. It hides while no item shows after it, and assistive technology skips it, as it does a label outside a group.

### `combobox.empty()`, `combobox.status(options)`

`combobox.empty()` shows your element, outside the listbox, while no item matches. `combobox.status()` makes an empty element in the popup the live region that says how many items match once a search rests, or reads the empty text. It is visually hidden. `{ label: (count) => string }` says it in another language; the default is `'N results available.'`.

### `combobox.chips()`, `combobox.chip(item)`, `combobox.chipRemove(item)`

`combobox.chips()` is the box of a multiple combobox, a `role="toolbar"` while it holds chips. The list lines up with it, and a press on its empty space focuses the input. `combobox.chip(item)` marks a chosen item, focusable with the keys above. `combobox.chipRemove(item)`, on a native button inside it, removes it; put an icon in it. Its name is "Remove" and the item's label, unless you give it an `aria-label`.

### `combobox.Values`

Calls its function with the chosen items, in the order they were chosen, and renders the result, such as a chip for each one. Use it when the combobox keeps its own value; with a value you control, map that instead.

### `combobox.hiddenInput()`, `combobox.Options`

On your native `<select>`, with `<combobox.Options />` inside it: the options of every item, optgroups for labelled groups, and an empty option for the placeholder. It takes the Context's `name`, `form`, `autocomplete`, `required`, `disabled` and `multiple`. Until the combobox runs, it is the control; then it moves out of sight. Render it after the input and the items.

### `combobox.Portal`

Renders the popup at the end of the body once the combobox runs, as described under Composition.

### `createComboboxFilter(options)`

In place of Base UI's `useFilter()`: `contains`, `startsWith` and `endsWith` with `Intl.Collator`, so case, accents and punctuation don't count. Takes a `locale` and `Intl.CollatorOptions`.

### Also exported

`ComboboxContextProps`, `ComboboxSingleProps`, `ComboboxMultipleProps`, `ComboboxValuesProps`, `ComboboxValueOptions`, `ComboboxContentOptions`, `ComboboxGroupOptions`, `ComboboxItemOptions`, `ComboboxStatusOptions`, `ComboboxItems`, `ComboboxItemGroup`, `ComboboxFilter`, `ComboboxFilters`, `ComboboxFilterOptions`, `ComboboxChange`, `ComboboxInputChange`, `ComboboxChangeReason`, `ComboboxInputChangeReason`, `ComboboxOpenChangeReason` and `ComboboxHighlightReason`.

## Composition

- **Results you load.** Combobox sends no request. Load results in `onComboboxInputChange()`, pass the event's `signal` to your request, and drop an answer that arrives after it aborted: it belongs to an older search. Show the results with `filter={null}` and `items`, or with `filteredItems`, and keep the chosen item in `items` so its label stays known. The Async results example does this with a made-up directory.
- **An item with an empty value.** An item whose form value is empty, such as the Popup example's Select country, is a value like any other, as in Base UI: the trigger shows its label, and the server marks its option, not the empty placeholder option, as selected, so the browser keeps the choice when the script starts (#249). The placeholder option carries `data-slot="combobox-native-placeholder"`, so choosing that item in the native select before the script runs keeps it, in a multiple combobox too, whether `items`, hand-written items or `filteredItems` give it, while the placeholder clears the choice, though both send an empty value (#631).
- **Changing items.** Items may come and go, also while the list is open. An item that stays keeps its id and its highlight; when the highlighted item goes, nothing is highlighted, or the first match with `autoHighlight`. `aria-activedescendant` never points at an item that left.
- **Values that have no item.** A value without an item stays the value: the input shows its label, and the native select keeps it in a hidden option, so the form submits it. A default without an item stays there too, for a form reset.
- **A disabled item that is chosen.** It stays chosen and submits. Before the script runs, the native select hides its option instead of disabling it, since a disabled option leaves the form.
- **Changing defaults.** A new `defaultValue` doesn't change the current choice; it changes what a form reset returns to.
- **A change the owner declines.** When you control `value` and keep the old one after a choice, the clear button or Escape, the input goes back to the label of the value you keep, so it shows what the form submits. After you empty the input yourself, it stays empty while you edit and shows that label once focus leaves.
- **Chips in your JSX.** Render a chip for each chosen item inside `combobox.Values`, with the input after it, in your own JSX. When the last chip goes and Remix renders the input anew, the combobox gives focus to the new one.
- **Where the parts run.** The native select reads what your parts rendered, so `combobox.hiddenInput()` goes after them, also in a page without items.
- **Static items.** Without `items`, the items you render by hand show and can be chosen, but nothing filters them, as Base UI's Empty and filtering need `items`.
- **Several comboboxes.** Each has its own ids, layer and value. Focus leaving one closes its list.
- **In a dialog.** The list opens above the dialog in the top layer, and Escape closes only the list.
- **Where it renders.** Once its client entry runs, the popup inside `combobox.Portal` renders through Remix's `Portal` into the body, or into the dialog, popover or form around the input, or the trigger when the search sits in the popup, or an element marked with `data-portal-container`. So it stays usable in a modal dialog, its items still read the context of the parts around the combobox, and a search with a `name` still submits with the form around it. The native select, the trigger and a search outside the popup stay where you render them, with their labels and their form, and focus stays in the input while the highlight moves. A search inside `combobox.content()`, as in the In a popup example, is part of the popup, so it moves with the popup wherever the popup renders. The popup keeps the `dir`, `lang` and `data-theme` it had beside its input, and Tab moves between a popup that isn't modal and the page as if it sat where you render it. A listener or theme token on a wrapper around the combobox reaches the popup only once you mark that wrapper with `data-portal-container`, or set the token on the root or on the popup with `mix`. Server HTML keeps the popup in place, closed. Without `Portal`, as in an app locked to a `remix/component` from before Remix 3.4.0, it renders in place.
- **Overrides.** A `css()` you mix in after the part's own mixin renders after its rule, so it wins.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Combobox` on Base UI's `Combobox.Root` | `combobox.Context` | Renders nothing; your native select with `combobox.hiddenInput()` and `combobox.Options` holds the value in place of Base UI's hidden input |
| Root `items`, `filteredItems`, `filter`, `limit`, `locale` | Same | You render every item, and those that don't match hide; without `items`, nothing filters |
| Root `itemToStringLabel`, `itemToStringValue`, `isItemEqualToValue` | Same | `{ value, label }` items need neither function, as in Base UI |
| Root `value`, `defaultValue`, `multiple` | Same | Multiple values keep the order they were chosen in |
| Root `onValueChange`, `onInputValueChange`, `onOpenChange`, `onItemHighlighted` | `ComboboxChangeEvent`, `ComboboxInputChangeEvent`, `ComboboxOpenChangeEvent` and `ComboboxHighlightEvent`, with their `on…()` mixins | Bubbling, and cancelable but for the highlight, through `state.ts` (R-1667). The text event's `signal` is new: it aborts with the next text, for results you load |
| Root `inputValue`, `defaultInputValue`, `open`, `defaultOpen`, `autoHighlight`, `highlightItemOnHover`, `openOnInputClick`, `loopFocus`, `modal` | Same | `autoHighlight` takes `true` or `'always'` |
| Root `name`, `form`, `autoComplete`, `required`, `disabled`, `readOnly` | `name`, `form`, `autocomplete`, `required`, `disabled`, `readOnly` | On the native select |
| Root `actionsRef`, `onOpenChangeComplete`, `inputRef`, `id`, `inline`, `grid`, `virtualized`, `Combobox.Row` | Not ported | The value commits before the exit ends, so nothing waits for it; the native select is your own element |
| `Combobox.createItems()` | `itemToStringValue` and `isItemEqualToValue` | Stable ids for object items without a collection type |
| `useFilter()`, `useFilteredItems()` | `createComboboxFilter()`, and items that hide | Plain functions instead of hooks |
| `useComboboxAnchor()` | `anchor` of `combobox.content()` | An element or a function that returns one; `combobox.chips()` anchors by itself |
| `ComboboxInput` on `InputGroup`, `InputGroupInput`, `Combobox.Input` | `combobox.box()` beside `inputGroup()`, and `combobox.input()` beside `inputGroup.control()`, on your elements | `showTrigger` and `showClear` become the buttons you render |
| `ComboboxClear` on `Combobox.Clear` | `combobox.clear()` on your button | Named with your `aria-label`, which shadcn's lacks |
| `ComboboxTrigger` on `Combobox.Trigger` | `combobox.trigger()` for a search in the popup, `combobox.toggle()` beside the input | The trigger looks like a select's; the toggle is a button with `inputGroup.button()`'s look. Both draw the chevron as an `indicator()` mark, which a preset's icon library doesn't redraw |
| `ComboboxValue` on `Combobox.Value` | `combobox.value()` on your span, `combobox.Values` for chips | `placeholder` as in Base UI; `format` in place of function children, since a mixin renders no children |
| `ComboboxContent` on `Portal`, `Positioner` and `Popup` | `combobox.content()` on your popup, a native popover, in `combobox.Portal` | Once its client entry runs, Remix's `Portal` renders it into the body, or the dialog, popover or form around the control that places it, or an element marked with `data-portal-container`, which stand in for `container`. Server HTML stays in place. Without `Portal`, it renders in place. Same side, offset and align defaults as shadcn |
| Positioner `collisionBoundary`, `sticky`, `positionMethod`, `disableAnchorTracking`, `arrowPadding`, offset functions | Not ported | Offsets are numbers |
| `Combobox.Status` | `combobox.status()` on your element | Says the results once a search rests, with `label`, or the empty text |
| `ComboboxList`, `ComboboxGroup`, `ComboboxLabel` on `List`, `Group`, `GroupLabel` | `combobox.list()`, `combobox.group()`, `combobox.label()` | A labelled group is an optgroup in the native select |
| `ComboboxCollection` on `Collection` | Not ported | You map the items of a group yourself |
| `ComboboxItem` on `Item` and `ItemIndicator` | `combobox.item()`, with the check as an `indicator()` mark | `disabled` as in Base UI; Enter clicks the item |
| `ComboboxEmpty` on `Empty` | `combobox.empty()` | Outside the listbox. `combobox.status()` reads it, so one live region speaks |
| `ComboboxSeparator` on `Separator` | `combobox.separator()` | Hidden from assistive technology, since a listbox holds only options and groups |
| `ComboboxChips`, `ComboboxChip`, `ComboboxChipsInput` on `Chips`, `Chip`, `ChipRemove`, `Input` | `combobox.chips()`, `combobox.chip()`, `combobox.chipRemove()`, `combobox.input()` | The remove button is your native button, named "Remove" and the item's label; leave it out in place of `showRemove={false}` |
| `Combobox.Label`, `Combobox.Icon`, `Combobox.InputGroup`, `Arrow`, `Backdrop` | Not ported | shadcn doesn't use them; label the control with Field or `aria-label` |
| Input and trigger `data-popup-open`, item `data-selected`, `data-highlighted`, `data-disabled`, popup `data-empty` | Same | `data-popup-side`, `data-list-empty`, `data-pressed` and the Field states aren't ported |
| Base UI's Escape on a closed combobox | Same | Clears the value and the text, and keeps the key from a dialog only when it cleared something |
| Base UI's composition handling | Same | The input shows the draft and the search waits for `compositionend`; the keys of a composition, and Safari's key code 229 after it, choose, move and close nothing (Remix UI #12415, which filters by the draft instead) |
| Classes in `style-nova.css` | Same measures and colors (#1494, #1496) | `ring-1` becomes a border, drawn in `CanvasText` in forced colors; the focus ring is the theme's outline; with more contrast, the search in a popup and the dark chips box take lighter tints, so the muted chips and the search show on the stronger `--input`; chips wrap instead of `whitespace-nowrap`; with more contrast, the remove button is 70% opaque instead of 50%; a disabled chips box is dimmed and filled as the other disabled fields are; the list's scrollbar is thin instead of hidden |
| `w-(--anchor-width)` and `min-w-[calc(var(--anchor-width)+--spacing(7))]` | As wide as the input's group, the chips or the trigger | Base UI anchors to the input inside shadcn's group, so shadcn widens the popup by the chevron; RemixCN anchors to the group |
| Fade, zoom and slide in, fade and zoom out | `popupMotion()` from `styles.ts` | As in Popover, over 100ms. The closing list stays shown, inert, until it's out (`top-layer.ts`), while the choice, the input's label and the form value commit at once, as Remix UI #12262 does. The closing list keeps the results it showed, since the chosen label would match other items, and the next open filters again |
| Docs: Basic, Multiple, Clear Button, Groups, Custom Items, Invalid, Disabled, Auto Highlight, Popup, Input Group, RTL | `ComboboxBasic`, `ComboboxMultiple`, `ComboboxWithClear`, `ComboboxWithGroups`, `ComboboxWithCustomItems`, `ComboboxInvalid`, `ComboboxDisabled`, `ComboboxAutoHighlight`, `ComboboxInPopup`, `ComboboxInputAddon`, `ComboboxRtl` | In the docs' order, with their data, widths and separators (#249). The icons are Lucide's; Clear Button starts with a value; Custom Items' titles may wrap, where the docs keep them on one line, so the list fits 320px with text at 200%; the RTL example's `language` picks Arabic, Hebrew or English, with `name` and a results count in that language |
| Examples: Sides, Large List, With Form, Multiple Disabled, Multiple Invalid, Multiple No Remove, In Dialog, With Other Inputs, Disabled Items | `ComboboxSides`, `ComboboxLargeList`, `ComboboxWithForm`, `ComboboxMultipleDisabled`, `ComboboxMultipleInvalid`, `ComboboxMultipleNoRemove`, `ComboboxInDialog`, `ComboboxWithOtherInputs`, `ComboboxDisabledItems` | From shadcn's example file, after the docs' examples. The form sends to `/echo` with `name` on the Context, instead of showing a toast with the input's text; the dialog's buttons close it |
| — | `ComboboxControlled`, `ComboboxAsync` | A value you control, and results loaded for each search |
| `hover:` on the trigger, the Popup example's Button and a chip's remove button | The same, inside `@media (hover: hover)`, as Tailwind's `hover:` is | So a tap on a touch screen leaves none behind (#1653) |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- Without JavaScript, and when the script never loads, each combobox is a native select, single or multiple, that its label names and its description describes: it blocks an empty required form, submits and resets.
- A choice made in the native select before hydration stays, focus moves on to the input, and the label names the input once it runs.
- The input is a combobox with `aria-autocomplete="list"`, `aria-expanded`, `aria-controls` and `aria-required`; the list is a listbox named by the control's label, with groups named by their labels; separators are hidden from assistive technology; `aria-activedescendant` always points at one shown option, also while items change.
- Typing, the arrow keys through the input, Enter, Space, Escape on an open and a closed list, Tab past a modal list, Home and End in a popup's search, the chevron's keys, and the chips' and their remove buttons' keys work as described above; the end-to-end tests press real keys for typing, the arrows, Enter, Escape and the chips, and tap the chevron. A disabled item is never chosen.
- Typed text that isn't chosen goes back to the chosen label, and the form gets only the chosen value.
- An input method composition, real in Chromium and as events in every engine, shows each draft, searches only once it commits, and its Enter, arrows and Escape, and Safari's key code 229 after it, choose, move and close nothing; the keys work again once it ends.
- Focus stays in the combobox when chips go, also when your JSX renders the input anew.
- The signal of an older search aborts, so its late answer never replaces a newer one.
- The search in a popup takes focus, and a choice gives it back to the trigger; in a dialog, Escape closes only the list.
- A choice by keyboard or pointer shows its label and gives the form its value while the list still closes, with the results it showed, and a change listener reads it from `FormData`; a repeated, canceled or declined choice, an equal item and a reset fire no change.
- Changing items, a controlled value and text the owner declines, a combobox that turns off, a new default, a form reset and required validation behave as described; unmounting releases its layer.
- The status says how many items match once a search rests, and reads the empty text when none does.
- axe-core finds no WCAG 2.2 A or AA violation before hydration, after it, with a list open, with no results, and in the dark theme.
- The text, the chips, the items, the group labels, the empty state and the highlighted item keep 4.5:1 in both themes.
- The focus ring, the highlighted item, the chips and the edges stay visible in forced colors.
- The list grows, slides and fades in, and shrinks and fades out, only without reduced motion; the chevron, the checks and the chips' keys mirror in right-to-left text; the page fits 320px with text at 200%, also with a list open.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested; support for `aria-activedescendant` and for live regions in a popover differs between them.
- Real input methods were only driven through Chromium's protocol; no IME was tested by hand, and Android keyboards that compose every word weren't tested.
- The browser's validation message was seen in Chromium; other engines draw it outside the page, where screenshots don't reach.
- Safari itself wasn't run, only Playwright's WebKit. Forced colors were emulated, not tested in Windows. Touch wasn't tested.
- This isn't an accessibility certification.

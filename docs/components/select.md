# Select

A button that shows the chosen value and opens a list of items to choose from. The form value lives in a native `<select>`, which is also the control until the script runs and on a page without JavaScript.

- Source: `registry/ui/select.tsx`, which passes on the mixins and Context of `registry/lib/select-mixins.tsx`. Needs `registry/lib/theme.css`, `styles.ts`, `aria.ts`, `state.ts`, `composite.ts`, `focus-scope.ts`, `anchor-position.ts`, `portal.tsx` and `popup.tsx`, which brings the layer, modal and top-layer helpers.
- Examples: `registry/examples/select-example.tsx`. Run them with `bun run select-examples`.
- Upstream: shadcn/ui [`select.tsx`](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/ui/select.tsx), its [examples](https://github.com/shadcn-ui/ui/blob/96da9cc7f1aa10580a3741664e2a77c721206c00/apps/v4/registry/bases/base/examples/select-example.tsx) and [docs](https://ui.shadcn.com/docs/components/base/select), and [Base UI Select](https://base-ui.com/react/components/select.md).

## Usage

```tsx
import { field } from '#remixcn/ui/field.tsx'
import { onSelectChange, select } from '#remixcn/ui/select.tsx'

<div mix={field()}>
  <label for="fruit" mix={field.label()}>Favorite fruit</label>
  <select.Context name="fruit" defaultValue="banana">
    <button id="fruit" mix={[select.trigger(), onSelectChange((event) => console.log(event.value))]}>
      <span mix={select.value({ placeholder: 'Select a fruit' })} />
    </button>
    <select.Portal>
      <div mix={select.content()}>
        <div mix={select.scrollButton({ direction: 'up' })} />
        <div mix={select.group()}>
          <div mix={select.label()}>Fruits</div>
          <div mix={select.item({ value: 'apple' })}>Apple</div>
          <div mix={select.item({ value: 'banana' })}>Banana</div>
        </div>
        <div mix={select.scrollButton({ direction: 'down' })} />
      </div>
    </select.Portal>
    <select mix={select.hiddenInput()}>
      <select.Options />
    </select>
  </select.Context>
</div>
```

You render every element and give it its role with a mixin from the `select` namespace (R-1667). `select.Context` holds the value, the open state and the form props, and renders nothing of its own. Render the native `<select>` last: it holds the form value. The behavior runs inside your client entry, so put the select in a component you mark with `clientEntry(...)`, as the examples do. A select the page renders outside any client entry stays a native select.

## How it runs

- **Server and no JavaScript.** The server renders your native `<select>`, through `<select.Options />`, with an option for every item, an optgroup for every labelled group, and the chosen options selected. The trigger waits hidden. Without JavaScript, and while the script loads, that select is the control: the browser draws its list, checks `required`, submits and resets it.
- **Once it runs.** The trigger shows, and the native select moves out of sight: it loses its tab stop, hides from assistive technology, and gives focus on to the trigger, also focus it held when the script started. It keeps its name, so the form still gets one value from one control. A choice made in it before the script ran, or that the browser restored, becomes the select's value.
- **Ids and ARIA.** The trigger's `id`, `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-invalid`, `aria-errormessage`, `aria-details` and `aria-description` go to whichever control shows. So a `<label for>`, a description and an error name and describe the native select before the script runs and the trigger after. Use `for` and an id, or `aria-label`: a `<label>` around the select would name the hidden trigger before the script runs.
- **Validation.** A required select without a choice blocks the form, before and after the script runs. Once it runs, the browser's check moves the native select over the trigger, so its message points there, and focus goes on to the trigger, which turns `aria-invalid` until a valid choice. A controlled select clears it once its owner renders the accepted choice, without checking the old value again, so the form hears no second `invalid` event; a choice the owner ignores or cancels leaves it invalid.
- **Events.** Each proposed value first goes out as `SelectChangeEvent` from the trigger, which bubbles and which a listener cancels with `preventDefault()`; each proposed open change goes out as `SelectOpenChangeEvent` from the list. A choice then dispatches `input` and `change` from the native select, as a native select does, so a form's change listener and `new FormData(form)` see the new value. Autofill and other changes to the native select reach the select too.
- **Reset.** A form reset returns the native select to the default value, and the select follows it.

## Keys

Focus stays on the trigger, a select-only combobox, and `aria-activedescendant` points at the highlighted item, as the WAI-ARIA Authoring Practices describe. The trigger shows its focus ring for the keyboard. While an item is highlighted, the item shows where the keys are and the ring goes, except in forced colors and for readers who ask for more contrast. A press on the trigger, or one outside that closes the list, draws no ring; the next key brings it back.

The highlight follows the mouse and goes when it leaves the item for no other, as in Base UI. The arrow keys then start from the first or last item, and Enter closes the list without a change, where Base UI's does nothing.

| Key | Closed | Open |
| --- | --- | --- |
| ArrowDown, Enter, Space | Opens with the chosen item highlighted, or the first | ArrowDown moves down; Enter and Space choose the highlighted item |
| ArrowUp | Opens with the chosen item highlighted, or the first | Moves up; the list doesn't wrap |
| Home, End | Opens with the first or last item highlighted | Highlights the first or last item |
| Letters | Choose the next item that starts with them, as a native select does; letters typed within half a second make one word | Highlight it; a space continues the typed text |
| Alt+ArrowUp | | Chooses the highlighted item and closes |
| Escape | | Closes without choosing |
| Tab, Shift+Tab | Move on | Close without choosing and move on. A modal list keeps the page inert, so the select moves focus to the next or previous stop itself |

Disabled items and the items of a disabled group are skipped. In a multiple select, Enter, Space and a click toggle the highlighted item and the list stays open. A press on the trigger opens with the chosen item highlighted. With nothing chosen, a list that opens over the trigger highlights its first item, as Base UI's does, and one beside it highlights none (#249).

## API

### `select.Context`

Holds the value, whether the list is open and the form props, which its parts share. It renders no element of its own.

| Prop | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string \| null`, or `string[]` when `multiple` | | The chosen value, for a select you control. Render the new value from `onSelectChange()` |
| `defaultValue` | `string \| null`, or `string[]` | `null` or `[]` | The value chosen at first. The server selects its options, and a form reset returns to it |
| `multiple` | `boolean` | `false` | Lets the user choose several items. Values come in the items' order |
| `name`, `form`, `autocomplete`, `required`, `disabled` | | | Go to the native select. A disabled select leaves the form, as a native one does |
| `readOnly` | `boolean` | `false` | The list opens, but no other value can be chosen; the native select offers no other option |
| `open`, `defaultOpen` | `boolean` | `false` | Whether the list is open, for a list you control, or once the select runs |
| `modal` | `boolean` | `true` | Whether the page stays still while the list is open: no scrolling, and the rest of the page is inert |
| `highlightItemOnHover` | `boolean` | `true` | Whether the pointer moves the highlight |
| `items` | `Record<string, string>`, or a list of `{ value, label }` or of groups with `items` | | Labels for values whose item renders no text the select can read, for the native option and the value |

`null` means no choice. The value reasons are `'item-press'`, `'list-navigation'` (typing on the closed trigger), `'native-change'` and `'reset'`. The open reasons follow Base UI: `'trigger-press'`, `'item-press'`, `'escape-key'`, `'outside-press'`, `'focus-out'`, `'list-navigation'`, `'parent-dismissed'`, `'disabled'` and `'trigger-removed'`.

### Events

| Event | Mixin | Fields | Dispatched from |
| --- | --- | --- | --- |
| `SelectChangeEvent` (`remixcn:select-change`) | `onSelectChange(handler)` | `value` (`string \| null`, the first value), `values` (`string[]`), `reason`, `cause` | The trigger, before the value changes; `preventDefault()` keeps the current value |
| `SelectOpenChangeEvent` (`remixcn:select-open-change`) | `onSelectOpenChange(handler)` | `open`, `reason`, `cause` | The list, before it opens or closes; `preventDefault()` keeps it as it is |

Both bubble, so a mixin on an element around the trigger, or around the list where it renders, hears them too.

### `select.trigger(options)`

On your `<button>`: `type="button"`, `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls` and, while open, `aria-activedescendant`, with a chevron drawn in its own `::after`. It renders `data-popup-open`, `data-placeholder`, `data-disabled`, `data-required`, `data-readonly`, `data-size`, and `data-pending` until the select runs, which hides it.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'default'` | `'default'` | 1.75rem or 2rem tall at least. Taller content, such as a plan with a description, makes it grow |

Its `id`, `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-invalid`, `aria-errormessage`, `aria-details` and `aria-description` go to whichever control shows, as above. A `css()` width you mix in, such as `css({ width: '9rem' })`, sizes it once the select runs.

### `select.value(options)`

On an empty `<span>` inside the trigger: it shows the chosen item's content, or in a multiple select every chosen item's content with commas, once the select runs. It shows `placeholder`, or the content of the item without a value, while nothing is chosen, and renders `data-placeholder` then. Content you render in it yourself stays.

| Option | Type | What it does |
| --- | --- | --- |
| `placeholder` | `string` | What shows while nothing is chosen. It is also the native select's empty option |
| `format` | `(value) => string` | The text to show instead; it gets `string \| null`, or `string[]` in a multiple select |

### `select.content(options)`

On your list element: a native `popover` in the top layer and a `role="listbox"` that scrolls. It stays in the document while closed. It renders `data-open`, `data-closed`, `data-side` (`'none'` while lined up with the trigger), `data-align` and `data-align-trigger`. Wrap it in `select.Portal`.

| Option | Type | Default | What it does |
| --- | --- | --- | --- |
| `alignItemWithTrigger` | `boolean` | `true` | Opens the list over the trigger, with the chosen item's text where the value's text is. It opens beside the trigger instead after a touch, when the trigger is within 20px of the viewport's top or bottom, or when the list would get shorter than its `min-height`, or 100px |
| `side` | `'top' \| 'bottom' \| 'left' \| 'right' \| 'inline-start' \| 'inline-end'` | `'bottom'` | The side beside the trigger |
| `sideOffset`, `align`, `alignOffset` | `number`, `'start' \| 'center' \| 'end'`, `number` | `4`, `'center'`, `0` | Gap and alignment beside the trigger |
| `collisionPadding` | `number` | `5` | Space to keep from the viewport's edges |
| `collisionAvoidance` | `{ side?: 'flip' \| 'none'; align?: 'shift' \| 'none' }` | flip and shift | How to stay in view beside the trigger |

The list is at least as wide as the trigger and 9rem, as wide as its longest item, and never wider than the viewport: long items wrap instead of being cut off. It is as tall as the room allows, and scrolls. The listbox takes its name from the trigger's `aria-labelledby` or `aria-label`, or from the trigger's labels.

### `select.group(options)`, `select.label()`

A `role="group"` that the `select.label()` among its children names, and in the native select an optgroup with the label's text. `disabled` on the group turns off every item in it, as a disabled optgroup does. A label outside a group is hidden from assistive technology.

### `select.item(options)`

A `role="option"` with `aria-selected`, and a check in its own `::after` while chosen. Its content is its text. It renders `data-selected`, `data-highlighted` and `data-disabled`.

| Option | Type | What it does |
| --- | --- | --- |
| `value` | `string \| null` | The value. `null` makes the item that clears the choice: its content shows as the placeholder, and in the native select it is the first option, outside any group |
| `label` | `string` | The text for typing and the native option, for content that isn't plain text, such as an icon or a component |
| `disabled` | `boolean` | Keeps it from being chosen; it still shows |

### `select.separator()`, `select.scrollButton(options)`

A line between groups, hidden from assistive technology. A scroll button, on an empty element first or last in the list with `{ direction: 'up' }` or `{ direction: 'down' }`, shows while the list can scroll its way and scrolls it while the pointer rests on it; devices without hover leave it out.

### `select.hiddenInput()`, `select.Options`

On your native `<select>`, with `<select.Options />` inside it: the options of every item, optgroups for labelled groups, and an empty option for the placeholder. It takes the Context's `name`, `form`, `autocomplete`, `required`, `disabled` and `multiple`, and is styled as the trigger until the select runs, then moves out of sight. Render it after the trigger and the items.

### `select.Portal`

Renders the list at the end of the body once the select runs, as described under Composition.

### Also exported

`SelectContextProps`, `SelectTriggerOptions`, `SelectValueOptions`, `SelectContentOptions`, `SelectGroupOptions`, `SelectItemOptions`, `SelectScrollButtonOptions`, `SelectItems`, `SelectItemData`, `SelectSize`, `SelectChangeReason`, `SelectOpenChangeReason` and `CollisionAvoidance`.

## Composition

- **Values that have no item.** A value without an item, such as one the server sends or an item that went away, stays the value: the trigger shows the raw value, and the native select keeps it in a hidden option, so the form submits what the trigger shows. A default without an item stays in a hidden option too, so a form reset returns to it. Open, no item is highlighted as chosen.
- **A disabled item that is chosen.** It stays chosen, shows in the trigger and submits. The native select hides its option instead of disabling it, since a disabled option leaves the form, and never offers it again. In a disabled group, its optgroup stays on for the same reason, and only the group's other options turn off.
- **Changing items.** Items may come and go, also while the list is open. The highlight moves to the chosen item, or the first, when its item goes away. The native select follows on the next render.
- **Changing defaults.** A new `defaultValue` doesn't change the current choice; it changes what a form reset returns to.
- **Items in your components.** An item a component of yours renders joins the select once it's on the page. On the server, the native select reads each item's text from the select's own JSX, so an item inside a component of yours names its option with `label`, or the Context's `items`, else the option shows the raw value until the select runs, and a group there names its optgroup with `label`. There, an item belongs to the group rendered before it, until a separator, a scroll button or another group. When a component of yours changes its items on its own, such as items it loads after the page shows, the value and the native select follow.
- **Several selects.** Each select has its own ids, layer and value. A modal select keeps the rest of the page inert while open, so a press on another select first closes the open one.
- **In a dialog.** The list opens above the dialog in the top layer, and Escape closes only the list.
- **Where it renders.** Once its client entry runs, the list inside `select.Portal` renders through Remix's `Portal` into the body, or into the dialog, popover or form around the trigger, or an element marked with `data-portal-container`. So it stays usable in a modal dialog, and its items still read the context of the parts around the select. The trigger and the native select stay where you render them, with their labels and their form, so the form still gets one value and resets it. The list keeps the `dir`, `lang` and `data-theme` it had beside the trigger. A listener or theme token on a wrapper around the select reaches the list only once you mark that wrapper with `data-portal-container`, or set the token on the root or on the list with `mix`. Server HTML keeps the list in place, closed. Without `Portal`, as in an app locked to a `remix/component` from before Remix 3.4.0, it renders in place.
- **Scroll buttons.** They're elements you render, first and last in the list, as every example does, since shadcn's list has them. They show only while the list can scroll.
- **Overrides.** A `css()` you mix in after the part's own mixin renders after its rule, so it wins.

## Source and behavior map

| Upstream | RemixCN | Notes |
| --- | --- | --- |
| `Select` on Base UI's `Select.Root` | `select.Context` | Renders nothing; your native select with `select.hiddenInput()` and `select.Options` holds the value in place of Base UI's hidden input |
| Root `value`, `defaultValue`, `multiple` | Same | Values are strings; `null` is no choice |
| Root `onValueChange`, `onOpenChange` | `SelectChangeEvent` and `SelectOpenChangeEvent`, with `onSelectChange()` and `onSelectOpenChange()` | Bubbling and cancelable, through `state.ts` (R-1667) |
| Root object values, `itemToStringValue`, `itemToStringLabel`, `isItemEqualToValue` | String values, `format` on `select.value()` or `items` | A native select submits strings; the Plan example looks its plan up by key |
| Root `items` | Same | Maps, lists and groups of labels |
| Root `name`, `form`, `autoComplete`, `required`, `disabled`, `readOnly` | `name`, `form`, `autocomplete`, `required`, `disabled`, `readOnly` | On the native select; read-only offers no other native option |
| Root `open`, `defaultOpen`, `modal`, `highlightItemOnHover` | Same | |
| Root `actionsRef`, `onOpenChangeComplete`, `inputRef`, `id` | Not ported | The value commits before the exit ends, so nothing waits for it; the native select is your own element |
| `SelectTrigger` on `Select.Trigger` and `Select.Icon` | `select.trigger()` on your button, with the chevron as an `indicator()` mark | `size: 'sm' \| 'default'` as in shadcn; your own element replaces `render` and `nativeButton`. A preset's icon library doesn't redraw the mark |
| `SelectValue` on `Select.Value` | `select.value()` on your span | `placeholder` as in Base UI; `format` in place of function children, since a mixin renders no children |
| `SelectContent` on `Portal`, `Positioner`, `Popup` and `List` | `select.content()` on your list, a native popover that is the listbox, in `select.Portal` | Once its client entry runs, Remix's `Portal` renders it into the body, or the dialog, popover or form around its trigger, or an element marked with `data-portal-container`, which stand in for `container`. Server HTML stays in place. Without `Portal`, it renders in place |
| Positioner `alignItemWithTrigger` | Same, `true` by default as in shadcn | Falls back as Base UI does: touch, 20px from an edge, too short |
| Positioner `side`, `align`, `sideOffset`, `alignOffset`, `collisionPadding`, `collisionAvoidance` | Same, with shadcn's defaults | Offsets are numbers |
| Positioner `anchor`, `collisionBoundary`, `sticky`, `positionMethod`, `disableAnchorTracking`, `arrowPadding` | Not ported | Always beside, or over, the trigger |
| `SelectGroup`, `SelectLabel` on `Group`, `GroupLabel` | `select.group()`, `select.label()` | An optgroup in the native select; `disabled` on the group is new, from the native optgroup |
| `SelectItem` on `Item`, `ItemText`, `ItemIndicator` | `select.item()`, with the check as an `indicator()` mark | `label` and `disabled` as in Base UI |
| `SelectSeparator` on `Separator` | `select.separator()` | Hidden from assistive technology, since a listbox holds only options and groups |
| `SelectScrollUpButton`, `SelectScrollDownButton` on `ScrollUpArrow`, `ScrollDownArrow` | `select.scrollButton({ direction })` on elements you render | Scroll by an item every 50ms while the pointer rests on them |
| `Select.Arrow`, `Backdrop`, `Label` | Not ported | shadcn doesn't render them; label a select with Field or `aria-label` |
| Trigger `data-popup-open`, `data-placeholder`, `data-disabled`, `data-required`, `data-readonly` | Same | `data-pressed` and the Field states aren't ported |
| Item `data-selected`, `data-highlighted`, `data-disabled` | Same | |
| Base UI's focus moving into the list | Focus stays on the trigger, with `aria-activedescendant` | The WAI-ARIA select-only combobox, with `composite.ts` |
| Base UI's typing on the closed trigger | Same | Chooses as a native select does |
| Base UI's press on the trigger, held and let go over an item, which chooses it after a delay | Chooses once the pointer moved, or after 300ms | Timed by the events' own time stamps, so a quick click that a busy page handles late, such as the Dashboard block's, keeps the list open |
| Classes in `style-nova.css` | Same measures and colors: a trigger of 2rem, or 1.75rem for `sm`, without a shadow, items of 1.75rem and labels of 1.5rem | The heights are minimums, so a long value wraps. The chevron is drawn in the trigger's end padding. An item's own text and icon are 8px apart, as in Nova; its 6px gap is before the check, which sits outside the row. `ring-1` becomes a border, drawn in `CanvasText` in forced colors; the focus ring is the theme's outline; with more contrast, the dark hover tint is 40% instead of 50%, so the placeholder keeps 4.5:1; the menu translucency of shadcn's create options isn't ported |
| `w-(--anchor-width)` and items without wrapping | At least the trigger's width, as wide as the longest item, within the viewport | Long items wrap instead of being cut off |
| The trigger's value on one line, cut off | One line while it fits | It wraps once the trigger has no more room, so 320px with text at 200% shows all of it |
| Fade, zoom and slide in, fade and zoom out | `popupMotion()` from `styles.ts`, beside the trigger | As in Popover, over 100ms. The closing list stays shown, inert, until it's out (`top-layer.ts`), while the choice, the trigger's label and the form value commit at once, as Remix UI #12262 does. A controlled select tells the form at the render that shows the value its owner keeps, so a declined choice fires nothing. Over the trigger it shows and hides at once, as in shadcn |
| Docs: Basic, Align Item With Trigger, Groups, Scrollable, Disabled, Invalid, RTL | `SelectBasic`, `SelectItemAligned`, `SelectWithGroups`, `SelectLargeList`, `SelectDisabled`, `SelectInvalid`, `SelectRtl` | In the docs' order, with their data and widths (#249). The switch of Align Item With Trigger is RemixCN's Switch |
| Examples: Sides, With Icons, Multiple, Sizes, Plan, With Button, With Field, Inline, In Dialog | `SelectSides`, `SelectWithIcons`, `SelectMultiple`, `SelectSizes`, `SelectPlan`, `SelectWithButton`, `SelectWithField`, `SelectInline`, `SelectInDialog` | From shadcn's example file, after the docs' examples. Some icons are drawn for RemixCN, the shared ones are Lucide's; the Plan example uses string values |
| — | `SelectControlled`, `SelectForm` | A value you control, and a required select in a form that works without JavaScript |

## Accessibility checks

Automated, in Chromium, Firefox and WebKit (`bun run test`, `test:browser`, `test:e2e`):

- Without JavaScript, and when the script never loads, each select is a native select that its label names and its description describes: it blocks an empty required form, submits and resets.
- A choice made in the native select before hydration stays, and the label names the trigger once it runs.
- The trigger is a combobox with `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls` and `aria-required`; the list is a listbox named by the trigger's label, with groups named by their labels; separators and scroll buttons are hidden from assistive technology.
- The keyboard opens, moves, types, chooses, cancels and moves on as the table above says, with real key presses; Tab closes the list and moves on past the page the open list kept inert.
- A click and a press dragged from the trigger choose, and a quick click the page handles late leaves the list open; a click outside closes and returns focus to the trigger; a label focuses the trigger without opening it.
- The form gets one value from one control, also from several selects; required validation focuses the trigger and marks it invalid until a valid choice; a reset returns to the default.
- A choice by keyboard or pointer gives the form its value before `input` and `change` fire, and the trigger its label while the list still closes; choosing the chosen item again fires nothing, and a controlled owner's listeners hear only the value it renders.
- Changing items, a value without an item, a disabled chosen item, disabled items and groups, a controlled value the owner declines, and cancelled changes behave as described.
- The chosen item opens over the trigger with its text where the value is, and the list opens on every side beside the trigger otherwise, also mirrored in right-to-left text.
- Unmounting releases its layer, the scroll lock and the inert page.
- axe-core finds no WCAG 2.2 A or AA violation before hydration, after it, with a list open, and in the dark theme.
- The value, the placeholder, the items, the group labels and the highlighted item keep 4.5:1 in both themes.
- The trigger's ring shows for the keyboard, not after a press, a tap outside that closes the list, or while an item is highlighted. In forced colors, it stays beside the highlighted item, and so do the trigger's and list's edges.
- The list grows, slides and fades in, and shrinks and fades out, only without reduced motion; the page fits 320px with text at 200%, also with a list open.

Not checked, so not claimed:

- Screen readers (NVDA, JAWS, VoiceOver, TalkBack) weren't tested; support for `aria-activedescendant` on a combobox differs between them.
- The browser's validation message was seen in Chromium; other engines draw it outside the page, where screenshots don't reach.
- Safari itself wasn't run, only Playwright's WebKit in CI. Forced colors were emulated, not tested in Windows. Touch was emulated, not tested on a phone.
- This isn't an accessibility certification.

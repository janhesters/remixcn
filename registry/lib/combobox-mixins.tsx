// RemixCN Combobox mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn), Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, Fragment, on, ref } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import type { Align, Side } from '#remixcn/lib/anchor-position.ts'
import { createAnnouncer, liveRegion, spokenText } from '#remixcn/lib/announce.tsx'
import { ariaStates } from '#remixcn/lib/aria.ts'
import {
  activeDescendant,
  createTypeahead,
  ensureId,
  findTypeaheadMatch,
  isFocusableItem,
} from '#remixcn/lib/composite.ts'
import { getTabbableElements } from '#remixcn/lib/focus-scope.ts'
import { inputGroup } from '#remixcn/lib/input-group-mixins.ts'
import { createPopup, popupSurface } from '#remixcn/lib/popup.tsx'
import type { Popup, PopupOpenChangeEventClass, PopupOpenChangeReason } from '#remixcn/lib/popup.tsx'
import { PopupPortal } from '#remixcn/lib/portal.tsx'
import {
  afterMixins,
  afterNested,
  collapse,
  controlPropNames,
  isElement,
  itemRule,
  mixedArgs,
  nativeStyles,
  pick,
  readText,
} from '#remixcn/lib/select-mixins.tsx'
import type { CollisionAvoidance, ControlProps } from '#remixcn/lib/select-mixins.tsx'
import { controllable, createRegistry, defineChangeEvent, readContext, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, ContextReader, Registry } from '#remixcn/lib/state.ts'
import {
  buttonGroupItem,
  disabledField,
  disabledFill,
  disabledState,
  fieldItem,
  focusRing,
  indicator,
  invalidLook,
  invalidState,
  keptRadius,
  mergeStyles,
  moreContrast,
  popupMotion,
  transition,
  visuallyHidden,
} from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'

// A combobox: a text input that filters a list of items to choose from, as
// Base UI draws it for shadcn/ui, without Base UI. You render each element and
// give it its role through `mix`: combobox.input() on the text input,
// combobox.content() on the popup, combobox.list() on the listbox in it,
// combobox.item() on each option, and combobox.hiddenInput() on the native
// <select> that holds the form value, with <combobox.Options /> inside it.
// combobox.Context holds the value, the input's text and whether the list is
// open, which they share.
//
// The chosen value lives in the native <select>, which the server renders with
// every item as an option and the chosen ones selected. Until the browser
// runs the combobox, and on a page without JavaScript, that native select is
// the control: the input waits hidden. Once the combobox runs, inside your
// client entry, the input shows and the native select hides, keeps its name
// and still submits the chosen value, so the form gets one value from one
// control. The browser's own validation and reset keep working on it.
//
// The input is an editable combobox with list autocomplete, as the WAI-ARIA
// Authoring Practices describe it: focus stays in the real text input, typing
// filters the items, and the arrow keys move a highlight through the list
// with aria-activedescendant (composite.ts). The text is a search, never a
// value: when the list closes, it goes back to the chosen item's label. The
// list is a native popover in the top layer, placed beside the input
// (popup.tsx). Escape and a press outside close it. A choice commits its
// label, the form value and the native select's change at the render that
// closes the list, and the list fades out after it.
//
// You render every item, and each one hides itself while it doesn't match the
// search, so your JSX stays a plain map and the options keep their elements.
// The Context filters `items`; results you load replace them through
// `filteredItems`. The parts join the Context in the browser (state.ts). On
// the server, it reads the items it can see among its children for their
// groups, so the native select lists them before any script runs.

/** What changed the value. */
export type ComboboxChangeReason =
  /** A click on an item, or Enter or Space on the highlighted one. */
  | 'item-press'
  /** Emptying the input of a single combobox. */
  | 'input-clear'
  /** The clear button. */
  | 'clear-press'
  /** A chip's remove button. */
  | 'chip-remove-press'
  /** Escape on a closed combobox. */
  | 'escape-key'
  /** The native select changed before the script ran, or the browser restored it. */
  | 'native-change'
  /** A form reset. */
  | 'reset'
  /** Backspace or Delete on a chip, or typing on a closed trigger. */
  | 'none'

/** What changed the input's text. */
export type ComboboxInputChangeReason =
  'input-change' | 'input-clear' | 'item-press' | 'clear-press' | 'escape-key' | 'reset' | 'none'

/** What opened or closed the list, as Base UI names it. */
export type ComboboxOpenChangeReason =
  | 'trigger-press'
  | 'input-press'
  | 'input-change'
  | 'input-clear'
  | 'item-press'
  | 'escape-key'
  | 'outside-press'
  | 'focus-out'
  | 'list-navigation'
  | 'parent-dismissed'
  | 'disabled'
  | 'trigger-removed'
  | 'none'

/** What moved the highlight: `'none'` for typing, opening and changed items. */
export type ComboboxHighlightReason = 'keyboard' | 'pointer' | 'none'

/** What a proposed value carries. */
export interface ComboboxChange {
  /** The chosen item, or `null` for none. In a multiple combobox, the first one. */
  value: any
  /** Every chosen item, in the order they were chosen. */
  values: any[]
  /** What asked for the change. */
  reason: ComboboxChangeReason
  /** The event that asked for it, if any. */
  cause?: Event
}

/**
 * Proposes a new value, on the input, or on combobox.trigger() when the input
 * sits in the popup, before the combobox commits it. `value` is the chosen
 * item, or `null` for none, and `values` every chosen item in the order they
 * were chosen, which a multiple combobox reads. It bubbles, and
 * `preventDefault()` keeps the current value. It takes the place of Base UI's
 * `onValueChange`. The native select's own `input` and `change` follow once
 * the form holds the value.
 */
export const ComboboxChangeEvent = defineChangeEvent(
  'remixcn:combobox-change',
  (values: readonly any[], reason: ComboboxChangeReason, cause?: Event): ComboboxChange => ({
    value: values[0] ?? null,
    values: [...values],
    reason,
    cause,
  }),
)
export type ComboboxChangeEvent = ChangeEventOf<typeof ComboboxChangeEvent>

/** Listens for ComboboxChangeEvent on its host, also as it bubbles from the control inside it. */
export const onComboboxChange = ComboboxChangeEvent.on

/** What proposed text carries. */
export interface ComboboxInputChange {
  /** The text the input would show. */
  text: string
  /** What asked for the change. */
  reason: ComboboxInputChangeReason
  /** The event that asked for it, if any. */
  cause?: Event
  /** Aborts once the text changes again or the combobox goes away. */
  signal: AbortSignal
  /** Whether a press on an item cleared the text, in a multiple combobox. */
  isItemPress: boolean
}

/**
 * Proposes new text for the input, on the input, before it shows: `text`,
 * `reason`, `cause` and `isItemPress`. Its `signal` aborts once the text
 * changes again or the combobox goes away: pass it to the request you start
 * for this text, and drop answers that arrive after it aborted. Typing only
 * searches, so the value changes with ComboboxChangeEvent alone. It bubbles,
 * and `preventDefault()` keeps the current text. It takes the place of Base
 * UI's `onInputValueChange`.
 */
export const ComboboxInputChangeEvent = defineChangeEvent(
  'remixcn:combobox-input-change',
  (change: ComboboxInputChange): ComboboxInputChange => ({ ...change }),
)
export type ComboboxInputChangeEvent = ChangeEventOf<typeof ComboboxInputChangeEvent>

/** Listens for ComboboxInputChangeEvent on its host, also as it bubbles from an input inside it. */
export const onComboboxInputChange = ComboboxInputChangeEvent.on

/**
 * Proposes that the list open or close, on the popup, before it does, with
 * `open`, `reason` and `cause`. It bubbles, and `preventDefault()` keeps the
 * current state. It takes the place of Base UI's `onOpenChange`.
 */
export const ComboboxOpenChangeEvent = defineChangeEvent(
  'remixcn:combobox-open-change',
  (open: boolean, reason: ComboboxOpenChangeReason, cause?: Event) => ({ open, reason, cause }),
)
export type ComboboxOpenChangeEvent = ChangeEventOf<typeof ComboboxOpenChangeEvent>

/** Listens for ComboboxOpenChangeEvent on its host, also as it bubbles from a popup inside it. */
export const onComboboxOpenChange = ComboboxOpenChangeEvent.on

/**
 * Says, on the input, that another item lit up: `item`, or `undefined` for
 * none, with `reason` and `cause`. The highlight has moved already, so
 * `preventDefault()` changes nothing. It takes the place of Base UI's
 * `onItemHighlighted`.
 */
export const ComboboxHighlightEvent = defineChangeEvent(
  'remixcn:combobox-highlight',
  (item: any, reason: ComboboxHighlightReason, cause?: Event) => ({ item, reason, cause }),
)
export type ComboboxHighlightEvent = ChangeEventOf<typeof ComboboxHighlightEvent>

/** Listens for ComboboxHighlightEvent on its host, also as it bubbles from an input inside it. */
export const onComboboxHighlight = ComboboxHighlightEvent.on

/** A group of items, such as `{ value: 'Europe', items: ['London', 'Paris'] }`. Other fields are yours. */
export interface ComboboxItemGroup<Item = any> {
  readonly items: readonly Item[]
}

/** The items: a list, or a list of groups. */
export type ComboboxItems<Item = any> = readonly Item[] | readonly ComboboxItemGroup<Item>[]

/** Decides whether an item matches the search. `itemToString` gives the item's label. */
export type ComboboxFilter<Item = any> = (item: Item, query: string, itemToString: (item: Item) => string) => boolean

export interface ComboboxFilterOptions extends Intl.CollatorOptions {
  /** The locale to compare in (defaults to the browser's, or the server's). */
  locale?: string | readonly string[]
}

export interface ComboboxFilters {
  /** Whether the item's label contains the query anywhere. */
  contains<Item>(item: Item, query: string, itemToString?: (item: Item) => string): boolean
  /** Whether the item's label starts with the query. */
  startsWith<Item>(item: Item, query: string, itemToString?: (item: Item) => string): boolean
  /** Whether the item's label ends with the query. */
  endsWith<Item>(item: Item, query: string, itemToString?: (item: Item) => string): boolean
}

function defaultLabel(item: unknown): string {
  if (item === null || item === undefined) return ''
  if (typeof item === 'object' && 'label' in item) return String((item as { label: unknown }).label ?? '')
  return String(item)
}

/**
 * Matches labels with Intl.Collator, so case, accents and punctuation don't
 * count, in place of Base UI's useFilter(). Pass `contains`, `startsWith` or
 * `endsWith` as the combobox's `filter`.
 */
export function createComboboxFilter(options: ComboboxFilterOptions = {}): ComboboxFilters {
  let { locale, ...rest } = options
  let collator = new Intl.Collator(locale as string | string[] | undefined, {
    usage: 'search',
    sensitivity: 'base',
    ignorePunctuation: true,
    ...rest,
  })
  let same = (a: string, b: string) => collator.compare(a, b) === 0
  let toString = <Item,>(item: Item, itemToString?: (item: Item) => string) =>
    itemToString ? itemToString(item) : defaultLabel(item)

  return {
    contains(item, query, itemToString) {
      if (!query) return true
      let label = toString(item, itemToString)
      for (let index = 0; index <= label.length - query.length; index++) {
        if (same(label.slice(index, index + query.length), query)) return true
      }
      return false
    },
    startsWith(item, query, itemToString) {
      if (!query) return true
      return same(toString(item, itemToString).slice(0, query.length), query)
    },
    endsWith(item, query, itemToString) {
      if (!query) return true
      let label = toString(item, itemToString)
      return label.length >= query.length && same(label.slice(label.length - query.length), query)
    },
  }
}

interface ComboboxBaseProps<Item> {
  /**
   * The items, or groups of items with an `items` list. Render all of them in
   * the list: those that don't match the search hide. The native select offers
   * all of them. Without `items`, every item you render shows.
   */
  items?: ComboboxItems<Item>
  /**
   * The items to show in place of the ones the combobox filters, such as
   * results you load for the search. Render these in the list, and keep the
   * chosen items in `items`, so their labels stay known.
   */
  filteredItems?: ComboboxItems<Item>
  /** Decides which items match the search, or `null` to show every item (defaults to `contains` of createComboboxFilter). */
  filter?: ComboboxFilter<Item> | null
  /** Shows at most this many items (defaults to `-1`, every item). */
  limit?: number
  /** The locale of the default filter. */
  locale?: string | readonly string[]
  /** The text of an item, for the input, the chips and the default filter (defaults to its `label`, or the item itself). */
  itemToStringLabel?: (item: Item) => string
  /** The text an item submits with the form (defaults to its `value`, or its label). */
  itemToStringValue?: (item: Item) => string
  /** Whether an item stands for a value, for items that aren't the same object (defaults to `Object.is`). */
  isItemEqualToValue?: (item: Item, value: Item) => boolean
  /** The input's text, for an input you control. Render the new text from ComboboxInputChangeEvent. */
  inputValue?: string
  /** The input's text at first (defaults to the chosen item's label). */
  defaultInputValue?: string
  /** Whether the list is open, for a combobox you control. Render the new state from ComboboxOpenChangeEvent. */
  open?: boolean
  /** Whether the list opens once the combobox runs. */
  defaultOpen?: boolean
  /** Highlights the first match while you type, or with `'always'` whenever the list shows items (defaults to `false`). */
  autoHighlight?: boolean | 'always'
  /** Whether the pointer moves the highlight (defaults to `true`). */
  highlightItemOnHover?: boolean
  /** Whether a press on the input opens the list (defaults to `true`). */
  openOnInputClick?: boolean
  /** Whether the arrow keys pass through the input between the last and the first item (defaults to `true`). */
  loopFocus?: boolean
  /** Whether the rest of the page stays still while the list is open: no scrolling and no presses (defaults to `false`). */
  modal?: boolean
  /** Names the value in the form, on the native select. */
  name?: string
  /** The id of the form the value belongs to, when the combobox sits outside it. */
  form?: string
  /** The autofill hint of the native select. */
  autocomplete?: string
  /** Whether a form needs a choice before it submits. */
  required?: boolean
  /** Whether the combobox ignores the user and leaves the form. */
  disabled?: boolean
  /** Whether the list opens without letting the user choose another value. */
  readOnly?: boolean
  children?: RemixNode
}

export interface ComboboxSingleProps<Item = any> extends ComboboxBaseProps<Item> {
  multiple?: false
  /** The chosen item, for a combobox you control, or `null` for none. Render the new value from ComboboxChangeEvent. */
  value?: Item | null
  /** The item chosen at first. A form reset returns to it. */
  defaultValue?: Item | null
}

export interface ComboboxMultipleProps<Item = any> extends ComboboxBaseProps<Item> {
  /** Lets the user choose several items, shown as chips. */
  multiple: true
  /** The chosen items, for a combobox you control, in the order they were chosen. */
  value?: readonly Item[]
  /** The items chosen at first. */
  defaultValue?: readonly Item[]
}

export type ComboboxContextProps<Item = any> = ComboboxSingleProps<Item> | ComboboxMultipleProps<Item>

type FirstHighlight = 'none' | 'selected' | 'first' | 'last'

interface GroupRecord {
  /** The group's element, or its place on the server. */
  readonly key: unknown
  readonly label: string
}

interface ItemEntry {
  readonly item: unknown
  readonly disabled: boolean
  /** The group rendered before it, until a separator, the list or another group. */
  readonly group: GroupRecord | null
}

interface ItemRecord extends ItemEntry {
  readonly id: string
  readonly label: string
  readonly element: HTMLElement | null
}

/** What the input, or the trigger of a search in the popup, rendered for the native select. */
interface Control {
  props: ControlProps
  disabled: boolean
  required: boolean
  placeholder: string
}

interface ComboboxState {
  readonly popup: Popup
  readonly props: ComboboxContextProps
  readonly ids: { readonly list: string; readonly input: string; readonly trigger: string; readonly native: string }
  readonly running: boolean
  /** Whether it read what the native select held before it ran, so the select may drop the options nobody chose. */
  readonly started: boolean
  readonly open: boolean
  readonly multiple: boolean
  readonly disabled: boolean
  readonly readOnly: boolean
  readonly required: boolean
  readonly modal: boolean
  readonly highlightOnHover: boolean
  readonly openOnInputClick: boolean
  readonly loopFocus: boolean
  readonly values: readonly unknown[]
  /** The values a form reset returns to: defaultValue, or the value the page loaded with when controlled. */
  readonly defaults: readonly unknown[]
  readonly inputText: string
  /** The text the input starts with on the server. */
  readonly initialInput: string
  /** How many items the list shows. */
  readonly count: number
  /** Whether the list has no item to show. */
  readonly empty: boolean
  /** Whether the user typed a search since the list opened. */
  readonly searching: boolean
  readonly highlightedId: string | null
  /** Whether the native select failed validation and still has no valid value. */
  readonly invalid: boolean
  /** Whether the input sits in the popup, so the trigger outside is the control. */
  readonly inputInPopup: boolean
  /** Marks an input in the popup that the Context's own children didn't show, such as one a component of yours renders. */
  markInputInPopup(): void
  /** Whether the popup rendered in this pass: an input that renders after it sits in it. */
  contentRendered: boolean
  /** Whether a finger opened the popup, whose search then waits for a tap of its own. */
  openedByTouch: boolean
  /** The group the items rendered next belong to, before the page can be read. */
  renderingGroup: GroupRecord | null
  /** Whether an input method is composing in the input, so nothing writes its text. */
  composing: boolean
  control: Control
  input: HTMLInputElement | null
  trigger: HTMLElement | null
  /** The box around the input or the chips. */
  box: HTMLElement | null
  chipsBox: HTMLElement | null
  list: HTMLElement | null
  emptyElement: HTMLElement | null
  /** Elements that count as the combobox: presses there don't close it, and focus there keeps it open. */
  readonly areas: Set<HTMLElement>
  readonly items: Registry<ItemEntry>
  readonly chips: Registry<{ readonly item: unknown }>
  /** The box, the trigger or the input: what the list lines up with. */
  anchor(): HTMLElement | null
  contains(target: Node | null): boolean
  labelOf(item: unknown): string
  valueOf(item: unknown): string
  isEqual(item: unknown, value: unknown): boolean
  isSelected(item: unknown): boolean
  /** Whether the search hides this item. */
  hides(item: unknown): boolean
  /** Every item of `items`, across groups, or `undefined` without them. */
  readonly allItems: readonly unknown[] | undefined
  /** Notes an item as it renders, for one the Context can't read among its children, until the items register. */
  rendered(entry: ItemEntry): void
  /** The next id of an option, in render order, which the server and the page's first render share. */
  nextId(): string
  records(): ItemRecord[]
  recordOf(element: Element): ItemRecord | undefined
  setOpen(open: boolean, reason: ComboboxOpenChangeReason, cause?: Event, highlight?: FirstHighlight): void
  setInputText(text: string, reason: ComboboxInputChangeReason, cause?: Event, isItemPress?: boolean): boolean
  setValues(next: unknown[], reason: ComboboxChangeReason, cause?: Event): boolean
  choose(record: ItemRecord, event: Event): void
  remove(item: unknown, reason: ComboboxChangeReason, cause?: Event): boolean
  clear(reason: 'clear-press' | 'escape-key', cause?: Event): void
  /** Resolves once the Context has rendered the latest change. */
  settled(): Promise<unknown>
  /** Puts the chosen item's label back into a closed input whose text no longer matches it. */
  settleText(cause?: Event): void
  highlight(record: ItemRecord | null, reason: ComboboxHighlightReason, cause?: Event): void
  highlightElement(element: HTMLElement): void
  highlighted(): ItemRecord | null
  navigable(): HTMLElement[]
  /** Chooses the item a typed query matches, on a closed trigger. */
  typeOnTrigger(event: KeyboardEvent): boolean
  /** Writes the input's text after a render, unless an input method is composing it. */
  syncInput(): void
  attachNative(element: HTMLSelectElement, signal: AbortSignal): void
  redirectFocus(): void
  reportInvalid(): void
  revealHighlighted(): void
  /** The element the combobox focuses: the input outside the popup, or the trigger. */
  focusTarget(): HTMLElement | null
}

const onServer = typeof document === 'undefined'

function getCombobox(handle: ContextReader, part: string): ComboboxState {
  let state = readContext<ComboboxState>(handle, ComboboxContext)
  if (!state) throw new Error(`${part} must sit inside combobox.Context`)
  return state
}

const placeholderSlot = 'combobox-native-placeholder'

function isPlaceholder(option: HTMLOptionElement) {
  return option.getAttribute('data-slot') === placeholderSlot
}

interface Shown {
  /** The items that show, across groups. */
  readonly flat: readonly unknown[]
  readonly set: ReadonlySet<unknown>
}

function isGroup(entry: unknown): entry is ComboboxItemGroup {
  return typeof entry === 'object' && entry !== null && Array.isArray((entry as { items?: unknown }).items)
}

function flatten(items: ComboboxItems | undefined): readonly unknown[] {
  if (!items || items.length === 0) return []
  return isGroup(items[0]) ? (items as readonly ComboboxItemGroup[]).flatMap((group) => group.items) : items
}

const defaultFilters = new Map<string, ComboboxFilters>()

function filtersFor(locale: string | readonly string[] | undefined) {
  let key = JSON.stringify(locale ?? null)
  let filters = defaultFilters.get(key)
  if (!filters) {
    filters = createComboboxFilter({ locale })
    defaultFilters.set(key, filters)
  }
  return filters
}

interface Scan {
  readonly items: ItemEntry[]
  inputInPopup: boolean
}

interface ScanTypes {
  through: readonly unknown[]
  input: unknown
  content: unknown
  item: unknown
  group: unknown
  label: unknown
}

/** The text of the first label among a group's children, through host elements and fragments. */
function findLabel(node: unknown, types: ScanTypes): string | undefined {
  if (Array.isArray(node)) {
    for (let child of node) {
      let found = findLabel(child, types)
      if (found !== undefined) return found
    }
    return undefined
  }
  if (!isElement(node)) return undefined
  let props = node.props as { mix?: unknown; children?: unknown }
  if (typeof node.type === 'string' && mixedArgs(props.mix, types.label)) return collapse(readText(props.children))
  if (typeof node.type === 'string' || node.type === Fragment) return findLabel(props.children, types)
  return undefined
}

/** Reads the items among `node`, with their groups, and whether the popup holds the input, through host elements, fragments and the Portal. */
function scan(
  node: unknown,
  types: ScanTypes,
  found: Scan = { items: [], inputInPopup: false },
  group: GroupRecord | null = null,
  inPopup = false,
): Scan {
  if (Array.isArray(node)) {
    for (let child of node) scan(child, types, found, group, inPopup)
    return found
  }
  if (!isElement(node)) return found
  let props = node.props as { mix?: unknown; children?: unknown }
  if (typeof node.type === 'string') {
    let item = mixedArgs(props.mix, types.item)
    if (item) {
      let options = (item[1] ?? {}) as ComboboxItemOptions
      found.items.push({ item: item[0], disabled: Boolean(options.disabled), group })
      return found
    }
    if (inPopup && mixedArgs(props.mix, types.input)) found.inputInPopup = true
    let grouped = mixedArgs(props.mix, types.group)
    if (grouped) {
      let options = (grouped[0] ?? {}) as ComboboxGroupOptions
      group = { key: node, label: options.label ?? findLabel(props.children, types) ?? '' }
    }
    return scan(props.children, types, found, group, inPopup || mixedArgs(props.mix, types.content) !== undefined)
  }
  if (node.type === Fragment || types.through.includes(node.type)) scan(props.children, types, found, group, inPopup)
  return found
}

let types: ScanTypes | undefined

/** The mixins and components a scan of the Context's children reads. */
function scanTypes(): ScanTypes {
  types ??= {
    through: [ComboboxPortal],
    input: inputMixin().type,
    content: contentMixin(undefined as never).type,
    item: itemMixin(undefined, undefined as never).type,
    group: groupMixin(undefined as never).type,
    label: labelMixin().type,
  }
  return types
}

const openChange = ComboboxOpenChangeEvent as unknown as PopupOpenChangeEventClass

/**
 * Holds a combobox's value, its input's text and whether its list is open,
 * which its parts share. It renders no element of its own.
 */
function ComboboxContext<Item = any>(handle: Handle<ComboboxContextProps<Item>, ComboboxState>) {
  let props = () => handle.props as ComboboxContextProps
  let toList = (value: unknown): unknown[] => {
    if (props().multiple) return Array.isArray(value) ? [...value] : []
    return value === null || value === undefined ? [] : [value]
  }
  // A controlled combobox resets to the value the page loaded with.
  let initialValues = toList(props().value !== undefined ? props().value : props().defaultValue)
  let running = false
  let started = false
  let wasOpen = false
  let searching = false
  let firstHighlight: FirstHighlight = 'none'
  let requestedHighlight: FirstHighlight = 'none'
  let pendingFirst = false
  let pendingAuto = false
  let pendingReveal = false
  let highlightedId: string | null = null
  // The highlighted item, so a highlight survives its item rendering again under a new id.
  let highlightedItem: { item: unknown } | null = null
  let invalid = false
  // The form value before a choice, while the render that commits the choice hasn't run.
  let unannounced: string[] | null = null
  let query: AbortController | null = null
  let typeahead = createTypeahead()
  let native: HTMLSelectElement | null = null
  let form: HTMLFormElement | null = null
  let formController: AbortController | null = null
  let shown: Shown = { flat: [], set: new Set() }
  // The list keeps the results it showed while it fades out, and the next open shows fresh ones.
  let keepShown = false
  let inputSeenInPopup = false
  let serverItems: ItemEntry[] = []
  let count = 0
  handle.signal.addEventListener('abort', () => {
    typeahead.reset()
    query?.abort()
    formController?.abort()
  })

  let ids = {
    list: `${handle.id}-list`,
    input: `${handle.id}-input`,
    trigger: `${handle.id}-trigger`,
    native: `${handle.id}-native`,
  }

  let update = () => {
    if (!handle.signal.aborted) void handle.update()
  }

  function labelOf(item: unknown): string {
    if (item === null || item === undefined) return ''
    let custom = props().itemToStringLabel
    return custom ? custom(item) : defaultLabel(item)
  }

  function valueOf(item: unknown): string {
    if (item === null || item === undefined) return ''
    let custom = props().itemToStringValue
    if (custom) return custom(item)
    if (typeof item === 'object' && 'value' in item) return String((item as { value: unknown }).value ?? '')
    return labelOf(item)
  }

  function equal(item: unknown, value: unknown) {
    let custom = props().isItemEqualToValue
    if (item === null || item === undefined || value === null || value === undefined) return item === value
    return custom ? custom(item, value) : Object.is(item, value)
  }

  function sameValues(a: readonly unknown[], b: readonly unknown[]) {
    return a.length === b.length && a.every((value, index) => equal(value, b[index]))
  }

  let scanned: Scan | null = null
  function scanChildren() {
    return (scanned ??= scan(handle.props.children, scanTypes()))
  }

  // A search in the popup starts empty; an input outside it shows the chosen item's label.
  let labelled = !props().multiple && !scanChildren().inputInPopup
  let firstText = props().defaultInputValue ?? (labelled ? labelOf(initialValues[0]) : '')
  let initialInput = props().inputValue ?? firstText
  // The label the input last showed for the value, so a new value from outside fills it.
  let syncedLabel = labelled ? labelOf(initialValues[0]) : ''

  let changeRequest: { reason: ComboboxChangeReason; cause: Event | undefined } = { reason: 'none', cause: undefined }
  let chosen = controllable<unknown[]>({
    value: () => (props().value === undefined ? undefined : toList(props().value)),
    defaultValue: toList(props().defaultValue),
    change: (next) => new ComboboxChangeEvent(next, changeRequest.reason, changeRequest.cause),
    update,
    equal: sameValues,
  })

  let inputRequest: Omit<ComboboxInputChange, 'text'> = { reason: 'none', signal: handle.signal, isItemPress: false }
  // While the Context fills the input by itself, in a render, nobody hears of it and no render follows.
  let filling = false
  let text = controllable<string>({
    value: () => props().inputValue,
    defaultValue: firstText,
    change: (next) => new ComboboxInputChangeEvent({ ...inputRequest, text: next }),
    update: () => {
      if (!filling) update()
    },
  })
  function fillInput(next: string) {
    filling = true
    text.set(next, new EventTarget())
    filling = false
  }

  let items = createRegistry<ItemEntry>({ signal: handle.signal })
  let chips = createRegistry<{ readonly item: unknown }>({ signal: handle.signal })
  // The items read from the page, until an item or the Context changes.
  let cached: ItemRecord[] | null = null
  // Whether an item changed since the last render.
  let stale = false
  items.subscribe(() => {
    cached = null
    stale = true
    update()
  }, handle.signal)

  let popup = createPopup(handle, {
    // A disabled combobox shows no list, also one its owner keeps open.
    open: () => (props().open && isDisabled() ? false : props().open),
    defaultOpen: props().defaultOpen,
    event: openChange,
    through: [ComboboxPortal],
    surfaces: [contentMixin as unknown as (...args: never[]) => { type: unknown }],
    trigger: () => state.anchor(),
    accepted: (open, reason, cause) =>
      open ? onOpened(reason as ComboboxOpenChangeReason) : onClosed(reason as ComboboxOpenChangeReason, cause),
  })

  function isDisabled() {
    return Boolean(props().disabled) || state.control.disabled
  }

  function isOpen() {
    return running && !isDisabled() && popup.open
  }

  /** The search: the input's text, unless it is only the chosen item's label. */
  function currentQuery() {
    let search = text.value.trim()
    if (props().multiple || searching || search === '' || state.inputInPopup) return search
    let label = labelOf(chosen.value[0]).trim()
    return label.length === search.length && filtersFor(props().locale).contains(label, search) ? '' : search
  }

  function computeShown(): Shown {
    let { items: all, filteredItems, filter, limit = -1, locale } = props()
    // Your results are shown as you pass them, up to the limit.
    let flat = flatten(filteredItems ?? all)
    let search = filteredItems || filter === null ? '' : currentQuery()
    if (search !== '') {
      let matches: ComboboxFilter = filter ?? filtersFor(locale).contains
      flat = flat.filter((item) => matches(item, search, labelOf))
    }
    if (limit > -1) flat = flat.slice(0, limit)
    return { flat, set: new Set(flat) }
  }

  /** The group an item element sits in, read from the page. */
  function groupOf(element: HTMLElement, groups: Map<Element, GroupRecord>): GroupRecord | null {
    let host = element.closest('[data-slot="combobox-group"]')
    if (!host) return null
    let known = groups.get(host)
    if (known) return known
    let label = [...host.children].find((child) => child.getAttribute('data-slot') === 'combobox-label')
    let record = { key: host, label: collapse(label?.textContent ?? '') }
    groups.set(host, record)
    return record
  }

  function records(): ItemRecord[] {
    if (cached) return cached
    let entries = items.entries()
    if (entries.length === 0) {
      let found = [...scanChildren().items]
      let known = new Set(found.map((entry) => entry.item))
      for (let entry of serverItems) {
        if (known.has(entry.item)) continue
        known.add(entry.item)
        found.push(entry)
      }
      return found.map((entry, index) => ({
        ...entry,
        id: `rendered-${index}`,
        label: labelOf(entry.item),
        element: null,
      }))
    }
    let groups = new Map<Element, GroupRecord>()
    cached = entries.map(({ node, item: entry }) => ({
      id: node.id,
      item: entry.item,
      label: labelOf(entry.item),
      disabled: entry.disabled,
      group: started ? null : groupOf(node as HTMLElement, groups),
      element: node as HTMLElement,
    }))
    return cached
  }

  /**
   * Whether an item shows, so the keys may reach it. While the list opens, its items are in the
   * document, and the popover shows them once the render that opens it commits: keys pressed
   * before that count them already.
   */
  function isShown({ element, item }: ItemRecord) {
    if (!element?.isConnected || state.hides(item)) return false
    let surface = popup.surface
    let inert = element.closest('[inert]')
    // A list that opens again while its last close still fades out: the inert the fade put on the
    // popup goes with the render that opens it.
    if (inert && !(inert === surface && isOpen())) return false
    if (surface?.matches(':popover-open') === false) return true
    return inert
      ? element.getClientRects().length > 0 && getComputedStyle(element).visibility === 'visible'
      : isFocusableItem(element)
  }

  function navigableRecords() {
    return records().filter((record) => isShown(record))
  }

  function setHighlight(record: ItemRecord | null, reason: ComboboxHighlightReason, cause?: Event) {
    let id = record?.id ?? null
    if (id === highlightedId) return false
    highlightedId = id
    highlightedItem = record ? { item: record.item } : null
    ;(state.input ?? state.trigger)?.dispatchEvent(new ComboboxHighlightEvent(record?.item, reason, cause))
    return true
  }

  function reveal(moved: boolean) {
    if (moved) pendingReveal = true
    return moved
  }

  /** Puts the highlight where it belongs once the items of a render registered. Says whether it moved. */
  function resolveHighlight() {
    if (!isOpen()) {
      pendingAuto = false
      return setHighlight(null, 'none')
    }
    // A list that renders only once open takes its first highlight once its items render.
    if (pendingFirst && items.entries().length === 0) return setHighlight(null, 'none')
    let list = navigableRecords().filter((record) => !record.disabled)
    // Typing that opens the list asks for its first match, as it does in an open one.
    let asked = pendingFirst ? firstHighlight : 'keep'
    let mode = pendingAuto && (asked === 'keep' || asked === 'none') ? 'auto' : asked
    pendingFirst = false
    pendingAuto = false
    let { autoHighlight, multiple } = props()
    let typed = autoHighlight === 'always' || (autoHighlight && text.value.trim() !== '')
    if (mode === 'auto') return typed ? reveal(setHighlight(list[0] ?? null, 'none')) : setHighlight(null, 'none')
    if (mode !== 'keep') {
      // Several chosen items start on the last one chosen, as Base UI's do.
      let values = chosen.value
      let selected = list.find((record) =>
        multiple ? values.length > 0 && equal(record.item, values.at(-1)) : state.isSelected(record.item),
      )
      let target: ItemRecord | undefined
      if (mode === 'first') target = selected ?? list[0]
      else if (mode === 'last') target = selected ?? list.at(-1)
      else if (mode === 'selected') target = selected
      if (!target && autoHighlight === 'always') target = list[0]
      return reveal(setHighlight(target ?? null, 'none'))
    }
    if (list.some((record) => record.id === highlightedId)) return false
    // The highlighted item went away, rendered again under a new id, or turned off.
    let previous = highlightedItem
    let again = previous && list.find((record) => equal(record.item, previous.item))
    if (again) return setHighlight(again, 'none')
    if (typed) return reveal(setHighlight(list[0] ?? null, 'none'))
    return setHighlight(null, 'none')
  }

  function onOpened(reason: ComboboxOpenChangeReason) {
    firstHighlight = requestedHighlight
    pendingFirst = true
    // The items of the closed list are those the open one shows, unless the text just changed or the
    // list still shows the results it kept for its fade: the first highlight is known now, so a key
    // pressed before the render steps from it.
    if (isOpen() && reason !== 'input-change' && !keepShown && !stale) resolveHighlight()
  }

  function onClosed(reason: ComboboxOpenChangeReason, cause?: Event) {
    let insidePopup = popup.surface?.contains(popup.surface.ownerDocument.activeElement) ?? false
    searching = false
    setHighlight(null, 'none', cause)
    // The text was a search: it goes back to the chosen item's label, or empties. A choice
    // already wrote its label, which a controlled owner may not have rendered yet.
    if (props().multiple || state.inputInPopup) {
      if (text.value !== '') state.setInputText('', 'input-clear', cause, reason === 'item-press')
    } else if (reason !== 'item-press') restoreLabel(cause)
    // Focus in the popup goes back to the trigger, also after a press outside that left it nowhere.
    // A press outside an input's list leaves the input, so a phone's keyboard stays away.
    if (reason === 'outside-press' ? !state.inputInPopup : !insidePopup) return
    setTimeout(() => {
      let target = state.focusTarget()
      if (!target?.isConnected) return
      let active = target.ownerDocument.activeElement
      let nowhere = !active || active === target.ownerDocument.body
      if (nowhere || (insidePopup && popup.surface?.contains(active))) target.focus({ preventScroll: true })
    })
  }

  function restoreLabel(cause?: Event) {
    let label = labelOf(chosen.value[0])
    if (text.value !== label) state.setInputText(label, label === '' ? 'input-clear' : 'none', cause)
  }

  /** What the native select gives the form: its chosen options' values, or none for the placeholder. */
  function formValue(select: HTMLSelectElement) {
    return [...select.selectedOptions].filter((option) => !isPlaceholder(option)).map((option) => option.value)
  }

  function readNative(): unknown[] {
    if (!native) return chosen.value
    let wanted = formValue(native)
    // The items the native select offered: from items, or else those the list registered.
    let offered = state.allItems ?? records().map((record) => record.item)
    let known = [...offered, ...chosen.value, ...state.defaults]
    return wanted.map((value) => known.find((item) => valueOf(item) === value) ?? value)
  }

  /**
   * Which options of the native select hold the values. The placeholder holds no value, or an
   * empty one that no option of its own holds, as an item whose value is empty has.
   */
  function nativeSelection(select: HTMLSelectElement, values: readonly unknown[]) {
    let wanted = new Set(values.map(valueOf))
    let emptyHeld = [...select.options].some((option) => !isPlaceholder(option) && option.value === '')
    let placeholder = !select.multiple && (wanted.size === 0 || (wanted.has('') && !emptyHeld))
    return (option: HTMLOptionElement) => (isPlaceholder(option) ? placeholder : wanted.has(option.value))
  }

  /** Brings the native select in line with the value, and its defaults with the reset value, after a render. */
  function syncNative() {
    if (!native) return
    let isDefault = nativeSelection(native, state.defaults)
    for (let option of native.options) {
      let wanted = isDefault(option)
      if (option.defaultSelected !== wanted) option.defaultSelected = wanted
    }
    // A new default can move the choice of an option the user never touched, so the choice comes last.
    let isChosen = nativeSelection(native, chosen.value)
    for (let option of native.options) {
      let wanted = isChosen(option)
      if (option.selected !== wanted) option.selected = wanted
    }
  }

  /**
   * Tells listeners of the native select about a choice, as a native select does, once the render
   * that commits it ran: the form then holds the value the owner accepted, the input reads its
   * label, and the popup may still be closing. A choice the owner declined changed nothing to tell.
   */
  function announce() {
    let before = unannounced
    unannounced = null
    if (!native || !before) return
    let after = formValue(native)
    if (after.length === before.length && after.every((value, index) => value === before[index])) return
    native.dispatchEvent(new Event('input', { bubbles: true }))
    native.dispatchEvent(new Event('change', { bubbles: true }))
  }

  /** Clears a failed required check once the native select holds a valid value, without the invalid event checkValidity() fires. */
  function settleValidity() {
    if (!invalid || !native?.validity.valid) return false
    invalid = false
    return true
  }

  function syncForm() {
    let next = native?.form ?? null
    if (next === form) return
    formController?.abort()
    form = next
    formController = null
    if (!form) return
    formController = new AbortController()
    form.addEventListener(
      'reset',
      (event) => {
        // The form resets its controls after the reset event, unless a listener canceled it.
        setTimeout(() => {
          if (handle.signal.aborted || event.defaultPrevented) return
          invalid = false
          state.setValues([...state.defaults], 'reset', event)
          let label = props().multiple || state.inputInPopup ? '' : labelOf(chosen.value[0])
          state.setInputText(label, 'reset', event)
          update()
        })
      },
      { signal: formController.signal },
    )
  }

  function start() {
    started = true
    cached = null
    // The native select hides now: focus on it moves on to the control.
    if (native !== null && native.ownerDocument.activeElement === native) {
      void handle.update().then(() => {
        if (native?.ownerDocument.activeElement === native) state.focusTarget()?.focus({ preventScroll: true })
      })
    }
    // In server HTML, a choice the user made before the script ran, or that the browser restored, wins.
    // Hydration drops the server's data-served mark, but a served single select keeps the option the
    // server marked selected, while one the page made starts on its first option, which it never marked.
    let options = native ? [...native.options] : []
    let served =
      native !== null &&
      (native.hasAttribute('data-served') || native.multiple || options.some((option) => option.defaultSelected))
    native?.removeAttribute('data-served')
    if (served && options.some((option) => option.selected !== option.defaultSelected)) {
      if (state.setValues(readNative(), 'native-change') && !props().multiple && !state.inputInPopup) {
        state.setInputText(labelOf(chosen.value[0]), 'none')
      }
    }
    if (isOpen()) pendingFirst = true
    update()
  }

  let state: ComboboxState = {
    popup,
    ids,
    items,
    chips,
    areas: new Set(),
    get props() {
      return props()
    },
    get running() {
      return running
    },
    get started() {
      return started
    },
    get open() {
      return isOpen()
    },
    get multiple() {
      return Boolean(props().multiple)
    },
    get disabled() {
      return isDisabled()
    },
    get readOnly() {
      return Boolean(props().readOnly)
    },
    get required() {
      return Boolean(props().required) || state.control.required
    },
    get modal() {
      return props().modal ?? false
    },
    get highlightOnHover() {
      return props().highlightItemOnHover ?? true
    },
    get openOnInputClick() {
      return props().openOnInputClick ?? true
    },
    get loopFocus() {
      return props().loopFocus ?? true
    },
    get values() {
      return chosen.value
    },
    get defaults() {
      return chosen.controlled ? initialValues : toList(props().defaultValue)
    },
    get inputText() {
      return text.value
    },
    get initialInput() {
      return initialInput
    },
    get count() {
      let hasItems = props().items !== undefined || props().filteredItems !== undefined
      return hasItems ? shown.flat.length : records().length
    },
    get empty() {
      let hasItems = props().items !== undefined || props().filteredItems !== undefined
      return (running || hasItems) && state.count === 0
    },
    get searching() {
      return searching
    },
    get highlightedId() {
      return highlightedId
    },
    get invalid() {
      return invalid
    },
    get inputInPopup() {
      return inputSeenInPopup || scanChildren().inputInPopup
    },
    get allItems() {
      let all = props().items
      return all ? flatten(all) : undefined
    },
    markInputInPopup() {
      if (state.inputInPopup) return
      inputSeenInPopup = true
      // The search a component of yours put in the popup starts empty too.
      if (props().defaultInputValue === undefined && !searching) fillInput('')
      update()
    },
    contentRendered: false,
    openedByTouch: false,
    renderingGroup: null,
    composing: false,
    control: { props: {}, disabled: false, required: false, placeholder: '' },
    input: null,
    trigger: null,
    box: null,
    chipsBox: null,
    list: null,
    emptyElement: null,
    anchor() {
      return state.box ?? (state.inputInPopup ? state.trigger : state.input) ?? state.trigger
    },
    contains(target) {
      if (!target) return false
      if (popup.surface?.contains(target)) return true
      for (let area of state.areas) if (area.contains(target)) return true
      return false
    },
    labelOf,
    valueOf,
    isEqual: equal,
    isSelected(item) {
      return chosen.value.some((value) => equal(item, value))
    },
    hides(item) {
      let { items: all, filteredItems } = props()
      if (shown.set.has(item) || (!all && !filteredItems)) return false
      // Results that arrive while the closed list fades out show as they are.
      if (filteredItems) return !keepShown || !flatten(filteredItems).includes(item)
      return flatten(all).includes(item)
    },
    rendered(entry) {
      if (items.entries().length === 0) serverItems.push(entry)
    },
    nextId() {
      return `${handle.id}-option-${count++}`
    },
    records,
    recordOf(element) {
      return records().find((record) => record.element === element)
    },
    setOpen(open, reason, cause, highlight = 'none') {
      if (!running || handle.signal.aborted) return
      if (open && isDisabled()) return
      if (open === isOpen()) return
      requestedHighlight = highlight
      popup.setOpen(open, reason as PopupOpenChangeReason, cause)
      requestedHighlight = 'none'
    },
    setInputText(next, reason, cause, isItemPress = false) {
      // Work a timer or a listener started may outlive the combobox: it tells its owner nothing.
      if (handle.signal.aborted) return false
      let single = !props().multiple
      // The text a choice, a clear or Escape writes stands for the value they ask for, also when the
      // text already reads it, and a controlled owner may still decline that value: the closed input
      // then follows the value the owner keeps.
      let requested = reason === 'item-press' || reason === 'clear-press' || reason === 'escape-key'
      if (single && requested) syncedLabel = next
      if (next === text.value) {
        if (reason === 'reset') {
          searching = false
          query?.abort()
        }
        return true
      }
      query?.abort()
      query = new AbortController()
      inputRequest = { reason, cause, signal: query.signal, isItemPress }
      if (!text.set(next, state.input ?? state.trigger ?? new EventTarget())) {
        // A listener kept the text: the input goes back to it.
        update()
        return false
      }
      if (reason === 'input-change') {
        if (next.trim() !== '') searching = true
        pendingAuto = true
      } else if (reason === 'item-press' || reason === 'clear-press' || reason === 'reset') {
        searching = false
      }
      if (single && !requested) syncedLabel = labelOf(chosen.value[0])
      update()
      return true
    },
    setValues(next, reason, cause) {
      if (handle.signal.aborted) return false
      if (sameValues(next, chosen.value)) return true
      changeRequest = { reason, cause }
      if (!chosen.set(next, state.focusTarget() ?? native ?? new EventTarget())) {
        update()
        return false
      }
      // The next render commits the value the owner keeps, and tells the native select's listeners.
      if (native && reason !== 'native-change' && reason !== 'reset') unannounced ??= formValue(native)
      update()
      return true
    },
    choose(record, event) {
      if (record.disabled || !isOpen()) return
      let { multiple, readOnly } = props()
      if (readOnly) {
        if (!multiple) state.setOpen(false, 'item-press', event)
        return
      }
      if (!multiple) {
        if (!state.setValues([record.item], 'item-press', event)) return
        if (!state.inputInPopup) state.setInputText(labelOf(record.item), 'item-press', event)
        state.setOpen(false, 'item-press', event)
        return
      }
      let values = chosen.value
      let next = state.isSelected(record.item)
        ? values.filter((value) => !equal(record.item, value))
        : [...values, record.item]
      if (!state.setValues(next, 'item-press', event)) return
      // Choosing from a search starts over: the input clears, and outside the popup the list closes.
      if ((state.input?.value ?? text.value).trim() === '') return
      if (state.inputInPopup) state.setInputText('', 'input-clear', event, true)
      else state.setOpen(false, 'item-press', event)
    },
    remove(item, reason, cause) {
      let values = chosen.value
      let next = values.filter((value) => !equal(item, value))
      if (next.length === values.length) return false
      if (highlightedItem && equal(highlightedItem.item, item)) setHighlight(null, 'none', cause)
      return state.setValues(next, reason, cause)
    },
    clear(reason, cause) {
      if (!state.setValues([], reason, cause)) return
      state.setInputText('', reason, cause)
      setHighlight(null, 'none', cause)
    },
    settled() {
      return handle.update()
    },
    settleText(cause) {
      // Text left after editing, such as an emptied input whose clear a controlled owner declined.
      if (!props().multiple && !state.inputInPopup && !isOpen()) restoreLabel(cause)
    },
    highlight(record, reason, cause) {
      if (setHighlight(record, reason, cause)) update()
    },
    highlightElement(element) {
      let record = state.recordOf(element)
      if (record && reveal(setHighlight(record, 'keyboard'))) update()
    },
    highlighted() {
      let record = records().find((entry) => entry.id === highlightedId)
      // Never one that left the document, is hidden or is disabled, so no stale item is chosen.
      return record && !record.disabled && isShown(record) ? record : null
    },
    navigable() {
      return isOpen() ? navigableRecords().map((record) => record.element as HTMLElement) : []
    },
    typeOnTrigger(event) {
      let typed = typeahead.type(event)
      if (typed === undefined) return false
      if (props().readOnly || props().multiple) return true
      let list = flatten(props().items)
      let known = records()
      let index = findTypeaheadMatch(
        list.map(labelOf),
        typed,
        list.findIndex((item) => state.isSelected(item)),
        list.map((item) => known.find((record) => equal(record.item, item))?.disabled ?? false),
      )
      if (index !== -1) state.setValues([list[index]], 'none', event)
      return true
    },
    syncInput() {
      let input = state.input
      if (input && !state.composing && input.value !== text.value) input.value = text.value
    },
    attachNative(element, signal) {
      native = element
      signal.addEventListener('abort', () => {
        if (native === element) native = null
      })
    },
    redirectFocus() {
      if (running) state.focusTarget()?.focus({ preventScroll: true })
    },
    reportInvalid() {
      let control = state.focusTarget()
      if (!running || !native || !control) return
      // The browser shows its message at the native select and focuses it, which hands focus on
      // to the input: so the message points at the input, the select goes over it first.
      let target = state.box?.contains(control) ? state.box : control
      let from = native.getBoundingClientRect()
      let to = target.getBoundingClientRect()
      let style = getComputedStyle(native)
      native.style.left = `${(parseFloat(style.left) || 0) + to.left - from.left}px`
      native.style.top = `${(parseFloat(style.top) || 0) + to.top - from.top}px`
      native.style.width = `${to.width}px`
      native.style.height = `${to.height}px`
      if (!invalid) {
        invalid = true
        update()
      }
    },
    revealHighlighted() {
      if (!pendingReveal) return
      pendingReveal = false
      let item = records().find((record) => record.id === highlightedId)?.element
      if (state.list && item) revealInList(state.list, item)
    },
    focusTarget() {
      return state.inputInPopup ? state.trigger : (state.input ?? state.trigger)
    },
  }
  handle.context.set(state)

  return () => {
    running = popup.running
    cached = null
    scanned = null
    stale = false
    serverItems = []
    state.renderingGroup = null
    state.contentRendered = false

    // A new value from outside fills a single combobox's input while the list is closed.
    if (!props().multiple && running && !isOpen() && !text.controlled && !state.inputInPopup) {
      let label = labelOf(chosen.value[0])
      if (label !== syncedLabel) {
        syncedLabel = label
        fillInput(label)
      }
    }
    // A combobox that turns off closes, and stays closed once it turns on again.
    if (isDisabled() && popup.open) {
      queueMicrotask(() => {
        if (isDisabled() && popup.open) popup.setOpen(false, 'disabled' as PopupOpenChangeReason)
      })
    }
    let open = isOpen()
    if (!open && wasOpen) {
      searching = false
      highlightedId = null
      highlightedItem = null
      state.openedByTouch = false
    }
    wasOpen = open
    // A choice fills the input with its label, which would match other items while the list fades out.
    keepShown = !open && popup.present
    if (!keepShown) shown = computeShown()

    if (!onServer) {
      handle.queueTask(() => {
        // Until the combobox runs, the native select keeps what the server and the user gave it.
        if (!started) return running ? start() : undefined
        syncNative()
        syncForm()
        state.syncInput()
        announce()
        let settled = settleValidity()
        if (resolveHighlight() || settled) update()
      })
    }

    return handle.props.children
  }
}

/**
 * Renders the popup at the end of the page once the script runs, or of the
 * dialog, popover or form around the input, as Base UI's portal does. On the
 * server and until the script runs, the popup renders in place, closed. Tab
 * moves between a non-modal popup and the page as if it sat where you render it.
 */
function ComboboxPortal(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let state = getCombobox(handle, 'combobox.Portal')
    return (
      <PopupPortal
        target={state.popup.portal}
        surface={() => state.popup.surface}
        tabOrder={state.open && !state.modal}
      >
        {handle.props.children}
      </PopupPortal>
    )
  }
}

export interface ComboboxValuesProps {
  /** Called with the chosen items, in the order they were chosen. */
  children: (values: any[]) => RemixNode
}

/**
 * Renders what your function makes of the chosen items, such as a chip for
 * each one, so a combobox that keeps its own value can show them. It renders
 * no element of its own.
 */
function ComboboxValues(handle: Handle<ComboboxValuesProps>) {
  return () => handle.props.children([...getCombobox(handle, 'combobox.Values').values])
}

/** Scrolls the list, and only the list, until the item shows inside it. */
function revealInList(list: HTMLElement, item: HTMLElement) {
  let style = getComputedStyle(list)
  let box = list.getBoundingClientRect()
  let top = box.top + list.clientTop + (parseFloat(style.scrollPaddingBlockStart) || 0)
  let bottom = box.top + list.clientTop + list.clientHeight - (parseFloat(style.scrollPaddingBlockEnd) || 0)
  let rect = item.getBoundingClientRect()
  if (rect.top < top) list.scrollTop -= top - rect.top
  else if (rect.bottom > bottom) list.scrollTop += rect.bottom - bottom
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const textSm = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }

// Until the combobox runs, the native select is the control. theme.css hides [hidden] with
// !important, and so does this, so no rule of yours shows the part early.
const pending = { '&[data-pending]': { display: 'none !important' } }
// A part whose rule sets a display hides with the hidden attribute anyway.
const hiddenRule = css({ '&[hidden]': { display: 'none !important' } })

/** Keeps its host in the combobox's areas and in `slot` while it is in the document. */
function attachTo(read: () => ComboboxState, slot: 'box' | 'trigger') {
  return ref<HTMLElement>((node, signal) => {
    let state = read()
    state[slot] = node
    state.areas.add(node)
    signal.addEventListener('abort', () => {
      state.areas.delete(node)
      if (state[slot] === node) state[slot] = null
    })
  })
}

const boxRule = css({
  width: 'auto',
  ...pending,
  // In the popup, the search sits in a quieter box at the top.
  ':where([data-slot="combobox-content"]) > &': {
    margin: space(1),
    marginBlockEnd: 0,
    borderColor: 'color-mix(in oklab, var(--input) 30%, transparent)',
    backgroundColor: 'color-mix(in oklab, var(--input) 30%, transparent)',
    // The stronger light --input at 30% would read as a gray bar, so the light fill is --muted.
    ...moreContrast({
      borderColor: 'light-dark(var(--muted), color-mix(in oklab, var(--input) 30%, transparent))',
      backgroundColor: 'light-dark(var(--muted), color-mix(in oklab, var(--input) 30%, transparent))',
    }),
  },
  '@media (forced-colors: active)': { borderColor: 'CanvasText' },
})

/** Whether `element` sits in this combobox's popup. */
function isInPopup(state: ComboboxState, element: Element) {
  let popover = element.parentElement?.closest('[popover]')
  return popover?.id === state.popup.surfaceId
}

const boxMixin = createMixin<HTMLElement>((handle) => {
  let current = () => getCombobox(handle, 'combobox.box()')
  let inPopup: boolean | undefined

  return () => {
    let state = current()
    inPopup ??= state.contentRendered
    return (
      <handle.element
        data-pending={state.running || inPopup ? undefined : ''}
        mix={[
          attrs({ 'data-slot': 'combobox-box', 'data-disabled': state.disabled ? 'true' : undefined }),
          ref((node, signal) => {
            let state = current()
            // The box of a search in the popup is no anchor, and presses in it are inside the popup already.
            if (isInPopup(state, node)) return
            state.box = node
            state.areas.add(node)
            signal.addEventListener('abort', () => {
              state.areas.delete(node)
              if (state.box === node) state.box = null
            })
          }),
        ]}
      />
    )
  }
})

/**
 * Makes your element, such as one with inputGroup(), the box around the
 * input: the list lines up with it, a press in it never closes the list, and
 * it waits hidden until the combobox runs. Around a search in the popup, it
 * takes the popup's quieter look instead.
 */
function box(): MixInput<HTMLElement> {
  return [boxRule, boxMixin()]
}

const inputRule = css({
  ...pending,
  // Among the chips, the box draws the border and the ring.
  ':where([data-slot="combobox-chips"]) > &': {
    flex: '1 1 4rem',
    minWidth: '4rem',
    margin: 0,
    padding: 0,
    border: 0,
    backgroundColor: 'transparent',
    color: 'inherit',
    fontFamily: 'inherit',
    ...textSm,
    outline: 'none',
    '&::placeholder': { color: 'var(--muted-foreground)', opacity: 1 },
    '&:disabled': { cursor: 'default' },
  },
})

const withoutControlProps = Object.fromEntries(controlPropNames.map((name) => [name, undefined]))

/** Closes the list once focus has left the combobox, from the input or the chevron. */
function closeOnLeave(current: () => ComboboxState, event: FocusEvent) {
  let next = event.relatedTarget
  if (next instanceof Node && current().contains(next)) return
  let document = (event.currentTarget as HTMLElement).ownerDocument
  // Once the browser has moved focus.
  document.defaultView?.setTimeout(() => {
    let state = current()
    let active = document.activeElement
    if (active && state.contains(active)) return
    // A press on the empty page takes focus from a popup's search as it goes down. The press closes
    // the list once it ends, and gives the focus back to the trigger.
    if (state.open && state.inputInPopup && (!active || active === document.body)) return
    // Closing ends the search; with the list closed already, editing ends as focus leaves.
    if (state.open) state.setOpen(false, 'focus-out', event)
    else state.settleText(event)
  })
}

/**
 * A modal list keeps the page inert, so the browser has nowhere to move focus on Tab: the combobox
 * closes, and moves focus to the next stop, or the one before with Shift, once the page is back.
 */
function tabOutOfModal(current: () => ComboboxState, event: KeyboardEvent) {
  let from = event.currentTarget as HTMLElement
  event.preventDefault()
  current().setOpen(false, 'focus-out', event)
  setTimeout(() => {
    let { open, input } = current()
    if (open || !input || from.ownerDocument.activeElement !== from) return
    // The chevron is no stop itself, so Shift+Tab goes back to its input.
    if (from !== input && event.shiftKey) return input.focus()
    let stops = getTabbableElements(from.closest('dialog:modal') ?? from.ownerDocument.body)
    let index = stops.indexOf(input)
    if (index !== -1) stops[index + (event.shiftKey ? -1 : 1)]?.focus()
  })
}

const inputMixin = createMixin<HTMLInputElement>((handle) => {
  let element: HTMLInputElement | null = null
  let inPopup: boolean | undefined
  // Whether the input has focus, also while it leaves the document.
  let focused = false
  let current = () => getCombobox(handle, 'combobox.input()')

  function onInput(event: Event) {
    let state = current()
    let input = event.currentTarget as HTMLInputElement
    if (!state.running) return
    // An input method is still composing: compositionend commits its text.
    if ((event as InputEvent).isComposing || state.composing) {
      if (input.value.trim() !== '' && !state.readOnly) state.setOpen(true, 'input-change', event)
      return
    }
    commit(input, event)
  }

  function commit(input: HTMLInputElement, event: Event) {
    let state = current()
    let next = input.value
    if (!state.setInputText(next, 'input-change', event)) return
    if (next === '' && !inPopup) {
      if (!state.multiple) state.setValues([], 'input-clear', event)
      if (!state.openOnInputClick) state.setOpen(false, 'input-clear', event)
    }
    if (next.trim() !== '' && !state.readOnly) state.setOpen(true, 'input-change', event)
  }

  function onKeyDown(event: KeyboardEvent) {
    let state = current()
    let input = event.currentTarget as HTMLInputElement
    if (!state.running || event.defaultPrevented) return
    if (event.isComposing || event.keyCode === 229 || state.composing) return
    if (event.ctrlKey || event.metaKey || state.disabled) return
    let { key } = event
    let { open } = state
    let opens = key === 'ArrowDown' || key === 'ArrowUp'
    if (state.readOnly) {
      // Browsing can highlight an item, and Enter there must not submit the form.
      if (key === 'Enter' && open && state.highlighted()) event.preventDefault()
      if (!open && opens) {
        event.preventDefault()
        state.setOpen(true, 'list-navigation', event, key === 'ArrowUp' ? 'last' : 'first')
      }
      return
    }

    // Chips: Backspace in an empty input removes the last one, and the arrow toward them focuses it.
    if (state.chipsBox?.contains(input) && !event.altKey && !event.shiftKey && state.values.length > 0) {
      let previous = getComputedStyle(input).direction === 'rtl' ? 'ArrowRight' : 'ArrowLeft'
      if (key === 'Backspace' && input.value === '') {
        event.preventDefault()
        state.remove(state.values.at(-1), 'none', event)
        return
      }
      let last = state.chips.entries().at(-1)?.node as HTMLElement | undefined
      if (key === previous && input.selectionStart === 0 && input.selectionEnd === 0 && last) {
        event.preventDefault()
        last.focus()
        return
      }
    }

    if (key === 'Escape') {
      // Escape on an open list belongs to the layer, which closes it.
      if (open || inPopup || (state.values.length === 0 && input.value === '')) return
      event.preventDefault()
      event.stopPropagation()
      state.clear('escape-key', event)
      return
    }

    if (!open) {
      if (!opens) return
      event.preventDefault()
      state.setOpen(true, 'list-navigation', event, key === 'ArrowUp' ? 'last' : 'first')
      return
    }

    if (key === 'Tab' && state.modal) return tabOutOfModal(current, event)

    let highlighted = state.highlighted()
    if (key === 'Enter') {
      // With nothing to choose, the list closes, and the form may submit.
      if (!highlighted) return state.setOpen(false, 'none', event)
      event.preventDefault()
      highlighted.element?.click()
      return
    }
    if (key === ' ' && input.value === '' && highlighted) {
      event.preventDefault()
      highlighted.element?.click()
      return
    }
    // With loopFocus, the input sits between the last and the first item.
    if (opens && !event.altKey && state.loopFocus && highlighted) {
      let options = state.navigable().filter((item) => item.getAttribute('aria-disabled') !== 'true')
      if (highlighted.element !== (key === 'ArrowDown' ? options.at(-1) : options[0])) return
      event.preventDefault()
      state.highlight(null, 'keyboard', event)
    }
  }

  function onPointerDown(event: PointerEvent) {
    let state = current()
    if (event.button !== 0 || !state.running || state.disabled || !state.openOnInputClick || inPopup) return
    if (!state.open) state.setOpen(true, 'input-press', event, 'selected')
  }

  function attach(input: HTMLInputElement, signal: AbortSignal) {
    let state = current()
    element = input
    inPopup = isInPopup(state, input)
    state.input = input
    if (inPopup) state.markInputInPopup()
    else state.areas.add(input)
    state.syncInput()
    signal.addEventListener('abort', () => {
      let document = input.ownerDocument
      state.areas.delete(input)
      if (state.input === input) state.input = null
      if (element === input) element = null
      // Your JSX may render the input anew, as shadcn's chips do once the last chip goes:
      // focus it held moves on to the new one.
      if (!focused && document.activeElement !== input) return
      queueMicrotask(() => {
        let next = state.input
        let active = document.activeElement
        if (input.isConnected || !next || next === input || !next.isConnected) return
        if (!active || active === document.body) next.focus({ preventScroll: true })
      })
    })
  }

  return (props) => {
    let state = current()
    // Before the page can be read, an input that renders after the popup's start sits in it.
    inPopup ??= state.inputInPopup || state.contentRendered
    let { running, open } = state
    let own = props as Record<string, any>
    let control = pick(own, controlPropNames) as ControlProps
    if (!inPopup) {
      state.control = {
        props: control,
        disabled: Boolean(own.disabled),
        required: Boolean(own.required),
        placeholder: collapse(String(own.placeholder ?? '')),
      }
    }
    let invalid = control['aria-invalid'] ?? (state.invalid && !inPopup ? 'true' : undefined)
    // The id and ARIA props of the control go to the native select until the combobox runs.
    let names: Record<string, unknown> =
      inPopup || running ? ariaStates({ ...control, 'aria-invalid': invalid }) : withoutControlProps

    return (
      <handle.element
        autocomplete={own.autocomplete ?? 'off'}
        spellcheck={own.spellcheck ?? 'false'}
        autocapitalize={own.autocapitalize ?? 'none'}
        {...names}
        id={inPopup || running ? (control.id ?? state.ids.input) : state.ids.input}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-haspopup="listbox"
        aria-expanded={open ? 'true' : 'false'}
        aria-controls={state.ids.list}
        aria-activedescendant={open ? (state.highlightedId ?? undefined) : undefined}
        aria-required={state.required && !inPopup ? 'true' : undefined}
        aria-readonly={state.readOnly ? 'true' : undefined}
        // A name submits the text, which is the chosen label once the list closes. It waits for the
        // script, so a page without one never sends a text the native select doesn't match.
        name={running ? own.name : undefined}
        // The native select checks a required choice.
        required={undefined}
        readOnly={own.readOnly || state.readOnly}
        disabled={state.disabled || Boolean(own.disabled)}
        defaultValue={inPopup ? '' : state.initialInput}
        data-popup-open={open ? '' : undefined}
        data-pending={running ? undefined : ''}
        mix={[
          attrs({ 'data-slot': 'combobox-input' }),
          ref(attach),
          on<HTMLInputElement, 'focusin'>('focusin', () => {
            focused = true
          }),
          on<HTMLInputElement, 'focusout'>('focusout', (event) => {
            if (event.relatedTarget) return void (focused = false)
            // Focus went nowhere: the page lost it, or the input is leaving. Chromium fires this while
            // it removes the input, so decide once the removal is done.
            let input = event.currentTarget
            queueMicrotask(() => {
              if (input.isConnected) focused = false
            })
          }),
          on<HTMLInputElement, 'compositionstart'>('compositionstart', () => {
            current().composing = true
          }),
          on<HTMLInputElement, 'compositionend'>('compositionend', (event) => {
            current().composing = false
            if (current().running) commit(event.currentTarget, event)
          }),
          on<HTMLInputElement, 'input'>('input', onInput),
          on<HTMLInputElement, 'keydown'>('keydown', onKeyDown),
          activeDescendant({
            items: () => current().navigable(),
            orientation: 'vertical',
            loop: false,
            homeAndEnd: false,
            // A search in the popup lends Home and End to the list, as in Base UI. With a modifier they stay the text's.
            keyAliases: (event) => {
              let { key, shiftKey, ctrlKey, metaKey, altKey } = event
              if (!inPopup || shiftKey || ctrlKey || metaKey || altKey) return undefined
              return key === 'Home' || key === 'End' ? key : undefined
            },
            current: () => current().highlighted()?.element ?? null,
            highlight: (item) => current().highlightElement(item),
          }),
          on<HTMLInputElement, 'pointerdown'>('pointerdown', onPointerDown),
          on<HTMLInputElement, 'focusout'>('focusout', (event) => closeOnLeave(current, event)),
        ]}
      />
    )
  }
})

/**
 * Makes your native text input the combobox: typing filters the items, and
 * the arrow keys move a highlight through the list while focus stays in it.
 * Give it its look with input() or inputGroup.control(), or put it in
 * combobox.chips(). Inside combobox.content(), it is the popup's search. Its
 * id and ARIA props go to the native select until the combobox runs, so a
 * label's `for` names whichever control shows.
 */
function input(): MixInput<HTMLInputElement> {
  return [inputRule, inputMixin()]
}

const toggleRule = css(
  mergeStyles(
    {
      // As specific as the ghost button's hover fill, so it holds under the pointer too. In dark,
      // shadcn's chevron keeps its hover fill while the list is open.
      '&[aria-expanded="true"]:enabled': { backgroundColor: 'transparent' },
      '@media (hover: hover)': {
        '&[aria-expanded="true"]:enabled:hover': {
          backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--muted) 50%, transparent))',
        },
      },
      // A press on the chevron of a disabled combobox lands on the addon, as in shadcn.
      '&:disabled': { pointerEvents: 'none' },
      // The chevron gives way to the clear button while there is a value to clear.
      ':where(:has(> [data-slot="combobox-clear"]:not([hidden]))) > &': { display: 'none' },
    },
    indicator('chevron', { color: 'var(--muted-foreground)' }),
  ),
)

const toggleMixin = createMixin<HTMLButtonElement>((handle) => {
  let current = () => getCombobox(handle, 'combobox.toggle()')
  // Whether the press under way came from a mouse.
  let mouse = false

  function onKeyDown(event: KeyboardEvent) {
    let state = current()
    mouse = false
    if (event.key === 'Tab' && state.open && state.modal && !event.defaultPrevented)
      return tabOutOfModal(current, event)
    // The arrow keys go on in the input, which moves the highlight.
    if (event.defaultPrevented || !state.running || event.ctrlKey || event.metaKey) return
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    state.input?.focus()
    state.setOpen(true, 'list-navigation', event, 'selected')
  }

  return (props) => {
    let state = current()
    // The clear button that takes the chevron's place takes its focus too.
    handle.queueTask((node) => {
      if (!state.running || node.ownerDocument.activeElement !== node) return
      node.parentElement
        ?.querySelector<HTMLElement>(':scope > [data-slot="combobox-clear"]:not([hidden])')
        ?.focus({ preventScroll: true })
    })
    return (
      <handle.element
        aria-haspopup="listbox"
        aria-expanded={state.open ? 'true' : 'false'}
        aria-controls={state.ids.list}
        disabled={state.disabled || Boolean(props.disabled)}
        mix={[
          // The arrow keys open the list from the input, so the button is no tab stop.
          attrs({ type: 'button', tabindex: -1 }),
          on<HTMLButtonElement, 'pointerdown'>('pointerdown', (event) => {
            mouse = event.pointerType === 'mouse'
          }),
          on<HTMLButtonElement, 'mousedown'>('mousedown', (event) => {
            // The click moves focus, since Safari focuses no button a press lands on.
            if (event.button === 0) event.preventDefault()
          }),
          on<HTMLButtonElement, 'click'>('click', (event) => {
            let state = current()
            if (event.defaultPrevented || !state.running) return
            // With a mouse, typing goes on in the input. A tap keeps focus here, so no on-screen keyboard
            // covers the list, and so does a key.
            if (mouse) state.input?.focus()
            else event.currentTarget.focus({ preventScroll: true })
            mouse = false
            state.setOpen(!state.open, 'trigger-press', event, 'selected')
          }),
          on<HTMLButtonElement, 'keydown'>('keydown', onKeyDown),
          on<HTMLButtonElement, 'focusout'>('focusout', (event) => closeOnLeave(current, event)),
        ]}
      />
    )
  }
})

/**
 * Makes your empty native button, beside the input in an
 * inputGroup.addon(), the chevron that opens and closes the list. A mouse
 * press moves focus to the input; a tap leaves it, so no on-screen keyboard
 * covers the list. It is no tab stop, since the arrow keys open the list from
 * the input. Name it with aria-label, such as "Show suggestions".
 */
function toggle(): MixInput<HTMLButtonElement> {
  return [
    attrs({ 'data-slot': 'combobox-toggle' }),
    inputGroup.button({ size: 'icon-xs', variant: 'ghost' }),
    toggleRule,
    toggleMixin(),
  ]
}

// shadcn's clear icon is 1rem too, as its input group button keeps Button's default icon size.
const clearRule = css({ '& svg': { color: 'var(--muted-foreground)', width: '1rem', height: '1rem' } })

const clearMixin = createMixin<HTMLButtonElement>((handle) => {
  let current = () => getCombobox(handle, 'combobox.clear()')

  return (props) => {
    let state = current()
    let visible = state.values.length > 0 || (state.running && state.inputText !== '')
    return (
      <handle.element
        hidden={visible ? undefined : true}
        disabled={state.disabled || Boolean(props.disabled)}
        mix={[
          attrs({ type: 'button', tabindex: -1 }),
          on<HTMLButtonElement, 'mousedown'>('mousedown', (event) => event.preventDefault()),
          on<HTMLButtonElement, 'click'>('click', (event) => {
            let state = current()
            if (event.defaultPrevented || !state.running || state.readOnly) return
            state.clear('clear-press', event)
            state.input?.focus()
          }),
        ]}
      />
    )
  }
})

/**
 * Makes your native button clear the value and the text, and keep focus in
 * the input. It shows only while there is either, in the place of a
 * combobox.toggle() beside it. Put an icon in it and name it with aria-label.
 */
function clear(): MixInput<HTMLButtonElement> {
  return [
    attrs({ 'data-slot': 'combobox-clear' }),
    inputGroup.button({ size: 'icon-xs', variant: 'ghost' }),
    clearRule,
    hiddenRule,
    clearMixin(),
  ]
}

const triggerRule = css(
  mergeStyles(
    {
      ...textSm,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: space(1.5),
      boxSizing: 'border-box',
      width: 'fit-content',
      maxWidth: '100%',
      minWidth: 0,
      minHeight: space(8),
      margin: 0,
      paddingBlock: space(1),
      paddingInlineStart: space(2.5),
      // Room for the chevron the trigger draws itself, as shadcn's icon and gap take.
      paddingInlineEnd: space(7.5),
      border: '1px solid var(--input)',
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 30%, transparent))',
      color: 'inherit',
      fontFamily: 'inherit',
      textAlign: 'start',
      userSelect: 'none',
      overflowWrap: 'break-word',
      '&[data-placeholder]': { color: 'var(--muted-foreground)' },
      '@media (hover: hover)': {
        '&:hover:not(:disabled)': {
          backgroundColor: 'light-dark(var(--accent), color-mix(in oklab, var(--input) 50%, transparent))',
          // The stronger --input at 50% would drop the dark placeholder below 4.5:1; 40% keeps it.
          ...moreContrast({
            backgroundColor: 'light-dark(var(--accent), color-mix(in oklab, var(--input) 40%, transparent))',
          }),
        },
      },
      '&:focus-visible': { borderColor: 'var(--ring)' },
      '& svg': { flexShrink: 0, width: '1rem', height: '1rem', pointerEvents: 'none' },
      ...pending,
    },
    indicator('chevron', { color: 'var(--muted-foreground)', place: { inlineEnd: space(2) } }),
    transition('color', 'background-color', 'border-color', 'box-shadow'),
    disabledState,
    invalidState,
    fieldItem,
    buttonGroupItem,
  ),
)

const triggerMixin = createMixin<HTMLButtonElement>((handle) => {
  let current = () => getCombobox(handle, 'combobox.trigger()')
  // Whether the press under way came from a finger.
  let touch = false

  function onKeyDown(event: KeyboardEvent) {
    let state = current()
    touch = false
    if (event.defaultPrevented || !state.running || event.ctrlKey || event.metaKey) return
    let { key } = event
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault()
      state.setOpen(true, 'list-navigation', event, key === 'ArrowUp' ? 'last' : 'first')
      return
    }
    if (!state.open && !event.altKey && key !== ' ' && state.typeOnTrigger(event)) event.preventDefault()
  }

  return (props) => {
    let state = current()
    let { running, open } = state
    let own = props as Record<string, any>
    let control = pick(own, controlPropNames) as ControlProps
    state.control = {
      props: control,
      disabled: Boolean(own.disabled),
      required: false,
      placeholder: state.control.placeholder,
    }
    let disabled = state.disabled
    let invalid = control['aria-invalid'] ?? (state.invalid ? 'true' : undefined)
    let names: Record<string, unknown> = running
      ? ariaStates({ ...control, 'aria-invalid': invalid })
      : withoutControlProps

    return (
      <handle.element
        type="button"
        {...names}
        id={running ? (control.id ?? state.ids.trigger) : state.ids.trigger}
        role="combobox"
        aria-haspopup="dialog"
        aria-expanded={open ? 'true' : 'false'}
        aria-controls={state.popup.surfaceId}
        aria-required={state.required ? 'true' : undefined}
        disabled={disabled}
        data-pending={running ? undefined : ''}
        data-popup-open={open ? '' : undefined}
        data-placeholder={state.values.length === 0 ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        mix={[
          attrs({ 'data-slot': 'combobox-trigger' }),
          attachTo(current, 'trigger'),
          ref((_node, signal) => {
            let state = current()
            signal.addEventListener('abort', () => {
              // A keyed trigger that is replaced comes back before this runs; one that is gone closes the list.
              queueMicrotask(() => {
                if (!state.trigger && state.open) state.setOpen(false, 'trigger-removed')
              })
            })
          }),
          on<HTMLButtonElement, 'pointerdown'>('pointerdown', (event) => {
            touch = event.pointerType === 'touch'
          }),
          on<HTMLButtonElement, 'click'>('click', (event) => {
            let state = current()
            if (event.defaultPrevented || !state.running) return
            state.openedByTouch = touch
            touch = false
            state.setOpen(!state.open, 'trigger-press', event, 'selected')
          }),
          on<HTMLButtonElement, 'keydown'>('keydown', onKeyDown),
        ]}
      />
    )
  }
})

/**
 * Makes your native button the control of a combobox whose input sits in the
 * popup, as in shadcn's "Combobox in Popup": it shows combobox.value(), opens
 * the popup and moves focus to the search there, or to the popup after a tap,
 * so no on-screen keyboard covers the list. It draws its own chevron.
 * Its id and ARIA props go to the native select until the combobox runs.
 * Beside an input outside the popup, use combobox.toggle() instead.
 */
function trigger(): MixInput<HTMLButtonElement> {
  return [triggerRule, triggerMixin()]
}

export interface ComboboxValueOptions {
  /** What shows while nothing is chosen. It is also the native select's empty option. */
  placeholder?: string
  /** The text to show in place of the chosen labels, from the chosen item or `null`, or the list of items in a multiple combobox. */
  format?: (value: any) => string
}

const valueMixin = createMixin<HTMLElement, [options: ComboboxValueOptions]>((handle) => {
  // The text it wrote, so it never replaces content you render yourself.
  let written: Text | undefined

  return (options) => {
    let state = getCombobox(handle, 'combobox.value()')
    let { placeholder, format } = options
    if (placeholder !== undefined) state.control = { ...state.control, placeholder }
    let { values, multiple } = state
    let text = format
      ? format(multiple ? [...values] : (values[0] ?? null))
      : values.length === 0
        ? (placeholder ?? '')
        : values.map(state.labelOf).join(', ')
    handle.queueTask((node) => {
      written ??= node.ownerDocument.createTextNode('')
      if ([...node.childNodes].some((child) => child !== written)) return written.remove()
      if (written.data !== text) written.data = text
      if (written.parentNode !== node) node.append(written)
    })
    return (
      <handle.element
        data-placeholder={values.length === 0 ? '' : undefined}
        mix={attrs({ 'data-slot': 'combobox-value' })}
      />
    )
  }
})

/**
 * Makes your span, inside combobox.trigger(), show the chosen item's label,
 * or the placeholder while nothing is chosen. Leave it empty: it fills itself
 * once the combobox runs. Render your own content in it instead, or give
 * `format`, to show something else.
 */
function value(options: ComboboxValueOptions = {}): MixInput<HTMLElement> {
  return valueMixin(options)
}

const contentRule = css(
  mergeStyles(
    {
      ...textSm,
      boxSizing: 'border-box',
      position: 'fixed',
      width: 'var(--anchor-width, auto)',
      minWidth: 'min(var(--anchor-width, 9rem), var(--available-width, 100vw))',
      maxWidth: 'var(--available-width, calc(100% - 10px))',
      maxHeight: 'min(18rem, var(--available-height, 18rem))',
      margin: 0,
      padding: 0,
      overflow: 'hidden',
      // A border, not shadcn's ring, so forced colors keep the edge. Not every engine recolors it, so it's set there.
      border: '1px solid color-mix(in oklab, var(--foreground) 10%, transparent)',
      '@media (forced-colors: active)': { borderColor: 'CanvasText' },
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: 'var(--popover)',
      color: 'var(--popover-foreground)',
      boxShadow: 'var(--shadow-md)',
      // Beside a trigger, the popup is 1.75rem wider than it, as shadcn's is wider than its anchor.
      '&[role="dialog"]': {
        minWidth: 'min(calc(var(--anchor-width, 9rem) + 1.75rem), var(--available-width, 100vw))',
      },
      // Only while open: the browser hides a closed popover with display: none, which any display here would beat.
      '&:popover-open': { display: 'flex', flexDirection: 'column' },
    },
    popupMotion(),
  ),
)

export interface ComboboxContentOptions {
  /** The side of the input to show on (defaults to `'bottom'`). */
  side?: Side
  /** The gap to the input, in pixels (defaults to `6`). */
  sideOffset?: number
  /** How to align along that side (defaults to `'start'`). */
  align?: Align
  /** Shift away from the aligned edge, in pixels (defaults to `0`). */
  alignOffset?: number
  /** What to line up with, in place of the box, the input or the trigger. */
  anchor?: Element | (() => Element | null)
  /** Space to keep from the edges of the viewport, in pixels (defaults to `5`). */
  collisionPadding?: number
  /** How to stay in view: flip to the other side, shift along the edge, or neither. */
  collisionAvoidance?: CollisionAvoidance
}

const contentMixin = createMixin<HTMLElement, [options: ComboboxContentOptions]>((handle) => {
  let current = () => getCombobox(handle, 'combobox.content()')
  // The search's focus handoff for this opening, while positioning still hides the popup.
  let handoff: { popup: HTMLElement; stop: () => void } | null = null
  handle.signal.addEventListener('abort', () => stopHandoff())

  function stopHandoff(popup?: HTMLElement) {
    if (!handoff || (popup && handoff.popup !== popup)) return
    handoff.stop()
    handoff = null
  }

  /**
   * Focuses the search in the open popup, or the popup itself after a tap, so no on-screen keyboard
   * covers the list, while focus is still on the opener or nowhere. Says whether the handoff is
   * over: focus landed, or the popup, its search or the user moved on.
   */
  function focusSearch(popup: HTMLElement) {
    let state = current()
    let { input } = state
    if (!state.open || state.popup.surface !== popup || !popup.matches(':popover-open')) return true
    if (!state.inputInPopup || !input || !popup.contains(input)) return true
    let document = popup.ownerDocument
    let active = document.activeElement
    let target = state.openedByTouch ? popup : input
    if (active === target) return true
    if (active && active !== document.body && !state.trigger?.contains(active)) return true
    if (popup.hasAttribute('data-anchor-hidden')) return false
    target.focus({ preventScroll: true })
    return document.activeElement === target
  }

  /** Moves focus to the search now, or once positioning shows the popup it hides. */
  function handOffFocus(popup: HTMLElement) {
    if (focusSearch(popup)) return stopHandoff()
    if (handoff?.popup === popup) return
    stopHandoff()
    let view = popup.ownerDocument.defaultView
    if (!view) return
    let retry = () => {
      if (focusSearch(popup)) stopHandoff(popup)
    }
    let observer = new view.MutationObserver(retry)
    observer.observe(popup, { attributes: true, attributeFilter: ['data-anchor-hidden', 'style'] })
    popup.addEventListener('toggle', retry)
    handoff = {
      popup,
      stop: () => {
        observer.disconnect()
        popup.removeEventListener('toggle', retry)
      },
    }
  }

  // After a tap, a key pressed on the popup itself goes on in its search.
  function onKeyDown(event: KeyboardEvent) {
    let { open, inputInPopup, input } = current()
    let { key } = event
    if (event.target !== event.currentTarget || event.defaultPrevented || !open || !inputInPopup) return
    if (event.ctrlKey || event.metaKey || event.altKey) return
    if (key.length > 1 && !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) return
    input?.focus({ preventScroll: true })
    // A letter types into what has focus by then. The other keys are the search's own to run.
    if (key.length === 1) return
    event.preventDefault()
    input?.dispatchEvent(new KeyboardEvent('keydown', event))
  }

  // A focus that leaves a popup with a search for the page closes it.
  function onFocusOut(event: FocusEvent) {
    let state = current()
    let next = event.relatedTarget
    if (!state.open || !state.inputInPopup || (next instanceof Node && state.contains(next))) return
    let document = (event.currentTarget as HTMLElement).ownerDocument
    document.defaultView?.setTimeout(() => {
      let state = current()
      let active = document.activeElement
      if (state.open && active && active !== document.body && !state.contains(active)) {
        state.setOpen(false, 'focus-out', event)
      }
    })
  }

  return (options, props) => {
    let state = current()
    state.contentRendered = true
    state.renderingGroup = null
    let {
      side = 'bottom',
      sideOffset = 6,
      align = 'start',
      alignOffset = 0,
      anchor,
      collisionPadding = 5,
      collisionAvoidance = {},
    } = options
    let dialog = state.inputInPopup ? { role: 'dialog', tabindex: -1, ...nameOf(state, props, state.trigger) } : {}

    return (
      <handle.element
        {...dialog}
        data-empty={state.empty ? '' : undefined}
        mix={[
          attrs({ 'data-slot': 'combobox-content' }),
          popupSurface(state.popup, {
            native: 'manual',
            // Focus stays in the input, and a search in the popup takes it only from the trigger.
            focus: false,
            closeOnFocusOut: false,
            modal: state.modal,
            keep: () => current().areas,
            anchor: () => (typeof anchor === 'function' ? anchor() : (anchor ?? current().anchor())),
            side,
            sideOffset,
            align,
            alignOffset,
            collisionPadding,
            flip: collisionAvoidance.side !== 'none',
            shift: collisionAvoidance.align !== 'none',
          }),
          // A press in the list keeps focus in the input, so typing still searches.
          on<HTMLElement, 'mousedown'>('mousedown', (event) => {
            let target = event.target instanceof Element ? event.target : null
            if (!target?.closest('input, textarea, select, [contenteditable]')) event.preventDefault()
          }),
          on<HTMLElement, 'keydown'>('keydown', onKeyDown),
          on<HTMLElement, 'focusout'>('focusout', onFocusOut),
          afterNested(
            afterMixins(() => {
              let state = current()
              if (!state.open) return stopHandoff()
              // A search in the popup takes focus once the popup shows.
              if (state.inputInPopup && state.popup.surface) handOffFocus(state.popup.surface)
              state.revealHighlighted()
            }),
          ),
        ]}
      />
    )
  }
})

/** The name a popup or list without one of its own takes: the control's ARIA name, or its label's. */
function nameOf(state: ComboboxState, props: object, control: HTMLElement | null): Record<string, string | undefined> {
  let own = props as Record<string, unknown>
  if (own['aria-label'] !== undefined || own['aria-labelledby'] !== undefined) return {}
  let names = state.control.props
  if (names['aria-labelledby'] !== undefined) return { 'aria-labelledby': String(names['aria-labelledby']) }
  if (names['aria-label'] !== undefined) return { 'aria-label': String(names['aria-label']) }
  let labels = control && 'labels' in control ? [...((control as HTMLInputElement).labels ?? [])] : []
  return { 'aria-labelledby': labels.length > 0 ? labels.map((label) => ensureId(label)).join(' ') : undefined }
}

/**
 * Makes your element the popup: a native popover in the top layer, placed
 * beside the input. It stays in the document while closed, so the items stay
 * known. Put combobox.list(), combobox.empty() and combobox.status() in it,
 * and combobox.input() for a search in the popup, and wrap it in
 * combobox.Portal to render it at the end of the page.
 */
function content(options: ComboboxContentOptions = {}): MixInput<HTMLElement> {
  return [contentRule, contentMixin(options)]
}

const listRule = css({
  flex: '1 1 auto',
  minHeight: 0,
  maxHeight: 'min(calc(18rem - 2.25rem), calc(var(--available-height, 18rem) - 2.25rem))',
  overflowX: 'hidden',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  scrollbarWidth: 'thin',
  scrollPaddingBlock: space(1),
  padding: space(1),
  outline: 'none',
  ':where([data-slot="combobox-content"][data-empty]) &': { padding: 0 },
})

const listMixin = createMixin<HTMLElement>((handle) => (props) => {
  let state = getCombobox(handle, 'combobox.list()')
  state.renderingGroup = null
  return (
    <handle.element
      {...nameOf(state, props, state.focusTarget())}
      role="listbox"
      id={state.ids.list}
      aria-multiselectable={state.multiple ? 'true' : undefined}
      data-empty={state.count === 0 ? '' : undefined}
      mix={[
        attrs({ 'data-slot': 'combobox-list' }),
        ref((node, signal) => {
          let state = getCombobox(handle, 'combobox.list()')
          state.list = node
          signal.addEventListener('abort', () => {
            if (state.list === node) state.list = null
          })
        }),
      ]}
    />
  )
})

/**
 * Makes your element the listbox, named as the input is. Render every item in
 * it: those that don't match the search hide. Its id comes from the Context.
 */
function list(): MixInput<HTMLElement> {
  return [listRule, listMixin()]
}

const visibleItem = '[role="option"]:not([hidden])'

const groupRule = css({
  scrollMarginBlock: space(1),
  // A group whose items all hide leaves with its label.
  [`&:not(:has(${visibleItem}))`]: { display: 'none' },
})

export interface ComboboxGroupOptions {
  /**
   * The group's name in the native select, for a group inside a component of
   * yours, whose combobox.label() the Context can't read on the server.
   */
  label?: string
}

const groupMixin = createMixin<HTMLElement, [options: ComboboxGroupOptions]>((handle) => {
  let labelId: string | undefined
  // One record while the group's name stays, so its items' registered entries stay equal across renders.
  let record: GroupRecord = { key: {}, label: '' }

  return ({ label = '' }) => {
    if (record.label !== label) record = { key: record.key, label }
    getCombobox(handle, 'combobox.group()').renderingGroup = record
    handle.queueTask((node) => {
      let label = [...node.children].find((child) => child.getAttribute('data-slot') === 'combobox-label')
      let next = label ? ensureId(label, handle.id) : undefined
      if (next === labelId) return
      labelId = next
      if (next) node.setAttribute('aria-labelledby', next)
      else node.removeAttribute('aria-labelledby')
    })
    return <handle.element role="group" aria-labelledby={labelId} mix={attrs({ 'data-slot': 'combobox-group' })} />
  }
})

/**
 * Makes your element a group of items that its combobox.label() names. It
 * hides while none of its items match. In the native select, a labelled group
 * is an optgroup.
 */
function group(options: ComboboxGroupOptions = {}): MixInput<HTMLElement> {
  return [groupRule, groupMixin(options)]
}

const labelMixin = createMixin<HTMLElement>((handle) => {
  let grouped: boolean | undefined
  return () => {
    handle.queueTask((node) => {
      let inside = node.parentElement?.getAttribute('data-slot') === 'combobox-group'
      if (inside === grouped) return
      grouped = inside
      if (inside) node.removeAttribute('aria-hidden')
      else node.setAttribute('aria-hidden', 'true')
    })
    return (
      <handle.element
        aria-hidden={grouped === false ? 'true' : undefined}
        mix={attrs({ 'data-slot': 'combobox-label' })}
      />
    )
  }
})

const labelRule = css({
  paddingInline: space(2),
  paddingBlock: space(1.5),
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
  color: 'var(--muted-foreground)',
})

/** Makes your element name the group it sits in, and its optgroup in the native select. Outside a group, assistive technology skips it. */
function label(): MixInput<HTMLElement> {
  return [labelRule, labelMixin()]
}

export interface ComboboxItemOptions {
  /** Keeps the item from being chosen. It still shows. */
  disabled?: boolean
}

const itemMixin = createMixin<HTMLElement, [item: unknown, options: ComboboxItemOptions]>((handle) => {
  let ownId: string | undefined
  let current = () => getCombobox(handle, 'combobox.item()')

  return (item, { disabled = false }, props) => {
    let state = current()
    let entry: ItemEntry = { item, disabled, group: state.renderingGroup }
    state.rendered(entry)
    let id = typeof props.id === 'string' && props.id !== '' ? props.id : (ownId ??= state.nextId())
    let selected = state.isSelected(item)

    return (
      <handle.element
        role="option"
        id={id}
        hidden={props.hidden || state.hides(item) ? true : undefined}
        aria-selected={selected ? 'true' : 'false'}
        aria-disabled={disabled ? 'true' : undefined}
        data-selected={selected ? '' : undefined}
        data-highlighted={state.highlightedId === id ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        mix={[
          attrs({ 'data-slot': 'combobox-item' }),
          registerPart(state.items, entry),
          on<HTMLElement, 'pointermove'>('pointermove', (event) => {
            let state = current()
            let record = state.recordOf(event.currentTarget)
            if (event.pointerType === 'touch' || !state.highlightOnHover || !record || record.disabled) return
            if (state.highlightedId !== record.id) state.highlight(record, 'pointer', event)
          }),
          // As in Base UI, an item the pointer leaves loses its highlight, so a later Enter doesn't choose
          // it. A highlight the keys moved on stays, and the next item the pointer enters takes its own.
          on<HTMLElement, 'pointerleave'>('pointerleave', (event) => {
            let state = current()
            let record = state.recordOf(event.currentTarget)
            if (event.pointerType === 'touch' || !state.highlightOnHover || !state.open || !record) return
            if (state.highlightedId !== record.id) return
            let next = event.relatedTarget instanceof Element ? event.relatedTarget.closest('[role="option"]') : null
            let entered = next && state.recordOf(next)
            if (!entered || entered.disabled) state.highlight(null, 'pointer', event)
          }),
          on('click', (event) => {
            if (event.defaultPrevented) return
            // A link in the item handles its own click.
            if (event.target instanceof Element && event.target.closest('a[href]')) return
            let state = current()
            let record = state.recordOf(event.currentTarget)
            if (record) state.choose(record, event)
          }),
        ]}
      />
    )
  }
})

// As in shadcn, the highlight colors everything in the item, such as a muted description, which beats its own rule.
const highlightedRule = css({ '&[data-highlighted] *': { color: 'var(--accent-foreground)' } })

/**
 * Makes your element an option that stands for `item`, one of the Context's
 * `items` or a value of your own, with a check while it's chosen. It hides
 * while the item doesn't match the search. Enter on the highlighted item
 * clicks it. With `{ disabled: true }` it still shows, but can't be chosen.
 */
function item(item: unknown, options: ComboboxItemOptions = {}): MixInput<HTMLElement> {
  return [itemRule, highlightedRule, hiddenRule, itemMixin(item, options)]
}

const separatorRule = css({
  height: 0,
  marginBlock: space(1),
  marginInline: `calc(${space(1)} * -1)`,
  borderBlockStart: '1px solid var(--border)',
  pointerEvents: 'none',
  // It parts two groups, so it leaves with the groups after it, or, between groups, with those before it.
  [`:where([role="group"]:not(:has(~ ${visibleItem}, ~ * ${visibleItem}))) > &`]: { display: 'none' },
  [`:where([role="listbox"]) > &:not(:has(~ ${visibleItem}, ~ * ${visibleItem}))`]: { display: 'none' },
  [`:where([role="listbox"]) > &:not(:is(${visibleItem}, :has(${visibleItem})) ~ *)`]: { display: 'none' },
})

const separatorMixin = createMixin<HTMLElement>((handle) => () => {
  getCombobox(handle, 'combobox.separator()').renderingGroup = null
  return <handle.element aria-hidden="true" mix={attrs({ 'data-slot': 'combobox-separator' })} />
})

/**
 * Makes your element a line between groups, at the end of a group or between
 * two. It hides while no item shows after it. A listbox holds only options
 * and groups, so assistive technology skips it.
 */
function separator(): MixInput<HTMLElement> {
  return [separatorRule, separatorMixin()]
}

const emptyRule = css({
  ...textSm,
  display: 'none',
  justifyContent: 'center',
  width: '100%',
  boxSizing: 'border-box',
  paddingBlock: space(2),
  textAlign: 'center',
  color: 'var(--muted-foreground)',
  ':where([data-slot="combobox-content"][data-empty]) &': { display: 'flex' },
})

const emptyMixin = createMixin<HTMLElement>((handle) => () => {
  getCombobox(handle, 'combobox.empty()')
  return (
    <handle.element
      mix={[
        attrs({ 'data-slot': 'combobox-empty' }),
        ref((node, signal) => {
          let state = getCombobox(handle, 'combobox.empty()')
          state.emptyElement = node
          signal.addEventListener('abort', () => {
            if (state.emptyElement === node) state.emptyElement = null
          })
        }),
      ]}
    />
  )
})

/** Makes your element show in the popup only while no item matches. combobox.status() reads its text aloud. */
function empty(): MixInput<HTMLElement> {
  return [emptyRule, emptyMixin()]
}

const statusRule = css(visuallyHidden)

export interface ComboboxStatusOptions {
  /** What assistive technology hears once a search settles (defaults to `'N results available.'`). */
  label?: (count: number) => string
}

const defaultStatus = (count: number) =>
  count === 0 ? 'No results.' : count === 1 ? '1 result available.' : `${count} results available.`

// How long a search must stay unchanged before the status says how many items match.
const announceDelay = 600

const statusMixin = createMixin<HTMLElement, [options: ComboboxStatusOptions]>((handle) => {
  let announcer = createAnnouncer({ signal: handle.signal })
  let last = ''
  let timer: ReturnType<typeof setTimeout> | undefined
  handle.signal.addEventListener('abort', () => clearTimeout(timer))

  return ({ label = defaultStatus }) => {
    handle.queueTask((node) => {
      let { open, searching, count, empty, emptyElement } = getCombobox(handle, 'combobox.status()')
      let next = ''
      if (open && empty && emptyElement) next = spokenText(emptyElement)
      else if (open && searching) next = label(count)
      if (next === last) return
      last = next
      clearTimeout(timer)
      if (next === '') node.textContent = ''
      else timer = setTimeout(() => announcer.announce([next]), announceDelay)
    })
    return <handle.element mix={[attrs({ 'data-slot': 'combobox-status' }), liveRegion(announcer)]} />
  }
})

/**
 * Makes your empty element, inside combobox.content(), the live region that
 * says how many items match once a search settles, or reads
 * combobox.empty()'s text when none does. It is visually hidden. Give `label`
 * to say it in another language.
 */
function status(options: ComboboxStatusOptions = {}): MixInput<HTMLElement> {
  return [statusRule, statusMixin(options)]
}

const chipsRule = css(
  mergeStyles(
    {
      ...textSm,
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: space(1),
      boxSizing: 'border-box',
      width: '100%',
      minWidth: 0,
      minHeight: space(8),
      paddingBlock: space(1),
      paddingInline: space(2.5),
      border: '1px solid var(--input)',
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 30%, transparent))',
      // 30% of the stronger dark --input is --muted itself, so the muted chips would vanish on it.
      ...moreContrast({
        backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 15%, transparent))',
      }),
      backgroundClip: 'padding-box',
      cursor: 'text',
      '&:has([data-slot="combobox-chip"])': { paddingInline: space(1) },
      '&:focus-within': { borderColor: 'var(--ring)' },
      '&:has([aria-invalid="true"])': invalidLook,
      '&:has([aria-invalid="true"]:focus-visible)': { outlineColor: 'var(--destructive)' },
      '&:has(> input:disabled)': { cursor: 'default', opacity: 0.5, backgroundColor: disabledFill },
      ...pending,
    },
    focusRing('&:has(> input:focus-visible)'),
    transition('color', 'border-color', 'box-shadow'),
    fieldItem,
  ),
)

const chipsMixin = createMixin<HTMLElement>((handle) => {
  let current = () => getCombobox(handle, 'combobox.chips()')

  return () => {
    let state = current()
    return (
      <handle.element
        data-pending={state.running ? undefined : ''}
        mix={[
          // NVDA stays in focus mode for the arrow keys between chips inside a toolbar, as Base UI notes.
          attrs({ 'data-slot': 'combobox-chips', role: state.values.length > 0 ? 'toolbar' : undefined }),
          attachTo(current, 'box'),
          ref((node, signal) => {
            let state = current()
            state.chipsBox = node
            signal.addEventListener('abort', () => {
              if (state.chipsBox === node) state.chipsBox = null
            })
          }),
          // A press on the box's empty space focuses the input, and opens the list as a press on it would.
          on<HTMLElement, 'mousedown'>('mousedown', (event) => {
            let state = current()
            if (event.button !== 0 || state.disabled || !state.running) return
            let target =
              event.target instanceof Element ? event.target.closest('input, button, a[href], [tabindex]') : null
            if (target && target !== event.currentTarget && event.currentTarget.contains(target)) return
            event.preventDefault()
            state.input?.focus()
            if (state.openOnInputClick) state.setOpen(true, 'input-press', event, 'selected')
          }),
        ]}
      />
    )
  }
})

/**
 * Makes your element the box of a multiple combobox, around the chips of the
 * chosen items and the input after them. The list lines up with it, and a
 * press on its empty space focuses the input.
 */
function chips(): MixInput<HTMLElement> {
  return [chipsRule, chipsMixin()]
}

/** Removes an item, then moves focus to the chip that takes its place, the one before it, or the input. */
async function removeChip(state: ComboboxState, item: unknown, event: Event, focusChip: boolean) {
  let elements = () => state.chips.entries().map((entry) => entry.node as HTMLElement)
  let at = state.chips.entries().findIndex((entry) => state.isEqual(entry.item.item, item))
  if (!state.remove(item, focusChip ? 'none' : 'chip-remove-press', event)) return
  // In the same task as the render that removes the chip, so focus never rests on the page between.
  await state.settled()
  let remaining = focusChip ? elements() : []
  let target = remaining[Math.min(at, remaining.length - 1)] ?? state.input
  target?.focus()
}

const chipRule = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: space(1),
  boxSizing: 'border-box',
  width: 'fit-content',
  maxWidth: '100%',
  minWidth: 0,
  minHeight: space(5.25),
  paddingInline: space(1.5),
  borderRadius: 'var(--radius-sm)',
  backgroundColor: 'var(--muted)',
  color: 'var(--foreground)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
  fontWeight: 500,
  // shadcn keeps a chip on one line; here a long one wraps, so a narrow screen with large text shows it all.
  overflowWrap: 'anywhere',
  '&:has([data-slot="combobox-chip-remove"])': { paddingInlineEnd: 0 },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '1px' },
  cursor: 'default',
  '@media (forced-colors: active)': { border: '1px solid CanvasText' },
})

const chipMixin = createMixin<HTMLElement, [item: unknown]>((handle) => {
  let chosen: unknown
  let current = () => getCombobox(handle, 'combobox.chip()')

  function onKeyDown(event: KeyboardEvent) {
    let state = current()
    let chip = event.currentTarget as HTMLElement
    if (event.defaultPrevented || state.disabled || state.readOnly) return
    let { key } = event
    // The remove button takes the chip's keys too, but its own Enter and Space.
    if (event.target !== chip && (key === 'Enter' || key === ' ')) return
    let [previous, next] =
      getComputedStyle(chip).direction === 'rtl' ? ['ArrowRight', 'ArrowLeft'] : ['ArrowLeft', 'ArrowRight']
    if (key === previous || key === next) {
      event.preventDefault()
      let elements = state.chips.entries().map((entry) => entry.node as HTMLElement)
      let target = elements[elements.indexOf(chip) + (key === previous ? -1 : 1)] ?? state.input
      target?.focus()
    } else if (key === 'Backspace' || key === 'Delete') {
      event.preventDefault()
      void removeChip(state, chosen, event, true)
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault()
      state.input?.focus()
    } else if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault()
      state.input?.focus()
      state.setOpen(true, 'list-navigation', event, key === 'ArrowUp' ? 'last' : 'first')
    } else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      // Typing goes on in the input: focus moves before the key types.
      state.input?.focus()
    }
  }

  return (item) => {
    let state = current()
    chosen = item
    return (
      <handle.element
        aria-disabled={state.disabled ? 'true' : undefined}
        aria-readonly={state.readOnly ? 'true' : undefined}
        mix={[
          attrs({ 'data-slot': 'combobox-chip', tabindex: -1 }),
          registerPart(state.chips, { item }),
          on<HTMLElement, 'keydown'>('keydown', onKeyDown),
        ]}
      />
    )
  }
})

/**
 * Makes your element the chip of `item`, one of the chosen items. The arrow
 * keys move between chips and back to the input; Backspace or Delete removes
 * the focused chip; typing goes on in the input.
 */
function chip(item: unknown): MixInput<HTMLElement> {
  return [chipRule, chipMixin(item)]
}

const chipRemoveRule = css({
  marginInlineStart: `calc(${space(1)} * -1)`,
  // The button overhangs the chip, as in shadcn's chip of a fixed height, so the chip stays as tall as its text.
  marginBlock: `calc((${space(5.25)} - ${space(6)}) / 2)`,
  opacity: 0.5,
  ...moreContrast({ opacity: 0.7 }),
  '@media (hover: hover)': { '&:hover': { opacity: 1 } },
  '& svg': { width: '0.75rem', height: '0.75rem' },
})

const chipRemoveMixin = createMixin<HTMLButtonElement, [item: unknown]>((handle) => {
  let current = () => getCombobox(handle, 'combobox.chipRemove()')

  return (item, props) => {
    let state = current()
    return (
      <handle.element
        disabled={state.disabled || state.readOnly || Boolean(props.disabled)}
        mix={[
          attrs({ type: 'button', tabindex: -1, 'aria-label': `Remove ${state.labelOf(item)}` }),
          on<HTMLButtonElement, 'mousedown'>('mousedown', (event) => event.preventDefault()),
          on<HTMLButtonElement, 'click'>('click', (event) => {
            let state = current()
            if (event.defaultPrevented || !state.running) return
            event.stopPropagation()
            void removeChip(state, item, event, false)
          }),
        ]}
      />
    )
  }
})

/**
 * Makes your native button, inside the chip of `item`, remove it and put
 * focus in the input. Put an icon in it. Its name is "Remove" and the item's
 * label, unless you give it an aria-label, as in another language.
 */
function chipRemove(item: unknown): MixInput<HTMLButtonElement> {
  return [
    attrs({ 'data-slot': 'combobox-chip-remove' }),
    button({ variant: 'ghost', size: 'icon-xs' }),
    chipRemoveRule,
    chipRemoveMixin(item),
  ]
}

// As tall as the input or the trigger that takes its place, and filled while disabled as the input is.
const nativeRule = css(
  mergeStyles(nativeStyles, { minHeight: space(8) }, disabledField, { '&:disabled': { cursor: 'default' } }),
)

const hiddenInputMixin = createMixin<HTMLSelectElement>((handle) => () => {
  let current = () => getCombobox(handle, 'combobox.hiddenInput()')
  let state = current()
  let { name, form, autocomplete, multiple } = state.props
  let { running } = state
  let control = ariaStates({ ...state.control.props })
  let attributes: Record<string, unknown> = running
    ? { ...withoutControlProps, id: state.ids.native, tabindex: -1, 'aria-hidden': 'true' }
    : { ...control, id: control.id ?? state.ids.native }

  return (
    <handle.element
      {...attributes}
      name={name}
      form={form}
      autocomplete={autocomplete}
      required={state.required}
      disabled={state.disabled}
      multiple={multiple}
      data-running={running ? '' : undefined}
      data-served={onServer ? '' : undefined}
      mix={[
        attrs({ 'data-slot': 'combobox-native' }),
        ref((node, signal) => current().attachNative(node, signal)),
        on('focus', () => current().redirectFocus()),
        on('invalid', () => current().reportInvalid()),
      ]}
    />
  )
})

/**
 * Makes your native `<select>`, with `<combobox.Options />` inside it, hold
 * the form value: the control itself until the combobox runs, then out of
 * sight, without a tab stop and hidden from assistive technology, with focus
 * going on to the input. It takes the Context's name, form, autocomplete,
 * required, disabled and multiple. Render it after the input and the items.
 */
function hiddenInput(): MixInput<HTMLSelectElement> {
  return [nativeRule, hiddenInputMixin()]
}

/**
 * The native select's options: one per item until the combobox runs, with
 * labelled groups as optgroups and an empty option for the placeholder, then
 * only the chosen values and the reset values, in the order they were chosen.
 * Render it inside the `<select>` that takes combobox.hiddenInput().
 */
function ComboboxOptions(handle: Handle<{}>) {
  return () => {
    let state = getCombobox(handle, 'combobox.Options')
    let { multiple, values } = state
    let chosen = new Set(values.map(state.valueOf))
    // Only the server writes which options are selected. In the browser, a selected prop is the
    // option's state, which a render would set over the user's choice, so the combobox writes it.
    let selected = (wanted: boolean) => (onServer ? { selected: wanted } : {})
    let records = state.records()
    let items = state.allItems ?? records.map((record) => record.item)
    // An item whose value is empty, such as a Select country item, has an option of its own: the placeholder
    // stays unselected when it's chosen, so the browser keeps one selected option and the choice survives.
    let emptyItem = items.some((item) => state.valueOf(item) === '')
    let seen = new Set<string>()
    let children: RemixNode[] = []

    let option = (item: unknown, { hidden = false, disabled = false }) => {
      let value = state.valueOf(item)
      seen.add(value)
      return (
        <option
          key={`value:${value}`}
          value={value}
          hidden={hidden ? true : undefined}
          disabled={disabled ? true : undefined}
          {...selected(chosen.has(value))}
        >
          {state.labelOf(item) || value}
        </option>
      )
    }

    if (!multiple) {
      children.push(
        <option
          key="placeholder"
          data-slot={placeholderSlot}
          value=""
          hidden
          {...selected(values.length === 0 || (chosen.has('') && !emptyItem))}
        >
          {state.control.placeholder}
        </option>,
      )
    }

    if (!state.started) {
      // Every item, in its order, those of a labelled group in an optgroup. An item the list
      // rendered tells whether it's disabled and which group it sits in.
      let groups = new Map<unknown, RemixNode[]>()
      let byItem = new Map(records.map((record) => [record.item, record]))
      for (let item of items) {
        let value = state.valueOf(item)
        if (seen.has(value)) continue
        let record = byItem.get(item) ?? records.find((entry) => state.isEqual(entry.item, item))
        let disabled = record?.disabled ?? false
        // A disabled item that is chosen still submits, but the native list never offers it.
        let entry = option(item, { hidden: disabled && chosen.has(value), disabled: disabled && !chosen.has(value) })
        let group = record?.group
        if (!group?.label) {
          children.push(entry)
          continue
        }
        let list = groups.get(group.key)
        if (!list) {
          list = []
          groups.set(group.key, list)
          children.push(
            <optgroup key={`group:${groups.size}`} label={group.label}>
              {list}
            </optgroup>,
          )
        }
        list.push(entry)
      }
    }
    // The chosen values, and the reset values, that have no option yet: hidden, so the form still
    // submits what the input shows, and a reset still finds its value. An empty value keeps an option
    // of its own when it's an item's, or several values are chosen; otherwise the placeholder holds it.
    for (let item of [...values, ...state.defaults]) {
      let value = state.valueOf(item)
      if (seen.has(value) || (value === '' && !multiple && !emptyItem)) continue
      children.push(option(item, { hidden: !state.started }))
    }

    return <>{children}</>
  }
}

/**
 * Combobox's Context, Portal, Values and Options, and the role mixins you put
 * on the elements you render.
 */
export const combobox = {
  Context: ComboboxContext,
  Portal: ComboboxPortal,
  Values: ComboboxValues,
  Options: ComboboxOptions,
  box,
  input,
  toggle,
  clear,
  trigger,
  value,
  content,
  list,
  item,
  group,
  label,
  separator,
  empty,
  status,
  chips,
  chip,
  chipRemove,
  hiddenInput,
}

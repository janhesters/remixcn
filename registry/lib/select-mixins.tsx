// RemixCN Select mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn), Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, Fragment, on, ref } from 'remix/component'
import type { Handle, MixInput, Props, RemixElement, RemixNode } from 'remix/component'

import type { Align, Side } from '#remixcn/lib/anchor-position.ts'
import { ariaStates } from '#remixcn/lib/aria.ts'
import {
  activeDescendant,
  createTypeahead,
  ensureId,
  findTypeaheadMatch,
  isFocusableItem,
} from '#remixcn/lib/composite.ts'
import { getTabbableElements } from '#remixcn/lib/focus-scope.ts'
import { createPopup, popupSurface } from '#remixcn/lib/popup.tsx'
import type { Popup, PopupOpenChangeEventClass, PopupOpenChangeReason } from '#remixcn/lib/popup.tsx'
import { PopupPortal } from '#remixcn/lib/portal.tsx'
import { controllable, createRegistry, defineChangeEvent, readContext, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, ContextReader, Controllable, Registry } from '#remixcn/lib/state.ts'
import {
  buttonGroupItem,
  fieldItem,
  indicator,
  invalidState,
  keptRadius,
  mergeStyles,
  moreContrast,
  popupMotion,
  transition,
} from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'

// A select: a button that shows the chosen value and opens a list of items,
// as Base UI draws it for shadcn/ui, without Base UI. You render each element
// and give it its role through `mix`: select.trigger() on the button,
// select.value() on the span inside it that shows the choice,
// select.content() on the list, select.item() on each option, and
// select.hiddenInput() on the native <select> that holds the form value, with
// <select.Options /> inside it. select.Context holds the value and whether the
// list is open, which they share.
//
// The form value lives in the native <select>, which the server renders with
// every item as an option and the chosen ones selected. Until the browser
// runs the select, and on a page without JavaScript, that native select is the
// control: the trigger waits hidden. Once the select runs, inside your client
// entry, the trigger shows and the native select hides, keeps its name and
// still submits the value, so the form gets one value from one control. The
// browser's own validation, reset and autofill keep working on it.
//
// The trigger is a select-only combobox, as the WAI-ARIA Authoring Practices
// describe it: focus stays on it, and the arrow keys, Home, End and typing
// move a highlight through the open list with aria-activedescendant
// (composite.ts). The list is a native popover in the top layer (popup.tsx),
// placed with the chosen item over the trigger, or beside it. Escape and a
// press outside close it, and a modal select keeps the rest of the page still
// while it's open. A choice commits the form value and its change at once,
// and the list fades out after it.
//
// The parts join the Context in the browser (state.ts). On the server, the
// Context reads the items it holds from its children, through host elements,
// fragments and select.Portal, so the native select lists them with their
// text before any script runs.
//
// Combobox's mixins read their parts the same way and draw the same items,
// labels and native select, so they import those pieces from here.

export type SelectSize = 'sm' | 'default'

/** What changed the value. */
export type SelectChangeReason =
  /** A click on an item, or Enter or Space on the highlighted one. */
  | 'item-press'
  /** Typing on the closed trigger. */
  | 'list-navigation'
  /** The native select changed by itself: a choice before the script ran, the browser's form restore or autofill. */
  | 'native-change'
  /** A form reset. */
  | 'reset'

/** What opened or closed the list, as Base UI names it. */
export type SelectOpenChangeReason =
  | 'trigger-press'
  | 'item-press'
  | 'escape-key'
  | 'outside-press'
  | 'focus-out'
  | 'list-navigation'
  | 'parent-dismissed'
  | 'disabled'
  | 'trigger-removed'

/**
 * Proposes a new value, on the trigger, before the select commits it.
 * `value` is the chosen value, or `null` for none, and `values` every chosen
 * value in the items' order, which a multiple select reads. It bubbles, and
 * `preventDefault()` keeps the current value. It takes the place of Base UI's
 * `onValueChange`.
 */
export const SelectChangeEvent = defineChangeEvent(
  'remixcn:select-change',
  (values: readonly string[], reason: SelectChangeReason, cause?: Event) => ({
    value: values[0] ?? null,
    values: [...values],
    reason,
    cause,
  }),
)
export type SelectChangeEvent = ChangeEventOf<typeof SelectChangeEvent>

/** Listens for SelectChangeEvent on its host, also as it bubbles from a trigger inside it. */
export const onSelectChange = SelectChangeEvent.on

/**
 * Proposes that the list open or close, on the list, before it does, with
 * `open`, `reason` and `cause`. It bubbles, and `preventDefault()` keeps the
 * current state. It takes the place of Base UI's `onOpenChange`.
 */
export const SelectOpenChangeEvent = defineChangeEvent(
  'remixcn:select-open-change',
  (open: boolean, reason: SelectOpenChangeReason, cause?: Event) => ({ open, reason, cause }),
)
export type SelectOpenChangeEvent = ChangeEventOf<typeof SelectOpenChangeEvent>

/** Listens for SelectOpenChangeEvent on its host, also as it bubbles from a list inside it. */
export const onSelectOpenChange = SelectOpenChangeEvent.on

export interface SelectItemData {
  readonly value: string | null
  readonly label: string
}

/**
 * The text select.value() and the native select show for values whose item
 * hasn't rendered, as Base UI's `items`: a map from value to label, a list of
 * `{ value, label }`, or groups with such a list in `items`. The items you
 * render still make the list.
 */
export type SelectItems =
  Readonly<Record<string, string>> | ReadonlyArray<SelectItemData | { readonly items: ReadonlyArray<SelectItemData> }>

export interface SelectContextProps {
  /** Names the value in the form, on the native select. */
  name?: string
  /** The id of the form the value belongs to, when the select sits outside it. */
  form?: string
  /** The autofill hint, such as `'country'`. */
  autocomplete?: string
  /** Whether a form needs a choice before it submits. */
  required?: boolean
  /** Whether the select ignores the user and leaves the form. */
  disabled?: boolean
  /** Whether the list opens without letting the user choose another value. */
  readOnly?: boolean
  /** Whether the list is open, for a select you control. Render the new state from SelectOpenChangeEvent. */
  open?: boolean
  /** Whether the list opens once the select runs. */
  defaultOpen?: boolean
  /** Whether the rest of the page stays still while the list is open: no scrolling and no presses (defaults to `true`). */
  modal?: boolean
  /** Whether the pointer moves the highlight (defaults to `true`). */
  highlightItemOnHover?: boolean
  /** Text for values whose item hasn't rendered yet. */
  items?: SelectItems
  /** Lets the user choose several items. The list stays open while they do. */
  multiple?: boolean
  /**
   * The chosen value, `null` for none, or the chosen values of a multiple
   * select, for a select you control. Render the new value from SelectChangeEvent.
   */
  value?: string | null | readonly string[]
  /** The value or values chosen at first, for a select that keeps its own. A form reset returns to it. */
  defaultValue?: string | null | readonly string[]
  children?: RemixNode
}

type OpenedBy = 'mouse' | 'touch' | 'keyboard' | 'none'
type FirstHighlight = 'selected' | 'selected-only' | 'first' | 'last'

interface GroupRecord {
  /** The group's element, or its place on the server. */
  readonly key: unknown
  readonly label: string
  readonly disabled: boolean
}

interface ItemRecord {
  readonly id: string
  /** `''` for the item without a value. */
  readonly value: string
  readonly label: string
  readonly disabled: boolean
  readonly group: GroupRecord | null
  readonly element: HTMLElement | null
}

interface ItemEntry {
  value: string
  /** The text you gave, or `undefined` to read it from the page. */
  label: string | undefined
  disabled: boolean
  /** The group rendered before it, until a separator, a scroll button or another group. */
  group: GroupRecord | null
}

/** The id and ARIA props of the trigger, which the native select carries until the select runs. */
export type ControlProps = Partial<
  Pick<
    Props<'button'>,
    | 'id'
    | 'aria-label'
    | 'aria-labelledby'
    | 'aria-describedby'
    | 'aria-invalid'
    | 'aria-errormessage'
    | 'aria-details'
    | 'aria-description'
  >
>

export const controlPropNames = [
  'id',
  'aria-label',
  'aria-labelledby',
  'aria-describedby',
  'aria-invalid',
  'aria-errormessage',
  'aria-details',
  'aria-description',
] as const

interface SelectState {
  readonly popup: Popup
  readonly ids: { readonly trigger: string; readonly native: string; readonly prefix: string }
  readonly props: SelectContextProps
  readonly running: boolean
  readonly open: boolean
  readonly multiple: boolean
  readonly disabled: boolean
  readonly readOnly: boolean
  readonly required: boolean
  readonly modal: boolean
  readonly highlightOnHover: boolean
  readonly values: readonly string[]
  /** The values a form reset returns to: defaultValue, or the value the page loaded with when controlled. */
  readonly defaults: readonly string[]
  readonly highlightedId: string | null
  readonly placement: 'item' | 'side'
  /** Whether the native select failed validation and still has no valid value. */
  readonly invalid: boolean
  /** Labels that name the list, found on the trigger when it opened. */
  readonly listLabelledBy: string | undefined
  readonly items: Registry<ItemEntry>
  readonly trigger: HTMLElement | null
  /** What the trigger rendered, for the native select that renders after it. */
  control: ControlProps
  size: SelectSize
  /** The placeholder's text, for the native select's empty option. */
  placeholder: string
  alignItemWithTrigger: boolean
  /** Whether a press outside was the last thing to close the list, with no key on the trigger since. */
  closedByPointer: boolean
  /** Notes an item as it renders, for one inside a component of yours that the Context can't read, until the items register. */
  rendered(entry: ItemEntry): void
  /**
   * The group the items rendered next belong to, before the page can be
   * read: a group opens it, and a separator, a scroll button or the list
   * closes it.
   */
  renderingGroup: GroupRecord | null
  /**
   * The next id of a part, in render order. The server and the page's first
   * render count the same parts in the same order, so the ids agree.
   */
  nextId(part: string): string
  /** The item of this value among the Context's own children, before the page can be read. */
  scannedRecord(value: string): ItemRecord | undefined
  /** Reads the items again, after one's content changed in a render of its own. */
  refresh(): void
  /** The items in document order. */
  records(): ItemRecord[]
  recordOf(element: Element | null): ItemRecord | undefined
  isSelected(value: string): boolean
  /** The text of a value, for the native option and the trigger. */
  textFor(value: string): string
  setOpen(
    open: boolean,
    reason: SelectOpenChangeReason,
    event?: Event,
    how?: { by?: OpenedBy; highlight?: FirstHighlight },
  ): void
  choose(record: ItemRecord, event: Event): void
  /** Chooses the item a typed query matches, on the closed trigger. */
  typeOnTrigger(event: KeyboardEvent): boolean
  highlight(record: ItemRecord | null, options?: { reveal?: boolean }): void
  /** The item elements the keyboard moves through while the list is open. */
  navigable(): HTMLElement[]
  /** The item the list lines up with the trigger. */
  alignItem(): HTMLElement | null
  /** Places the list beside the trigger after lining up the item didn't fit. */
  fallBack(): void
  attachTrigger(element: HTMLElement, signal: AbortSignal): void
  attachNative(element: HTMLSelectElement, signal: AbortSignal): void
  /** Moves focus from the native select to the trigger, and puts the select over it for the browser's message. */
  redirectFocus(): void
  reportInvalid(): void
  readNativeChange(event: Event): void
  /** Scrolls the highlighted item into view once the list shows. */
  revealHighlighted(): void
  /** Puts focus back on the trigger once a press outside closed the list, if it went nowhere, without the keyboard's ring. */
  keepFocus(): void
  /** Shows each scroll button while the list can scroll its way. */
  updateArrows(): void
  readonly arrows: { up: HTMLElement | null; down: HTMLElement | null }
}

const onServer = typeof document === 'undefined'

/** Whether a pointer made this press, not a key or assistive technology, whose click counts no presses. */
function isPointerPress(event: Event | undefined) {
  return event !== undefined && !(event.type === 'click' && (event as MouseEvent).detail === 0)
}

function getSelect(handle: ContextReader, part: string): SelectState {
  let state = readContext<SelectState>(handle, SelectContext)
  if (!state) throw new Error(`${part} must sit inside select.Context`)
  return state
}

export function isElement(node: unknown): node is RemixElement {
  return typeof node === 'object' && node !== null && '$rmx' in node
}

/**
 * The text of a node, as far as it shows before rendering: strings, numbers,
 * host elements and fragments. A component's text is unknown, so it adds
 * nothing.
 */
export function readText(node: unknown): string {
  if (node === null || node === undefined || typeof node === 'boolean') return ''
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(readText).join('')
  if (isElement(node) && (typeof node.type === 'string' || node.type === Fragment)) return readText(node.props.children)
  return ''
}

export function collapse(text: string) {
  return text.replace(/\s+/g, ' ').trim()
}

function toValues(value: string | null | undefined | readonly string[]): string[] {
  if (value === null || value === undefined) return []
  if (typeof value === 'string') return value === '' ? [] : [value]
  return [...new Set(value.filter((entry) => entry !== ''))]
}

function sameValues(a: readonly string[], b: readonly string[]) {
  return a.length === b.length && a.every((value, index) => value === b[index])
}

function itemLabels(items: SelectItems | undefined): Map<string, string> {
  let labels = new Map<string, string>()
  if (!items) return labels
  if (!Array.isArray(items)) {
    for (let [value, label] of Object.entries(items)) labels.set(value, label)
    return labels
  }
  for (let entry of items as ReadonlyArray<SelectItemData | { items: ReadonlyArray<SelectItemData> }>) {
    let list = 'items' in entry ? entry.items : [entry]
    for (let item of list) labels.set(item.value ?? '', item.label)
  }
  return labels
}

/** The arguments of the first descriptor of `type` in a host's `mix`. */
export function mixedArgs(mix: unknown, type: unknown): unknown[] | undefined {
  if (Array.isArray(mix)) {
    for (let entry of mix) {
      let found = mixedArgs(entry, type)
      if (found) return found
    }
    return undefined
  }
  if (typeof mix !== 'object' || mix === null || (mix as { type?: unknown }).type !== type) return undefined
  return (mix as { args?: unknown[] }).args ?? []
}

interface Scan {
  through: readonly unknown[]
  item: unknown
  group: unknown
  label: unknown
}

/** The text of the first label among a group's children, through host elements and fragments. */
function findLabel(node: unknown, scan: Scan): string | undefined {
  if (Array.isArray(node)) {
    for (let child of node) {
      let found = findLabel(child, scan)
      if (found !== undefined) return found
    }
    return undefined
  }
  if (!isElement(node)) return undefined
  let props = node.props as { mix?: unknown; children?: unknown }
  if (typeof node.type === 'string' && mixedArgs(props.mix, scan.label)) return collapse(readText(props.children))
  if (typeof node.type === 'string' || node.type === Fragment) return findLabel(props.children, scan)
  return undefined
}

/** The items among `node`, in order, through host elements, fragments and the components in `through`. */
function scanItems(
  node: unknown,
  scan: Scan,
  found: ItemRecord[] = [],
  group: GroupRecord | null = null,
): ItemRecord[] {
  if (Array.isArray(node)) {
    for (let child of node) scanItems(child, scan, found, group)
    return found
  }
  if (!isElement(node)) return found
  let props = node.props as { mix?: unknown; children?: unknown; id?: unknown }
  if (typeof node.type === 'string') {
    let item = mixedArgs(props.mix, scan.item)
    if (item) {
      let options = (item[0] ?? {}) as SelectItemOptions
      found.push({
        id: typeof props.id === 'string' ? props.id : `scanned-${found.length}`,
        value: options.value ?? '',
        label: options.label ?? collapse(readText(props.children)),
        disabled: Boolean(options.disabled) || Boolean(group?.disabled),
        group,
        element: null,
      })
      return found
    }
    let grouped = mixedArgs(props.mix, scan.group)
    if (grouped) {
      let options = (grouped[0] ?? {}) as SelectGroupOptions
      let next: GroupRecord = {
        key: node,
        label: options.label ?? findLabel(props.children, scan) ?? '',
        disabled: Boolean(options.disabled),
      }
      return scanItems(props.children, scan, found, next)
    }
    return scanItems(props.children, scan, found, group)
  }
  if (node.type === Fragment || scan.through.includes(node.type)) scanItems(props.children, scan, found, group)
  return found
}

/** The group an item element sits in, read from the page. */
function groupOf(element: HTMLElement, groups: Map<Element, GroupRecord>): GroupRecord | null {
  let host = element.closest('[data-slot="select-group"]')
  if (!host) return null
  let known = groups.get(host)
  if (known) return known
  let label = [...host.children].find((child) => child.getAttribute('data-slot') === 'select-label')
  let record: GroupRecord = {
    key: host,
    label: collapse(label?.textContent ?? ''),
    disabled: host.hasAttribute('data-disabled'),
  }
  groups.set(host, record)
  return record
}

let parts: Scan | undefined

/** The mixins and components a scan of the Context's children reads. */
function scanParts(): Scan {
  parts ??= {
    through: [SelectPortal],
    item: itemMixin(undefined as never).type,
    group: groupMixin(undefined as never).type,
    label: labelMixin().type,
  }
  return parts
}

const openChange = SelectOpenChangeEvent as unknown as PopupOpenChangeEventClass

/**
 * Holds the select's value and whether its list is open, which its parts
 * share. It renders no element of its own.
 */
function SelectContext(handle: Handle<SelectContextProps, SelectState>) {
  let running = false
  let started = false
  // A controlled select's options carry the value the page loaded with as their defaults.
  let initialValues = toValues(handle.props.value ?? handle.props.defaultValue)
  let wasOpen = false
  let openedBy: OpenedBy = 'none'
  let firstHighlight: FirstHighlight = 'selected'
  let placement: 'item' | 'side' = 'side'
  let highlightedId: string | null = null
  let listLabelledBy: string | undefined
  let invalid = false
  let pendingReveal = false
  let typeahead = createTypeahead()
  let native: HTMLSelectElement | null = null
  let form: HTMLFormElement | null = null
  let formController: AbortController | null = null
  let dispatching = false
  let unannounced: string[] | null = null
  let triggerElement: HTMLElement | null = null
  let serverItems: ItemEntry[] = []
  let count = 0
  let changeRequest: { reason: SelectChangeReason; cause: Event | undefined } = {
    reason: 'item-press',
    cause: undefined,
  }
  handle.signal.addEventListener('abort', () => {
    typeahead.reset()
    formController?.abort()
  })

  let prefix = handle.id
  let ids = { trigger: `${prefix}-trigger`, native: `${prefix}-native`, prefix }

  let update = () => {
    if (!handle.signal.aborted) void handle.update()
  }

  let popup = createPopup(handle, {
    open: () => handle.props.open,
    defaultOpen: handle.props.defaultOpen,
    event: openChange,
    through: [SelectPortal],
    surfaces: [contentMixin as unknown as (...args: never[]) => { type: unknown }],
    accepted(open, reason, cause) {
      state.closedByPointer = !open && reason === 'outside-press' && isPointerPress(cause)
    },
  })

  /** Hides the keyboard's ring on a trigger that has focus once a press outside closed the list. The next key brings it back. */
  function markPointerFocus() {
    let trigger = state.trigger
    if (!trigger || !state.closedByPointer || trigger.ownerDocument.activeElement !== trigger) return
    trigger.setAttribute('data-pointer-focus', '')
  }

  let items = createRegistry<ItemEntry>({ signal: handle.signal })
  // The items read from the page, until an item or the Context changes.
  let cached: ItemRecord[] | null = null
  items.subscribe(() => {
    cached = null
    update()
  }, handle.signal)

  let value: Controllable<string[]> = controllable<string[]>({
    value: () => (handle.props.value === undefined ? undefined : toValues(handle.props.value)),
    defaultValue: toValues(handle.props.defaultValue),
    change: (next) => new SelectChangeEvent(next, changeRequest.reason, changeRequest.cause),
    update,
    equal: sameValues,
  })

  function currentValues(): readonly string[] {
    return value.value
  }

  function isDisabled() {
    return Boolean(handle.props.disabled)
  }

  function isOpen() {
    return running && !isDisabled() && popup.open
  }

  // The items among the Context's own children, read once per render.
  let scanned: ItemRecord[] | null = null
  function scanChildren() {
    return (scanned ??= scanItems(handle.props.children, scanParts()))
  }

  function records(): ItemRecord[] {
    if (cached) return cached
    let entries = items.entries()
    if (entries.length === 0) {
      let found = [...scanChildren()]
      let known = new Set(found.map((record) => record.value))
      for (let entry of serverItems) {
        if (known.has(entry.value)) continue
        known.add(entry.value)
        found.push({
          id: `rendered-${found.length}`,
          value: entry.value,
          label: entry.label ?? '',
          disabled: entry.disabled || Boolean(entry.group?.disabled),
          group: entry.group,
          element: null,
        })
      }
      return found
    }
    let groups = new Map<Element, GroupRecord>()
    cached = entries.map(({ node, item }) => {
      let element = node as HTMLElement
      let group = groupOf(element, groups)
      return {
        id: element.id,
        value: item.value,
        label: item.label ?? collapse(element.textContent ?? ''),
        disabled: item.disabled || Boolean(group?.disabled),
        group,
        element,
      }
    })
    return cached
  }

  function findRecord(wanted: string) {
    return records().find((record) => record.value === wanted)
  }

  function textFor(wanted: string): string {
    let record = findRecord(wanted)
    if (record?.label) return record.label
    let labels = itemLabels(handle.props.items)
    return labels.get(wanted) || wanted
  }

  /** The values the native select shows: the selected options, without the placeholder. */
  function readNative(): string[] {
    if (!native) return [...currentValues()]
    return toValues([...native.selectedOptions].map((option) => option.value))
  }

  function writeNative(values: readonly string[]) {
    if (!native) return
    let multiple = native.multiple
    let placeholderTaken = false
    for (let option of native.options) {
      let wanted =
        option.value === '' ? !multiple && values.length === 0 && !placeholderTaken : values.includes(option.value)
      if (option.value === '' && wanted) placeholderTaken = true
      if (option.selected !== wanted) option.selected = wanted
    }
  }

  /** Brings the native select in line with the value, and its defaults with defaultValue, after a render. */
  function syncNative() {
    if (!native) return
    if (!value.controlled) {
      let defaults = toValues(handle.props.defaultValue)
      let multiple = native.multiple
      let placeholderTaken = false
      for (let option of native.options) {
        let wanted =
          option.value === ''
            ? !multiple && defaults.length === 0 && !placeholderTaken
            : defaults.includes(option.value)
        if (option.value === '' && wanted) placeholderTaken = true
        if (option.defaultSelected !== wanted) option.defaultSelected = wanted
      }
    }
    // A new default can move the choice of an option the user never touched, so the choice comes last.
    writeNative(currentValues())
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
        // The form resets its controls after the reset event.
        setTimeout(() => {
          if (handle.signal.aborted || !native) return
          invalid = false
          commit(readNative(), 'reset', event, false)
          update()
        })
      },
      { signal: formController.signal },
    )
  }

  function commit(next: string[], reason: SelectChangeReason, event: Event | undefined, dispatch: boolean) {
    if (sameValues(next, currentValues())) return false
    changeRequest = { reason, cause: event }
    let target: EventTarget = triggerElement ?? native ?? new EventTarget()
    if (!value.set(next, target)) {
      // A listener kept the value: the native select goes back to it.
      update()
      return false
    }
    if (dispatch && native && value.controlled) {
      // The owner may keep another value, so the form hears of the choice at the render that shows it.
      unannounced ??= readNative()
    } else if (dispatch && native) {
      // As a native select: the form already holds the new value when input and change fire.
      writeNative(next)
      announceChange()
    }
    // A controlled value reaches the native select only at the owner's render, which checks it then.
    if (!value.controlled) settleValidity()
    update()
    return true
  }

  /** Clears a failed required check once the native select holds a valid value, without the invalid event checkValidity() fires. */
  function settleValidity() {
    if (!invalid || !native?.validity.valid) return false
    invalid = false
    return true
  }

  function announceChange() {
    if (!native) return
    dispatching = true
    try {
      native.dispatchEvent(new Event('input', { bubbles: true }))
      native.dispatchEvent(new Event('change', { bubbles: true }))
    } finally {
      dispatching = false
    }
  }

  /** Tells the form about a controlled choice once the owner rendered the value it keeps, if that changed it. */
  function announce() {
    let before = unannounced
    unannounced = null
    if (!native || !before || sameValues(before, readNative())) return
    announceChange()
  }

  function firstEnabled(from: ItemRecord[]) {
    return from.find((record) => !record.disabled) ?? null
  }

  function initialHighlight(mode: FirstHighlight): string | null {
    // The list may not show yet, so only the items' own state counts.
    let list = records().filter((record) => record.element)
    let values = currentValues()
    let selected = list.find(
      (record) =>
        !record.disabled &&
        (record.value === '' ? values.length === 0 && !handle.props.multiple : values.includes(record.value)),
    )
    if (mode === 'first') return firstEnabled(list)?.id ?? null
    if (mode === 'last') return firstEnabled([...list].reverse())?.id ?? null
    if (mode === 'selected-only') return selected?.id ?? null
    return (selected ?? firstEnabled(list))?.id ?? null
  }

  function start() {
    started = true
    // The native select hides now: focus on it moves on to the trigger.
    let focused = native !== null && native.ownerDocument.activeElement === native
    if (focused) {
      void handle.update().then(() => {
        if (native?.ownerDocument.activeElement === native) triggerElement?.focus({ preventScroll: true })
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
      commit(readNative(), 'native-change', undefined, false)
    }
    update()
  }

  let state: SelectState = {
    popup,
    ids,
    get props() {
      return handle.props
    },
    get running() {
      return running
    },
    get open() {
      return isOpen()
    },
    get multiple() {
      return Boolean(handle.props.multiple)
    },
    get disabled() {
      return isDisabled()
    },
    get readOnly() {
      return Boolean(handle.props.readOnly)
    },
    get required() {
      return Boolean(handle.props.required)
    },
    get modal() {
      return handle.props.modal ?? true
    },
    get highlightOnHover() {
      return handle.props.highlightItemOnHover ?? true
    },
    get values() {
      return currentValues()
    },
    get defaults() {
      return value.controlled ? initialValues : toValues(handle.props.defaultValue)
    },
    get highlightedId() {
      return highlightedId
    },
    get placement() {
      return placement
    },
    get invalid() {
      return invalid
    },
    get listLabelledBy() {
      return listLabelledBy
    },
    items,
    get trigger() {
      return triggerElement?.isConnected ? triggerElement : null
    },
    control: {},
    size: 'default',
    placeholder: '',
    alignItemWithTrigger: true,
    closedByPointer: false,
    arrows: { up: null, down: null },
    rendered(entry) {
      if (items.entries().length === 0) serverItems.push(entry)
    },
    renderingGroup: null,
    nextId(part) {
      return `${prefix}-${part}-${count++}`
    },
    refresh() {
      cached = null
      update()
    },
    scannedRecord(wanted) {
      return scanChildren().find((record) => record.value === wanted)
    },
    records,
    recordOf(element) {
      if (!element) return undefined
      return records().find((record) => record.element === element)
    },
    isSelected(wanted) {
      let values = currentValues()
      return wanted === '' ? !handle.props.multiple && values.length === 0 : values.includes(wanted)
    },
    textFor,
    setOpen(open, reason, event, how = {}) {
      if (!running || handle.signal.aborted) return
      if (open && isDisabled()) return
      if (open === isOpen()) return
      if (open) {
        openedBy = how.by ?? 'none'
        firstHighlight = how.highlight ?? 'selected'
      }
      popup.setOpen(open, reason as PopupOpenChangeReason, event)
    },
    keepFocus() {
      setTimeout(() => {
        let trigger = state.trigger
        let active = trigger?.ownerDocument.activeElement
        if (trigger && !isOpen() && (!active || active === trigger.ownerDocument.body)) {
          trigger.focus({ preventScroll: true })
          markPointerFocus()
        }
      })
    },
    choose(record, event) {
      if (record.disabled || !isOpen()) return
      if (!handle.props.readOnly) {
        let values = currentValues()
        let next: string[]
        if (record.value === '') next = []
        else if (handle.props.multiple) {
          let chosen = values.includes(record.value)
            ? values.filter((entry) => entry !== record.value)
            : [...values, record.value]
          // In the items' order, as the form submits them; values without an item stay first.
          let order = new Map(records().map((entry, index) => [entry.value, index]))
          next = chosen.sort((a, b) => (order.get(a) ?? -1) - (order.get(b) ?? -1))
        } else next = [record.value]
        commit(next, 'item-press', event, true)
      }
      if (!handle.props.multiple || handle.props.readOnly) state.setOpen(false, 'item-press', event)
    },
    typeOnTrigger(event) {
      let query = typeahead.type(event)
      if (query === undefined) return false
      if (handle.props.readOnly) return true
      let list = records().filter((record) => record.value !== '')
      let values = currentValues()
      let current = list.findIndex((record) => values.includes(record.value))
      let index = findTypeaheadMatch(
        list.map((record) => record.label),
        query,
        current,
        list.map((record) => record.disabled),
      )
      if (index === -1) return true
      let record = list[index]
      if (record && !handle.props.multiple) commit([record.value], 'list-navigation', event, true)
      return true
    },
    highlight(record, options = {}) {
      let id = record?.id ?? null
      if (id === highlightedId) return
      highlightedId = id
      if (options.reveal) pendingReveal = true
      update()
    },
    navigable() {
      if (!isOpen()) return []
      return records()
        .map((record) => record.element)
        .filter((element): element is HTMLElement => element !== null && isFocusableItem(element))
    },
    alignItem() {
      let list = records().filter((record) => record.element && isFocusableItem(record.element))
      let selected = list.find((record) => state.isSelected(record.value))
      let highlighted = list.find((record) => record.id === highlightedId)
      return (selected ?? highlighted ?? firstEnabled(list) ?? list[0])?.element ?? null
    },
    fallBack() {
      if (placement === 'side') return
      placement = 'side'
      pendingReveal = true
      update()
    },
    attachTrigger(element, signal) {
      triggerElement = element
      signal.addEventListener('abort', () => {
        if (triggerElement !== element) return
        triggerElement = null
        // A keyed trigger that is replaced comes back before this runs; one that is gone closes the list.
        queueMicrotask(() => {
          if (!triggerElement && isOpen()) state.setOpen(false, 'trigger-removed')
        })
      })
    },
    attachNative(element, signal) {
      native = element
      signal.addEventListener('abort', () => {
        if (native === element) native = null
      })
    },
    redirectFocus() {
      if (running) state.trigger?.focus({ preventScroll: true })
    },
    reportInvalid() {
      let trigger = state.trigger
      if (!running || !native || !trigger) return
      // The browser shows its message at the native select, and focuses it, which hands focus to
      // the trigger: so the message points at the trigger, the select goes over it first.
      let from = native.getBoundingClientRect()
      let to = trigger.getBoundingClientRect()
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
    readNativeChange(event) {
      if (dispatching || !running) return
      commit(readNative(), 'native-change', event, false)
    },
    revealHighlighted() {
      if (!pendingReveal) return
      pendingReveal = false
      let list = popup.surface
      let item = records().find((record) => record.id === highlightedId)?.element
      if (list && item) reveal(list, item)
    },
    updateArrows() {
      let list = popup.surface
      if (!list || !isOpen()) return
      let up = list.scrollTop > 1
      let down = list.scrollTop + list.clientHeight < list.scrollHeight - 1
      state.arrows.up?.toggleAttribute('data-visible', up)
      state.arrows.down?.toggleAttribute('data-visible', down)
    },
  }
  handle.context.set(state)

  return () => {
    serverItems = []
    state.renderingGroup = null
    cached = null
    scanned = null
    state.control = {}
    state.placeholder = ''
    running = popup.running

    // A select that turns off closes.
    if (isDisabled() && popup.open) {
      queueMicrotask(() => {
        if (isDisabled() && popup.open) popup.setOpen(false, 'disabled' as PopupOpenChangeReason)
      })
    }
    let open = isOpen()
    if (open && !wasOpen) {
      placement = state.alignItemWithTrigger && openedBy !== 'touch' ? 'item' : 'side'
      highlightedId = initialHighlight(firstHighlight)
      // A list over the trigger with no item chosen starts on its first item, as Base UI's does.
      if (highlightedId === null && placement === 'item' && state.highlightOnHover) {
        highlightedId = initialHighlight('first')
      }
      pendingReveal = placement === 'side'
      let trigger = state.trigger
      let labels = trigger && 'labels' in trigger ? [...((trigger as HTMLButtonElement).labels ?? [])] : []
      listLabelledBy = labels.length > 0 ? labels.map((label) => ensureId(label)).join(' ') : undefined
    }
    if (!open) {
      highlightedId = null
      openedBy = 'none'
    } else if (highlightedId && !records().some((record) => record.id === highlightedId && !record.disabled)) {
      // The highlighted item went away or turned off.
      highlightedId = initialHighlight('selected')
    }
    let closed = wasOpen && !open
    wasOpen = open

    if (!onServer) {
      handle.queueTask(() => {
        // A tap outside leaves focus on the trigger, so no focus returns to it.
        if (closed) markPointerFocus()
        // Until the select runs, the native select keeps what the server and the user gave it.
        if (!started) return running ? start() : undefined
        syncNative()
        syncForm()
        announce()
        if (settleValidity()) update()
      })
    }

    return handle.props.children
  }
}

/**
 * Renders the list at the end of the page once the script runs, or of the
 * dialog, popover or form around the trigger, as Base UI's portal does. On
 * the server and until the script runs, the list renders in place, closed.
 */
function SelectPortal(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { popup } = getSelect(handle, 'select.Portal')
    return (
      <PopupPortal target={popup.portal} surface={() => popup.surface}>
        {handle.props.children}
      </PopupPortal>
    )
  }
}

/** Scrolls the list so the item shows, clear of the scroll buttons, without scrolling the page. */
function reveal(list: HTMLElement, item: HTMLElement) {
  let listRect = list.getBoundingClientRect()
  let itemRect = item.getBoundingClientRect()
  let margin = parseFloat(getComputedStyle(list.ownerDocument.documentElement).fontSize) * 1.5
  let top = itemRect.top - listRect.top + list.scrollTop
  let bottom = top + itemRect.height
  let max = list.scrollHeight - list.clientHeight
  if (top - margin < list.scrollTop) list.scrollTop = Math.max(0, top - margin)
  else if (bottom + margin > list.scrollTop + list.clientHeight) {
    list.scrollTop = Math.min(max, bottom + margin - list.clientHeight)
  }
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const textSm = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }

const triggerRule = css(
  mergeStyles(
    {
      ...textSm,
      position: 'relative',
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
      '&:where([data-size="sm"])': {
        minHeight: space(7),
        paddingBlock: space(0.5),
        borderRadius: keptRadius('md', 'min(var(--radius-md), 10px)'),
      },
      '&[data-placeholder]': { color: 'var(--muted-foreground)' },
      // A tap leaves no hover behind.
      '@media (hover: hover)': {
        '&:hover': {
          backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 50%, transparent))',
          // The stronger --input at 50% would drop the dark placeholder below 4.5:1; 40% keeps it.
          ...moreContrast({
            backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 40%, transparent))',
          }),
        },
      },
      '&:focus-visible': { borderColor: 'var(--ring)' },
      '&[data-pointer-focus]': { outline: 'none', borderColor: 'var(--input)' },
      // While an option is highlighted, it shows where the keys are, as in shadcn, whose focus moves to it.
      // Forced colors, and readers who ask for more contrast, keep the ring too.
      '@media not ((prefers-contrast: more) or (forced-colors: active))': {
        '&[aria-activedescendant]': { outline: 'none' },
        // Remix writes this block after invalidState, so an invalid border is left out here to stay red.
        '&[aria-activedescendant]:where(:not([aria-invalid="true"]))': { borderColor: 'var(--input)' },
      },
      '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
      // Until the select runs, the native select is the control.
      '&[data-pending]': { display: 'none !important' },
      '& svg': { flexShrink: 0, width: '1rem', height: '1rem', pointerEvents: 'none' },
    },
    indicator('chevron', { color: 'var(--muted-foreground)', place: { inlineEnd: space(2) } }),
    transition('color', 'background-color', 'border-color', 'box-shadow'),
    invalidState,
    fieldItem,
    buttonGroupItem,
  ),
)

export interface SelectTriggerOptions {
  /** The height: 2rem by default, or 1.75rem. */
  size?: SelectSize
}

export function pick(props: Record<string, unknown>, names: readonly string[]) {
  let picked: Record<string, unknown> = {}
  for (let name of names) if (props[name] !== undefined) picked[name] = props[name]
  return picked
}

const triggerMixin = createMixin<HTMLButtonElement, [options: SelectTriggerOptions]>((handle) => {
  // Whether a mouse press on the trigger already opened or closed the list, so its click doesn't again.
  let pressed = false
  let labelClick = false
  let touch = false
  let ownDisabled = false
  let signal = handle.signal

  let current = () => getSelect(handle, 'select.trigger()')

  function onPointerDown(event: PointerEvent) {
    let state = current()
    let trigger = event.currentTarget as HTMLButtonElement
    touch = event.pointerType === 'touch'
    if (!state.running || trigger.disabled || event.button !== 0 || touch) return
    pressed = true
    // Safari doesn't focus a button it presses. Focus from script draws the keyboard's ring, so the mark hides it.
    trigger.focus({ preventScroll: true, focusVisible: true })
    trigger.setAttribute('data-pointer-focus', '')
    // Keeps the press from selecting text.
    event.preventDefault()
    let wasOpen = state.open
    state.setOpen(!wasOpen, 'trigger-press', event, { by: 'mouse', highlight: 'selected-only' })
    if (wasOpen) return

    // Pressing on the trigger, moving to an item and letting go chooses it, and so does letting go of a press held
    // 300ms on the list. The hold counts by the events' own time stamps, since a busy page handles a release late,
    // and only from the first frame that can show the list, since a page busy opening it also makes the release late.
    let start = { time: event.timeStamp, x: event.clientX, y: event.clientY }
    let view = trigger.ownerDocument.defaultView ?? window
    let shownAt = Number.POSITIVE_INFINITY
    let frame = view.requestAnimationFrame(() => (shownAt = view.performance.now()))
    trigger.ownerDocument.addEventListener(
      'pointerup',
      (up) => {
        view.cancelAnimationFrame(frame)
        setTimeout(() => (pressed = false))
        let target = up.target instanceof Element ? up.target.closest<HTMLElement>('[data-slot="select-item"]') : null
        let moved = Math.hypot(up.clientX - start.x, up.clientY - start.y) > 4
        let held = up.timeStamp - Math.max(start.time, shownAt) >= 300
        let list = state.popup.surface
        if (!target || !list?.contains(target) || (!moved && !held)) return
        let record = state.recordOf(target)
        if (record) state.choose(record, up)
      },
      { once: true, capture: true },
    )
  }

  function onClick(event: MouseEvent) {
    let state = current()
    let trigger = event.currentTarget as HTMLButtonElement
    if (pressed) {
      pressed = false
      return
    }
    // A click on a label focuses the select without opening it, as on a native select.
    if (labelClick) {
      labelClick = false
      trigger.focus()
      return
    }
    if (event.defaultPrevented || !state.running || trigger.disabled) return
    // As in Base UI, a tap with nothing chosen highlights no item.
    state.setOpen(!state.open, 'trigger-press', event, touch ? { by: 'touch', highlight: 'selected-only' } : {})
    touch = false
  }

  // Whether a typed query is still collecting on the open list, so a space belongs to it.
  let typing = false
  let typingTimer: ReturnType<typeof setTimeout> | undefined
  signal.addEventListener('abort', () => clearTimeout(typingTimer))

  function onTyped(event: KeyboardEvent) {
    if (event.key.length !== 1 || event.key === ' ' || event.ctrlKey || event.metaKey || event.altKey) return
    typing = true
    clearTimeout(typingTimer)
    typingTimer = setTimeout(() => (typing = false), 500)
  }

  function onKeyDown(event: KeyboardEvent) {
    let state = current()
    ;(event.currentTarget as HTMLElement).removeAttribute('data-pointer-focus')
    state.closedByPointer = false
    if (event.defaultPrevented || !state.running || event.ctrlKey || event.metaKey || event.isComposing) return
    let { key } = event
    let space = key === ' '

    if (!state.open) {
      let highlight: FirstHighlight | undefined =
        key === 'Home' ? 'first' : key === 'End' ? 'last' : key === 'ArrowUp' ? 'selected' : undefined
      if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Enter' || key === 'Home' || key === 'End' || space) {
        // A space continues a typed query instead.
        if (space && state.typeOnTrigger(event)) {
          event.preventDefault()
          return
        }
        event.preventDefault()
        if (event.altKey && key === 'ArrowUp') return
        state.setOpen(true, 'trigger-press', event, { by: 'keyboard', highlight: highlight ?? 'selected' })
        return
      }
      if (!event.altKey && state.typeOnTrigger(event)) event.preventDefault()
      return
    }

    let highlighted = state.records().find((record) => record.id === state.highlightedId)
    if ((event.altKey && key === 'ArrowUp') || key === 'Enter' || (space && !typing)) {
      event.preventDefault()
      if (highlighted) state.choose(highlighted, event)
      else if (!state.multiple) state.setOpen(false, 'list-navigation', event)
      return
    }
    // Tab closes the list without choosing, and moves on.
    if (key !== 'Tab') return
    if (!state.modal) return state.setOpen(false, 'focus-out', event)
    // The open list keeps the page inert, so the browser has nowhere to move focus: the select
    // moves it to the next stop, or the one before with Shift, once the page is back.
    event.preventDefault()
    let trigger = event.currentTarget as HTMLElement
    state.setOpen(false, 'focus-out', event)
    setTimeout(() => {
      if (current().open || trigger.ownerDocument.activeElement !== trigger) return
      let stops = getTabbableElements(trigger.closest('dialog:modal') ?? trigger.ownerDocument.body)
      let index = stops.indexOf(trigger)
      if (index !== -1) stops[index + (event.shiftKey ? -1 : 1)]?.focus()
    })
  }

  function onFocusOut(event: FocusEvent) {
    let state = current()
    let trigger = event.currentTarget as HTMLElement
    // A window that loses focus keeps the trigger as its focused element.
    if (trigger.ownerDocument.activeElement !== trigger) trigger.removeAttribute('data-pointer-focus')
    let next = event.relatedTarget
    if (!state.open || !(next instanceof Node)) return
    if (state.trigger?.contains(next) || state.popup.surface?.contains(next)) return
    let document = next.ownerDocument
    if (!document) return
    // Once the browser has moved focus.
    document.defaultView?.setTimeout(() => {
      let active = document.activeElement
      if (active && active !== current().trigger && current().open) current().setOpen(false, 'focus-out', event)
    })
  }

  return (options, props) => {
    let state = current()
    let { size = 'default' } = options
    let control = pick(props as Record<string, unknown>, controlPropNames) as ControlProps
    state.control = control
    state.size = size
    ownDisabled = Boolean(props.disabled)
    let disabled = state.disabled || ownDisabled
    let open = state.open
    let running = state.running
    let placeholder = state.values.length === 0
    let invalid = control['aria-invalid'] ?? (state.invalid ? 'true' : undefined)
    // Until it runs, the native select carries the trigger's id and names, so a label's for names the control that shows.
    let names: Record<string, unknown> = running
      ? ariaStates({ ...control, 'aria-invalid': invalid })
      : Object.fromEntries(controlPropNames.map((name) => [name, undefined]))

    return (
      <handle.element
        type="button"
        role="combobox"
        {...names}
        id={running ? (control.id ?? state.ids.trigger) : state.ids.trigger}
        aria-haspopup="listbox"
        aria-expanded={open ? 'true' : 'false'}
        aria-controls={state.popup.surfaceId}
        aria-activedescendant={open ? (state.highlightedId ?? undefined) : undefined}
        aria-required={state.required ? 'true' : undefined}
        aria-readonly={state.readOnly ? 'true' : undefined}
        disabled={disabled}
        data-size={size}
        data-pending={running ? undefined : ''}
        data-popup-open={open ? '' : undefined}
        data-placeholder={placeholder ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        data-required={state.required ? '' : undefined}
        data-readonly={state.readOnly ? '' : undefined}
        mix={[
          attrs({ 'data-slot': 'select-trigger' }),
          registerPart(state.popup.triggers, true),
          ref((node, signal) => {
            current().attachTrigger(node, signal)
            // A label of the trigger forwards its click; that click focuses the select without opening it.
            node.ownerDocument.addEventListener(
              'click',
              (event) => {
                let label = event.target instanceof Element ? event.target.closest('label') : null
                if (label && label.control === node && !node.contains(event.target as Node)) labelClick = true
              },
              { capture: true, signal },
            )
          }),
          on<HTMLButtonElement, 'pointerdown'>('pointerdown', onPointerDown),
          on<HTMLButtonElement, 'click'>('click', onClick),
          on<HTMLButtonElement, 'keydown'>('keydown', onTyped),
          on<HTMLButtonElement, 'keydown'>('keydown', onKeyDown),
          activeDescendant({
            items: () => current().navigable(),
            orientation: 'vertical',
            loop: false,
            homeAndEnd: true,
            highlight: (item) => {
              let record = current().recordOf(item)
              if (record) current().highlight(record, { reveal: true })
            },
          }),
          on<HTMLButtonElement, 'focusout'>('focusout', onFocusOut),
        ]}
      />
    )
  }
})

/**
 * Makes your native button the select's trigger: a select-only combobox that
 * shows the chosen value and opens the list, with shadcn's look and its
 * chevron. Put select.value() inside it. Its id and ARIA props, such as
 * aria-describedby, go to the native select until the select runs, so a
 * label's `for` names whichever control shows.
 */
function trigger(options: SelectTriggerOptions = {}): MixInput<HTMLButtonElement> {
  return [triggerRule, triggerMixin(options)]
}

const valueRule = css({
  display: 'flex',
  flex: '1 1 auto',
  alignItems: 'center',
  gap: space(1.5),
  minWidth: 0,
  // shadcn keeps the value on one line and cuts it off. Here it wraps once the trigger has no more
  // room, so a narrow screen with large text shows all of it.
  overflowWrap: 'break-word',
  textAlign: 'start',
})

export interface SelectValueOptions {
  /** What shows while nothing is chosen. An item without a value gives one too. */
  placeholder?: string
  /**
   * The text to show in place of the chosen item's content, from the value:
   * `string | null`, or `string[]` in a multiple select.
   */
  format?: (value: any) => string
}

// Marks the nodes select.value() wrote, so it never replaces content you render yourself.
const written = new WeakSet<Node>()

/** Copies the item's content for the trigger, without ids, which must stay unique. */
function copyContent(element: HTMLElement): Node[] {
  return [...element.childNodes].map((node) => {
    let copy = node.cloneNode(true)
    if (copy instanceof Element) {
      copy.removeAttribute('id')
      for (let inner of copy.querySelectorAll('[id]')) inner.removeAttribute('id')
    }
    return copy
  })
}

/** What select.value() shows: the chosen items' content, the formatted value or the placeholder. */
function valueNodes(state: SelectState, options: SelectValueOptions, document: Document): Node[] {
  let values = state.values
  let [first] = values
  if (options.format) return [document.createTextNode(options.format(state.multiple ? [...values] : (first ?? null)))]
  let records = state.records()
  let contentOf = (wanted: string) => {
    let element = records.find((record) => record.value === wanted)?.element
    return element ? copyContent(element) : [document.createTextNode(state.textFor(wanted))]
  }
  if (first === undefined) {
    if (options.placeholder !== undefined) return [document.createTextNode(options.placeholder)]
    let empty = records.find((record) => record.value === '')?.element
    return empty ? copyContent(empty) : []
  }
  if (!state.multiple) return contentOf(first)
  return values.flatMap((entry, index) =>
    index === 0 ? contentOf(entry) : [document.createTextNode(', '), ...contentOf(entry)],
  )
}

/** Puts the value's content in the host, unless you render your own. */
function showValue(host: HTMLElement, state: SelectState, options: SelectValueOptions) {
  let nodes = [...host.childNodes]
  // Content you render takes the place of what it wrote.
  if (nodes.some((node) => !written.has(node))) {
    for (let node of nodes) if (written.has(node)) node.remove()
    return
  }
  let next = valueNodes(state, options, host.ownerDocument)
  let wrapper = host.ownerDocument.createElement('span')
  wrapper.append(...next.map((node) => node.cloneNode(true)))
  let probe = host.ownerDocument.createElement('span')
  probe.append(...nodes.map((node) => node.cloneNode(true)))
  if (wrapper.innerHTML === probe.innerHTML) return
  for (let node of nodes) node.remove()
  for (let node of next) written.add(node)
  host.append(...next)
}

const valueMixin = createMixin<HTMLElement, [options: SelectValueOptions]>((handle) => (options) => {
  let state = getSelect(handle, 'select.value()')
  if (options.placeholder !== undefined) state.placeholder = options.placeholder
  let empty = state.values.length === 0
  handle.queueTask((node) => showValue(node, getSelect(handle, 'select.value()'), options))

  return <handle.element data-placeholder={empty ? '' : undefined} mix={attrs({ 'data-slot': 'select-value' })} />
})

/**
 * Makes your span, inside the trigger, show the chosen item's content, or
 * the placeholder while nothing is chosen. Leave it empty: it fills itself
 * once the select runs. Render your own content in it instead, or give
 * `format`, to show something else.
 */
function value(options: SelectValueOptions = {}): MixInput<HTMLElement> {
  return [valueRule, valueMixin(options)]
}

// Runs its mixins after those that the mixins before it add, such as popupSurface()'s top layer, which
// shows the popover. A mixin's returned mixins run after every mixin of its host's list.
export const afterNested = createMixin<HTMLElement, [inner: MixInput<HTMLElement>]>((handle) => (inner) => (
  <handle.element mix={inner} />
))

// Runs a task after the mixins before it, such as once the popover shows and is placed.
export const afterMixins = createMixin<HTMLElement, [task: () => void]>(
  (handle) => (task) => {
    handle.queueTask(task)
    return handle.element
  },
  { ssr: false },
)

interface Rect {
  x: number
  y: number
  width: number
  height: number
}

interface ItemAlignment {
  viewport: Rect
  padding: number
  trigger: Rect
  /** Where the value's text starts: its left edge, or its right edge in right-to-left text. */
  valueStart: number
  dir: 'ltr' | 'rtl'
  /** The list's size at full height. */
  width: number
  height: number
  /** The space between the list's edges and the scrolling items. */
  chromeTop: number
  chromeBottom: number
  contentHeight: number
  /** The item's place among the items. */
  itemTop: number
  itemHeight: number
  /** How far the item's text starts from the list's starting edge. */
  textOffset: number
  /** The list never gets shorter than this, or its full height. */
  minHeight: number
}

/** Keeps lining up an item clear of the viewport's top and bottom edges. */
const edgeClearance = 20

/**
 * Places the list over the trigger so the item's text sits where the value's
 * text is, as Base UI's alignItemWithTrigger does. The list gets shorter and
 * scrolls to keep the item there near an edge of the viewport. Returns `null`
 * when the trigger is too close to an edge, or the list would get too short.
 */
function computeItemAlignment(input: ItemAlignment) {
  let { viewport, padding, trigger, chromeTop, chromeBottom, contentHeight, itemTop, itemHeight } = input
  if (
    trigger.y < viewport.y + edgeClearance ||
    trigger.y + trigger.height > viewport.y + viewport.height - edgeClearance
  ) {
    return null
  }
  let top = viewport.y + padding
  let bottom = viewport.y + viewport.height - padding
  let center = trigger.y + trigger.height / 2
  let y = center - (chromeTop + itemTop + itemHeight / 2)
  let scrollTop = 0
  if (y < top) {
    scrollTop = top - y
    y = top
  }
  let height = Math.min(input.height - scrollTop, bottom - y)
  if (center + itemHeight / 2 > y + height - chromeBottom) return null
  if (height < Math.min(input.height, input.minHeight)) return null
  scrollTop = Math.min(scrollTop, Math.max(0, contentHeight - (height - chromeTop - chromeBottom)))

  // As wide as needed to cover the trigger, from where the item's text lines up.
  let x: number
  let width: number
  if (input.dir === 'rtl') {
    let right = input.valueStart + input.textOffset
    width = Math.max(input.width, right - trigger.x)
    x = right - width
  } else {
    x = input.valueStart - input.textOffset
    width = Math.max(input.width, trigger.x + trigger.width - x)
  }
  x = Math.max(viewport.x + padding, Math.min(x, viewport.x + viewport.width - padding - width))
  return { x, y, width, height, scrollTop }
}

interface ItemAlignedOptions {
  open: boolean
  trigger: () => HTMLElement | null
  item: () => HTMLElement | null
  collisionPadding: number
  onFallback: () => void
}

function getViewport(document: Document): Rect {
  let visual = document.defaultView?.visualViewport
  if (visual) return { x: visual.offsetLeft, y: visual.offsetTop, width: visual.width, height: visual.height }
  let root = document.documentElement
  return { x: 0, y: 0, width: root.clientWidth, height: root.clientHeight }
}

/** Lines the list up with the trigger until the cleanup it returns runs, or returns `null` when it can't. */
function alignWithTrigger(popup: HTMLElement, options: ItemAlignedOptions): (() => void) | null {
  let trigger = options.trigger()
  if (!trigger) return null
  let document = popup.ownerDocument
  let view = document.defaultView!
  let saved = new Map<string, string>()
  let savedSide = popup.getAttribute('data-side')
  let set = (property: string, value: string) => {
    if (!saved.has(property)) saved.set(property, popup.style.getPropertyValue(property))
    popup.style.setProperty(property, value)
  }
  let restore = () => {
    for (let [property, value] of saved) {
      if (value) popup.style.setProperty(property, value)
      else popup.style.removeProperty(property)
    }
    saved.clear()
    if (savedSide === null) popup.removeAttribute('data-side')
    else popup.setAttribute('data-side', savedSide)
  }

  function place() {
    let item = options.item()
    if (!trigger || !item) return false
    let triggerRect = trigger.getBoundingClientRect()
    // Measure at full height in a neutral place.
    for (let [property, value] of [
      ['position', 'fixed'],
      ['inset', 'auto'],
      ['top', '0px'],
      ['left', '0px'],
      ['margin', '0px'],
      ['max-height', 'none'],
      ['--anchor-width', `${triggerRect.width}px`],
    ] as const) {
      set(property, value)
    }
    popup.scrollTop = 0
    let style = getComputedStyle(popup)
    let dir: 'ltr' | 'rtl' = style.direction === 'rtl' ? 'rtl' : 'ltr'
    let popupRect = popup.getBoundingClientRect()
    let itemRect = item.getBoundingClientRect()
    // The item's text starts after its own padding.
    let itemPadding = parseFloat(getComputedStyle(item).paddingInlineStart) || 0
    let value = trigger.querySelector('[data-slot="select-value"]') ?? trigger
    let valueRect = value.getBoundingClientRect()
    let viewport = getViewport(document)
    let minHeight = parseFloat(style.minHeight) || 100
    let borderTop = parseFloat(style.borderTopWidth) || 0
    let borderBottom = parseFloat(style.borderBottomWidth) || 0

    let result = computeItemAlignment({
      viewport,
      padding: options.collisionPadding,
      trigger: { x: triggerRect.x, y: triggerRect.y, width: triggerRect.width, height: triggerRect.height },
      valueStart: dir === 'rtl' ? valueRect.right : valueRect.left,
      dir,
      width: popupRect.width,
      height: popupRect.height,
      chromeTop: borderTop,
      chromeBottom: borderBottom,
      contentHeight: popup.scrollHeight,
      itemTop: itemRect.top - popupRect.top - borderTop,
      itemHeight: itemRect.height,
      textOffset: (dir === 'rtl' ? popupRect.right - itemRect.right : itemRect.left - popupRect.left) + itemPadding,
      minHeight,
    })
    if (!result) return false
    set('top', `${result.y}px`)
    set('left', `${result.x}px`)
    set('max-height', `${result.height}px`)
    set('--anchor-width', `${result.width}px`)
    set('--available-height', `${result.height}px`)
    set('--available-width', `${viewport.width - 2 * options.collisionPadding}px`)
    popup.setAttribute('data-side', 'none')
    popup.scrollTop = result.scrollTop
    return true
  }

  if (!place()) {
    restore()
    return null
  }

  let controller = new AbortController()
  let last = trigger.getBoundingClientRect()
  let frame = 0
  // The page scrolled: the list moves with the trigger and keeps its own scroll.
  function follow(event: Event) {
    if (event.target instanceof Node && popup.contains(event.target)) return
    if (frame) return
    frame = view.requestAnimationFrame(() => {
      frame = 0
      if (!trigger) return
      let next = trigger.getBoundingClientRect()
      set('top', `${parseFloat(popup.style.top) + next.top - last.top}px`)
      set('left', `${parseFloat(popup.style.left) + next.left - last.left}px`)
      last = next
    })
  }
  function resize() {
    if (!place()) {
      cleanup()
      options.onFallback()
    } else last = trigger!.getBoundingClientRect()
  }
  function cleanup() {
    if (controller.signal.aborted) return
    controller.abort()
    view.cancelAnimationFrame(frame)
    restore()
  }
  let listen = { passive: true, signal: controller.signal }
  document.addEventListener('scroll', follow, { ...listen, capture: true })
  view.addEventListener('resize', resize, listen)
  view.visualViewport?.addEventListener('resize', resize, listen)
  return cleanup
}

// Lines the list up with the trigger while `open`, or asks for the fallback.
const itemAligned = createMixin<HTMLElement, [options: ItemAlignedOptions]>(
  (handle) => {
    let host: HTMLElement | null = null
    let options: ItemAlignedOptions
    let stop: (() => void) | null = null

    function sync() {
      let active = host !== null && options.open
      if (!active && stop) {
        stop()
        stop = null
      }
      if (active && !stop) {
        stop = alignWithTrigger(host!, options)
        if (!stop) options.onFallback()
      }
    }

    handle.addEventListener('insert', (event) => {
      host = event.node
    })
    handle.addEventListener('remove', () => {
      host = null
      sync()
    })

    return (next) => {
      options = next
      handle.queueTask(sync)
      return handle.element
    }
  },
  { ssr: false },
)

const contentRule = css(
  mergeStyles(
    {
      ...textSm,
      boxSizing: 'border-box',
      position: 'fixed',
      width: 'max-content',
      minWidth: 'max(var(--anchor-width, 0px), 9rem)',
      maxWidth: 'var(--available-width, calc(100% - 10px))',
      maxHeight: 'var(--available-height, calc(100% - 10px))',
      margin: 0,
      padding: 0,
      overflowX: 'hidden',
      overflowY: 'auto',
      overscrollBehavior: 'contain',
      scrollbarWidth: 'thin',
      outline: 'none',
      // A border, not shadcn's ring, so forced colors keep the edge. Not every engine recolors it, so it's set there.
      border: '1px solid color-mix(in oklab, var(--foreground) 10%, transparent)',
      '@media (forced-colors: active)': { borderColor: 'CanvasText' },
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: 'var(--popover)',
      color: 'var(--popover-foreground)',
      boxShadow: 'var(--shadow-md)',
      // Only while open: the browser hides a closed popover with display: none, which any display here would beat.
      '&:popover-open': { display: 'block' },
    },
    // It moves in and out beside the trigger. Lined up with the trigger, it shows at once, as in shadcn.
    popupMotion(),
    { '&[data-align-trigger="true"]': { transitionProperty: 'none', animationName: 'none' } },
  ),
)

export interface CollisionAvoidance {
  /** `'flip'` moves to the opposite side when the preferred one overflows (the default); `'none'` keeps it. */
  side?: 'flip' | 'none'
  /** `'shift'` slides along the edge to stay in view (the default); `'none'` keeps the alignment. */
  align?: 'shift' | 'none'
}

export interface SelectContentOptions {
  /** The side of the trigger to show on, when the list isn't lined up with it (defaults to `'bottom'`). */
  side?: Side
  /** The gap to the trigger, in pixels (defaults to `4`). */
  sideOffset?: number
  /** How to align along that side (defaults to `'center'`). */
  align?: Align
  /** Shift away from the aligned edge, in pixels (defaults to `0`). */
  alignOffset?: number
  /**
   * Whether the list opens over the trigger with the chosen item's text where
   * the value is (defaults to `true`). It opens beside the trigger instead
   * when a touch opens it, or when the viewport has too little room.
   */
  alignItemWithTrigger?: boolean
  /** Space to keep from the edges of the viewport, in pixels (defaults to `5`). */
  collisionPadding?: number
  /** How to stay in view beside the trigger: flip to the other side, shift along the edge, or neither. */
  collisionAvoidance?: CollisionAvoidance
}

const contentMixin = createMixin<HTMLElement, [options: SelectContentOptions]>((handle) => (options, props) => {
  let state = getSelect(handle, 'select.content()')
  state.renderingGroup = null
  let {
    side = 'bottom',
    sideOffset = 4,
    align = 'center',
    alignOffset = 0,
    alignItemWithTrigger = true,
    collisionPadding = 5,
    collisionAvoidance = {},
  } = options
  state.alignItemWithTrigger = alignItemWithTrigger
  let open = state.open
  let control = state.control
  let own = props as Record<string, unknown>
  let named: Record<string, string | undefined> =
    own['aria-labelledby'] !== undefined || own['aria-label'] !== undefined
      ? {}
      : control['aria-labelledby'] !== undefined
        ? { 'aria-labelledby': control['aria-labelledby'] as string }
        : control['aria-label'] !== undefined
          ? { 'aria-label': control['aria-label'] as string }
          : { 'aria-labelledby': state.listLabelledBy }
  let beside = open && state.placement === 'side'

  return (
    <handle.element
      role="listbox"
      {...named}
      aria-multiselectable={state.multiple ? 'true' : undefined}
      data-align-trigger={String(alignItemWithTrigger)}
      mix={[
        attrs({ 'data-slot': 'select-content' }),
        popupSurface(state.popup, {
          native: 'manual',
          // Focus stays on the trigger.
          focus: false,
          modal: state.modal,
          anchor: beside ? undefined : false,
          side,
          sideOffset,
          align,
          alignOffset,
          collisionPadding,
          flip: collisionAvoidance.side !== 'none',
          shift: collisionAvoidance.align !== 'none',
        }),
        afterNested(
          itemAligned({
            open: open && state.placement === 'item',
            trigger: () => state.trigger,
            item: () => state.alignItem(),
            collisionPadding,
            onFallback: () => state.fallBack(),
          }),
        ),
        // A press in the list keeps focus on the trigger.
        on('mousedown', (event) => event.preventDefault()),
        on('scroll', () => getSelect(handle, 'select.content()').updateArrows()),
        onSelectOpenChange((event) => {
          if (event.target !== event.currentTarget || event.open || event.reason !== 'outside-press') return
          // Once every listener heard it: a press outside may have left focus nowhere; it belongs on the trigger.
          setTimeout(() => {
            if (!event.defaultPrevented) getSelect(handle, 'select.content()').keepFocus()
          })
        }),
        afterNested(
          afterMixins(() => {
            let current = getSelect(handle, 'select.content()')
            if (!current.open) return
            current.revealHighlighted()
            current.updateArrows()
          }),
        ),
      ]}
    />
  )
})

/**
 * Makes your element the select's list: a listbox in a native popover in the
 * top layer, which scrolls, placed over the trigger or beside it. It stays in
 * the document while closed, hidden. Put the items and groups inside it, and
 * wrap it in select.Portal to render it at the end of the page.
 */
function content(options: SelectContentOptions = {}): MixInput<HTMLElement> {
  return [contentRule, contentMixin(options)]
}

const groupRule = css({ padding: space(1), scrollMarginBlock: space(1) })

export interface SelectGroupOptions {
  /** Turns off every item in the group, as a disabled optgroup does. */
  disabled?: boolean
  /**
   * The group's name in the native select, for a group inside a component
   * of yours, whose select.label() the Context can't read on the server.
   */
  label?: string
}

const groupMixin = createMixin<HTMLElement, [options: SelectGroupOptions]>((handle) => {
  let labelId: string | undefined
  // One record while the group's name and state stay, so its items' registered entries stay equal across renders.
  let record: GroupRecord = { key: {}, label: '', disabled: false }

  return (options) => {
    let disabled = Boolean(options.disabled)
    let label = options.label ?? ''
    if (record.label !== label || record.disabled !== disabled) record = { key: record.key, label, disabled }
    getSelect(handle, 'select.group()').renderingGroup = record
    handle.queueTask((node) => {
      let label = [...node.children].find((child) => child.getAttribute('data-slot') === 'select-label')
      let next = label ? ensureId(label, getSelect(handle, 'select.group()').ids.prefix) : undefined
      if (next === labelId) return
      labelId = next
      if (next) node.setAttribute('aria-labelledby', next)
      else node.removeAttribute('aria-labelledby')
    })

    return (
      <handle.element
        role="group"
        aria-labelledby={labelId}
        aria-disabled={disabled ? 'true' : undefined}
        data-disabled={disabled ? '' : undefined}
        mix={attrs({ 'data-slot': 'select-group' })}
      />
    )
  }
})

/** Makes your element a group of items that its select.label() names. In the native select, a labelled group is an optgroup. */
function group(options: SelectGroupOptions = {}): MixInput<HTMLElement> {
  return [groupRule, groupMixin(options)]
}

const labelRule = css({
  paddingInline: space(1.5),
  paddingBlock: space(1),
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
  color: 'var(--muted-foreground)',
})

const labelMixin = createMixin<HTMLElement>((handle) => {
  let grouped: boolean | undefined
  // The text the native select's optgroup last took, so a changed or removed label reaches it.
  let text: string | undefined
  let owner: SelectState | undefined
  handle.addEventListener('remove', () => {
    if (text !== undefined && owner?.running) owner.refresh()
  })

  return () => {
    owner = getSelect(handle, 'select.label()')
    handle.queueTask((node) => {
      let next = collapse(node.textContent ?? '')
      if (text !== undefined && text !== next) owner?.refresh()
      text = next
      let inside = node.parentElement?.getAttribute('data-slot') === 'select-group'
      if (inside === grouped) return
      grouped = inside
      if (inside) node.removeAttribute('aria-hidden')
      else node.setAttribute('aria-hidden', 'true')
    })
    return (
      <handle.element
        aria-hidden={grouped === false ? 'true' : undefined}
        mix={attrs({ 'data-slot': 'select-label' })}
      />
    )
  }
})

/** Makes your element name the group it sits in, and its optgroup in the native select. Outside a group, assistive technology skips it. */
function label(): MixInput<HTMLElement> {
  return [labelRule, labelMixin()]
}

export const itemRule = css(
  mergeStyles(
    {
      ...textSm,
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      // Between an icon and its text, as Nova's item text has it. Nova's own 6px reaches only the check, which
      // sits outside the row.
      gap: space(2),
      boxSizing: 'border-box',
      width: '100%',
      minWidth: 0,
      paddingBlock: space(1),
      paddingInlineStart: space(1.5),
      paddingInlineEnd: space(8),
      borderRadius: keptRadius('sm', 'var(--radius-md)'),
      cursor: 'default',
      userSelect: 'none',
      outline: 'none',
      overflowWrap: 'break-word',
      '& svg': { flexShrink: 0, width: '1rem', height: '1rem', pointerEvents: 'none' },
      '&[data-highlighted]': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
      '&[data-disabled]': { pointerEvents: 'none', opacity: 0.5 },
      // Forced colors drop the background, so an outline marks the highlighted item.
      '@media (forced-colors: active)': {
        '&[data-highlighted]': { outline: '2px solid Highlight', outlineOffset: '-2px' },
      },
    },
    indicator('check', { when: '&[aria-selected="true"]', size: '1rem', place: { inlineEnd: space(2) } }),
  ),
)

export interface SelectItemOptions {
  /** The value the item stands for, or `null` for the item that clears the choice and shows as the placeholder. */
  value: string | null
  /**
   * The item's text for typing, the native option and assistive technology,
   * when its content isn't plain text the select can read, such as a
   * component of yours.
   */
  label?: string
  /** Keeps the item from being chosen. It still shows. */
  disabled?: boolean
}

const itemMixin = createMixin<HTMLElement, [options: SelectItemOptions]>((handle) => {
  let element: HTMLElement | null = null
  let ownId: string | undefined
  // The content the Context last read, so a change in a render of the item's own owner reaches it.
  let content: string | undefined
  handle.addEventListener('insert', (event) => {
    element = event.node
  })
  handle.addEventListener('remove', () => {
    element = null
  })

  function onPointerMove(event: PointerEvent) {
    let state = getSelect(handle, 'select.item()')
    let record = state.recordOf(event.currentTarget as HTMLElement)
    if (event.pointerType === 'touch' || !state.highlightOnHover || !record || record.disabled) return
    if (state.highlightedId !== record.id) state.highlight(record)
  }

  // As in Base UI, an item the pointer leaves loses its highlight, so a later Enter doesn't choose it. A highlight
  // the keys moved on stays, and the next item the pointer enters takes its own.
  function onPointerLeave(event: PointerEvent) {
    let state = getSelect(handle, 'select.item()')
    let record = state.recordOf(event.currentTarget as HTMLElement)
    if (event.pointerType === 'touch' || !state.highlightOnHover || !state.open || !record) return
    if (state.highlightedId !== record.id) return
    let next =
      event.relatedTarget instanceof Element ? event.relatedTarget.closest<HTMLElement>('[role="option"]') : null
    let entered = next && state.recordOf(next)
    if (!entered || entered.disabled) state.highlight(null)
  }

  return (options, props) => {
    let state = getSelect(handle, 'select.item()')
    let itemValue = options.value ?? ''
    let entry: ItemEntry = {
      value: itemValue,
      label: options.label,
      disabled: Boolean(options.disabled),
      group: state.renderingGroup,
    }
    state.rendered(entry)
    let id = typeof props.id === 'string' && props.id !== '' ? props.id : (ownId ??= state.nextId('option'))
    let off =
      entry.disabled ||
      Boolean(
        element
          ? state.recordOf(element)?.disabled
          : (state.scannedRecord(itemValue)?.disabled ?? entry.group?.disabled),
      )
    let selected = state.isSelected(itemValue)
    let highlighted = state.highlightedId === id
    if (!onServer) {
      handle.queueTask((node) => {
        let next = node.innerHTML
        if (content !== undefined && content !== next) getSelect(handle, 'select.item()').refresh()
        content = next
      })
    }

    return (
      <handle.element
        role="option"
        id={id}
        aria-selected={selected ? 'true' : 'false'}
        aria-disabled={off ? 'true' : undefined}
        data-label={options.label}
        data-selected={selected ? '' : undefined}
        data-highlighted={highlighted ? '' : undefined}
        data-disabled={off ? '' : undefined}
        mix={[
          attrs({ 'data-slot': 'select-item' }),
          registerPart(state.items, entry),
          on<HTMLElement, 'pointermove'>('pointermove', onPointerMove),
          on<HTMLElement, 'pointerleave'>('pointerleave', onPointerLeave),
          on('click', (event) => {
            if (event.defaultPrevented) return
            let current = getSelect(handle, 'select.item()')
            let record = current.recordOf(event.currentTarget as HTMLElement)
            if (record) current.choose(record, event)
          }),
        ]}
      />
    )
  }
})

/** Makes your element an option of the list, with a check while it's chosen. Its content is its text. */
function item(options: SelectItemOptions): MixInput<HTMLElement> {
  return [itemRule, itemMixin(options)]
}

const separatorRule = css({
  height: 0,
  marginBlock: space(1),
  // Also inside a group, it reaches the list's edges.
  marginInline: space(-1),
  borderBlockStart: '1px solid var(--border)',
  pointerEvents: 'none',
})

const separatorMixin = createMixin<HTMLElement>((handle) => () => {
  getSelect(handle, 'select.separator()').renderingGroup = null
  return <handle.element aria-hidden="true" mix={attrs({ 'data-slot': 'select-separator' })} />
})

/** Makes your element a line between groups. A listbox holds only options and groups, so assistive technology skips it. */
function separator(): MixInput<HTMLElement> {
  return [separatorRule, separatorMixin()]
}

const scrollButtonRule = css({
  position: 'sticky',
  zIndex: 1,
  display: 'none',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
  height: space(6),
  backgroundColor: 'var(--popover)',
  cursor: 'default',
  '&[data-visible]': { display: 'flex' },
  // Sticks to its edge of the list, over the items it scrolls past.
  '&:where([data-direction="up"])': { insetBlockStart: 0, marginBlockEnd: `calc(${space(6)} * -1)` },
  '&:where([data-direction="down"])': { insetBlockEnd: 0, marginBlockStart: `calc(${space(6)} * -1)` },
  // Touch screens scroll the list directly.
  '@media (hover: none)': { '&[data-visible]': { display: 'none' } },
})

const scrollChevron = css(
  mergeStyles(indicator('chevron', { color: 'currentColor' }), {
    '&[data-direction="up"]::after': { rotate: '180deg' },
  }),
)

export interface SelectScrollButtonOptions {
  /** Which way it scrolls the list: put `'up'` first in the list and `'down'` last. */
  direction: 'up' | 'down'
}

const scrollButtonMixin = createMixin<HTMLElement, [options: SelectScrollButtonOptions]>((handle) => {
  let timer: ReturnType<typeof setInterval> | undefined
  let direction: 'up' | 'down' = 'down'
  let host: HTMLElement | null = null
  // The end of the list this button is registered for, which follows a changed direction.
  let registered: 'up' | 'down' | null = null
  handle.signal.addEventListener('abort', () => clearInterval(timer))

  function register(state: SelectState) {
    if (!host) return
    if (registered && state.arrows[registered] === host) state.arrows[registered] = null
    registered = direction
    state.arrows[direction] = host
    state.updateArrows()
  }

  function stop() {
    clearInterval(timer)
    timer = undefined
  }

  function start(event: PointerEvent) {
    if (event.pointerType === 'touch' || timer !== undefined) return
    timer = setInterval(() => {
      let list = getSelect(handle, 'select.scrollButton()').popup.surface
      if (!list) return stop()
      let step = list.querySelector<HTMLElement>('[data-slot="select-item"]')?.offsetHeight || 32
      list.scrollTop += direction === 'up' ? -step : step
      let end = direction === 'up' ? list.scrollTop <= 0 : list.scrollTop + list.clientHeight >= list.scrollHeight - 1
      if (end) stop()
    }, 50)
  }

  return (options) => {
    direction = options.direction
    getSelect(handle, 'select.scrollButton()').renderingGroup = null
    if (host && registered !== direction) {
      stop()
      handle.queueTask(() => register(getSelect(handle, 'select.scrollButton()')))
    }
    return (
      <handle.element
        aria-hidden="true"
        data-direction={direction}
        mix={[
          attrs({ 'data-slot': `select-scroll-${direction}-button` }),
          ref((node, signal) => {
            let state = getSelect(handle, 'select.scrollButton()')
            host = node
            register(state)
            signal.addEventListener('abort', () => {
              if (registered && state.arrows[registered] === node) state.arrows[registered] = null
              if (host === node) host = registered = null
              stop()
            })
          }),
          on<HTMLElement, 'pointerenter'>('pointerenter', start),
          on<HTMLElement, 'pointermove'>('pointermove', start),
          on('pointerleave', stop),
        ]}
      />
    )
  }
})

/**
 * Makes your empty element a button that shows while the list can scroll its
 * way, and scrolls it while the pointer rests on it, as shadcn's list has.
 * Put `{ direction: 'up' }` first in the list and `{ direction: 'down' }` last.
 */
function scrollButton(options: SelectScrollButtonOptions): MixInput<HTMLElement> {
  return [scrollButtonRule, scrollChevron, scrollButtonMixin(options)]
}

// A select draws no ::after, so the chevron is two diagonal strokes on its own background: Lucide's
// chevron-down, m6 9 6 6 6-6 on a 24-unit grid, at 1rem. Gradients read the theme's tokens, where an
// image couldn't.
const unit = 'calc(1rem / 24)'
const chevronInset = space(2.5)
const stroke = (angle: number) =>
  `linear-gradient(${angle}deg, transparent calc(41.16% - 0.4px), var(--muted-foreground) calc(41.16% + 0.4px), var(--muted-foreground) calc(58.84% - 0.4px), transparent calc(58.84% + 0.4px))`
// The falling stroke ends 11 units before the inline end of the 24-unit box, the rising one 5.
const strokeAt = (edge: 'left' | 'right', units: number) => `${edge} calc(${chevronInset} + ${unit} * ${units}) center`

/** The native select a select or a combobox shows until it runs, without the height, which follows the control that takes its place. */
export const nativeStyles: Styles = mergeStyles(
  {
    display: 'block',
    boxSizing: 'border-box',
    width: 'fit-content',
    maxWidth: '100%',
    minWidth: 0,
    margin: 0,
    paddingBlock: space(1),
    paddingInlineStart: space(2.5),
    paddingInlineEnd: space(8),
    appearance: 'none',
    border: '1px solid var(--input)',
    borderRadius: keptRadius('md', 'var(--radius-lg)'),
    backgroundColor: 'light-dark(transparent, color-mix(in oklab, var(--input) 30%, transparent))',
    backgroundImage: `${stroke(45)}, ${stroke(135)}`,
    backgroundSize: `calc(${unit} * 8) calc(${unit} * 8)`,
    backgroundRepeat: 'no-repeat',
    backgroundPosition: `${strokeAt('right', 11)}, ${strokeAt('right', 5)}`,
    '&:dir(rtl)': { backgroundPosition: `${strokeAt('left', 5)}, ${strokeAt('left', 11)}` },
    color: 'inherit',
    fontFamily: 'inherit',
    ...textSm,
    '&[multiple]': { paddingInlineEnd: space(2.5), backgroundImage: 'none' },
    '&:focus-visible': { borderColor: 'var(--ring)' },
    '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
    // Forced colors drop gradients, so there the browser draws its own arrow in the system's colors.
    '@media (forced-colors: active)': { appearance: 'auto' },
    // Options take the system colors, so the browser's list of them stays readable in either scheme.
    '& option, & optgroup': { backgroundColor: 'Canvas', color: 'CanvasText' },
    // Once the select runs, the native select only holds the value, out of sight and reach.
    '&[data-running]': {
      position: 'absolute',
      width: '1px',
      height: '1px',
      minHeight: 0,
      padding: 0,
      overflow: 'hidden',
      opacity: 0,
      pointerEvents: 'none',
    },
  },
  invalidState,
  fieldItem,
)

const nativeRule = css(
  mergeStyles(nativeStyles, {
    minHeight: space(8),
    '&:where([data-size="sm"])': {
      minHeight: space(7),
      paddingBlock: space(0.5),
      borderRadius: keptRadius('md', 'min(var(--radius-md), 10px)'),
    },
  }),
)

const hiddenInputMixin = createMixin<HTMLSelectElement>((handle) => () => {
  let state = getSelect(handle, 'select.hiddenInput()')
  let { name, form, autocomplete, required, disabled, multiple } = state.props
  let running = state.running
  let control = ariaStates({ ...state.control })
  let attributes: Record<string, unknown> = running
    ? {
        ...Object.fromEntries(controlPropNames.map((entry) => [entry, undefined])),
        id: state.ids.native,
        tabindex: -1,
        'aria-hidden': 'true',
      }
    : { ...control, id: control.id ?? state.ids.native }

  return (
    <handle.element
      {...attributes}
      name={name}
      form={form}
      autocomplete={autocomplete}
      required={required}
      disabled={disabled}
      multiple={multiple}
      data-size={state.size}
      data-running={running ? '' : undefined}
      data-served={onServer ? '' : undefined}
      mix={[
        attrs({ 'data-slot': 'select-native' }),
        ref((node, signal) => getSelect(handle, 'select.hiddenInput()').attachNative(node, signal)),
        on('focus', () => getSelect(handle, 'select.hiddenInput()').redirectFocus()),
        on('invalid', () => getSelect(handle, 'select.hiddenInput()').reportInvalid()),
        on('change', (event) => getSelect(handle, 'select.hiddenInput()').readNativeChange(event)),
      ]}
    />
  )
})

/**
 * Makes your native `<select>`, with `<select.Options />` inside it, hold the
 * form value: the control itself until the select runs, styled as the
 * trigger, then out of sight, without a tab stop and hidden from assistive
 * technology, with focus going on to the trigger. It takes the Context's
 * name, form, autocomplete, required, disabled and multiple. Render it after
 * the trigger and the items.
 */
function hiddenInput(): MixInput<HTMLSelectElement> {
  return [nativeRule, hiddenInputMixin()]
}

/**
 * The native select's options, one per item, in groups as optgroups, with an
 * empty option for the placeholder. Render it inside the `<select>` that
 * takes select.hiddenInput().
 */
function SelectOptions(handle: Handle<{}>) {
  return () => {
    let state = getSelect(handle, 'select.Options')
    let { readOnly, multiple } = state.props
    let values = state.values
    let records = state.records()
    let known = new Set(records.map((record) => record.value))
    let nullRecord = records.find((record) => record.value === '')
    // Only the server writes which options are selected. In the browser, a selected prop is the
    // option's state, which a render would set over the user's choice, so the select writes it itself.
    let selected = (wanted: string) => (onServer ? { selected: state.isSelected(wanted) } : {})

    let option = (record: ItemRecord, key: string) => {
      let chosen = state.isSelected(record.value)
      // A disabled item that is chosen still submits, but the native list never offers it.
      let off = record.disabled || (Boolean(readOnly) && !chosen)
      return (
        <option
          key={key}
          value={record.value}
          disabled={off && !chosen ? true : undefined}
          hidden={record.disabled && chosen ? true : undefined}
          {...selected(record.value)}
        >
          {record.label || state.textFor(record.value)}
        </option>
      )
    }

    let children: RemixNode[] = []
    if (!multiple) {
      children.push(
        nullRecord ? (
          option(nullRecord, 'placeholder')
        ) : (
          <option key="placeholder" value="" hidden {...selected('')}>
            {state.placeholder}
          </option>
        ),
      )
    }
    // Items in document order, those of a labelled group gathered where the group starts.
    let entries: Array<ItemRecord | [GroupRecord, ItemRecord[]]> = []
    let groups = new Map<unknown, ItemRecord[]>()
    for (let record of records) {
      if (record.value === '') continue
      let group = record.group
      if (!group?.label) {
        entries.push(record)
        continue
      }
      let list = groups.get(group.key)
      if (!list) {
        list = []
        groups.set(group.key, list)
        entries.push([group, list])
      }
      list.push(record)
    }
    entries.forEach((entry, index) => {
      if (!Array.isArray(entry)) return children.push(option(entry, `value:${entry.value}`))
      let [group, list] = entry
      // A disabled optgroup would keep its chosen option out of the form, so then only its other options turn off.
      let chosen = list.some((record) => state.isSelected(record.value))
      children.push(
        <optgroup key={`group:${index}`} label={group.label} disabled={group.disabled && !chosen ? true : undefined}>
          {list.map((record) => option(record, `value:${record.value}`))}
        </optgroup>,
      )
    })
    // A value without an item still submits, as the trigger shows it, and a default without one is
    // still there for a form reset.
    for (let wanted of new Set([...values, ...state.defaults])) {
      if (known.has(wanted)) continue
      children.push(
        <option key={`missing:${wanted}`} value={wanted} hidden {...selected(wanted)}>
          {state.textFor(wanted)}
        </option>,
      )
    }

    return <>{children}</>
  }
}

/**
 * Select's Context, Portal and Options, and the role mixins you put on the
 * elements you render.
 */
export const select = {
  Context: SelectContext,
  Portal: SelectPortal,
  Options: SelectOptions,
  trigger,
  value,
  content,
  group,
  label,
  item,
  separator,
  scrollButton,
  hiddenInput,
}

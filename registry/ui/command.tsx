// RemixCN Command: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, Fragment, on, ref } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { activeDescendant, getNextIndex, isFocusableItem } from '#remixcn/lib/composite.ts'
import { controllable, createRegistry, defineChangeEvent, readContext, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, ContextReader, Controllable } from '#remixcn/lib/state.ts'
import { focusRing, indicator, mergeStyles, moreContrast } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'
import { dialog } from '#remixcn/ui/dialog.tsx'
import type { DialogState, DialogSurfaceOptions } from '#remixcn/ui/dialog.tsx'

// A command menu: a search field over a list of commands, as cmdk draws it
// for shadcn/ui, without cmdk. You render the elements and give each its
// role with a mixin, inside command.Context. The input is your native text
// field with the combobox role. Focus stays in it, and the arrow keys move a
// highlight through the list with aria-activedescendant (composite.ts). A
// press in the list while the input has no focus moves it to the list, which
// takes the same keys.
// Enter on the highlighted item, or a click on one, dispatches
// CommandSelectEvent from it, and nothing else runs a command.
//
// The items join the Context through its registry (state.ts). The Context
// scores every item against the search, hides those that don't match, and
// shows the rest best first: it sets the CSS order of each item in its group
// and of each group in the list, so the DOM keeps your order and Remix keeps
// owning it. Equal scores keep your order. The keyboard follows the order on
// screen.
//
// The server renders every item, nothing highlighted, and a disabled input,
// so a page whose script never runs shows the commands without promising a
// search. Once the Context runs in the browser, inside your client entry,
// the input turns on and the first item lights up.

/**
 * Scores an item for a search: from 0, which hides it, to 1, the best match.
 * `value` is the item's value, `keywords` its other names.
 */
export type CommandFilter = (value: string, search: string, keywords?: readonly string[]) => number

const markRe = /\p{M}/gu
const spaceRe = /\s+/g
const wordCharRe = /[\p{L}\p{N}]/u

/** Lowercase, without accents or repeated spaces. */
function normalize(text: string) {
  return text.normalize('NFD').replace(markRe, '').toLowerCase().replace(spaceRe, ' ').trim()
}

function startsAWord(text: string, query: string) {
  for (let index = text.indexOf(query, 1); index > 0; index = text.indexOf(query, index + 1)) {
    if (!wordCharRe.test(text.charAt(index - 1))) return true
  }
  return false
}

/** Finds the letters of `query` in order, and scores how close together they sit. */
function scatteredScore(text: string, query: string) {
  let letters = [...query.replaceAll(' ', '')]
  let first = -1
  let at = -1
  for (let letter of letters) {
    at = text.indexOf(letter, at + 1)
    if (at === -1) return 0
    if (first === -1) first = at
  }
  return 0.1 + 0.3 * (letters.length / (at - first + 1))
}

function scoreText(text: string, query: string) {
  if (text === query) return 1
  if (text.startsWith(query)) return 0.9
  if (startsAWord(text, query)) return 0.8
  if (text.includes(query)) return 0.6
  let words = query.split(' ')
  if (words.length > 1 && words.every((word) => text.includes(word))) return 0.5
  return scatteredScore(text, query)
}

/**
 * Command's own filter, in place of cmdk's command-score. Case, accents and
 * repeated spaces don't count, nor do spaces around the search. A search of
 * nothing but spaces matches the names of several words. An exact match scores 1, then a match at the
 * start, at the start of a word, inside a word, every word of the search in
 * any order, and last the letters of the search in order, higher the closer
 * they sit. A keyword scores a little lower than the value.
 */
export const defaultCommandFilter: CommandFilter = (value, search, keywords = []) => {
  if (search === '') return 1
  let query = normalize(search)
  if (query === '') return [value, ...keywords].some((name) => normalize(name).includes(' ')) ? 1 : 0
  let best = scoreText(normalize(value), query)
  for (let keyword of keywords) best = Math.max(best, 0.95 * scoreText(normalize(keyword), query))
  return best
}

/**
 * Proposes another highlighted item, from the item that lights up, or from
 * the list when none does. It bubbles, and `preventDefault()` keeps the
 * current highlight.
 */
export const CommandValueChangeEvent = defineChangeEvent('remixcn:command-value-change', (value: string) => ({
  value,
}))
export type CommandValueChangeEvent = ChangeEventOf<typeof CommandValueChangeEvent>

/** Listens for CommandValueChangeEvent on the element it's mixed into and inside it, such as the list. */
export const onCommandValueChange = CommandValueChangeEvent.on

/**
 * Runs a command: dispatched from the item a click or Enter picked, with its
 * value and the event that picked it. It bubbles, so one listener on the list
 * or around it hears every item. `preventDefault()` keeps the highlight where
 * it was.
 */
export const CommandSelectEvent = defineChangeEvent(
  'remixcn:command-select',
  (value: string, cause: MouseEvent | KeyboardEvent) => ({ value, cause }),
)
export type CommandSelectEvent = ChangeEventOf<typeof CommandSelectEvent>

/** Listens for CommandSelectEvent on the element it's mixed into and inside it, such as an item or the list. */
export const onCommandSelect = CommandSelectEvent.on

export interface CommandContextProps {
  /** Names the input for assistive technology (defaults to `'Command menu'`, or the title of the dialog around it). */
  label?: string
  /**
   * Whether the Context filters and sorts the items (defaults to `true`).
   * With `false`, render only the items that match yourself.
   */
  shouldFilter?: boolean
  /** Scores each item for the search, from 0 to hide it to 1 (defaults to `defaultCommandFilter`). */
  filter?: CommandFilter
  /** The value of the highlighted item, for a highlight you control. Render the new value from CommandValueChangeEvent. */
  value?: string
  /** The value of the item to highlight first, for a highlight the Context keeps. */
  defaultValue?: string
  /** Whether the arrow keys wrap around at either end (defaults to `false`). */
  loop?: boolean
  /** Keeps the pointer from moving the highlight; a click still selects (defaults to `false`). */
  disablePointerSelection?: boolean
  /** Whether Ctrl+N and Ctrl+J move down and Ctrl+P and Ctrl+K up (defaults to `true`). */
  vimBindings?: boolean
  children?: RemixNode
}

/** What command.Context shares with its parts, and with parts you build on it. */
export interface CommandState {
  /** The search, as the input holds it. */
  readonly search: string
  /** The value of the highlighted item, or `''`. */
  readonly value: string
  /** How many items match the search. Items with `forceMount` don't count. */
  readonly count: number
  /** Whether the Context runs in the browser and knows its items, so the count holds. */
  readonly ready: boolean
}

interface ItemPart {
  /** Your value, or the item's text without its shortcut. */
  value: string
  /** Whether `value` is yours. */
  explicit: boolean
  /** The keywords, one per line, so the registry compares them. */
  keywords: string
  disabled: boolean
  forceMount: boolean
}

interface GroupPart {
  forceMount: boolean
}

interface ItemRecord {
  readonly node: HTMLElement
  readonly value: string
  readonly keywords: readonly string[]
  readonly disabled: boolean
  readonly forceMount: boolean
  readonly group: Element | null
}

interface GroupRecord {
  readonly node: Element
  readonly forceMount: boolean
}

interface ItemState {
  visible: boolean
  score: number
  /** The CSS order among its siblings while a search sorts the list. */
  order?: number
  /** Its place among the visible items of its group while a search sorts them, for aria-posinset and aria-setsize. */
  position?: number
  size?: number
}

interface GroupState {
  visible: boolean
  order?: number
}

interface Computed {
  items: Map<Element, ItemState>
  groups: Map<Element, GroupState>
  /** The visible items, in the order they show. */
  navigation: ItemRecord[]
  highlighted: ItemRecord | null
  count: number
}

interface CommandInternals extends CommandState {
  readonly ids: { readonly input: string; readonly list: string }
  /** An id for a new item, the same on the server and once it hydrates, since both set items up in order. */
  itemId(): string
  readonly label: string | undefined
  readonly running: boolean
  readonly searching: boolean
  readonly loop: boolean
  readonly vimBindings: boolean
  readonly disablePointerSelection: boolean
  /** Whether the input has focus, so the highlighted item carries the focus ring. */
  readonly inputFocused: boolean
  readonly highlightedNode: HTMLElement | null
  readonly navigation: readonly ItemRecord[]
  /** The highlighted item, only while it's in the document, shows and is enabled. */
  readonly highlightedItem: ItemRecord | null
  readonly items: ReturnType<typeof createRegistry<ItemPart>>
  readonly groups: ReturnType<typeof createRegistry<GroupPart>>
  readonly empties: ReturnType<typeof createRegistry<true>>
  item(node: Element | undefined): ItemState
  group(node: Element | undefined): GroupState
  record(node: Element): ItemRecord | undefined
  /** Reads the items again once the current work is done, such as after a part rendered. */
  schedule(): void
  /** Renders the Context again if something changed since it last counted. */
  flush(): void
  /** Watches an item for styles that hide or show it. */
  watch(element: HTMLElement, signal: AbortSignal): void
  /** Reads again which items the page hides, before a key acts on them. */
  recheck(): void
  /** Sets the search of an input that holds its own, or reads the one you control. */
  syncSearch(search: string, controlled: boolean): void
  setSearch(search: string): void
  setInputFocused(focused: boolean): void
  attachInput(node: HTMLInputElement, signal: AbortSignal): void
  attachList(node: HTMLElement, signal: AbortSignal): void
  highlight(record: ItemRecord, options?: { scroll?: boolean }): void
  select(record: ItemRecord, event: MouseEvent | KeyboardEvent): void
}

const internals = new WeakMap<CommandState, CommandInternals>()

/** The state of the nearest command.Context, in place of cmdk's useCommandState(). Throws when `part` sits outside one. */
export function getCommandState(handle: ContextReader, part: string): CommandState {
  let state = readContext<CommandState>(handle, CommandContext)
  if (!state) throw new Error(`${part} must sit inside command.Context`)
  return state
}

function inside(handle: ContextReader, part: string) {
  return internals.get(getCommandState(handle, part))!
}

/** Highest score first; Array.prototype.sort keeps equal scores in their order. */
function byScore<T>(entries: T[], score: (entry: T) => number) {
  return entries.sort((a, b) => score(b) - score(a))
}

function sameRecords(a: readonly ItemRecord[], b: readonly ItemRecord[]) {
  return (
    a.length === b.length &&
    a.every((record, index) => {
      let other = b[index]!
      return (
        record.node === other.node &&
        record.value === other.value &&
        record.disabled === other.disabled &&
        record.forceMount === other.forceMount &&
        record.group === other.group &&
        record.keywords.join('\n') === other.keywords.join('\n')
      )
    })
  )
}

function sameGroups(a: readonly GroupRecord[], b: readonly GroupRecord[]) {
  return (
    a.length === b.length &&
    a.every((group, index) => group.node === b[index]!.node && group.forceMount === b[index]!.forceMount)
  )
}

/**
 * Holds the search, the highlighted item and the items its parts share, and
 * filters and sorts them. It renders no element. Inside a dialog.Context, it
 * starts afresh each time the dialog opens, as Base UI renders the popup
 * again: the search empties and the first item lights up.
 */
function CommandContext(handle: Handle<CommandContextProps, CommandState>) {
  let items = createRegistry<ItemPart>({ signal: handle.signal })
  let groups = createRegistry<GroupPart>({ signal: handle.signal })
  let empties = createRegistry<true>({ signal: handle.signal })
  let ordered: ItemRecord[] = []
  let orderedGroups: GroupRecord[] = []
  // Items the search shows but the page hides, with your styles or a hidden ancestor.
  let unseen = new Set<Element>()
  let resizeObserver: ResizeObserver | undefined
  let lastFilter: CommandFilter | undefined
  let lastShouldFilter: boolean | undefined
  let uncontrolledSearch: string | undefined
  let controlledSearch: string | undefined
  let running = false
  let inputFocused = false
  // Counts the changes to the items and the search, so the Context knows when a render missed one.
  let version = 0
  let computedVersion = -1
  let computed: Computed = { items: new Map(), groups: new Map(), navigation: [], highlighted: null, count: 0 }
  // The search and items the highlight was last chosen for.
  let pickedSearch = ''
  let pickedVersion = -1
  let pendingScroll = false
  let scheduled = false
  let list: HTMLElement | null = null
  let status: HTMLElement | null = null
  // Counts the openings of the dialog around it, which mount the parts anew.
  let opened = 0
  let wasOpen = false
  let ids = { input: `${handle.id}-input`, list: `${handle.id}-list` }
  let itemCount = 0
  handle.signal.addEventListener('abort', () => resizeObserver?.disconnect())

  let update = () => {
    if (!handle.signal.aborted) void handle.update()
  }

  function makeValue(): Controllable<string> {
    return controllable<string>({
      value: () => handle.props.value?.trim(),
      defaultValue: handle.props.defaultValue?.trim() ?? '',
      change: (next) => new CommandValueChangeEvent(next),
      update,
    })
  }
  let value = makeValue()

  function getSearch() {
    return controlledSearch ?? uncontrolledSearch ?? ''
  }

  function markChanged() {
    version++
  }

  function compute(): Computed {
    computedVersion = version
    let search = getSearch()
    let filtering = handle.props.shouldFilter !== false && search !== ''
    let filter = handle.props.filter ?? defaultCommandFilter
    let itemStates = new Map<Element, ItemState>()
    let groupStates = new Map<Element, GroupState & { best: number }>()
    let count = 0

    for (let group of orderedGroups) groupStates.set(group.node, { visible: !filtering || group.forceMount, best: 0 })
    for (let record of ordered) {
      let score = !filtering ? 1 : record.value ? filter(record.value, search, record.keywords) : 0
      let visible = !filtering || record.forceMount || score > 0
      if (visible && !record.forceMount) count++
      itemStates.set(record.node, { visible, score })
      let group = record.group && groupStates.get(record.group)
      if (group && visible) {
        group.visible = true
        group.best = Math.max(group.best, score)
      }
    }

    let state = (record: ItemRecord) => itemStates.get(record.node)!
    let inList = ordered.filter((record) => !record.group || !groupStates.has(record.group))
    let navigation: ItemRecord[]

    if (filtering) {
      // As cmdk: items outside a group first, then the groups, each sorted by its best item.
      let visibleIn = (records: ItemRecord[]) =>
        records.filter((record) => state(record).visible && !unseen.has(record.node))
      let place = (records: ItemRecord[]) => {
        let sorted = byScore(records, (record) => state(record).score)
        let shown = visibleIn(sorted)
        sorted.forEach((record, index) => (state(record).order = index + 1))
        shown.forEach((record, index) => Object.assign(state(record), { position: index + 1, size: shown.length }))
        return shown
      }
      navigation = place(inList)
      let sortedGroups = byScore([...groupStates.entries()], ([, group]) => group.best)
      sortedGroups.forEach(([group, groupState], index) => {
        groupState.order = inList.length + index + 1
        if (groupState.visible) navigation.push(...place(ordered.filter((record) => record.group === group)))
      })
    } else {
      navigation = ordered.filter(
        (record) =>
          state(record).visible &&
          !unseen.has(record.node) &&
          (!record.group || groupStates.get(record.group)?.visible !== false),
      )
    }

    let current = value.value
    let highlighted = navigation.find((record) => record.value === current && !record.disabled) ?? null
    return { items: itemStates, groups: groupStates, navigation, highlighted, count }
  }

  /** The group an item sits in, the nearest registered one around it. */
  function groupOf(node: Element) {
    for (let parent = node.parentElement; parent; parent = parent.parentElement) {
      if (groups.get(parent)) return parent
    }
    return null
  }

  /** Reads the parts the registry holds, in document order, and says whether they changed. */
  function refresh() {
    let nextGroups = groups.entries().map(({ node, item }) => ({ node, forceMount: item.forceMount }))
    let forced = new Set(nextGroups.filter((group) => group.forceMount).map((group) => group.node))
    let next = items.entries().map(({ node, item }): ItemRecord => {
      let group = groupOf(node)
      return {
        node: node as HTMLElement,
        value: item.value,
        keywords: item.keywords === '' ? [] : item.keywords.split('\n'),
        disabled: item.disabled,
        forceMount: item.forceMount || (group !== null && forced.has(group)),
        group,
      }
    })
    if (sameRecords(next, ordered) && sameGroups(nextGroups, orderedGroups)) return false
    ordered = next
    orderedGroups = nextGroups
    markChanged()
    return true
  }

  /**
   * Reads which items the page hides although the search shows them, such as
   * with display: none, visibility: hidden or a hidden or inert ancestor, so
   * they never light up or run. Says whether that changed.
   */
  function readVisibility() {
    let next = new Set<Element>()
    for (let record of ordered) {
      if (!record.node.isConnected || computed.items.get(record.node)?.visible === false) continue
      if (!isFocusableItem(record.node)) next.add(record.node)
    }
    let changed = next.size !== unseen.size || [...next].some((node) => !unseen.has(node))
    unseen = next
    return changed
  }

  function firstEnabled() {
    return computed.navigation.find((record) => !record.disabled) ?? null
  }

  function setValue(next: string, scroll: boolean, target?: Element | null) {
    if (scroll) pendingScroll = true
    if (handle.signal.aborted) return
    if (next !== value.value) {
      let from = target?.isConnected ? target : list?.isConnected ? list : null
      if (from) value.set(next, from)
      return
    }
    update()
  }

  function scrollHighlightIntoView() {
    let record = computed.highlighted
    if (!record) return
    // The first item of a group brings the group's heading along.
    let first = record.group && computed.navigation.find((other) => other.group === record.group)
    revealInList(record.node, first === record ? record.group : null)
  }

  function announce() {
    let shown = empties.entries().find(({ node }) => !(node as HTMLElement).hidden)
    let text = shown?.node.textContent?.trim() ?? ''
    if (status && status.textContent !== text) status.textContent = text
  }

  // Runs in the browser after every render of the Context.
  function afterCommit() {
    if (handle.signal.aborted) return
    refresh()
    if (readVisibility()) markChanged()
    let started = !running
    running = true
    // The parts changed what this render counted on, or the input turns on.
    if (version !== computedVersion || started) return update()

    // Says the empty state in the status, outside the listbox, which holds only options.
    announce()

    // A new search lights up the first item, as does a list whose highlighted item went away.
    let search = getSearch()
    if (search !== pickedSearch || (computed.highlighted === null && version !== pickedVersion)) {
      pickedSearch = search
      pickedVersion = version
      let first = firstEnabled()
      if (first && first.value !== value.value) return setValue(first.value, true, first.node)
      if (first) pendingScroll = true
    }

    if (pendingScroll) {
      pendingScroll = false
      scrollHighlightIntoView()
    }
  }

  function onVisibilityChange() {
    if (!readVisibility()) return
    markChanged()
    state.flush()
  }

  let state: CommandInternals = {
    get search() {
      return getSearch()
    },
    get value() {
      return computed.highlighted?.value ?? ''
    },
    get count() {
      return computed.count
    },
    get ready() {
      return running
    },
    ids,
    itemId: () => `${ids.list}-${++itemCount}`,
    get label() {
      return handle.props.label
    },
    get running() {
      return running
    },
    get searching() {
      return getSearch() !== ''
    },
    get loop() {
      return handle.props.loop ?? false
    },
    get vimBindings() {
      return handle.props.vimBindings ?? true
    },
    get disablePointerSelection() {
      return handle.props.disablePointerSelection ?? false
    },
    get inputFocused() {
      return inputFocused
    },
    get highlightedNode() {
      return computed.highlighted?.node ?? null
    },
    get navigation() {
      return computed.navigation
    },
    get highlightedItem() {
      let record = computed.highlighted
      // Never one that left the document, is hidden or is disabled, so no stale item can run.
      return record?.node.isConnected && isFocusableItem(record.node) && !record.disabled ? record : null
    },
    items,
    groups,
    empties,
    item: (node) => (node && computed.items.get(node)) || { visible: true, score: 1 },
    group: (node) => (node && computed.groups.get(node)) || { visible: true },
    record: (node) => ordered.find((record) => record.node === node),
    schedule() {
      if (scheduled || !running) return
      scheduled = true
      queueMicrotask(() => {
        scheduled = false
        if (handle.signal.aborted) return
        refresh()
        if (readVisibility()) markChanged()
        state.flush()
      })
    },
    flush() {
      if (version === computedVersion || handle.signal.aborted) return
      update()
    },
    watch(element, signal) {
      // Sees your styles hide or show an item, or a box around it, without a render.
      resizeObserver ??= new ResizeObserver(onVisibilityChange)
      resizeObserver.observe(element)
      signal.addEventListener('abort', () => resizeObserver?.unobserve(element))
    },
    recheck() {
      // A style that hides an item without changing its size, such as visibility: hidden, shows up only here.
      if (!readVisibility()) return
      markChanged()
      computed = compute()
      update()
    },
    syncSearch(search, controlled) {
      if (controlled) {
        if (search !== controlledSearch) markChanged()
        controlledSearch = search
      } else {
        controlledSearch = undefined
        if (uncontrolledSearch === undefined) {
          uncontrolledSearch = search
          if (search !== '') markChanged()
        }
      }
    },
    setSearch(search) {
      if (controlledSearch !== undefined) return
      uncontrolledSearch = search
      markChanged()
      update()
    },
    setInputFocused(focused) {
      if (focused === inputFocused) return
      inputFocused = focused
      update()
    },
    attachInput(_node, signal) {
      signal.addEventListener('abort', () => {
        if (inputFocused) inputFocused = false
      })
    },
    attachList(node, signal) {
      list = node
      // A status beside the list says the empty state: a listbox holds only options.
      let region = node.ownerDocument.createElement('div')
      region.setAttribute('role', 'status')
      region.setAttribute('data-slot', 'command-status')
      region.setAttribute(
        'style',
        'position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0',
      )
      node.after(region)
      status = region
      // Attributes that can hide an item without changing its size, such as
      // visibility: hidden from a class or inert, on the items, the boxes in
      // the list, and every box around it.
      let visibility = new MutationObserver(onVisibilityChange)
      visibility.observe(node, { attributes: true, subtree: true, attributeFilter: visibilityAttributes })
      for (let parent = node.parentElement; parent; parent = parent.parentElement) {
        visibility.observe(parent, { attributes: true, attributeFilter: visibilityAttributes })
      }
      signal.addEventListener('abort', () => {
        visibility.disconnect()
        region.remove()
        if (list === node) list = null
        if (status === region) status = null
      })
    },
    highlight(record, { scroll = true } = {}) {
      setValue(record.value, scroll, record.node)
    },
    select(record, event) {
      if (!record.node.dispatchEvent(new CommandSelectEvent(record.value, event))) return
      setValue(record.value, false, record.node)
    },
  }

  let watch = () => state.schedule()
  items.subscribe(watch)
  groups.subscribe(watch)
  empties.subscribe(watch)

  internals.set(state, state)
  handle.context.set(state)

  return () => {
    // Another filter changes the items' scores, as a new search does.
    if (handle.props.filter !== lastFilter || handle.props.shouldFilter !== lastShouldFilter) {
      lastFilter = handle.props.filter
      lastShouldFilter = handle.props.shouldFilter
      markChanged()
    }

    // A dialog around it mounts the parts anew each time it opens.
    let around = handle.context.get(dialog.Context) as DialogState | undefined
    let open = around?.open ?? false
    if (open && !wasOpen) {
      opened++
      uncontrolledSearch = undefined
      controlledSearch = undefined
      pickedSearch = ''
      pickedVersion = -1
      value = makeValue()
      markChanged()
    }
    wasOpen = open

    computed = compute()
    handle.queueTask(afterCommit)
    // Remix compares a lone child by its type only. In a list, the new key remounts it.
    return [<Fragment key={String(opened)}>{handle.props.children}</Fragment>]
  }
}

// The attributes that show or hide an element, or take it out of reach, without a render of the Context.
const visibilityAttributes = ['class', 'style', 'hidden', 'inert', 'open']

/**
 * Scrolls the list, and only the list, until `target` shows inside it, with
 * the top of `from` too where it fits, as scrollIntoView({ block: 'nearest' })
 * would without moving the page.
 */
function revealInList(target: HTMLElement, from: Element | null) {
  let list = target.closest<HTMLElement>('[role="listbox"]')
  if (!list) return
  let style = getComputedStyle(list)
  let box = list.getBoundingClientRect()
  let top = box.top + list.clientTop + (parseFloat(style.scrollPaddingBlockStart) || 0)
  let bottom = box.top + list.clientTop + list.clientHeight - (parseFloat(style.scrollPaddingBlockEnd) || 0)
  let rect = target.getBoundingClientRect()
  let start = from ? Math.max(from.getBoundingClientRect().top, rect.bottom - (bottom - top)) : rect.top
  if (start < top) list.scrollTop -= top - start
  else if (rect.bottom > bottom) list.scrollTop += rect.bottom - bottom
}

/** The text of an item, without its shortcut, in place of cmdk's textContent. */
function textOf(element: HTMLElement) {
  let text = ''
  let walker = element.ownerDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
    acceptNode: (node) =>
      node.parentElement?.closest('[data-slot="command-shortcut"]')
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  })
  while (walker.nextNode()) text += walker.currentNode.nodeValue
  return text.trim()
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// A mixin gets its arguments, then the host's props, so a call without options gets only the props.
function optionsAndProps<Options, Props>(args: readonly unknown[]): [Options, Props] {
  return (args.length > 1 ? [args[0] ?? {}, args[1]] : [{}, args[0]]) as [Options, Props]
}

const slot = (name: string) =>
  createMixin<HTMLElement>((handle) => () => <handle.element mix={attrs({ 'data-slot': name })} />)

const rootRule = css({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  padding: space(1),
  borderRadius: 'var(--radius-xl)',
  backgroundColor: 'var(--popover)',
  color: 'var(--popover-foreground)',
  // In a command dialog, the command fills the dialog and its list scrolls inside.
  ':where([data-command-dialog]) > &': { flex: '1 1 auto', minHeight: 0 },
})

/** The input whose field a press lands on, wherever the browser sends the press. */
function inputUnder(root: Element, { clientX, clientY }: MouseEvent) {
  let input = root.querySelector<HTMLInputElement>('[data-slot="command-input"]:enabled')
  let box = (input?.closest('[data-slot="command-input-group"]') ?? input)?.getBoundingClientRect()
  let over = box && clientX >= box.left && clientX <= box.right && clientY >= box.top && clientY <= box.bottom
  return over ? input : null
}

const rootRole = createMixin<HTMLElement>((handle) => {
  let pressed: HTMLInputElement | null = null

  // Chromium sends a tap on the field's edge to the list beside it, which
  // takes focus too. Only the first event keeps the tap's own place.
  let start = on<HTMLElement, 'pointerdown'>('pointerdown', (event) => {
    pressed = inputUnder(event.currentTarget, event)
  })

  // A press in the list keeps focus in the input, so typing still searches.
  // Without focus there, the browser focuses the list, which takes the same
  // keys, as cmdk's does.
  let press = on<HTMLElement, 'mousedown'>('mousedown', (event) => {
    let input = pressed
    pressed = null
    if (!(event.target instanceof Element) || !event.target.closest('[data-slot="command-list"]')) return
    if (!input && !event.currentTarget.querySelector('[data-slot="command-input"]:focus')) return
    event.preventDefault()
    input?.focus()
  })

  return () => <handle.element mix={[attrs({ 'data-slot': 'command' }), start, press]} />
})

/** Draws the command menu's box around your input and list. */
function root(): MixInput<HTMLElement> {
  return [rootRule, rootRole()]
}

const inputFill = 'color-mix(in oklab, var(--input) 30%, transparent)'
const strongInputFill = 'light-dark(var(--muted), color-mix(in oklab, var(--input) 30%, transparent))'

const fieldBox: Styles = {
  minHeight: space(8),
  border: `1px solid ${inputFill}`,
  borderRadius: 'var(--radius-lg)',
  backgroundColor: inputFill,
  margin: space(1),
  marginBlockEnd: 0,
  // The stronger light --input at 30% would read as a gray bar, so the light fill is --muted.
  ...moreContrast({ borderColor: strongInputFill, backgroundColor: strongInputFill }),
}

const inputGroupRule = css(
  mergeStyles(focusRing('&:has([data-slot="command-input"]:focus-visible)'), fieldBox, {
    display: 'flex',
    alignItems: 'center',
    minWidth: 0,
    color: 'var(--foreground)',
    cursor: 'text',
    // Your search icon at the start, as shadcn's input group addon draws it.
    '& > svg': {
      flexShrink: 0,
      width: '1rem',
      height: '1rem',
      marginInlineStart: space(2),
      color: 'var(--muted-foreground)',
      opacity: 0.5,
    },
  }),
)

const inputGroupRole = createMixin<HTMLElement>((handle) => () => (
  <handle.element
    mix={[
      attrs({ 'data-slot': 'command-input-group' }),
      on('mousedown', (event) => {
        // A press on the icon or the box focuses the input, as shadcn's input group addon does.
        let input = event.currentTarget.querySelector<HTMLInputElement>('[data-slot="command-input"]')
        if (!input || event.target === input || input.disabled) return
        event.preventDefault()
        input.focus()
      }),
    ]}
  />
))

/** Draws the search field's box around your input and the icon before it, such as `<SearchIcon />`. */
function inputGroup(): MixInput<HTMLElement> {
  return [inputGroupRule, inputGroupRole()]
}

const inputRule = css(
  mergeStyles(fieldBox, {
    flex: '1 1 auto',
    minWidth: 0,
    alignSelf: 'stretch',
    paddingBlock: 0,
    paddingInline: space(2),
    color: 'inherit',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    '&::placeholder': { color: 'var(--muted-foreground)', opacity: 1 },
    '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
    // In command.inputGroup(), the group draws the box and the focus ring and
    // takes the presses around the input, which is one line of text tall.
    ':where([data-slot="command-input-group"]) > &': {
      alignSelf: 'center',
      minHeight: 0,
      margin: 0,
      border: 0,
      borderRadius: 0,
      backgroundColor: 'transparent',
      paddingInline: `${space(1.5)} 0`,
    },
    ...moreContrast({ ':where([data-slot="command-input-group"]) > &': { backgroundColor: 'transparent' } }),
    ':where([data-slot="command-input-group"]) > &:focus-visible': { outline: 'none' },
  }),
)

/**
 * The keys that move the highlight and run its item, for the element that
 * holds focus: the input, or the list after a press in it.
 */
function highlightKeys(handle: ContextReader, part: string) {
  function groupJump(event: KeyboardEvent, step: 1 | -1) {
    let state = inside(handle, part)
    let navigation = state.navigation
    let current = state.highlightedItem
    let start = current ? navigation.indexOf(current) : -1
    for (let index = start + step; index >= 0 && index < navigation.length; index += step) {
      let record = navigation[index]
      if (!record || record.group === current?.group || record.disabled) continue
      // The first enabled item of that group.
      let target = navigation.find((other) => other.group === record.group && !other.disabled) ?? record
      event.preventDefault()
      return state.highlight(target)
    }
    // No other group: the next item, as cmdk does.
    let next = getNextIndex(
      step > 0 ? 'ArrowDown' : 'ArrowUp',
      start,
      navigation.map((record) => record.disabled),
      { orientation: 'vertical', loop: state.loop },
    )
    event.preventDefault()
    let target = next === undefined || next === start ? undefined : navigation[next]
    if (target) state.highlight(target)
  }

  let keys = on<HTMLElement, 'keydown'>('keydown', (event) => {
    if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return
    let state = inside(handle, part)
    state.recheck()
    if (event.key === 'Enter' && event.target === event.currentTarget) {
      // As cmdk: Enter never sends a form around the command.
      event.preventDefault()
      let record = state.highlightedItem
      if (record) state.select(record, event)
      return
    }
    if (event.altKey && !event.ctrlKey && !event.metaKey && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      groupJump(event, event.key === 'ArrowDown' ? 1 : -1)
    }
  })

  function keyAliases(event: KeyboardEvent) {
    if (event.metaKey && !event.ctrlKey && !event.altKey) {
      if (event.key === 'ArrowDown') return 'End'
      if (event.key === 'ArrowUp') return 'Home'
    }
    if (inside(handle, part).vimBindings && event.ctrlKey && !event.metaKey && !event.altKey) {
      if (event.key === 'n' || event.key === 'j') return 'ArrowDown'
      if (event.key === 'p' || event.key === 'k') return 'ArrowUp'
    }
  }

  let items = () => inside(handle, part).navigation.map((record) => record.node)
  let current = () => inside(handle, part).highlightedItem?.node ?? null
  let highlight = (element: HTMLElement) => {
    let state = inside(handle, part)
    let record = state.navigation.find((candidate) => candidate.node === element)
    if (record) state.highlight(record)
  }

  return () => [
    keys,
    activeDescendant({
      items,
      orientation: 'vertical',
      loop: inside(handle, part).loop,
      homeAndEnd: true,
      typeahead: false,
      keyAliases,
      highlight,
      current,
    }),
  ]
}

const inputRole = createMixin<HTMLInputElement>((handle) => {
  let input: HTMLInputElement | null = null
  let lastValue: unknown

  // A form reset puts the input back to its default value after the reset
  // event, so this reads it a task later, and tells the search and your own
  // input listener with an input event. A search you control stays yours.
  async function afterReset(signal: AbortSignal) {
    let state = inside(handle, 'command.input()')
    if (!input || signal.aborted || input.value === state.search) return
    input.dispatchEvent(new Event('input', { bubbles: true }))
    await new Promise((resolve) => setTimeout(resolve))
    if (!input || signal.aborted || lastValue === undefined) return
    if (input.value !== String(lastValue)) input.value = String(lastValue)
  }

  let keys = highlightKeys(handle, 'command.input()')

  return (props) => {
    let state = inside(handle, 'command.input()')
    let controlled = props.value !== undefined
    lastValue = props.value
    state.syncSearch(String(props.value ?? props.defaultValue ?? ''), controlled)
    handle.queueTask(() => state.flush())

    let around = handle.context.get(dialog.Context) as DialogState | undefined
    let named = props['aria-label'] !== undefined || props['aria-labelledby'] !== undefined
    let label = named
      ? {}
      : state.label !== undefined || !around
        ? { 'aria-label': state.label ?? 'Command menu' }
        : { 'aria-labelledby': around.ids.title }

    return (
      <handle.element
        {...label}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded="true"
        aria-controls={state.ids.list}
        aria-activedescendant={state.highlightedNode?.id || undefined}
        id={state.ids.input}
        disabled={props.disabled || !state.running ? true : undefined}
        mix={[
          attrs({ 'data-slot': 'command-input', autocomplete: 'off', autocorrect: 'off', spellcheck: 'false' }),
          ref((node, signal) => {
            input = node
            state.attachInput(node, signal)
            input.form?.addEventListener('reset', () => setTimeout(() => afterReset(signal)), { signal })
            signal.addEventListener('abort', () => {
              if (input === node) input = null
            })
          }),
          on('input', (event) => inside(handle, 'command.input()').setSearch(event.currentTarget.value)),
          on('focus', () => inside(handle, 'command.input()').setInputFocused(true)),
          on('blur', () => inside(handle, 'command.input()').setInputFocused(false)),
          keys(),
        ]}
      />
    )
  }
})

/**
 * Makes your native text input the search field: a combobox that controls
 * the list. Focus stays here while the arrow keys, Home, End, Ctrl+N, Ctrl+P
 * and their kin move the highlight, and Enter runs the highlighted item.
 * Typing filters the list. Pass `value` to control the search, and read it
 * from your own input listener. It's disabled until the Context runs in the
 * browser. Alone it draws its own box; in command.inputGroup(), the group does.
 */
function input(): MixInput<HTMLInputElement> {
  return [inputRule, inputRole()]
}

const listRule = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  // Each group and item keeps its height, so the list scrolls. Firefox would
  // otherwise shrink the rows to the list's height, and each group, which
  // clips its overflow, would cut off its own items.
  gridAutoRows: 'max-content',
  alignContent: 'start',
  flex: '1 1 auto',
  minHeight: 0,
  maxHeight: '18rem',
  overflowX: 'hidden',
  overflowY: 'auto',
  overscrollBehavior: 'contain',
  scrollPaddingBlock: space(1),
  scrollbarWidth: 'thin',
  // While the list has focus, the highlighted item carries the ring instead.
  '&[aria-activedescendant]:focus-visible': { outline: 'none' },
})

const listRole = createMixin<HTMLElement>((handle) => {
  let keys = highlightKeys(handle, 'command.list()')

  return () => {
    let state = inside(handle, 'command.list()')
    return (
      <handle.element
        role="listbox"
        id={state.ids.list}
        aria-activedescendant={state.highlightedNode?.id || undefined}
        data-input-focused={state.inputFocused ? '' : undefined}
        mix={[
          attrs({
            'data-slot': 'command-list',
            'aria-label': 'Suggestions',
            // A press focuses the list, and Tab passes it, once its keys work.
            tabIndex: state.running ? -1 : undefined,
          }),
          ref((node, signal) => inside(handle, 'command.list()').attachList(node, signal)),
          keys(),
        ]}
      />
    )
  }
})

/**
 * Makes your element the listbox of results, which scrolls when it gets
 * taller than 18rem. A press in it while the input has no focus focuses the
 * list, which then takes the input's keys. It's named `'Suggestions'`, as
 * cmdk's is, unless you write your own `aria-label`.
 */
function list(): MixInput<HTMLElement> {
  return [listRule, listRole()]
}

const emptyRule = css({
  paddingBlock: space(6),
  margin: 0,
  textAlign: 'center',
  fontSize: 'var(--text-sm)',
  lineHeight: 'var(--text-sm--line-height)',
  '&[hidden]': { display: 'none' },
})

const emptyRole = createMixin<HTMLElement>((handle) => () => {
  let state = inside(handle, 'command.empty()')
  let shows = state.ready && state.count === 0
  return (
    <handle.element
      aria-hidden="true"
      hidden={shows ? undefined : true}
      mix={[attrs({ 'data-slot': 'command-empty' }), registerPart(state.empties, true as const)]}
    />
  )
})

/**
 * Makes your element the text that shows when no item matches the search.
 * A listbox holds only options, so assistive technology hears the text from
 * a status beside the list instead, which announces it as it appears.
 */
function empty(): MixInput<HTMLElement> {
  return [emptyRule, emptyRole()]
}

const groupRule = css({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  overflow: 'hidden',
  padding: space(1),
  color: 'var(--foreground)',
  '&[hidden]': { display: 'none' },
  // The heading, drawn from data-heading. The group's aria-label says it, so
  // assistive technology skips the drawn text where the engine can.
  '&[data-heading]::before': {
    content: 'attr(data-heading)',
    paddingInline: space(2),
    paddingBlock: space(1.5),
    color: 'var(--muted-foreground)',
    fontSize: 'var(--text-xs)',
    lineHeight: 'var(--text-xs--line-height)',
    fontWeight: 500,
    overflowWrap: 'anywhere',
  },
  '@supports (content: "a" / "")': { '&[data-heading]::before': { content: 'attr(data-heading) / ""' } },
})

function orderRule(order: number | undefined) {
  return order === undefined ? undefined : css({ order: String(order) })
}

export interface CommandGroupOptions {
  /** The heading above the group's items, which also names them. */
  heading?: string
  /** A value for the group, written as `data-value`. */
  value?: string
  /** Keeps the group in view whatever the search. */
  forceMount?: boolean
}

const groupRole = createMixin<HTMLElement, [options?: CommandGroupOptions]>((handle) => {
  let node: Element | undefined
  handle.addEventListener('insert', (event) => void (node = event.node))
  handle.addEventListener('remove', () => void (node = undefined))

  return (...args) => {
    let [{ heading, value, forceMount = false }, props] = optionsAndProps<CommandGroupOptions, Record<string, unknown>>(
      args,
    )
    let state = inside(handle, 'command.group()')
    let groupState = state.group(node)
    let named = props['aria-label'] !== undefined || props['aria-labelledby'] !== undefined

    return (
      <handle.element
        role="group"
        {...(named || heading === undefined ? {} : { 'aria-label': heading })}
        data-heading={heading}
        data-value={value}
        hidden={groupState.visible ? undefined : true}
        mix={[
          attrs({ 'data-slot': 'command-group' }),
          orderRule(groupState.order),
          registerPart(state.groups, { forceMount }),
        ]}
      />
    )
  }
})

/**
 * Makes your element a group of items under a heading, which also names
 * them. The group hides while none of its items match.
 */
function group(options?: CommandGroupOptions): MixInput<HTMLElement> {
  return [groupRule, groupRole(options)]
}

// shadcn's -mx-1 reaches into the command's padding, which the list clips anyway.
const separatorRule = css({
  height: 0,
  borderBlockStart: '1px solid var(--border)',
  '&[hidden]': { display: 'none' },
})

export interface CommandSeparatorOptions {
  /** Keeps the separator while a search filters the list, when it hides otherwise. */
  alwaysRender?: boolean
}

const separatorRole = createMixin<HTMLElement, [options?: CommandSeparatorOptions]>((handle) => (...args) => {
  let [{ alwaysRender = false }] = optionsAndProps<CommandSeparatorOptions, unknown>(args)
  let state = inside(handle, 'command.separator()')
  let hidden = state.searching && !alwaysRender
  return (
    <handle.element
      aria-hidden="true"
      hidden={hidden ? true : undefined}
      mix={attrs({ 'data-slot': 'command-separator' })}
    />
  )
})

/**
 * Makes your element a line between groups, hidden while a search filters
 * the list. A listbox holds only options and groups, so it's hidden from
 * assistive technology.
 */
function separator(options?: CommandSeparatorOptions): MixInput<HTMLElement> {
  return [separatorRule, separatorRole(options)]
}

const focusedHighlight = ':where([data-input-focused], [data-slot="command-list"]:focus) &[data-selected]'
const checkEnd = space(2)

const itemRule = css(
  mergeStyles(indicator('check', { when: '&[aria-checked="true"]', place: { inlineEnd: checkEnd } }), {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: space(2),
    minWidth: 0,
    paddingInline: space(2),
    paddingBlock: space(1.5),
    borderRadius: 'var(--radius-sm)',
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    overflowWrap: 'break-word',
    cursor: 'default',
    userSelect: 'none',
    outline: 'none',
    '&[hidden]': { display: 'none' },
    '& svg': { flexShrink: 0, width: '1rem', height: '1rem', pointerEvents: 'none' },
    // shadcn keeps an invisible check at the end of every item. Here only an
    // item that can be checked keeps its room, so a narrow item has room for
    // its text, and one with a shortcut shows the shortcut there instead.
    '&[aria-checked]': { paddingInlineEnd: `calc(${checkEnd} + 0.875rem + ${space(2)})` },
    '&[aria-checked]:has([data-slot="command-shortcut"])': { paddingInlineEnd: space(2) },
    '&:has([data-slot="command-shortcut"])::after': { display: 'none' },
    '&[data-selected]': { backgroundColor: 'var(--muted)', color: 'var(--foreground)' },
    '&[data-selected] svg': { color: 'var(--foreground)' },
    // While the input or the list has focus, the item Enter runs carries the focus ring.
    [focusedHighlight]: { outline: '2px solid var(--ring)', outlineOffset: '-2px' },
    '&[data-disabled]': { pointerEvents: 'none', opacity: 0.5 },
    ':where([data-slot="dialog-content"]) &': { borderRadius: 'var(--radius-lg)' },
    // Forced colors drop the background, so a thin outline marks the highlighted
    // item, and a thick one while the input or the list has focus.
    '@media (forced-colors: active)': {
      '&[data-selected]': { outline: '1px solid CanvasText', outlineOffset: '-1px' },
      [focusedHighlight]: { outline: '2px solid Highlight', outlineOffset: '-2px' },
    },
  }),
)

export interface CommandItemOptions {
  /**
   * The item's value, which the search matches and CommandSelectEvent
   * carries (defaults to the item's text, without its shortcut). Give a
   * stable, unique one when the text changes or repeats.
   */
  value?: string
  /** Other names the search matches, such as `['account']` for Profile. */
  keywords?: readonly string[]
  /** Keeps the item from lighting up and running. It still shows. */
  disabled?: boolean
  /**
   * Shows a check at the end of the item when `true`, and keeps its room when
   * `false`. Assistive technology hears it through aria-checked.
   */
  checked?: boolean
  /** Keeps the item in view whatever the search. It doesn't count as a result. */
  forceMount?: boolean
}

const itemRole = createMixin<HTMLElement, [options?: CommandItemOptions]>((handle) => {
  let node: HTMLElement | undefined
  let id: string | undefined
  // The item's text as the document last showed it, without its shortcut.
  let text: string | undefined

  handle.addEventListener('insert', (event) => void (node = event.node))
  handle.addEventListener('remove', () => void (node = undefined))

  // Reads the text after each render, and once more when it changed.
  function readText(element: HTMLElement) {
    let next = textOf(element)
    if (next !== text) {
      text = next
      void handle.update()
    }
    inside(handle, 'command.item()').schedule()
  }

  let move = on<HTMLElement, 'pointermove'>('pointermove', (event) => {
    let state = inside(handle, 'command.item()')
    let record = state.record(event.currentTarget)
    if (!record || record.disabled || state.disablePointerSelection || state.highlightedNode === record.node) return
    state.highlight(record, { scroll: false })
  })

  let press = on<HTMLElement, 'click'>('click', (event) => {
    if (event.defaultPrevented) return
    let state = inside(handle, 'command.item()')
    let record = state.record(event.currentTarget)
    if (record && !record.disabled) state.select(record, event)
  })

  return (...args) => {
    let [options, props] = optionsAndProps<CommandItemOptions, Record<string, unknown>>(args)
    let { keywords = [], disabled = false, checked, forceMount = false } = options
    let state = inside(handle, 'command.item()')
    id ??= state.itemId()
    let explicit = options.value?.trim()
    let value = explicit ?? text ?? ''
    let itemState = state.item(node)
    let highlighted = node !== undefined && state.highlightedNode === node
    handle.queueTask((element) => readText(element as HTMLElement))

    return (
      <handle.element
        role="option"
        id={(props.id as string | undefined) ?? id}
        data-value={explicit ?? text}
        aria-selected={highlighted ? 'true' : 'false'}
        aria-disabled={disabled ? 'true' : undefined}
        aria-checked={checked === undefined ? undefined : checked ? 'true' : 'false'}
        aria-posinset={itemState.position}
        aria-setsize={itemState.size}
        data-checked={checked === undefined ? undefined : String(checked)}
        data-selected={highlighted ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        hidden={itemState.visible ? undefined : true}
        mix={[
          attrs({ 'data-slot': 'command-item' }),
          orderRule(itemState.order),
          registerPart(state.items, {
            value,
            explicit: explicit !== undefined,
            keywords: keywords.map((keyword) => keyword.trim()).join('\n'),
            disabled,
            forceMount,
          }),
          ref((element, signal) => inside(handle, 'command.item()').watch(element as HTMLElement, signal)),
          move,
          press,
        ]}
      />
    )
  }
})

/**
 * Makes your element one command: an option of the list that lights up
 * under the pointer and the keys. A click, or Enter while it's highlighted,
 * dispatches CommandSelectEvent from it. A click handler of yours that comes
 * before it in `mix` cancels the click with `preventDefault()`.
 */
function item(options?: CommandItemOptions): MixInput<HTMLElement> {
  return [itemRule, itemRole(options)]
}

const shortcutRule = css({
  marginInlineStart: 'auto',
  color: 'var(--muted-foreground)',
  fontSize: 'var(--text-xs)',
  lineHeight: 'var(--text-xs--line-height)',
  letterSpacing: '0.1em',
  // On a narrow screen with large text, the keys wrap rather than overflow the item.
  minWidth: 0,
  overflowWrap: 'anywhere',
  textAlign: 'end',
  // Keys read in their own direction, so ⌘P stays ⌘P in right-to-left text.
  unicodeBidi: 'plaintext',
  ':where([data-slot="command-item"][data-selected]) &': { color: 'var(--foreground)' },
})

const shortcutRole = slot('command-shortcut')

/**
 * Makes your element the keys of a command, as text at the end of its item.
 * It explains a shortcut you wire yourself; Command adds no key for it, and
 * its text isn't part of the item's value.
 */
function shortcut(): MixInput<HTMLElement> {
  return [shortcutRule, shortcutRole()]
}

// The dialog's top sits a third of the way down, as in shadcn, and moves up
// on a short screen so the whole command fits.
const dialogTop = 'max(1rem, min(33.333%, 100% - 23rem))'

const dialogRule = css({
  insetBlock: `${dialogTop} auto`,
  marginBlock: 0,
  maxHeight: `calc(100% - ${dialogTop} - 1rem)`,
  padding: 0,
  overflow: 'hidden',
  flexDirection: 'column',
  gap: 0,
  '&[open]': { display: 'flex' },
})

/** The `<dialog>` a render's options belong to, once it's in the page. */
interface DialogHolder {
  element?: HTMLDialogElement
}

const dialogRole = createMixin<HTMLDialogElement, [holder: DialogHolder]>((handle) => {
  let element: HTMLDialogElement | undefined
  let holder: DialogHolder = {}
  handle.addEventListener('insert', (event) => void (holder.element = element = event.node))
  handle.addEventListener('remove', () => void (holder.element = element = undefined))

  return (next) => {
    holder = next
    holder.element = element
    return <handle.element mix={attrs({ 'data-command-dialog': '' })} />
  }
})

/**
 * dialog.content() with the command palette's look, a third of the way down
 * the screen, for your native `<dialog>` inside dialog.Context. Put a
 * command.Context in it, and hide the dialog's title and description on
 * screen; the title then names the input. It opens with the input focused,
 * after a touch too, unless you give it another `initialFocus`.
 */
function commandDialog(options?: DialogSurfaceOptions): MixInput<HTMLDialogElement> {
  let holder: DialogHolder = {}
  let search = () => holder.element?.querySelector<HTMLInputElement>('[data-slot="command-input"]:enabled') ?? null
  return [dialog.content({ ...options, initialFocus: options?.initialFocus ?? search }), dialogRule, dialogRole(holder)]
}

/** Command's Context and role mixins. */
export const command = {
  Context: CommandContext,
  root,
  inputGroup,
  input,
  list,
  empty,
  group,
  separator,
  item,
  shortcut,
  dialog: commandDialog,
}

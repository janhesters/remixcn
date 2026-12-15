// RemixCN Toast: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn), Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { TypedEventTarget, attrs, clientEntry, createMixin, css, on } from 'remix/component'
import type { Handle, MixInput, Props, RemixNode } from 'remix/component'

import { spokenText } from '#remixcn/lib/announce.tsx'
import { drag, dragCancelType, dragEndType, dragMoveType, dragStartType } from '#remixcn/lib/gesture.ts'
import { CircleCheckIcon, InfoIcon, LoaderIcon, OctagonXIcon, TriangleAlertIcon, XIcon } from '#remixcn/lib/icons.tsx'
import { keptRadius, mergeStyles, visuallyHidden } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'

// Toasts you render. A manager keeps them and their timers; you subscribe to
// it in your own component and render its items on your own elements, with
// toast.viewport() on the region and toast.item() on each toast.

/** The types the built-in icon knows. Any other string styles a toast through data-type. */
export const toastTypes = ['success', 'info', 'warning', 'error', 'loading'] as const
/** Where the viewport sits. Start and end follow the text direction. */
export const toastPositions = [
  'top-start',
  'top-center',
  'top-end',
  'bottom-start',
  'bottom-center',
  'bottom-end',
] as const

export type ToastType = (typeof toastTypes)[number]
export type ToastPosition = (typeof toastPositions)[number]
/** low is announced politely, as a status. high is announced at once, as an alert. */
export type ToastPriority = 'low' | 'high'
export type ToastSwipeDirection = 'up' | 'down' | 'left' | 'right'
/** Why a toast closed: its timeout ran out, or a person or your code dismissed it. */
export type ToastCloseReason = 'timeout' | 'dismiss'
/** Why the timers wait. Each source pauses and resumes on its own. */
export type ToastPauseReason = 'hover' | 'focus' | 'interaction' | 'hidden' | 'blur'
const pauseReasons: ToastPauseReason[] = ['hover', 'focus', 'interaction', 'hidden', 'blur']

/** The action button's props, for a list that renders one from the toast: its label as children, and your on('click') in mix. */
export type ToastActionProps = Props<'button'>

export interface ToastUpdate<Data = unknown> {
  title?: RemixNode
  description?: RemixNode
  /** One of toastTypes, or your own. A loading toast waits until you update or close it. */
  type?: ToastType | (string & {})
  /** Milliseconds before it closes by itself. 0 or Infinity keeps it until it's closed. Defaults to the manager's timeout. */
  timeout?: number
  priority?: ToastPriority
  /** The action button's props. The Toaster renders it; your own list may too. */
  actionProps?: ToastActionProps
  /** Your own data. An update replaces it as a whole. */
  data?: Data
}

export interface ToastOptions<Data = unknown> extends ToastUpdate<Data> {
  /** A stable id. Adding a toast with the id of an open one updates it in place and restarts its timer. */
  id?: string
}

export interface ToastObject<Data = unknown> extends ToastUpdate<Data> {
  readonly id: string
  /** Counts the updates and upserts, from 0. */
  readonly updateKey: number
  /** Changes when the toast should be announced again: when it's added, upserted, or its text or priority changes. */
  readonly announcement: number
  /** Marks a toast that is closing. It stays in the list until its exit finishes. */
  readonly transitionStatus?: 'ending'
  readonly closeReason?: ToastCloseReason
  /** Marks a toast past the manager's limit: hidden and inert until newer toasts close. */
  readonly limited: boolean
}

export type ToastPromiseOption<Value, Data> =
  string | ToastUpdate<Data> | ((value: Value) => string | ToastUpdate<Data>)

export interface ToastPromiseOptions<Value, Data = unknown> {
  /** A string is the description. */
  loading: string | ToastUpdate<Data>
  success: ToastPromiseOption<Value, Data>
  error: ToastPromiseOption<unknown, Data>
}

// Ids count up per page. On the server no toast is ever added, so this never
// holds anything about a request.
let lastId = 0
const nextId = () => `toast-${++lastId}`

const isPersistent = (timeout: number) => !Number.isFinite(timeout) || timeout <= 0

/**
 * Marks the open toasts past `limit` as limited. Toasts come newest first, so
 * the newest stay visible. Closing toasts don't count. Returns the same object
 * for a toast whose flag doesn't change.
 */
export function applyLimit<Data>(toasts: readonly ToastObject<Data>[], limit: number): ToastObject<Data>[] {
  let open = 0
  return toasts.map((toast) => {
    if (toast.transitionStatus === 'ending') return toast
    let limited = open++ >= limit
    return toast.limited === limited ? toast : { ...toast, limited }
  })
}

/** Turns a promise option into update options: a string is the description. */
export function resolvePromiseOption<Value, Data>(
  option: ToastPromiseOption<Value, Data>,
  value: Value,
): ToastUpdate<Data> {
  let resolved = typeof option === 'function' ? option(value) : option
  return typeof resolved === 'string' ? { description: resolved } : resolved
}

export interface ToastLayout {
  /** The place in the stack: 0 is the front. A closing toast keeps its place in the list. */
  index: number
  /** Pixels from the edge when the stack is expanded: the heights of the newer toasts. */
  offsetY: number
}

/** Where each toast sits in the stack, from the measured heights. */
export function layoutToasts(toasts: readonly ToastObject<unknown>[], heights: ReadonlyMap<string, number>) {
  let layout = new Map<string, ToastLayout>()
  let visible = 0
  let offsetY = 0

  toasts.forEach((toast, index) => {
    let ending = toast.transitionStatus === 'ending'
    layout.set(toast.id, { index: ending ? index : visible, offsetY })
    if (!ending) {
      visible++
      offsetY += heights.get(toast.id) ?? 0
    }
  })
  return layout
}

/** A toast started to close: its timer ran out, or a person or your code dismissed it. */
export class ToastCloseEvent<Data = unknown> extends Event {
  readonly toast: ToastObject<Data>
  readonly reason: ToastCloseReason

  constructor(toast: ToastObject<Data>, reason: ToastCloseReason) {
    super('close')
    this.toast = toast
    this.reason = reason
  }
}

/** A toast left the list: its exit ended, or no viewport shows the manager's toasts any more. */
export class ToastRemoveEvent<Data = unknown> extends Event {
  readonly toast: ToastObject<Data>

  constructor(toast: ToastObject<Data>) {
    super('remove')
    this.toast = toast
  }
}

interface ToastManagerEvents<Data> {
  change: Event
  close: ToastCloseEvent<Data>
  remove: ToastRemoveEvent<Data>
}

/** Dispatches an event, and reports a listener's error without stopping the manager's own work. */
function dispatch(target: EventTarget, event: Event) {
  try {
    target.dispatchEvent(event)
  } catch (error) {
    report(error)
  }
}

function report(error: unknown) {
  if (typeof reportError === 'function') reportError(error)
  else
    queueMicrotask(() => {
      throw error
    })
}

interface Timer {
  remaining: number
  startedAt: number
  handle?: ReturnType<typeof setTimeout>
}

export interface ToastManagerOptions {
  /** The default timeout in milliseconds. Defaults to 5000; 0 keeps toasts until they're closed. */
  timeout?: number
  /** How many toasts show at once. Older ones are limited until newer ones close. Defaults to 3. */
  limit?: number
}

/** What the viewport tells its items, and what they tell it back. */
interface ViewportLink {
  position: ToastPosition
  expanded: boolean
  /** The element focused before focus entered the viewport. Closing toasts return focus there. */
  returnFocus: HTMLElement | null
  announce(id: string, key: number, phrases: readonly string[], high: boolean): void
}

interface ManagerInternals {
  viewport: ViewportLink | null
  setHeight(id: string, height: number): void
  /** Connects a toast's element until the signal aborts. */
  attach(id: string, element: HTMLElement, signal: AbortSignal): void
  /** The open elements that may take focus, front first. */
  focusable(): HTMLElement[]
  /** Connects a viewport until the signal aborts. Toasts show only while one is connected. */
  connect(link: ViewportLink, signal: AbortSignal): void
}

const internals = new WeakMap<object, ManagerInternals>()
// Each toast object knows its manager, so toast.item() needs only the toast.
const owners = new WeakMap<object, ToastManager<any>>()

/**
 * The toasts of one viewport and their timers. Create one with
 * createToastManager(), subscribe to its change event in your own
 * component, and render its items with toast.viewport() and toast.item().
 */
class ToastManager<Data = unknown> extends TypedEventTarget<ToastManagerEvents<Data>> {
  #toasts: ToastObject<Data>[] = []
  #heights = new Map<string, number>()
  #timers = new Map<string, Timer>()
  #elements = new Map<string, HTMLElement>()
  #pauses = new Set<ToastPauseReason>()
  #announcements = 0
  #timeout: number
  #limit: number
  #viewports = 0

  constructor({ timeout = 5000, limit = 3 }: ToastManagerOptions = {}) {
    super()
    this.#timeout = timeout
    this.#limit = limit
    let own: ManagerInternals = {
      viewport: null,
      setHeight: (id, height) => {
        if (this.#heights.get(id) === height || !this.#find(id)) return
        this.#heights.set(id, height)
        this.dispatchEvent(new Event('change'))
      },
      attach: (id, element, signal) => {
        this.#elements.set(id, element)
        signal.addEventListener('abort', () => {
          if (this.#elements.get(id) !== element) return
          this.#elements.delete(id)
          if (this.#find(id)?.transitionStatus === 'ending') this.remove(id)
        })
      },
      focusable: () =>
        this.#toasts
          .map((toast) => this.#elements.get(toast.id))
          .filter(
            (element): element is HTMLElement =>
              element !== undefined && !element.hasAttribute('data-ending-style') && !element.closest('[inert]'),
          ),
      connect: (link, signal) => {
        if (signal.aborted) return
        this.#viewports++
        own.viewport = link
        signal.addEventListener('abort', () => {
          if (own.viewport === link) own.viewport = null
          // Toasts don't wait for a viewport that's gone.
          for (let reason of pauseReasons) this.resume(reason)
          if (--this.#viewports === 0) this.#clear()
        })
      },
    }
    internals.set(this, own)
  }

  /** Newest first, closing toasts included until their exit ends. */
  get items(): readonly ToastObject<Data>[] {
    return this.#toasts
  }

  get timeout() {
    return this.#timeout
  }

  get limit() {
    return this.#limit
  }

  /** Whether the timers wait, for any reason. */
  get paused() {
    return this.#pauses.size > 0
  }

  /** Whether the stack is open: a pointer is over it, or keyboard focus is in it. */
  get expanded() {
    return this.#pauses.has('hover') || this.#pauses.has('focus')
  }

  /** The measured height of a toast in pixels, once its element reported it. */
  height(id: string) {
    return this.#heights.get(id)
  }

  /** Where each toast sits in the stack. */
  layout() {
    return layoutToasts(this.#toasts, this.#heights)
  }

  /** Changes the timeout and limit. A new timeout counts for timers that start later. */
  configure({ timeout = this.#timeout, limit = this.#limit }: ToastManagerOptions) {
    if (timeout === this.#timeout && limit === this.#limit) return
    this.#timeout = timeout
    this.#limit = limit
    this.#set(applyLimit(this.#toasts, limit))
  }

  /**
   * Shows a toast and returns its id. With the id of an open toast, it updates
   * that toast in place. Throws while no viewport shows this manager's toasts,
   * such as on the server, so a toast never waits unseen.
   */
  add(options: ToastOptions<Data>): string {
    if (this.#viewports === 0) {
      throw new Error(
        'No toast viewport shows this toast manager. Render its toast.viewport(), or the <Toaster />, on the page, and show toasts from browser code, such as an event handler.',
      )
    }
    let { id: given, ...fields } = options
    let id = given || nextId()

    let existing = this.#find(id)
    if (existing && existing.transitionStatus !== 'ending') {
      this.#change(id, fields, true)
      return id
    }

    // A closing toast with the same id makes room at once, without a remove event.
    let rest = existing ? this.#toasts.filter((toast) => toast.id !== id) : this.#toasts
    this.#heights.delete(id)
    let toast: ToastObject<Data> = { ...fields, id, updateKey: 0, announcement: ++this.#announcements, limited: false }
    this.#set(applyLimit([toast, ...rest], this.#limit))
    this.#schedule(toast)
    return id
  }

  /** Changes an open toast. Ignores a closing or unknown toast, and never runs the updater for one. */
  update(id: string, updates: ToastUpdate<Data> | ((toast: ToastObject<Data>) => ToastUpdate<Data>)) {
    let toast = this.#find(id)
    if (!toast || toast.transitionStatus === 'ending') return
    this.#change(id, typeof updates === 'function' ? updates(toast) : updates, false)
  }

  /** Closes one toast, or every open toast without an id. */
  close(id?: string) {
    let closing = this.#toasts.filter(
      (toast) => toast.transitionStatus !== 'ending' && (id === undefined || toast.id === id),
    )
    this.#close(closing, 'dismiss')
  }

  /** Shows a loading toast while the promise runs, then its success or error. Returns the same outcome as the promise. */
  promise<Value>(promise: Promise<Value>, options: ToastPromiseOptions<Value, Data>): Promise<Value> {
    let id = this.add({ ...resolvePromiseOption(options.loading, undefined), type: 'loading' })
    return promise.then(
      (value) => {
        this.update(id, { timeout: undefined, ...resolvePromiseOption(options.success, value), type: 'success' })
        return value
      },
      (error: unknown) => {
        this.update(id, { timeout: undefined, ...resolvePromiseOption(options.error, error), type: 'error' })
        throw error
      },
    )
  }

  /** Takes a toast out of the list at once. toast.item() calls it when a closing toast's exit ends. */
  remove(id: string) {
    let toast = this.#find(id)
    if (!toast) return
    this.#clearTimer(id)
    this.#heights.delete(id)
    this.#set(
      applyLimit(
        this.#toasts.filter((item) => item.id !== id),
        this.#limit,
      ),
    )
    dispatch(this, new ToastRemoveEvent(toast))
  }

  /** Stops every timer for this reason, keeping their remaining time. */
  pause(reason: ToastPauseReason) {
    if (this.#pauses.has(reason)) return
    let { paused, expanded } = this
    this.#pauses.add(reason)
    if (!paused) for (let timer of this.#timers.values()) this.#stop(timer)
    if (this.expanded !== expanded) this.dispatchEvent(new Event('change'))
  }

  /** Lifts this reason. The timers go on once no reason is left. */
  resume(reason: ToastPauseReason) {
    if (!this.#pauses.delete(reason)) return
    if (!this.paused) for (let [id, timer] of this.#timers) this.#start(id, timer)
    if (reason === 'hover' || reason === 'focus') this.dispatchEvent(new Event('change'))
  }

  /**
   * Empties the list once no viewport shows it. Its toasts have left the
   * screen, so each gets one remove event; none gets a close event, since
   * nobody closed them.
   */
  #clear() {
    for (let timer of this.#timers.values()) clearTimeout(timer.handle)
    this.#timers.clear()
    this.#elements.clear()
    this.#heights.clear()
    // Empty the list first, so each toast is told once, whatever its listener calls.
    let toasts = this.#toasts
    if (toasts.length === 0) return
    this.#toasts = []
    for (let toast of toasts) dispatch(this, new ToastRemoveEvent(toast))
    this.dispatchEvent(new Event('change'))
  }

  #find(id: string) {
    return this.#toasts.find((toast) => toast.id === id)
  }

  #set(toasts: ToastObject<Data>[]) {
    this.#toasts = toasts
    for (let toast of toasts) owners.set(toast, this)
    this.dispatchEvent(new Event('change'))
  }

  #change(id: string, fields: ToastUpdate<Data> & { id?: string }, upsert: boolean) {
    // An updater may have changed the manager, so read the toast again.
    let previous = this.#find(id)
    if (!previous || previous.transitionStatus === 'ending') return

    let { id: _ignored, ...updates } = fields
    let textChanged = (['title', 'description', 'priority'] as const).some(
      (key) => key in updates && updates[key] !== previous[key],
    )
    let next: ToastObject<Data> = {
      ...previous,
      ...updates,
      updateKey: previous.updateKey + 1,
      announcement: upsert || textChanged ? ++this.#announcements : previous.announcement,
    }
    this.#set(this.#toasts.map((toast) => (toast.id === id ? next : toast)))

    let timeout = this.#duration(next)
    if (timeout === 0) this.#clearTimer(id)
    else if (upsert || 'timeout' in updates || previous.type === 'loading' || !this.#timers.has(id))
      this.#schedule(next)
  }

  #close(closing: ToastObject<Data>[], reason: ToastCloseReason) {
    if (closing.length === 0) return
    let ids = new Set(closing.map((toast) => toast.id))
    for (let id of ids) this.#clearTimer(id)

    let next = this.#toasts.map((toast) =>
      ids.has(toast.id) ? { ...toast, transitionStatus: 'ending' as const, closeReason: reason } : toast,
    )
    this.#set(applyLimit(next, this.#limit))

    for (let toast of next) {
      if (ids.has(toast.id)) dispatch(this, new ToastCloseEvent(toast, reason))
    }
    // Without an element to animate, a closing toast leaves at once, unless
    // a close listener already showed a new toast with its id.
    for (let id of ids) {
      if (!this.#elements.has(id) && this.#find(id)?.transitionStatus === 'ending') this.remove(id)
    }
  }

  #duration(toast: ToastObject<Data>) {
    let timeout = toast.timeout ?? this.#timeout
    return toast.type === 'loading' || isPersistent(timeout) ? 0 : timeout
  }

  #schedule(toast: ToastObject<Data>) {
    this.#clearTimer(toast.id)
    let remaining = this.#duration(toast)
    if (remaining === 0) return
    let timer: Timer = { remaining, startedAt: 0 }
    this.#timers.set(toast.id, timer)
    if (!this.paused) this.#start(toast.id, timer)
  }

  #start(id: string, timer: Timer) {
    timer.startedAt = performance.now()
    timer.handle = setTimeout(() => {
      this.#timers.delete(id)
      let toast = this.#find(id)
      if (toast && toast.transitionStatus !== 'ending') this.#close([toast], 'timeout')
    }, timer.remaining)
  }

  #stop(timer: Timer) {
    if (timer.handle === undefined) return
    clearTimeout(timer.handle)
    timer.handle = undefined
    timer.remaining = Math.max(0, timer.remaining - (performance.now() - timer.startedAt))
  }

  #clearTimer(id: string) {
    clearTimeout(this.#timers.get(id)?.handle)
    this.#timers.delete(id)
  }
}

export type { ToastManager }

/**
 * Creates the toasts of one viewport: add(), update(), close() and promise()
 * show and change them, and items lists them, newest first. It dispatches
 * change after every change, close when a toast starts to close, and remove
 * once it left. Render its viewport with toast.viewport() before you add a
 * toast: until one shows them, add() throws.
 */
export function createToastManager<Data = unknown>(options?: ToastManagerOptions): ToastManager<Data> {
  return new ToastManager<Data>(options)
}

function managerOf(toast: ToastObject<any>, part: string) {
  let manager = owners.get(toast)
  if (!manager) throw new Error(`${part} takes a toast from a toast manager's items`)
  return manager
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const text = (size: 'xs' | 'sm'): Styles => ({
  fontSize: `var(--text-${size})`,
  lineHeight: `var(--text-${size}--line-height)`,
})
// shadcn animates the stack over 500ms. Deriving it from the motion token
// keeps it at 0s for reduced motion.
const stackDuration = 'calc(var(--duration-normal) * 2.5)'
const stackEase = 'cubic-bezier(0.22, 1, 0.36, 1)'

// Adds custom properties to the host's own style, whether it's an object or a string.
function withProperties(style: unknown, properties: Record<string, string | null>): Props<'div'>['style'] {
  if (typeof style === 'string') {
    let own = Object.entries(properties)
      .filter(([, value]) => value !== null)
      .map(([name, value]) => `${name}: ${value}`)
      .join('; ')
    return `${style};${own}` as Props<'div'>['style']
  }
  return { ...(style as object | undefined), ...properties } as Props<'div'>['style']
}

const modifierNames: Record<string, string> = { altKey: 'Alt', ctrlKey: 'Ctrl', metaKey: 'Meta', shiftKey: 'Shift' }

/** Names a hotkey for people, such as F6 or Alt+T. */
export function describeHotkey(hotkey: readonly string[]) {
  return hotkey.map((key) => modifierNames[key] ?? key.replace(/^Key|^Digit/, '')).join('+')
}

/** Whether a key press matches a hotkey: every entry is a pressed modifier, such as altKey, or the key's code or key. */
export function matchesHotkey(event: KeyboardEvent, hotkey: readonly string[]) {
  return (
    hotkey.length > 0 &&
    hotkey.every((key) =>
      key in modifierNames ? Boolean(event[key as 'altKey']) : event.code === key || event.key === key,
    )
  )
}

const isKeyboardFocus = (element: Element | null) => {
  try {
    return element?.matches(':focus-visible') ?? false
  } catch {
    return true
  }
}

/** Focuses the first candidate that takes focus, and says whether one did. */
function focusFirst(candidates: readonly HTMLElement[]) {
  return candidates.some((candidate) => {
    candidate.focus()
    return candidate.ownerDocument.activeElement === candidate
  })
}

/** Returns focus to where it came from, the page or an element, and says whether it did. */
function returnFocus(link: ViewportLink, region: HTMLElement) {
  let doc = region.ownerDocument
  let target = link.returnFocus ?? doc.body
  if (target === doc.body) (doc.activeElement as HTMLElement | null)?.blur()
  else target.focus()
  let returned = !region.contains(doc.activeElement)
  if (returned) link.returnFocus = null
  return returned
}

export interface ToastViewportOptions {
  /** The manager whose toasts this region shows. */
  manager: ToastManager<any>
  /** The corner or edge it sits at. Start and end follow the text direction. Defaults to bottom-end. */
  position?: ToastPosition
  /** The region's name. The hotkey is added to it. Defaults to Notifications. */
  label?: string
  /** The keys that move focus to the newest toast and back. Each entry is a modifier, such as altKey, or a key code. Defaults to F6. */
  hotkey?: string[]
  /** Keeps the stack open, as hover and keyboard focus do. */
  expanded?: boolean
}

const viewportRule = css({
  position: 'fixed',
  zIndex: 50,
  insetInline: space(4),
  marginInline: 'auto',
  maxWidth: '24rem',
  pointerEvents: 'none',
  '&[data-position^="bottom"]': { bottom: space(4) },
  '&[data-position^="top"]': { top: space(4) },
  '@media (min-width: 40rem)': {
    width: '100%',
    '&[data-position$="-start"]': { insetInlineEnd: 'auto', marginInline: 0 },
    '&[data-position$="-end"]': { insetInlineStart: 'auto', marginInline: 0 },
  },
})

/**
 * Two hidden live regions beside the viewport, a status for low priority and
 * an alert for high. Each announcement adds one element, which stays while
 * its toast is open, so a render never repeats it and the buttons aren't read.
 */
function createAnnouncerRegions(section: HTMLElement, signal: AbortSignal) {
  let doc = section.ownerDocument
  let container = doc.createElement('div')
  container.setAttribute('data-slot', 'toast-announcer')
  Object.assign(container.style, visuallyHidden as Partial<CSSStyleDeclaration>)
  let regions = { low: doc.createElement('div'), high: doc.createElement('div') }
  regions.low.setAttribute('role', 'status')
  regions.low.setAttribute('aria-live', 'polite')
  regions.high.setAttribute('role', 'alert')
  regions.high.setAttribute('aria-live', 'assertive')
  for (let region of [regions.low, regions.high]) {
    region.setAttribute('aria-atomic', 'false')
    container.append(region)
  }
  section.after(container)
  signal.addEventListener('abort', () => container.remove())

  let entries = new Map<string, { key: number; element: HTMLElement }>()
  return {
    announce(id: string, key: number, phrases: readonly string[], high: boolean) {
      let entry = entries.get(id)
      if (entry?.key === key) return
      entry?.element.remove()
      let element = doc.createElement('div')
      for (let phrase of phrases) element.append(Object.assign(doc.createElement('div'), { textContent: phrase }))
      ;(high ? regions.high : regions.low).append(element)
      entries.set(id, { key, element })
    },
    /** Takes out the announcements of toasts that closed or left. */
    keep(open: ReadonlySet<string>) {
      for (let [id, entry] of entries) {
        if (open.has(id)) continue
        entry.element.remove()
        entries.delete(id)
      }
    },
  }
}

const viewportRole = createMixin<HTMLElement, [options: ToastViewportOptions]>((handle) => {
  // Remix reads handle.signal only during setup, render and lifecycle callbacks, so keep it for listeners and tasks.
  let lifetime = handle.signal
  let options: ToastViewportOptions
  let section: HTMLElement | null = null
  let connection: { manager: ToastManager<any>; controller: AbortController; link: ViewportLink } | null = null
  let touchOutside: AbortController | undefined

  function sync() {
    if (connection && (connection.manager !== options.manager || !section)) {
      connection.controller.abort()
      connection = null
    }
    if (connection || !section) return
    let node = section
    let manager = options.manager
    let controller = new AbortController()
    let { signal } = controller
    let doc = node.ownerDocument
    let win = doc.defaultView ?? window
    let regions = createAnnouncerRegions(node, signal)
    let link: ViewportLink = {
      position: options.position ?? 'bottom-end',
      expanded: Boolean(options.expanded),
      returnFocus: null,
      announce: regions.announce,
    }
    connection = { manager, controller, link }

    manager.addEventListener(
      'change',
      () => {
        regions.keep(new Set(manager.items.filter((t) => t.transitionStatus !== 'ending').map((t) => t.id)))
        if (!lifetime.aborted) void handle.update()
      },
      { signal },
    )
    internals.get(manager)!.connect(link, signal)

    let syncHidden = () => (doc.hidden ? manager.pause('hidden') : manager.resume('hidden'))
    syncHidden()
    doc.addEventListener('visibilitychange', syncHidden, { signal })
    // A window already in the background sends no blur.
    if (!doc.hasFocus()) manager.pause('blur')
    win.addEventListener('blur', (event) => event.target === win && manager.pause('blur'), { signal })
    win.addEventListener('focus', (event) => event.target === win && manager.resume('blur'), { signal })

    doc.addEventListener(
      'keydown',
      (event) => {
        if (event.defaultPrevented || !matchesHotkey(event, options.hotkey ?? ['F6'])) return
        if (node.contains(doc.activeElement)) {
          // The hotkey again returns to where you were, if it can.
          if (returnFocus(link, node)) event.preventDefault()
          return
        }
        let from = doc.activeElement instanceof win.HTMLElement ? doc.activeElement : null
        // Under a modal dialog, no toast takes focus: leave the key to the page.
        if (!focusFirst(internals.get(manager)!.focusable())) return
        event.preventDefault()
        link.returnFocus = from
      },
      { signal },
    )
  }

  handle.addEventListener('insert', (event) => {
    section = event.node
    sync()
  })
  handle.addEventListener('remove', () => {
    section = null
    touchOutside?.abort()
    sync()
  })

  return (next, props) => {
    let previous = options
    options = next
    if (section && previous?.manager !== next.manager) handle.queueTask(sync)
    let { manager, position = 'bottom-end', label = 'Notifications', hotkey = ['F6'], expanded = false } = next
    let open = expanded || manager.expanded
    if (connection) Object.assign(connection.link, { position, expanded })

    let front = manager.items.find((toast) => toast.transitionStatus !== 'ending')
    let frontHeight = front ? manager.height(front.id) : undefined

    return (
      <handle.element
        data-position={position}
        data-expanded={open ? '' : undefined}
        style={withProperties(props.style, {
          '--toast-frontmost-height': frontHeight === undefined ? null : `${frontHeight}px`,
        })}
        mix={[
          attrs({
            'data-slot': 'toast-viewport',
            'aria-label': hotkey.length > 0 ? `${label} (${describeHotkey(hotkey)})` : label,
          }),
          on('pointerenter', (event) => {
            if (event.pointerType !== 'touch') options.manager.pause('hover')
          }),
          on('pointermove', (event) => {
            if (event.pointerType !== 'touch') options.manager.pause('hover')
          }),
          on('pointerleave', (event) => {
            if (event.pointerType !== 'touch') options.manager.resume('hover')
          }),
          on('pointerdown', (event) => {
            let target = event.target as Element
            if (!target.closest('[data-slot="toast"]')) return
            let current = options.manager
            current.pause('interaction')
            let viewport = event.currentTarget
            let doc = viewport.ownerDocument
            let release = new AbortController()
            let end = () => {
              release.abort()
              current.resume('interaction')
            }
            lifetime.addEventListener('abort', () => release.abort(), { signal: release.signal })
            doc.addEventListener('pointerup', end, { signal: release.signal })
            doc.addEventListener('pointercancel', end, { signal: release.signal })

            // There is no hover on a touch screen: a tap opens the stack until a tap lands outside it.
            if (event.pointerType !== 'touch') return
            current.pause('hover')
            touchOutside?.abort()
            touchOutside = new AbortController()
            let outside = touchOutside
            lifetime.addEventListener('abort', () => outside.abort(), { signal: outside.signal })
            doc.addEventListener(
              'pointerdown',
              (later) => {
                if (viewport.contains(later.target as Node)) return
                outside.abort()
                current.resume('hover')
              },
              { capture: true, signal: outside.signal },
            )
          }),
          on('focusin', (event) => {
            let viewport = event.currentTarget
            let from = event.relatedTarget
            let win = viewport.ownerDocument.defaultView ?? window
            if (connection && from instanceof win.HTMLElement && !viewport.contains(from)) {
              connection.link.returnFocus = from
            }
            if (isKeyboardFocus(event.target as Element)) options.manager.pause('focus')
          }),
          on('focusout', (event) => {
            let viewport = event.currentTarget
            let current = options.manager
            // Chromium reports a focused element that is being removed as a blur
            // to nowhere. Decide once the removal is done.
            queueMicrotask(() => {
              if (!viewport.contains(viewport.ownerDocument.activeElement)) current.resume('focus')
            })
          }),
        ]}
      />
    )
  }
})

/**
 * Makes your `<section>` the fixed region a manager's toasts show in, named
 * Notifications (F6). It pauses the timers while a pointer is over it,
 * keyboard focus is in it, the page is hidden or the window lost focus, and
 * expands the stack on hover and focus. The hotkey moves focus to the newest
 * toast and back. Once its script runs, two hidden live regions beside it
 * announce each toast once: a status for low priority, an alert for high.
 * Until a viewport shows a manager's toasts, its add() throws.
 */
function viewport(options: ToastViewportOptions): MixInput<HTMLElement> {
  return [viewportRule, viewportRole(options)]
}

export interface ToastItemOptions {
  /** The directions a swipe dismisses it in. Defaults to toward the screen edge and toward the end of the line. An empty list turns swiping off. */
  swipeDirection?: ToastSwipeDirection | ToastSwipeDirection[]
  /** Whether Escape and swipes close it. Defaults to true. */
  dismissible?: boolean
}

const swipeThreshold = 40
const swipeIgnore = 'button, a, input, select, textarea, [role="button"], [data-swipe-ignore]'

// The viewport's state reaches a toast through its attributes, so these hold wherever the item sits in it.
const inTopViewport = ':where([data-slot="toast-viewport"][data-position^="top"]) &'

const itemRule = css(
  mergeStyles({
    '--gap': '0.75rem',
    '--peek': '0.75rem',
    '--lift': '-1',
    '--index': 'var(--toast-index, 0)',
    '--swipe-x': 'var(--toast-swipe-movement-x, 0px)',
    '--swipe-y': 'var(--toast-swipe-movement-y, 0px)',
    '--own-height': 'var(--toast-height, auto)',
    '--height': 'var(--toast-frontmost-height, var(--own-height))',
    '--scale': 'max(0, 1 - var(--index) * 0.1)',
    '--shrink': 'calc(1 - var(--scale))',
    '--offset-y': 'calc(var(--lift) * (var(--toast-offset-y, 0px) + var(--index) * var(--gap)) + var(--swipe-y))',
    pointerEvents: 'auto',
    position: 'absolute',
    insetInlineEnd: 0,
    bottom: 0,
    zIndex: 'calc(1000 - var(--index))',
    boxSizing: 'border-box',
    width: '100%',
    height: 'var(--height)',
    margin: 0,
    transformOrigin: 'bottom',
    border: '1px solid var(--border)',
    borderRadius: keptRadius('xl', 'var(--radius-2xl)'),
    backgroundColor: 'var(--popover)',
    color: 'var(--popover-foreground)',
    boxShadow: 'var(--shadow-lg)',
    userSelect: 'none',
    touchAction: 'none',
    transform:
      'translateX(var(--swipe-x)) translateY(calc(var(--swipe-y) + var(--lift) * (var(--index) * var(--peek) + var(--shrink) * var(--toast-height, 0px)))) scale(var(--scale))',
    transition: `transform ${stackDuration} ${stackEase}, opacity ${stackDuration}, height calc(var(--duration-normal) * 0.75)`,
    '@starting-style': { transform: 'translateY(calc(var(--lift) * -150%))' },
    // Bridges the gap between expanded toasts, so the pointer stays over the stack.
    '&::after': {
      content: '""',
      position: 'absolute',
      top: '100%',
      insetInlineStart: 0,
      width: '100%',
      height: 'calc(var(--gap) + 1px)',
    },
    [inTopViewport]: {
      '--lift': '1',
      top: 0,
      bottom: 'auto',
      transformOrigin: 'top',
      '&::after': { top: 'auto', bottom: '100%' },
    },
    '&[data-expanded]': {
      height: 'var(--own-height)',
      transform: 'translateX(var(--swipe-x)) translateY(var(--offset-y))',
    },
    '&[data-swiping]': { transition: 'none' },
    '&[data-limited]': { opacity: 0 },
    '&[data-ending-style]': { pointerEvents: 'none' },
    '&[data-ending-style]:not([data-limited]):not([data-swipe-direction])': {
      opacity: 0,
      transform: 'translateY(calc(var(--lift) * -150%))',
    },
    '&[data-ending-style][data-swipe-direction="down"]': { transform: 'translateY(calc(var(--swipe-y) + 150%))' },
    '&[data-ending-style][data-swipe-direction="up"]': { transform: 'translateY(calc(var(--swipe-y) - 150%))' },
    '&[data-ending-style][data-swipe-direction="left"]': {
      transform: 'translateX(calc(var(--swipe-x) - 150%)) translateY(var(--offset-y))',
    },
    '&[data-ending-style][data-swipe-direction="right"]': {
      transform: 'translateX(calc(var(--swipe-x) + 150%)) translateY(var(--offset-y))',
    },
  }),
)

function defaultSwipeDirections(position: ToastPosition, element: Element): ToastSwipeDirection[] {
  let rtl = getComputedStyle(element).direction === 'rtl'
  return [position.startsWith('top') ? 'up' : 'down', rtl ? 'left' : 'right']
}

/** Measures the height a toast takes without the stack's clamp. */
function naturalHeight(element: HTMLElement) {
  let height = element.style.height
  element.style.height = 'auto'
  let natural = element.offsetHeight
  element.style.height = height
  return natural
}

/** Moves focus out of a closing toast: to the next open toast, the previous one, or where it was before. */
function moveFocusOut(element: HTMLElement, manager: ToastManager<any>) {
  let doc = element.ownerDocument
  if (!element.contains(doc.activeElement)) return
  let own = internals.get(manager)!
  let open = own.focusable()
  let next = open.filter((toast) => element.compareDocumentPosition(toast) & Node.DOCUMENT_POSITION_FOLLOWING)
  let previous = open.filter((toast) => !next.includes(toast)).reverse()
  if (focusFirst([...next, ...previous])) return
  let region = element.closest<HTMLElement>('[data-slot="toast-viewport"]') ?? element
  if (!own.viewport || !returnFocus(own.viewport, region)) (doc.activeElement as HTMLElement).blur()
}

const partType = 'remixcn:toast-part'
type PartName = 'title' | 'description'

/**
 * A part tells its toast it's there, or asks it to close. It bubbles to the
 * nearest toast.item(), which takes it.
 */
class ToastPartEvent extends Event {
  readonly part: PartName | 'close'
  readonly element: HTMLElement | null
  readonly until: AbortSignal | null

  constructor(part: PartName | 'close', element: HTMLElement | null = null, until: AbortSignal | null = null) {
    super(partType, { bubbles: true })
    this.part = part
    this.element = element
    this.until = until
  }
}

const itemRole = createMixin<HTMLElement, [toast: ToastObject<any>, options: ToastItemOptions]>((handle) => {
  let lifetime = handle.signal
  let element: HTMLElement | null = null
  let current: ToastObject<any>
  let options: ToastItemOptions = {}
  let manager: ToastManager<any>
  let attachment: { id: string; manager: ToastManager<any>; controller: AbortController } | null = null
  let exiting: string | undefined
  let swipedTo: ToastSwipeDirection | undefined
  // Set once focus has left a closing toast: it then turns inert for the rest of its exit.
  let handedOff = false
  let allowed: ToastSwipeDirection[] = []
  let parts: Partial<Record<PartName, HTMLElement>> = {}
  let announced: number | undefined
  let announcing = false

  let update = () => {
    if (!lifetime.aborted && element) void handle.update()
  }

  function attach() {
    if (attachment && (attachment.id !== current.id || attachment.manager !== manager || !element)) {
      attachment.controller.abort()
      attachment = null
    }
    if (attachment || !element) return
    attachment = { id: current.id, manager, controller: new AbortController() }
    internals.get(manager)!.attach(current.id, element, attachment.controller.signal)
  }

  // Waits until every part that rendered with the toast has joined, so its text is announced once.
  function scheduleAnnouncement() {
    if (announcing) return
    announcing = true
    queueMicrotask(() => {
      announcing = false
      announce()
    })
  }

  function announce() {
    let link = internals.get(manager)?.viewport
    if (!element || !link || current.transitionStatus === 'ending' || announced === current.announcement) return
    let phrases = [parts.title, parts.description].flatMap((part) => (part ? [spokenText(part)] : [])).filter(Boolean)
    if (phrases.length === 0) return
    announced = current.announcement
    link.announce(current.id, current.announcement, phrases, current.priority === 'high')
  }

  function setMovement(x: number, y: number) {
    element?.style.setProperty('--toast-swipe-movement-x', `${x}px`)
    element?.style.setProperty('--toast-swipe-movement-y', `${y}px`)
  }

  // Movement toward a direction that doesn't dismiss is damped.
  function follow(dx: number, dy: number) {
    let x = allowed.includes(dx < 0 ? 'left' : 'right') ? dx : dx * 0.2
    let y = allowed.includes(dy < 0 ? 'up' : 'down') ? dy : dy * 0.2
    setMovement(x, y)
  }

  let listening: AbortController | null = null

  handle.addEventListener('insert', (event) => {
    let node = event.node
    element = node
    attach()
    listening?.abort()
    listening = new AbortController()
    let { signal } = listening
    let observer = new ResizeObserver(() => {
      if (!node.hasAttribute('data-ending-style')) internals.get(manager)?.setHeight(current.id, naturalHeight(node))
    })
    observer.observe(node)
    signal.addEventListener('abort', () => observer.disconnect())
    node.addEventListener(
      partType,
      (partEvent) => {
        let { part, element: partElement, until } = partEvent as ToastPartEvent
        partEvent.stopPropagation()
        if (part === 'close') {
          if (current.transitionStatus !== 'ending') manager.close(current.id)
          return
        }
        if (!partElement || !until || until.aborted) return
        parts[part] = partElement
        until.addEventListener('abort', () => {
          if (parts[part] !== partElement) return
          delete parts[part]
          update()
        })
        update()
        scheduleAnnouncement()
      },
      { signal },
    )
  })

  handle.addEventListener('remove', () => {
    listening?.abort()
    listening = null
    element = null
    attach()
  })

  return (item, nextOptions, props) => {
    current = item
    options = nextOptions
    manager = managerOf(item, 'toast.item()')
    let own = internals.get(manager)!
    let { swipeDirection, dismissible = true } = options
    let ending = item.transitionStatus === 'ending'
    let layout = manager.layout().get(item.id) ?? { index: 0, offsetY: 0 }
    let height = manager.height(item.id)
    let expanded = Boolean(own.viewport?.expanded) || manager.expanded
    let high = item.priority === 'high'

    if (!ending) {
      exiting = undefined
      swipedTo = undefined
      handedOff = false
    } else if (exiting !== item.id) {
      exiting = item.id
      let id = item.id
      let owner = manager
      handle.queueTask(() => {
        if (!element) return
        let node = element
        // Move focus first: an element that turns inert while it has focus drops it to the page.
        moveFocusOut(node, owner)
        handedOff = true
        update()
        // Wait for the exit transitions. Reduced motion has none, so the toast leaves at once.
        void Promise.allSettled(node.getAnimations().map((animation) => animation.finished)).then(() => {
          if (node.isConnected && owner.items.some((toast) => toast.id === id && toast.transitionStatus === 'ending')) {
            owner.remove(id)
          }
        })
      })
    }

    handle.queueTask(() => {
      attach()
      if (element && !ending) own.setHeight(item.id, naturalHeight(element))
      scheduleAnnouncement()
    })

    let directions = swipeDirection === undefined ? undefined : [swipeDirection].flat()
    let title = parts.title?.isConnected ? parts.title : undefined
    let description = parts.description?.isConnected ? parts.description : undefined

    return (
      <handle.element
        data-type={item.type}
        data-priority={high ? 'high' : 'low'}
        data-front={layout.index === 0 ? '' : undefined}
        data-expanded={expanded ? '' : undefined}
        data-limited={item.limited ? '' : undefined}
        data-ending-style={ending ? '' : undefined}
        data-swipe-direction={ending ? swipedTo : undefined}
        aria-modal="false"
        aria-labelledby={(title ?? description)?.id || undefined}
        aria-describedby={title && description ? description.id || undefined : undefined}
        inert={item.limited || (ending && handedOff)}
        style={withProperties(props.style, {
          '--toast-index': String(layout.index),
          '--toast-offset-y': `${layout.offsetY}px`,
          '--toast-height': height === undefined ? null : `${height}px`,
        })}
        mix={[
          attrs({ 'data-slot': 'toast', role: high ? 'alertdialog' : 'dialog', tabIndex: 0 }),
          drag({
            disabled: !dismissible || ending,
            canStart: (press) => {
              if ((press.target as Element).closest(swipeIgnore)) return false
              if (!element) return false
              allowed = directions ?? defaultSwipeDirections(own.viewport?.position ?? 'bottom-end', element)
              return allowed.length > 0
            },
          }),
          on(dragStartType, (event) => {
            event.currentTarget.setAttribute('data-swiping', '')
            follow(event.deltaX, event.deltaY)
          }),
          on(dragMoveType, (event) => follow(event.deltaX, event.deltaY)),
          on(dragEndType, (event) => {
            event.currentTarget.removeAttribute('data-swiping')
            let { deltaX: dx, deltaY: dy } = event
            let horizontal = Math.abs(dx) >= Math.abs(dy)
            let direction: ToastSwipeDirection = horizontal ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down'
            let distance = horizontal ? Math.abs(dx) : Math.abs(dy)
            if (allowed.includes(direction) && distance >= swipeThreshold) {
              swipedTo = direction
              manager.close(current.id)
            } else {
              setMovement(0, 0)
            }
          }),
          on(dragCancelType, (event) => {
            event.currentTarget.removeAttribute('data-swiping')
            setMovement(0, 0)
          }),
          on('keydown', (event) => {
            let closing = current.transitionStatus === 'ending'
            if (event.key !== 'Escape' || event.defaultPrevented || options.dismissible === false || closing) return
            event.preventDefault()
            manager.close(current.id)
          }),
        ]}
      />
    )
  }
})

/**
 * Makes your element one toast of a manager's items: a non-modal dialog, or an
 * alertdialog for high priority, named by its toast.title(). It's focusable,
 * Escape closes it, and a swipe toward an allowed direction dismisses it. A
 * closing toast stays until its exit ends, then leaves the manager's items.
 * Limited and closing toasts can't be used. Key it by the toast's id.
 */
function item(toast: ToastObject<any>, options: ToastItemOptions = {}): MixInput<HTMLElement> {
  return [itemRule, itemRole(toast, options)]
}

// Each styled role returns its rule first, so a css() you mix in after it wins.
const slot = (name: string) =>
  createMixin<HTMLElement>((handle) => () => <handle.element mix={attrs({ 'data-slot': name })} />)

const contentRule = css(
  mergeStyles({
    display: 'flex',
    // On a narrow screen or with large text, the buttons wrap below the text.
    flexWrap: 'wrap',
    boxSizing: 'border-box',
    height: '100%',
    alignItems: 'center',
    gap: space(3),
    overflow: 'hidden',
    padding: space(4),
    transitionProperty: 'opacity',
    transitionDuration: 'calc(var(--duration-normal) * 1.25)',
    transitionTimingFunction: stackEase,
    // Behind the front toast of a closed stack, the content fades out.
    ':where([data-slot="toast"]:not([data-front]):not([data-expanded])) > &': { opacity: 0 },
  }),
)
const contentRole = slot('toast-content')

/** Lays out a toast's icon, text and buttons in a row. Behind the front toast of a closed stack it fades out. */
function content(): MixInput<HTMLElement> {
  return [contentRule, contentRole()]
}

export interface ToastPartOptions {
  /** The toast's type, such as its item's type, which the part writes as data-type for your styles. */
  type?: string
}

// A title or description joins its toast once it's in the page, until it's removed.
const partRole = (part: PartName) =>
  createMixin<HTMLElement, [options: ToastPartOptions]>((handle) => {
    let joined: AbortController | null = null
    handle.addEventListener('insert', (event) => {
      let node = event.node
      handle.queueTask(() => {
        joined?.abort()
        joined = new AbortController()
        node.dispatchEvent(new ToastPartEvent(part, node, joined.signal))
      })
    })
    handle.addEventListener('remove', () => {
      joined?.abort()
      joined = null
    })
    return (options) => (
      <handle.element
        data-type={options.type}
        mix={attrs({ id: `${handle.id}-${part}`, 'data-slot': `toast-${part}` })}
      />
    )
  })

const titleRule = css({ ...text('sm'), margin: 0, fontWeight: 500, overflowWrap: 'anywhere' })
const titleRole = partRole('title')

/** Makes your heading its toast's name. Its text is announced with the description. */
function title(options: ToastPartOptions = {}): MixInput<HTMLElement> {
  return [titleRule, titleRole(options)]
}

const descriptionRule = css({ ...text('sm'), margin: 0, color: 'var(--muted-foreground)', overflowWrap: 'anywhere' })
const descriptionRole = partRole('description')

/** Makes your paragraph its toast's description. It names a toast without a title. */
function description(options: ToastPartOptions = {}): MixInput<HTMLElement> {
  return [descriptionRule, descriptionRole(options)]
}

const actionRule = css({ flexShrink: 0 })
// The part's own slot wins over button()'s default, whatever order the mix lists them in.
const actionRole = createMixin<HTMLElement, [options: ToastPartOptions]>((handle) => (options) => (
  <handle.element data-slot="toast-action" data-type={options.type} />
))

/** Marks your button as the toast's action, which doesn't shrink. Your on('click') says what it does. Mix button() in for its look. */
function action(options: ToastPartOptions = {}): MixInput<HTMLElement> {
  return [actionRule, actionRole(options)]
}

const closeRule = css({
  position: 'relative',
  flexShrink: 0,
  color: 'var(--muted-foreground)',
  '&:hover': { color: 'var(--foreground)' },
  // A larger hit area, as shadcn's after:-inset-2.
  '&::after': { content: '""', position: 'absolute', inset: '-0.5rem' },
})

const closeRole = createMixin<HTMLButtonElement, [options: ToastPartOptions]>((handle) => (options) => (
  <handle.element
    type="button"
    data-slot="toast-close"
    data-type={options.type}
    mix={[
      on('click', (event) => {
        if (!event.defaultPrevented) event.currentTarget.dispatchEvent(new ToastPartEvent('close'))
      }),
    ]}
  />
))

/**
 * Makes your button close its toast, unless your click handler calls
 * preventDefault(). Write its name, such as aria-label="Close toast", and mix
 * button({ variant: 'ghost', size: 'icon-sm' }) in for shadcn's look.
 */
function close(options: ToastPartOptions = {}): MixInput<HTMLButtonElement> {
  return [closeRule, closeRole(options)]
}

const iconRule = css({
  display: 'inline-flex',
  flexShrink: 0,
  '& svg': { width: '1rem', height: '1rem', pointerEvents: 'none' },
  '&[data-type="error"]': { color: 'var(--destructive)' },
  '&[data-type="loading"] svg': {
    animation: 'remixcn-toast-spin 1s linear infinite',
    // Reduced motion keeps the ring still; the text still says it's loading.
    '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
  },
  '@keyframes remixcn-toast-spin': { to: { transform: 'rotate(360deg)' } },
})

const iconRole = createMixin<HTMLElement, [options: ToastPartOptions]>((handle) => (options) => (
  <handle.element data-type={options.type} mix={attrs({ 'data-slot': 'toast-icon', 'aria-hidden': 'true' })} />
))

/** Holds a toast's status icon, hidden from assistive technology, since the text says the same. Its type error draws it in the destructive color, and loading spins it. */
function icon(options: ToastPartOptions = {}): MixInput<HTMLElement> {
  return [iconRule, iconRole(options)]
}

/** Toast's role mixins: the viewport, each toast, and its parts. */
export const toast = {
  viewport,
  item,
  content,
  title,
  description,
  action,
  close,
  icon,
}

const typeIcons: Record<ToastType, () => RemixNode> = {
  success: () => <CircleCheckIcon />,
  info: () => <InfoIcon />,
  warning: () => <TriangleAlertIcon />,
  error: () => <OctagonXIcon />,
  loading: () => <LoaderIcon />,
}

const textColumnRule = css({
  display: 'flex',
  flex: '1 1 7rem',
  minWidth: 0,
  flexDirection: 'column',
  gap: space(1),
})
// Keeps the buttons together at the end, also when they wrap below the text.
const buttonsRule = css({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'flex-end',
  alignItems: 'center',
  gap: space(2),
  maxWidth: '100%',
  marginInlineStart: 'auto',
})

/** The manager the Toaster shows: call toastManager.add() from browser code to show a toast in it. */
export const toastManager: ToastManager = createToastManager()

export interface ToasterProps {
  position?: ToastPosition
  /** The default timeout in milliseconds. Defaults to 5000; 0 keeps toasts until they're closed. */
  timeout?: number
  /** How many toasts show at once. Defaults to 3. */
  limit?: number
  /** The region's name. Defaults to Notifications. */
  label?: string
  /** Defaults to F6. */
  hotkey?: string[]
  /** Keeps the stack open. */
  expanded?: boolean
  /** The close buttons' name. Defaults to Close toast. */
  closeLabel?: string
}

/**
 * Shows the toasts of toastManager in a viewport, each with its icon, title,
 * description, action and close button. Render it once, at the end of
 * <body>, and call toastManager.add() from browser code. Its props
 * serialize, so it's a client entry of its own.
 */
export const Toaster = clientEntry(import.meta.url, function Toaster(handle: Handle<ToasterProps>) {
  let lifetime = handle.signal
  let subscribed = false

  return () => {
    let { timeout = 5000, limit = 3, closeLabel = 'Close toast', ...viewportOptions } = handle.props
    // Tasks run only in the browser, so the server never changes the shared
    // manager or keeps a listener on it between requests.
    handle.queueTask(() => {
      toastManager.configure({ timeout, limit })
      if (subscribed) return
      subscribed = true
      toastManager.addEventListener('change', () => void handle.update(), { signal: lifetime })
    })

    return (
      <section mix={toast.viewport({ manager: toastManager, ...viewportOptions })}>
        {toastManager.items.map((item) => {
          let { children: actionLabel, mix: actionMix, ...actionProps } = item.actionProps ?? {}
          let typeIcon = item.type && item.type in typeIcons ? typeIcons[item.type as ToastType]() : null
          return (
            <div key={item.id} mix={toast.item(item)}>
              <div mix={toast.content()}>
                {typeIcon ? <span mix={toast.icon({ type: item.type })}>{typeIcon}</span> : null}
                <div mix={textColumnRule}>
                  {item.title != null ? <h2 mix={toast.title({ type: item.type })}>{item.title}</h2> : null}
                  {item.description != null ? (
                    <p mix={toast.description({ type: item.type })}>{item.description}</p>
                  ) : null}
                </div>
                <div mix={buttonsRule}>
                  {actionLabel != null ? (
                    <button
                      {...actionProps}
                      mix={[button({ variant: 'outline', size: 'sm' }), toast.action({ type: item.type }), actionMix]}
                    >
                      {actionLabel}
                    </button>
                  ) : null}
                  <button
                    aria-label={closeLabel}
                    mix={[button({ variant: 'ghost', size: 'icon-sm' }), toast.close({ type: item.type })]}
                  >
                    <XIcon />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </section>
    )
  }
})

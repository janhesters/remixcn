// RemixCN State: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin, on, ref } from 'remix/component'
import type { MixinDescriptor } from 'remix/component'

/**
 * The value a Context component holds, owned by its caller while the caller
 * passes it, as a controlled prop, and by the Context otherwise.
 */
export interface Controllable<T> {
  /** The value to render now: the caller's, or the Context's own. */
  readonly value: T
  /** Whether the caller owns the value, because it passes one. */
  readonly controlled: boolean
  /**
   * Proposes `next`, announced from `target` with the cancelable event that
   * `change` makes. A listener that calls `preventDefault()` keeps the current
   * value. Otherwise the Context commits it, unless the caller owns the value,
   * which then changes only when the caller passes the new one. Proposing the
   * current value announces nothing. Returns whether the change was accepted.
   */
  set(next: T, target: EventTarget): boolean
}

export interface ControllableOptions<T> {
  /** Reads the caller's value, `undefined` while the caller leaves it to the Context. */
  value(): T | undefined
  /** The value the Context starts with while the caller passes none. */
  defaultValue: T
  /** Makes the event that announces a proposed value. */
  change(next: T): Event
  /** Renders the Context again after it commits a value of its own. */
  update(): void
  /** Whether two values are the same, `Object.is` by default. */
  equal?(a: T, b: T): boolean
}

/**
 * Keeps a Context component's value with Base UI's controlled and
 * uncontrolled rules. Call it once in setup and read `value` while
 * rendering.
 */
export function controllable<T>({
  value: read,
  defaultValue,
  change,
  update,
  equal = Object.is,
}: ControllableOptions<T>): Controllable<T> {
  let own = defaultValue

  let state: Controllable<T> = {
    get value() {
      let caller = read()
      return caller === undefined ? own : caller
    },
    get controlled() {
      return read() !== undefined
    },
    set(next, target) {
      if (equal(state.value, next)) return false
      if (!target.dispatchEvent(change(next))) return false
      if (!state.controlled) {
        own = next
        update()
      }
      return true
    },
  }

  return state
}

type EventKey = keyof Event

type ChangeMixin = MixinDescriptor<Element, any[]>

const listen = on as unknown as (type: string, handler: ChangeListener<any, any>, capture?: boolean) => ChangeMixin

/** An event that `defineChangeEvent()` defines: a bubbling, cancelable `Event` that carries its detail as read-only fields. */
export type ChangeEvent<Type extends string, Detail extends object> = Event & { readonly type: Type } & Readonly<Detail>

/** Reads the event type of a class `defineChangeEvent()` returns, such as `ChangeEventOf<typeof TabsChangeEvent>`. */
export type ChangeEventOf<Class> =
  Class extends ChangeEventClass<infer Type, any[], infer Detail> ? ChangeEvent<Type, Detail> : never

type ChangeListener<Type extends string, Detail extends object> = (
  event: ChangeEvent<Type, Detail> & { readonly currentTarget: Element },
  signal: AbortSignal,
) => void | Promise<void>

export interface ChangeEventClass<Type extends string, Args extends unknown[], Detail extends object> {
  new (...args: Args): ChangeEvent<Type, Detail>
  /** The event's type, such as `remixcn:tabs-change`. */
  readonly type: Type
  /**
   * Listens for the event on the element it's mixed into, also when it bubbles
   * up from an element inside it, as `on()` does.
   */
  on(handler: ChangeListener<Type, Detail>, capture?: boolean): ChangeMixin
}

/**
 * Defines the event a widget announces a proposed change with. `detail` turns
 * the constructor's arguments into the event's fields, such as
 * `(value: string) => ({ value })`. The event bubbles and is cancelable, so a
 * caller can veto the change with `preventDefault()` before the widget
 * commits it. Its `on()` is the widget's `on…Change()` mixin.
 */
export function defineChangeEvent<const Type extends string, Args extends unknown[], Detail extends object>(
  type: Type,
  detail: (...args: Args) => Detail & { [Key in EventKey]?: never },
): ChangeEventClass<Type, Args, Detail> {
  class DefinedChangeEvent extends Event {
    static readonly type = type

    static on(handler: ChangeListener<Type, Detail>, capture?: boolean) {
      return listen(type, handler, capture)
    }

    constructor(...args: Args) {
      super(type, { bubbles: true, cancelable: true })
      for (let [key, value] of Object.entries(detail(...args))) {
        if (key in this) throw new TypeError(`${type}: ${key} is a field of every Event, so a detail can't use it`)
        Object.defineProperty(this, key, { value, enumerable: true })
      }
    }
  }

  return DefinedChangeEvent as unknown as ChangeEventClass<Type, Args, Detail>
}

/** What reads a Context, such as the handle of a component or a mixin. */
export interface ContextReader {
  readonly context: { get(component: any): unknown }
}

const lastValues = new WeakMap<object, WeakMap<ContextReader, unknown>>()

/**
 * The value of the nearest `component` Context around `handle`, `undefined`
 * outside one. A part that leaves together with its Context keeps the value it
 * read last: since Remix 3.5, a removed Context lost its value before its parts
 * hear of it, such as by the `focusout` of a focused part or in a timer.
 */
export function readContext<Value>(handle: ContextReader, component: object): Value | undefined {
  let values = lastValues.get(component)
  if (!values) lastValues.set(component, (values = new WeakMap()))
  let value = handle.context.get(component)
  if (value === undefined) return values.get(handle) as Value | undefined
  values.set(handle, value)
  return value as Value
}

export interface RegistryEntry<Item> {
  readonly node: Element
  readonly item: Item
}

/**
 * The parts of one Context, such as a tab list's tabs, each with the item it
 * registered. A Context makes its own registry, so nested Contexts keep their
 * parts apart.
 */
export interface Registry<Item> {
  /** The registered parts, in document order. */
  entries(): RegistryEntry<Item>[]
  /** The item `node` registered, if it's a part. */
  get(node: Element): Item | undefined
  /** Calls `listener` after each change: a part added, removed, or registered with another item. */
  subscribe(listener: () => void, signal?: AbortSignal): void
  /** Registers `node` with `item`, or replaces its item. */
  set(node: Element, item: Item): void
  /** Removes `node`. */
  delete(node: Element): void
}

export interface RegistryOptions<Item> {
  /** Ends the registry, such as the Context's `handle.signal`: it forgets every part and listener, and takes no more. */
  signal?: AbortSignal
  /** Whether two items are the same, so registering the same one again changes nothing. Shallow by default. */
  equal?(a: Item, b: Item): boolean
}

function shallowEqual(a: unknown, b: unknown) {
  if (Object.is(a, b)) return true
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false

  let keys = Object.keys(a)
  if (keys.length !== Object.keys(b).length) return false
  return keys.every(
    (key) =>
      Object.hasOwn(b, key) && Object.is((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key]),
  )
}

function documentOrder(a: RegistryEntry<unknown>, b: RegistryEntry<unknown>) {
  if (a.node === b.node) return 0
  let position = a.node.compareDocumentPosition(b.node)
  if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1
  if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1
  return 0
}

/**
 * Makes the registry a Context's parts join with `registerPart()`, in place of
 * DOM queries and observers. Make it once in setup and share it through the
 * Context.
 */
export function createRegistry<Item>({ signal, equal = shallowEqual }: RegistryOptions<Item> = {}): Registry<Item> {
  let items = new Map<Element, Item>()
  let listeners = new Set<() => void>()
  let ended = signal?.aborted ?? false

  signal?.addEventListener(
    'abort',
    () => {
      ended = true
      items.clear()
      listeners.clear()
    },
    { once: true },
  )

  function notify() {
    for (let listener of listeners) listener()
  }

  return {
    entries() {
      return [...items].map(([node, item]) => ({ node, item })).sort(documentOrder)
    },
    get(node) {
      return items.get(node)
    },
    subscribe(listener, listenerSignal) {
      if (ended || listenerSignal?.aborted) return
      let entry = () => listener()
      listeners.add(entry)
      listenerSignal?.addEventListener('abort', () => listeners.delete(entry), { once: true })
    },
    set(node, item) {
      if (ended) return
      if (items.has(node) && equal(items.get(node) as Item, item)) return
      items.set(node, item)
      notify()
    },
    delete(node) {
      if (ended || !items.delete(node)) return
      notify()
    },
  }
}

const part = createMixin<Element, [registry: Registry<unknown>, item: unknown]>(
  (handle) => {
    let node: Element | undefined
    let registry: Registry<unknown> | undefined
    let item: unknown

    function leave() {
      if (node) registry?.delete(node)
    }

    let disposed = handle.signal
    disposed.addEventListener('abort', leave, { once: true })

    let attach = ref((inserted, signal) => {
      node = inserted
      registry?.set(inserted, item)
      signal.addEventListener(
        'abort',
        () => {
          if (node !== inserted) return
          leave()
          node = undefined
        },
        { once: true },
      )
    })

    return (nextRegistry, nextItem) => {
      if (nextRegistry !== registry) leave()
      registry = nextRegistry
      item = nextItem
      handle.queueTask((host) => {
        if (host === node && !disposed.aborted) registry?.set(host, item)
      })
      return attach
    }
  },
  { ssr: false },
)

/**
 * Registers its host with `registry` as a part with `item`, from the host's
 * insertion until its removal or this mixin's. A render with another item
 * replaces it, and one with another registry moves the part there. It adds
 * nothing to the server HTML.
 */
export function registerPart<Item>(registry: Registry<Item>, item: Item) {
  return part(registry as Registry<unknown>, item)
}

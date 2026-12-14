// RemixCN Field wiring: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin, Fragment } from 'remix/component'
import type { Handle, MixinFactory, MixinHandle, MixinType, RemixNode } from 'remix/component'

import { createRegistry, registerPart } from '#remixcn/lib/state.ts'
import type { Registry } from '#remixcn/lib/state.ts'

// Native markup needs none of this: a label's for and a control's id and
// aria-describedby link a field without a script. FieldContext is the
// optional way: it shares one field's ids, and its parts' mixins write the
// links. A part keeps what its own markup says: an authored id, a label's
// for, a control's aria-describedby, aria-labelledby or aria-invalid.
//
// The server writes each element's attributes before it renders the next
// one, and a control usually comes before its description and error. So the
// Context reads the parts in its own children first: each element written
// inline, inside elements and fragments, whose mix holds one of the part
// mixins. That reading gives the server's HTML and the first render in the
// browser the same ids and links. A part inside a component of its own isn't
// read; it links once the browser inserts it. In the browser, the parts
// register where they are, and the links follow the document's order.

export type FieldPartKind = 'label' | 'control' | 'description' | 'error'

export interface FieldContextProps {
  /**
   * The control's id, when the control writes none of its own. The other
   * parts' ids start with it, such as email-description. Without it, the
   * Context makes one of its own.
   */
  id?: string
  /**
   * Whether the control is invalid. Without it, the control is invalid while
   * an error part is rendered. A control's own aria-invalid stays.
   */
  invalid?: boolean
  children?: RemixNode
}

interface Seen {
  kind: FieldPartKind
  /** The id the part's markup writes. */
  id?: string
  /** The element's tag name, such as label or input. */
  tag: string
}

/** What a part registers where it is. */
interface FieldPart {
  kind: FieldPartKind
  id: string
  tag: string
  /** Whether its markup writes the id. */
  authored: boolean
  /** The part's mixin, so its own id never blocks it. */
  slot: object
}

/** What the Context shares with its parts. It stays the same object while the Context lives. */
export interface FieldModel {
  /** The parts where they are, in the browser. */
  readonly registry: Registry<FieldPart>
  /** The id of the control where it is, for its labels. */
  controlId(): string
  /** The control's tag name, once known. */
  controlTag(): string | undefined
  /** Lets go of the id a part claimed, once its markup writes its own or it leaves. */
  release(slot: object): void
  /** The id a part with no id of its own takes, which no other part has, and which stays its own until another part's markup writes it. */
  claim(slot: object, kind: FieldPartKind): string
  /** Whether the id a part claimed is still its own. */
  holds(slot: object): boolean
  /** After a commit: tells the parts when the order or ids changed, also when the same elements only moved. */
  settle(): void
  /** The ids of the parts of these kinds, in the document's order. */
  ids(...kinds: FieldPartKind[]): string[]
  /** Whether the control is invalid, as the Context says or an error part shows. */
  invalid(): boolean
  /** Whether every label is a <label> element the control's tag takes. */
  labelsNative(controlTag: string): boolean
  /** Calls back after the parts change, until the signal aborts. */
  watch(listener: () => void, signal: AbortSignal): void
}

const labelable = new Set(['button', 'input', 'meter', 'output', 'progress', 'select', 'textarea'])

const suffix: Record<FieldPartKind, string> = {
  label: '-label',
  control: '',
  description: '-description',
  error: '-error',
}

const kinds = ['label', 'control', 'description', 'error'] as const

function splitIds(value: unknown): string[] {
  return typeof value === 'string' ? value.split(/\s+/).filter(Boolean) : []
}

function unique(ids: string[]): string[] {
  return [...new Set(ids)]
}

function authoredId(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() !== '' ? value : undefined
}

function createModel(signal: AbortSignal): FieldModel & {
  read(base: string, explicitId: string | undefined, invalid: boolean | undefined, children: RemixNode): void
} {
  let base = ''
  let explicit: string | undefined
  let declaredInvalid: boolean | undefined
  let seen: Seen[] = []
  let predicted = new Map<FieldPartKind, string[]>()
  let claimed = new Map<object, { kind: FieldPartKind; id: string; base: string }>()
  let listeners = new Set<() => void>()
  let notifying = false
  let settled = ''
  let registry = createRegistry<FieldPart>({ signal })

  function generated(kind: FieldPartKind, index: number) {
    let id = kind === 'control' ? (explicit ?? base) : `${base}${suffix[kind]}`
    return index === 0 ? id : `${id}-${index + 1}`
  }

  // Whether another part has the id: one whose markup writes it, as read or
  // where it is, or one that claimed it.
  function taken(id: string, slot?: object) {
    if (seen.some((part) => part.id === id)) return true
    for (let { item } of registry.entries()) {
      if (item.authored && item.id === id && item.slot !== slot) return true
    }
    for (let [owner, entry] of claimed) if (owner !== slot && entry.id === id) return true
    return false
  }

  // Whether the part still has the id it claimed: another part's markup may
  // write it since, or the Context's id changed.
  function holds(slot: object) {
    let current = claimed.get(slot)
    return current !== undefined && current.base === base && !taken(current.id, slot)
  }

  function mounted() {
    return registry.entries().filter(({ node }) => node.isConnected)
  }

  function ordered(): Array<{ kind: FieldPartKind; id: string; tag: string }> {
    let parts = mounted()
    if (parts.length > 0) return parts.map(({ item }) => item)
    return seen.map((part, index) => ({ kind: part.kind, tag: part.tag, id: part.id ?? predictedAt(index, part.kind) }))
  }

  // The id the reading predicts for the part at this place among those it saw.
  function predictedAt(index: number, kind: FieldPartKind) {
    let without = seen.slice(0, index + 1).filter((part) => part.kind === kind && part.id === undefined)
    return predicted.get(kind)?.[without.length - 1] ?? generated(kind, 0)
  }

  function notify() {
    if (notifying) return
    notifying = true
    queueMicrotask(() => {
      notifying = false
      for (let listener of listeners) listener()
    })
  }

  registry.subscribe(notify, signal)

  return {
    registry,
    read(nextBase, nextExplicit, invalid, children) {
      base = nextBase
      explicit = nextExplicit
      declaredInvalid = invalid
      seen = []
      collect(children, seen)
      let authored = new Set(seen.map((part) => part.id).filter((id) => id !== undefined))
      predicted = new Map()
      for (let kind of kinds) {
        let count = seen.filter((part) => part.kind === kind && part.id === undefined).length
        let ids: string[] = []
        for (let index = 0; ids.length < count; index++) {
          let id = generated(kind, index)
          if (!authored.has(id)) ids.push(id)
        }
        predicted.set(kind, ids)
      }
    },
    controlId() {
      let control = ordered().find((part) => part.kind === 'control')
      if (control) return control.id
      let index = 0
      while (taken(generated('control', index))) index++
      return generated('control', index)
    },
    controlTag() {
      return ordered().find((part) => part.kind === 'control')?.tag
    },
    release(slot) {
      claimed.delete(slot)
    },
    claim(slot, kind) {
      let current = claimed.get(slot)
      if (current?.kind === kind && holds(slot)) return current.id
      claimed.delete(slot)
      let id = predicted.get(kind)?.find((candidate) => !taken(candidate, slot))
      if (id === undefined) {
        let index = 0
        while (taken(generated(kind, index), slot)) index++
        id = generated(kind, index)
      }
      claimed.set(slot, { kind, id, base })
      return id
    },
    holds,
    settle() {
      let order = JSON.stringify(mounted().map(({ item }) => [item.kind, item.id, item.tag]))
      if (order === settled) return
      settled = order
      notify()
    },
    ids(...wanted) {
      return unique(
        ordered()
          .filter((part) => wanted.includes(part.kind))
          .map((part) => part.id),
      )
    },
    invalid() {
      if (declaredInvalid !== undefined) return declaredInvalid
      return ordered().some((part) => part.kind === 'error')
    },
    labelsNative(controlTag) {
      if (!labelable.has(controlTag)) return false
      return ordered()
        .filter((part) => part.kind === 'label')
        .every((part) => part.tag === 'label')
    },
    watch(listener, listenerSignal) {
      listeners.add(listener)
      listenerSignal.addEventListener('abort', () => listeners.delete(listener), { once: true })
    },
  }
}

type PartMixin = MixinFactory<Element, []>

const partTypes = new Map<unknown, FieldPartKind>()

/** What a component renders as a part, from its props, or undefined when it renders none. */
export type FieldPartReader = (props: Record<string, unknown>) => { kind: FieldPartKind; tag: string } | undefined

const componentParts = new Map<unknown, FieldPartReader>()

/**
 * Lets a FieldContext read a component written in its children as the part
 * it renders, such as an error list that renders a part only while it has
 * messages, so the server's HTML links it too. The component's element must
 * take the part's mixin.
 */
export function readsAsFieldPart(component: unknown, read: FieldPartReader) {
  componentParts.set(component, read)
}

function partKinds(mix: unknown, found: FieldPartKind[]) {
  if (Array.isArray(mix)) {
    for (let item of mix) partKinds(item, found)
    return
  }
  if (mix && typeof mix === 'object' && 'type' in mix) {
    let kind = partTypes.get((mix as { type: unknown }).type)
    if (kind) found.push(kind)
  }
}

// Reads the parts written inline in the children, in the document's order.
// A component's own output is unknown until it renders, so it isn't read,
// unless it says with readsAsFieldPart() which part it renders, and neither
// is a nested FieldContext's, whose parts are its own.
function collect(node: RemixNode, seen: Seen[]) {
  if (Array.isArray(node)) {
    for (let child of node) collect(child, seen)
    return
  }
  if (node == null || typeof node !== 'object' || !('type' in node)) return
  let element = node as { type: unknown; props: Record<string, unknown> }
  if (element.type === Fragment) return collect(element.props.children as RemixNode, seen)
  if (typeof element.type !== 'string') {
    let part = componentParts.get(element.type)?.(element.props)
    if (part) seen.push({ kind: part.kind, id: authoredId(element.props.id), tag: part.tag })
    return
  }

  let kinds: FieldPartKind[] = []
  partKinds(element.props.mix, kinds)
  let [kind] = kinds
  if (kind) seen.push({ kind, id: authoredId(element.props.id), tag: element.type })
  collect(element.props.children as RemixNode, seen)
}

/**
 * Shares one field's ids with the label, control, description and error
 * parts inside it, such as Field's field.label(), field.control(),
 * field.description() and field.error(), or fieldLabel(), fieldControl(),
 * fieldDescription() and fieldError() here. It renders nothing of its own.
 * Without it, those mixins change nothing, and native for, id and
 * aria-describedby link the field.
 */
export function FieldContext(handle: Handle<FieldContextProps, FieldModel>) {
  let model = createModel(handle.signal)
  handle.context.set(model)

  return () => {
    let { id, invalid, children } = handle.props
    let explicit = authoredId(id)
    model.read(explicit ?? `field-${handle.id}`, explicit, invalid, children)
    return children
  }
}

function useModel(handle: MixinHandle<Element>) {
  return handle.context.get(FieldContext) as FieldModel | undefined
}

// A part registers where it is, and leaves when its mixin does. A part
// renders again once the parts it links to change, or once another part's
// markup writes the id it claimed.
function createPart(kind: FieldPartKind, linked: boolean) {
  let setup = (handle: MixinHandle<Element>, hostType: string) => {
    let slot = {}
    let model: FieldModel | undefined
    let watching: AbortController | undefined
    let last = ''
    let claimedId = false

    function leave() {
      watching?.abort()
      watching = undefined
      model?.release(slot)
      model = undefined
    }

    handle.addEventListener('remove', leave)

    return (props: Record<string, unknown>) => {
      let current = useModel(handle)
      // A part that moved to another Context, or out of one, leaves the one it was in.
      if (current !== model) leave()
      model = current
      if (!current) return handle.element

      if (!watching) {
        watching = new AbortController()
        handle.signal.addEventListener('abort', () => watching?.abort(), { once: true })
        current.watch(() => {
          if (rendered(current) !== last) void handle.update()
        }, watching.signal)
      }

      let own = authoredId(props.id)
      claimedId = own === undefined
      if (own !== undefined) current.release(slot)
      let id = own ?? current.claim(slot, kind)
      let result = linkProps(current, props, id)
      last = rendered(current)
      // After the commit, the parts are where they'll stay, also when the
      // same elements only moved, so the order is read then.
      handle.queueTask(() => current.settle())
      let part: FieldPart = { kind, id, tag: hostType, authored: own !== undefined, slot }
      return <handle.element {...result} mix={registerPart(current.registry, part)} />
    }

    function rendered(current: FieldModel) {
      let holds = !claimedId || current.holds(slot)
      if (!linked) return JSON.stringify([holds])
      return JSON.stringify([
        holds,
        current.controlId(),
        current.controlTag(),
        current.ids('label', 'description', 'error'),
        current.invalid(),
      ])
    }

    function linkProps(current: FieldModel, props: Record<string, unknown>, id: string) {
      if (kind === 'label') {
        let tag = current.controlTag()
        let names = hostType === 'label' && authoredId(props.for) === undefined && (!tag || labelable.has(tag))
        return names ? { id, for: current.controlId() } : { id }
      }
      if (kind !== 'control') return { id }

      let result: Record<string, unknown> = { id }
      let described = unique([...splitIds(props['aria-describedby']), ...current.ids('description', 'error')])
      result['aria-describedby'] = described.length > 0 ? described.join(' ') : undefined
      if (props['aria-labelledby'] === undefined && !current.labelsNative(hostType)) {
        let labels = current.ids('label')
        result['aria-labelledby'] = labels.length > 0 ? labels.join(' ') : undefined
      }
      if (props['aria-invalid'] === undefined) result['aria-invalid'] = current.invalid() ? 'true' : undefined
      return result
    }
  }

  let factory = createMixin<Element, []>(setup as MixinType<Element, []>)
  partTypes.set(factory().type, kind)
  return factory as PartMixin
}

/**
 * The label of a FieldContext's control. A <label> gets for, unless it
 * writes its own; another element gets an id the control's
 * aria-labelledby names.
 */
export const fieldLabel: PartMixin = createPart('label', true)

/**
 * The control of a FieldContext: it gets the Context's id, unless it writes
 * its own, aria-describedby with its descriptions and errors in the
 * document's order after its own ids, and aria-invalid="true" while it's
 * invalid. A control that a <label> can't name gets aria-labelledby.
 */
export const fieldControl: PartMixin = createPart('control', true)

/** Help text for a FieldContext's control, which its aria-describedby names. */
export const fieldDescription: PartMixin = createPart('description', false)

/**
 * An error for a FieldContext's control, which its aria-describedby names
 * while the error is rendered. Render it only while there is an error.
 */
export const fieldError: PartMixin = createPart('error', false)

// RemixCN Checkpoint mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, on, ref } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { disabledUntilRunning } from '#remixcn/lib/aria.ts'
import { defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { marker } from '#remixcn/ui/marker.tsx'

/**
 * Announced from a Restore button, with the `messageId` of the turn to go
 * back to: keep that turn and drop every message after it. It bubbles, so one
 * listener can serve a whole thread. Cancel it with `preventDefault()` when
 * you don't restore, and the checkpoint neither takes focus nor says it did.
 */
export const CheckpointRestoreEvent = defineChangeEvent('remixcn:checkpoint-restore', (messageId: string) => ({
  messageId,
}))
export type CheckpointRestoreEvent = ChangeEventOf<typeof CheckpointRestoreEvent>

/** Listens for `CheckpointRestoreEvent` on the element it's mixed into, such as the checkpoint or the whole thread. */
export const onCheckpointRestore = CheckpointRestoreEvent.on

export interface CheckpointContextProps {
  children?: RemixNode
}

interface CheckpointState {
  /** Whether the conversation went back to this checkpoint and nothing has followed it since. */
  readonly restored: boolean
  /** The checkpoint's element, which takes the focus Restore leaves behind. */
  attach(point: HTMLElement, signal: AbortSignal): void
  /** A Restore button came, so something follows the turn again. */
  offer(): void
  /** A pressed Restore button left, since nothing follows the turn any more. */
  settle(hadFocus: boolean): void
}

function CheckpointContext(handle: Handle<CheckpointContextProps, CheckpointState>) {
  let restored = false
  let point: HTMLElement | undefined

  handle.context.set({
    get restored() {
      return restored
    },
    attach(node, signal) {
      point = node
      signal.addEventListener('abort', () => {
        if (point === node) point = undefined
      })
    },
    offer() {
      if (!restored) return
      restored = false
      void handle.update()
    },
    settle(hadFocus) {
      if (handle.signal.aborted) return
      restored = true
      void handle.update().then(() => {
        if (!hadFocus || !point?.isConnected) return
        // Focus that went somewhere else meanwhile, such as to your field, stays there.
        let { activeElement, body } = point.ownerDocument
        if (activeElement === null || activeElement === body) point.focus()
      })
    },
  })

  return () => handle.props.children
}

function findCheckpoint(handle: { context: { get(type: any): unknown } }) {
  return handle.context.get(CheckpointContext) as CheckpointState | undefined
}

function getCheckpoint(handle: { context: { get(type: any): unknown } }, part: string): CheckpointState {
  let state = findCheckpoint(handle)
  if (!state) throw new Error(`checkpoint.${part}() must be inside a checkpoint.Context`)
  return state
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const rootRule = css({ '&:focus-visible': { outlineOffset: '4px' } })
const contentRule = css({
  display: 'inline-flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  gap: space(2),
})
const hiddenRule = css(visuallyHidden)

const rootMixin = createMixin<HTMLElement>((handle) => {
  let state = getCheckpoint(handle, 'root')
  let attach = ref<HTMLElement>((node, signal) => state.attach(node, signal))

  return (props) => (
    <handle.element data-slot={props['data-slot'] ?? 'checkpoint'} tabIndex={props.tabIndex ?? -1} mix={attach} />
  )
})

const restoreMixin = createMixin<HTMLButtonElement, [messageId: string]>((handle) => {
  let state = findCheckpoint(handle)
  let button: HTMLElement | undefined
  let messageId = ''
  let accepted = false
  let hadFocus = false

  handle.addEventListener('insert', (event) => {
    button = event.node
    state?.offer()
  })
  // The button is still in the page here, so its focus can be read.
  handle.addEventListener('beforeRemove', () => {
    hadFocus = button !== undefined && button === button.ownerDocument.activeElement
  })
  handle.addEventListener('remove', () => {
    if (accepted) state?.settle(hadFocus)
  })

  let restore = on<HTMLButtonElement, 'click'>('click', (event) => {
    if (event.defaultPrevented) return
    // A listener may render at once, so the button can leave while it listens.
    accepted = true
    accepted = event.currentTarget.dispatchEvent(new CheckpointRestoreEvent(messageId))
  })

  return (id, props) => {
    messageId = id
    return (
      <handle.element
        data-slot={props['data-slot'] ?? 'checkpoint-restore'}
        type={props.type ?? 'button'}
        mix={[restore, disabledUntilRunning()]}
      />
    )
  }
})

const statusMixin = createMixin<HTMLElement, [text: string]>((handle) => {
  let state = getCheckpoint(handle, 'status')
  // This role's own lifetime: a queued task gets the host's, which outlives the role.
  let slot = handle.signal
  let host: HTMLElement | undefined
  let said: Node | null = null

  handle.addEventListener('insert', (event) => {
    host = event.node
  })
  // The host may stay without the role, so the words it said go with it.
  handle.addEventListener('remove', () => {
    if (said && host && said.parentNode === host) host.removeChild(said)
    said = null
  })

  return (text) => {
    // A task queued before the role came off, such as by another mixin's update, still runs.
    handle.queueTask((node) => {
      if (slot.aborted) return
      let words = state.restored ? text : ''
      if (node.textContent === words) return
      node.textContent = words
      said = node.firstChild
    })
    return <handle.element mix={[hiddenRule, attrs({ role: 'status', 'data-slot': 'checkpoint-status' })]} />
  }
})

function root(): MixInput<HTMLElement> {
  // Before marker(), whose data-slot would stand otherwise.
  return [rootMixin(), marker({ variant: 'separator' }), rootRule]
}

function content(): MixInput<HTMLElement> {
  return [marker.content(), contentRule]
}

function restore(messageId: string): MixInput<HTMLButtonElement> {
  return restoreMixin(messageId)
}

function status(text: string): MixInput<HTMLElement> {
  return statusMixin(text)
}

/**
 * A point in the conversation to return to, on the elements you render after
 * a turn: a separator `marker()` with the point's label and a Restore button.
 */
export const checkpoint = {
  /**
   * Holds whether the conversation went back to one checkpoint, for the parts
   * inside it. It renders nothing: put it around the element with
   * `checkpoint.root()`, and key it by its message's id.
   */
  Context: CheckpointContext,
  /**
   * Makes the element you render a separator Marker that takes the focus of a
   * pressed Restore button when that button leaves.
   */
  root,
  /** Marker's content with room for an icon, the label and the button, centered between the lines. It wraps when narrow. */
  content,
  /**
   * Makes the `<button>` you render announce `CheckpointRestoreEvent` with the
   * id of the turn the checkpoint follows. It's disabled until your client
   * entry runs. Render it only while something follows the turn: once a press
   * makes it leave, the checkpoint takes its focus and the status speaks. In a
   * plain `marker()`, outside a Context, it only announces.
   */
  restore,
  /**
   * Makes the empty `<span>` you render a hidden status that says `text`, such
   * as "Restored to Button renamed", once the conversation went back here,
   * until something follows the turn again.
   */
  status,
}

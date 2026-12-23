// RemixCN Tooltip: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn), Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle, MixInput, MixinDescriptor, RemixNode } from 'remix/component'

import type { Rect, VirtualAnchor } from '#remixcn/lib/anchor-position.ts'
import { createPopup, definePopupOpenChange } from '#remixcn/lib/popup.tsx'
import { PopupPortal } from '#remixcn/lib/portal.tsx'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'
import { mergeStyles, popupTransition } from '#remixcn/lib/styles.ts'
import { createPopupExit } from '#remixcn/lib/top-layer.ts'
import type { PopupExit } from '#remixcn/lib/top-layer.ts'
import { tooltipContentRole, tooltipTriggerRole } from '#remixcn/lib/tooltip-roles.tsx'
import type { TooltipContentOptions, TooltipRoleState, TooltipTriggerOptions } from '#remixcn/lib/tooltip-roles.tsx'

export type { CollisionAvoidance, TooltipContentOptions, TooltipTriggerOptions } from '#remixcn/lib/tooltip-roles.tsx'

// A tooltip describes its trigger. You render both, and give them
// tooltip.trigger() and tooltip.content() inside a tooltip.Context:
//
//   <tooltip.Context>
//     <button aria-label="Archive" mix={[button({ size: 'icon' }), tooltip.trigger()]}>…</button>
//     <tooltip.Portal>
//       <div mix={tooltip.content()}>Archive invoice</div>
//     </tooltip.Portal>
//   </tooltip.Context>
//
// The trigger's aria-describedby points at the content, which stays in the
// document while hidden, so the description works before any script runs
// and while the tooltip is closed. Hover and keyboard focus open it, Escape
// and a press elsewhere close it, and touch never opens it. Once dismissed,
// it stays closed until the pointer leaves the trigger and comes back, or
// focus leaves and returns, as Remix UI's does. The content is a native
// manual popover, so it shows in the top layer, above everything and outside
// any box that clips its overflow. Its behavior runs inside your client
// entry, so render the parts there.
//
// Once the script runs, in Remix 3.4.0 and later, tooltip.Portal moves the
// content to the end of the page, as Base UI's does, or of the dialog or
// popover around the trigger: see portal.tsx.
//
// With `trackCursorAxis`, a tooltip that hover opened follows the pointer on
// the chosen axes. Its anchor then measures the trigger on the other axes
// each time it's placed, so it still moves with the trigger as the page
// scrolls, and placement still flips and shifts it into the room there is.
//
// The roles' behavior lives in tooltip-roles.tsx beside the other shared
// helpers; this file gives them the Context, its group and the tooltip's
// look.

/** Which axes a tooltip follows the pointer on: none, the horizontal one, the vertical one, or both. */
export type TooltipTrackCursorAxis = 'none' | 'x' | 'y' | 'both'

/**
 * Dispatched on the tooltip's content before it opens or closes. It bubbles,
 * so compare `event.target` when a listener around several tooltips cares
 * which one. `open` is the next state, `reason` says what asked for it, such
 * as `'none'` when the next tooltip of its group took its place, and `cause`
 * is the event that did, if any. Cancel it with `preventDefault()` to keep the
 * current state. It takes the place of Base UI's `onOpenChange`.
 */
export const TooltipOpenChangeEvent = definePopupOpenChange('remixcn:tooltip-open-change')
export type TooltipOpenChangeEvent = ChangeEventOf<typeof TooltipOpenChangeEvent>

/** Listens for TooltipOpenChangeEvent on the element it's mixed into and inside it. */
export const onTooltipOpenChange = TooltipOpenChangeEvent.on

interface TooltipGroup {
  delay: number
  closeDelay: number
  timeout: number
  /** The tooltip of the group that is open now. */
  current: TooltipState | null
  /** When the last one closed, from performance.now(). */
  closedAt: number
  /** The tooltip of the group that closed last, whose exit may still play. */
  closing: TooltipState | null
}

interface Point {
  x: number
  y: number
}

interface TooltipState extends TooltipRoleState {
  trackCursorAxis: TooltipTrackCursorAxis
  /** Where the pointer was last seen on the axes it follows, until the tooltip closes or the axes change. */
  cursor: Point | null
  group: TooltipGroup
  /** Its closes, which the next tooltip of its group ends at once, so two never show together. */
  exit: PopupExit
}

/** The box a tooltip points at: the pointer on the axes it follows, the trigger's box on the others. */
function cursorRect(trigger: Rect, cursor: Point | null, axis: Exclude<TooltipTrackCursorAxis, 'none'>): Rect {
  if (!cursor) return trigger
  let followX = axis !== 'y'
  let followY = axis !== 'x'
  return {
    x: followX ? cursor.x : trigger.x,
    y: followY ? cursor.y : trigger.y,
    width: followX ? 0 : trigger.width,
    height: followY ? 0 : trigger.height,
  }
}

/**
 * An anchor at the pointer on `axis`, measured anew each time it's placed.
 * While placed, every move of a mouse or pen outside the tooltip moves it.
 */
function createCursorAnchor(
  state: TooltipState,
  trigger: HTMLElement,
  axis: Exclude<TooltipTrackCursorAxis, 'none'>,
): VirtualAnchor {
  return {
    contextElement: trigger,
    getBoundingClientRect: () => cursorRect(trigger.getBoundingClientRect(), state.cursor, axis),
    watch(update, signal) {
      trigger.ownerDocument.addEventListener(
        'pointermove',
        (event) => {
          if (event.pointerType === 'touch') return
          if (event.target instanceof Node && state.popup.surface?.contains(event.target)) return
          state.cursor = { x: event.clientX, y: event.clientY }
          update()
        },
        { capture: true, passive: true, signal },
      )
    },
  }
}

function createGroup(): TooltipGroup {
  return { delay: 0, closeDelay: 0, timeout: 400, current: null, closedAt: -Infinity, closing: null }
}

// Tooltips outside a group share one with the group's defaults.
const defaultGroup = createGroup()

/** Whether a tooltip of the group is open, or just closed, so the next one may open at once. */
function isWarm(group: TooltipGroup, state: TooltipState) {
  return isReplaced(group, state) || performance.now() - group.closedAt < group.timeout
}

/** Whether another tooltip of the group is open now, so this one goes without its exit, as Base UI's delay group switches. */
function isReplaced(group: TooltipGroup, state: TooltipState) {
  return group.current !== null && group.current !== state
}

function useTooltip(handle: { context: { get(type: unknown): unknown } }, part: string) {
  let state = handle.context.get(TooltipContext) as TooltipState | undefined
  if (!state) throw new Error(`${part} must be inside a tooltip.Context`)
  return state
}

export interface TooltipGroupContextProps {
  /** Milliseconds before a tooltip opens on hover (defaults to `0`, as shadcn's provider sets it). */
  delay?: number
  /** Milliseconds before a tooltip closes once the pointer has left (defaults to `0`). */
  closeDelay?: number
  /** The next tooltip opens at once if the last one closed less than this many milliseconds ago (defaults to `400`). */
  timeout?: number
  children?: RemixNode
}

/**
 * Shares the delays of the tooltips inside it, and opens the next one at once
 * while one is open or just closed, as shadcn's TooltipProvider does.
 * Tooltips outside a group share one with the same defaults. Put it inside
 * your client entry: context doesn't cross from the server page into a client
 * entry.
 */
function TooltipGroupContext(handle: Handle<TooltipGroupContextProps, TooltipGroup>) {
  let group = createGroup()
  handle.context.set(group)

  return () => {
    let { delay = 0, closeDelay = 0, timeout = 400, children } = handle.props
    Object.assign(group, { delay, closeDelay, timeout })
    return children
  }
}

export interface TooltipContextProps {
  /** Whether the tooltip is open, for a tooltip you control. Update it from `TooltipOpenChangeEvent`. */
  open?: boolean
  /** Whether the tooltip starts open, once the script runs. */
  defaultOpen?: boolean
  /** Whether hover and focus leave it closed. A disabled tooltip closes. */
  disabled?: boolean
  /** Whether it closes as the pointer leaves the trigger, instead of staying open while the pointer is on it. */
  disableHoverablePopup?: boolean
  /**
   * Which axes it follows the pointer on once hover opened it (defaults to
   * `'none'`). On the other axes, and when keyboard focus opened it, it points
   * at the trigger. With `'both'`, the pointer passes through the tooltip, so
   * it closes as the pointer leaves the trigger.
   */
  trackCursorAxis?: TooltipTrackCursorAxis
  children?: RemixNode
}

/** Holds whether the tooltip is open, which its trigger and content share. It renders no element. */
function TooltipContext(handle: Handle<TooltipContextProps, TooltipState>) {
  let renderedOpen = false
  let cursorAxis: TooltipTrackCursorAxis = 'none'

  let popup = createPopup(handle, {
    // A disabled tooltip reads closed, and keeps its own state for when it's enabled again.
    open: () => (handle.props.disabled ? false : handle.props.open),
    defaultOpen: handle.props.defaultOpen,
    event: TooltipOpenChangeEvent,
    through: [TooltipPortal],
    surfaces: [tooltipContentRole],
  })

  let state: TooltipState = {
    popup,
    disabled: false,
    hoverable: true,
    passThrough: false,
    trackCursorAxis: 'none',
    cursor: null,
    cursorAnchor: null,
    group: defaultGroup,
    exit: createPopupExit(),
    // At once when another tooltip of its group took its place, else with its exit.
    closeExit: () => (isReplaced(state.group, state) ? false : state.exit),
    openDelay: (own) => (isWarm(state.group, state) ? 0 : (own ?? state.group.delay)),
    closeDelay: (own) => own ?? state.group.closeDelay,
    record(event) {
      if (event.pointerType !== 'touch' && state.trackCursorAxis !== 'none') {
        state.cursor = { x: event.clientX, y: event.clientY }
      }
    },
  }
  handle.context.set(state)

  handle.signal.addEventListener('abort', () => {
    if (state.group.current === state) state.group.current = null
    if (state.group.closing === state) state.group.closing = null
  })

  function syncGroup(open: boolean) {
    let { group } = state
    if (open) {
      // The one before it goes at once, also while it still fades out, as Base UI's delay group switches.
      if (group.current && group.current !== state) group.current.popup.setOpen(false, 'none')
      if (group.closing && group.closing !== state) group.closing.exit.finish()
      group.closing = null
      group.current = state
    } else if (group.current === state) {
      group.current = null
      group.closing = state
      group.closedAt = performance.now()
    }
  }

  /** Keeps the anchor that follows the pointer while hover keeps it open, and forgets the pointer once it closes or the axes change. */
  function syncCursor(open: boolean, closed: boolean) {
    let axis = state.trackCursorAxis
    if (closed || axis !== cursorAxis) state.cursor = null
    let trigger = popup.trigger
    if (!open || popup.openedBy !== 'trigger-hover' || axis === 'none' || !trigger) state.cursorAnchor = null
    else if (!state.cursorAnchor || axis !== cursorAxis || state.cursorAnchor.contextElement !== trigger) {
      state.cursorAnchor = createCursorAnchor(state, trigger, axis)
    }
    cursorAxis = axis
  }

  return () => {
    let { disabled = false, disableHoverablePopup = false, trackCursorAxis = 'none', children } = handle.props
    state.group = (handle.context.get(TooltipGroupContext) as TooltipGroup | undefined) ?? defaultGroup
    state.disabled = disabled
    state.trackCursorAxis = trackCursorAxis
    // With both axes, the tooltip sits under the pointer, which passes through it.
    state.passThrough = trackCursorAxis === 'both'
    state.hoverable = !disableHoverablePopup && !state.passThrough
    let open = popup.open
    let closed = renderedOpen && !open
    if (open !== renderedOpen) {
      renderedOpen = open
      handle.queueTask(() => syncGroup(open))
    }
    syncCursor(open, closed)

    return children
  }
}

/** Moves the content it holds to the end of the page, or of the dialog or popover around the trigger, once the script runs. */
function TooltipPortal(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { popup } = useTooltip(handle, 'tooltip.Portal')
    return <PopupPortal target={popup.portal}>{handle.props.children}</PopupPortal>
  }
}

/**
 * Makes the element you render the tooltip's trigger, such as a button, a
 * link or a Button that stays focusable while disabled:
 * `<a href="/terms" mix={tooltip.trigger()}>`. It points the element's
 * aria-describedby at the content, keeping yours, and opens the tooltip on
 * hover and keyboard focus. Use a focusable element. It keeps its own name.
 */
function tooltipTrigger(
  options: TooltipTriggerOptions = {},
): MixinDescriptor<HTMLElement, [context: unknown, options: TooltipTriggerOptions]> {
  return tooltipTriggerRole(TooltipContext, options)
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// Keeps the arrow's center 10px from the corners, and on the anchor's center.
const arrowAt = (axis: 'x' | 'y') => `clamp(0.625rem, var(--anchor-center-${axis}, 50%), calc(100% - 0.625rem))`

const contentRule = css(
  mergeStyles(
    {
      boxSizing: 'border-box',
      width: 'fit-content',
      maxWidth: 'min(20rem, var(--available-width, 100%))',
      // A popover scrolls its overflow by default, which would clip the arrow.
      overflow: 'visible',
      paddingBlock: space(1.5),
      paddingInline: space(3),
      // A keyboard key at the end sits closer to the edge.
      '&:has([data-slot="kbd"])': { paddingInlineEnd: space(1.5) },
      border: 0,
      // An edge only in forced colors, where the background is gone. An outline,
      // so the arrow measures from the same edge as the anchor position.
      outline: '1px solid transparent',
      // Forced colors drop the arrow's background, and a border would cross the tooltip's own, so it goes.
      '@media (forced-colors: active)': { outlineColor: 'CanvasText', '&::before': { display: 'none' } },
      borderRadius: 'var(--radius-md)',
      backgroundColor: 'var(--foreground)',
      color: 'var(--background)',
      fontSize: 'var(--text-xs)',
      lineHeight: 'var(--text-xs--line-height)',
      overflowWrap: 'break-word',
      // Only while open: the browser hides a closed popover with display: none, which any display here would beat.
      '&:popover-open': { display: 'inline-flex', alignItems: 'center', gap: space(1.5) },
      // Fades in and out. A transform would move the box the positioning measures.
      '@starting-style': { opacity: 0 },
      '&[data-closed]': { opacity: 0 },
      // The arrow, drawn in the content's own ::before, so the content holds only your text.
      '&::before': {
        content: '""',
        position: 'absolute',
        width: '0.625rem',
        height: '0.625rem',
        borderRadius: '2px',
        backgroundColor: 'inherit',
        transform: 'translate(-50%, -50%) rotate(45deg)',
        pointerEvents: 'none',
      },
      '&[data-side="top"]::before': { top: 'calc(100% - 2px)', left: arrowAt('x') },
      '&[data-side="bottom"]::before': { top: '2px', left: arrowAt('x') },
      '&[data-side="left"]::before': { top: arrowAt('y'), left: 'calc(100% - 2px)' },
      '&[data-side="right"]::before': { top: arrowAt('y'), left: '2px' },
      '&:not([data-side])::before': { display: 'none' },
    },
    popupTransition('opacity'),
  ),
)

/**
 * Makes the element you render the tooltip, with its look and its arrow:
 * `<div mix={tooltip.content({ side: 'bottom' })}>Archive invoice</div>`.
 * Keep it to text: a tooltip only describes its trigger, and nothing in it
 * can take focus. Use a Popover for links or buttons. It stays in the
 * document while closed, hidden, so its text describes the trigger at all
 * times. A `css()` mixed in after it wins over its look.
 */
function tooltipContent(options: TooltipContentOptions = {}): MixInput<HTMLElement> {
  return [contentRule, tooltipContentRole(TooltipContext, options)]
}

/** The tooltip's parts: its Context, the group that shares delays, its trigger and content, and the portal that moves the content. */
export const tooltip = {
  Context: TooltipContext,
  GroupContext: TooltipGroupContext,
  Portal: TooltipPortal,
  trigger: tooltipTrigger,
  content: tooltipContent,
}

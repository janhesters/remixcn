// RemixCN Tooltip roles: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, on } from 'remix/component'

import type { Align, AnchorTarget, FallbackAxisSide, Side, VirtualAnchor } from '#remixcn/lib/anchor-position.ts'
import { popupSurface, popupTrigger } from '#remixcn/lib/popup.tsx'
import type { Popup } from '#remixcn/lib/popup.tsx'
import type { PopupExitDecision } from '#remixcn/lib/top-layer.ts'

// The behavior of Tooltip's trigger and content roles. Each takes the
// Context component that holds the tooltip's state, so it finds the state its
// element shares: tooltip.tsx passes tooltip.Context, and adds the tooltip's
// look.

/** What a tooltip's Context shares with its roles. */
export interface TooltipRoleState {
  popup: Popup
  /** Whether hover and focus leave it closed. */
  disabled: boolean
  /** Whether it stays open while the pointer is on it. */
  hoverable: boolean
  /** Whether the pointer passes through it, as it does when the tooltip follows the pointer on both axes. */
  passThrough: boolean
  /** The anchor that follows the pointer while hover keeps it open, or null to point at the trigger. */
  cursorAnchor: VirtualAnchor | null
  /** How a close goes, decided as it starts. */
  closeExit: PopupExitDecision
  /** Milliseconds before it opens on hover: the trigger's own delay or its group's, or none while its group is warm. */
  openDelay(own: number | undefined): number
  /** Milliseconds before it closes once the pointer has left: the trigger's own or its group's. */
  closeDelay(own: number | undefined): number
  /** Records the pointer on the trigger for the axes it follows. */
  record(event: PointerEvent): void
}

export interface TooltipTriggerOptions {
  /** Milliseconds before the tooltip opens on hover (defaults to the group's `delay`). Keyboard focus opens it at once. */
  delay?: number
  /** Milliseconds before it closes once the pointer has left (defaults to the group's `closeDelay`). */
  closeDelay?: number
  /** Whether a click on the trigger closes the tooltip until the pointer or focus comes back (defaults to `true`). */
  closeOnClick?: boolean
  /**
   * Whether the trigger's aria-describedby points at the content (defaults
   * to `true`). Turn it off when the tooltip only shows the trigger's own
   * name, such as the label of a sidebar collapsed to icons, so screen
   * readers don't hear it twice.
   */
  describe?: boolean
}

export interface CollisionAvoidance {
  /** `'flip'` moves to the opposite side when the preferred one overflows (the default); `'none'` keeps it. */
  side?: 'flip' | 'none'
  /** `'shift'` slides along the edge to stay in view (the default); `'none'` keeps the alignment. */
  align?: 'shift' | 'none'
  /**
   * Where to go once neither the preferred side nor its opposite has room, such as below the trigger on a
   * phone: `'end'` tries below then above, or the end then the start side (the default), `'start'` the other
   * order, and `'none'` stays.
   */
  fallbackAxisSide?: FallbackAxisSide
}

export interface TooltipContentOptions {
  /** The side of the trigger to show on (defaults to `'top'`). `'inline-start'` and `'inline-end'` follow the text direction. */
  side?: Side
  /** The gap to the trigger, in pixels (defaults to `4`). */
  sideOffset?: number
  /** How to align along that side (defaults to `'center'`). */
  align?: Align
  /** Shift away from the aligned edge, in pixels (defaults to `0`). */
  alignOffset?: number
  /** Space to keep from the edges of the viewport and `collisionBoundary`, in pixels (defaults to `5`). */
  collisionPadding?: number
  /** An element whose box also limits where the tooltip goes. */
  collisionBoundary?: Element | null
  /** How to stay in view: flip to the other side, shift along the edge, or neither. */
  collisionAvoidance?: CollisionAvoidance
  /** What to point at instead of the trigger: an element, a point, or a function that returns one when it opens. */
  anchor?: AnchorTarget | (() => AnchorTarget)
}

function useTooltip(handle: { context: { get(type: unknown): unknown } }, context: unknown, part: string) {
  let state = handle.context.get(context) as TooltipRoleState | undefined
  if (!state) throw new Error(`${part} must be inside a tooltip.Context`)
  return state
}

// A tooltip under the pointer lets it through, as Base UI's positioner does.
const passThrough = css({ pointerEvents: 'none' })

/**
 * Makes the element the trigger of the tooltip of `context`: its
 * aria-describedby points at the content, keeping the element's own, and
 * hover and keyboard focus open it.
 */
export const tooltipTriggerRole = createMixin<HTMLElement, [context: unknown, options: TooltipTriggerOptions]>(
  (handle) => (context, options, props) => {
    let state = useTooltip(handle, context, 'tooltip.trigger()')
    let { popup } = state
    let { delay, closeDelay, closeOnClick = true, describe = true } = options
    let describedBy = [props['aria-describedby'], describe ? popup.surfaceId : undefined].filter(Boolean).join(' ')

    return (
      <handle.element
        aria-describedby={describedBy || undefined}
        data-trigger-disabled={state.disabled ? '' : undefined}
        mix={[
          attrs({ 'data-slot': 'tooltip-trigger' }),
          on('pointerenter', (event) => state.record(event)),
          on('pointermove', (event) => state.record(event)),
          popupTrigger(popup, {
            haspopup: false,
            press: false,
            relation: false,
            hover: state.disabled
              ? false
              : {
                  delay: () => state.openDelay(delay),
                  closeDelay: state.closeDelay(closeDelay),
                  openOnFocus: true,
                  closeOnClick,
                  hoverable: state.hoverable,
                  // A button that stays focusable while disabled still shows the tooltip that says why.
                  openWhenDisabled: true,
                },
          }),
        ]}
      />
    )
  },
)

/** Makes the element the tooltip of `context`: a manual popover with the tooltip role, placed against its trigger or the pointer. */
export const tooltipContentRole = createMixin<HTMLElement, [context: unknown, options: TooltipContentOptions]>(
  (handle) => (context, options) => {
    let state = useTooltip(handle, context, 'tooltip.content()')
    let { popup } = state
    let {
      side = 'top',
      sideOffset = 4,
      align = 'center',
      alignOffset = 0,
      collisionPadding = 5,
      collisionBoundary = null,
      collisionAvoidance = {},
      anchor,
    } = options

    return (
      <handle.element
        mix={[
          attrs({ role: 'tooltip', 'data-slot': 'tooltip-content' }),
          state.passThrough ? passThrough : undefined,
          popupSurface(popup, {
            native: 'manual',
            focus: false,
            closeOnFocusOut: false,
            exit: state.closeExit,
            anchor: anchor ?? (() => state.cursorAnchor ?? popup.trigger),
            side,
            sideOffset,
            align,
            alignOffset,
            collisionPadding,
            boundary: collisionBoundary,
            flip: collisionAvoidance.side !== 'none',
            fallbackAxisSide: collisionAvoidance.fallbackAxisSide ?? 'end',
            shift: collisionAvoidance.align !== 'none',
          }),
        ]}
      />
    )
  },
)

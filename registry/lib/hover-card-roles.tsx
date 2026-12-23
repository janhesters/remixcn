// RemixCN Hover card roles: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin } from 'remix/component'

import type { Align, AnchorTarget, FallbackAxisSide, Side } from '#remixcn/lib/anchor-position.ts'
import { popupSurface, popupTrigger } from '#remixcn/lib/popup.tsx'
import type { Popup } from '#remixcn/lib/popup.tsx'

// The behavior of Hover Card's trigger and content roles. Each takes the
// Context component that holds the card's popup, so it finds the popup its
// element shares: hover-card.tsx passes hoverCard.Context, and adds the
// card's look.

export interface HoverCardTriggerOptions {
  /** Milliseconds the pointer rests on the trigger before the card opens (defaults to `600`). Keyboard focus opens it at once. */
  delay?: number
  /** Milliseconds before it closes once the pointer has left the trigger and the card (defaults to `300`). */
  closeDelay?: number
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

export interface HoverCardContentOptions {
  /** The side of the trigger to show on (defaults to `'bottom'`). `'inline-start'` and `'inline-end'` follow the text direction. */
  side?: Side
  /** The gap to the trigger, in pixels (defaults to `4`). */
  sideOffset?: number
  /** How to align along that side (defaults to `'center'`). */
  align?: Align
  /** Shift away from the aligned edge, in pixels (defaults to `4`, as in shadcn). */
  alignOffset?: number
  /** Space to keep from the edges of the viewport and `collisionBoundary`, in pixels (defaults to `5`). */
  collisionPadding?: number
  /** An element whose box also limits where the card goes. */
  collisionBoundary?: Element | null
  /** How to stay in view: flip to the other side, shift along the edge, or neither. */
  collisionAvoidance?: CollisionAvoidance
  /** What to place against instead of the trigger: an element, a point, or a function that returns one when it opens. */
  anchor?: AnchorTarget | (() => AnchorTarget)
}

function usePopup(handle: { context: { get(type: unknown): unknown } }, context: unknown, part: string) {
  let popup = handle.context.get(context) as Popup | undefined
  if (!popup) throw new Error(`${part} must be inside a hoverCard.Context`)
  return popup
}

/** Opens the card of `context` while the pointer rests on the element or it has keyboard focus. */
export const hoverCardTriggerRole = createMixin<HTMLElement, [context: unknown, options: HoverCardTriggerOptions]>(
  (handle) => (context, options) => {
    let popup = usePopup(handle, context, 'hoverCard.trigger()')
    let { delay = 600, closeDelay = 300 } = options

    return (
      <handle.element
        mix={[
          attrs({ 'data-slot': 'hover-card-trigger' }),
          popupTrigger(popup, {
            haspopup: false,
            press: false,
            relation: false,
            hover: { delay, closeDelay, openOnFocus: true },
          }),
        ]}
      />
    )
  },
)

/** Makes the element the card of `context`: a manual popover placed against the trigger, which hover and focus keep open. */
export const hoverCardContentRole = createMixin<HTMLElement, [context: unknown, options: HoverCardContentOptions]>(
  (handle) => (context, options) => {
    let popup = usePopup(handle, context, 'hoverCard.content()')
    let {
      side = 'bottom',
      sideOffset = 4,
      align = 'center',
      alignOffset = 4,
      collisionPadding = 5,
      collisionBoundary = null,
      collisionAvoidance = {},
      anchor,
    } = options

    return (
      <handle.element
        mix={[
          attrs({ 'data-slot': 'hover-card-content' }),
          popupSurface(popup, {
            native: 'manual',
            // Hover and focus leave focus where it is, also when the card starts open.
            focus: false,
            closeOnFocusOut: false,
            // Escape from a link in the card puts focus back on the trigger; other dismissals leave it where it went.
            returnFocusOnEscape: true,
            anchor,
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

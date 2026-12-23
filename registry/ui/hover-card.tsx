// RemixCN Hover Card: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { css } from 'remix/component'
import type { Handle, MixInput, MixinDescriptor, RemixNode } from 'remix/component'

import { hoverCardContentRole, hoverCardTriggerRole } from '#remixcn/lib/hover-card-roles.tsx'
import type { HoverCardContentOptions, HoverCardTriggerOptions } from '#remixcn/lib/hover-card-roles.tsx'
import { createPopup, definePopupOpenChange } from '#remixcn/lib/popup.tsx'
import type { Popup } from '#remixcn/lib/popup.tsx'
import { PopupPortal } from '#remixcn/lib/portal.tsx'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'
import { mergeStyles, popupTransition } from '#remixcn/lib/styles.ts'

export type {
  CollisionAvoidance,
  HoverCardContentOptions,
  HoverCardTriggerOptions,
} from '#remixcn/lib/hover-card-roles.tsx'

// A hover card previews what's behind a link for sighted pointer and
// keyboard users: it opens while the pointer rests on the link or the link
// has keyboard focus, and stays open while the pointer or focus is on the
// card, so its links work. You render the link and the card, and give them
// hoverCard.trigger() and hoverCard.content() inside a hoverCard.Context:
//
//   <hoverCard.Context>
//     <a href="/customers/ada" mix={hoverCard.trigger()}>Ada</a>
//     <hoverCard.Portal>
//       <div mix={hoverCard.content()}>…</div>
//     </hoverCard.Portal>
//   </hoverCard.Context>
//
// The link works as always, also on the first tap and before any script
// runs: touch never opens the card. The card is a native manual popover in
// the top layer that stays in the document while hidden, so it needs the
// script. Its behavior runs inside your client entry, so render the parts
// there.
//
// Once the script runs, in Remix 3.4.0 and later, hoverCard.Portal moves the
// card to the end of the page, as Base UI's does, or of the dialog or
// popover around the trigger, and Tab still reaches its links right after
// the trigger: see portal.tsx. A card outside hoverCard.Portal stays where
// you put it, such as a span inside a sentence.
//
// The roles' behavior lives in hover-card-roles.tsx beside the other shared
// helpers; this file gives them the Context and the card's look.

/**
 * Dispatched on the card before it opens or closes. It bubbles, so compare
 * `event.target` when a listener around several cards cares which one.
 * `open` is the next state, `reason` says what asked for it and `cause` is
 * the event that did, if any. Cancel it with `preventDefault()` to keep the
 * current state. It takes the place of Base UI's `onOpenChange`.
 */
export const HoverCardOpenChangeEvent = definePopupOpenChange('remixcn:hover-card-open-change')
export type HoverCardOpenChangeEvent = ChangeEventOf<typeof HoverCardOpenChangeEvent>

/** Listens for HoverCardOpenChangeEvent on the element it's mixed into and inside it. */
export const onHoverCardOpenChange = HoverCardOpenChangeEvent.on

function usePopup(handle: { context: { get(type: unknown): unknown } }, part: string) {
  let popup = handle.context.get(HoverCardContext) as Popup | undefined
  if (!popup) throw new Error(`${part} must be inside a hoverCard.Context`)
  return popup
}

export interface HoverCardContextProps {
  /** Whether the card is open, for a card you control. Update it from `HoverCardOpenChangeEvent`. */
  open?: boolean
  /** Whether the card starts open, once the script runs. */
  defaultOpen?: boolean
  children?: RemixNode
}

/** Holds whether the card is open, which its trigger and content share. It renders no element. */
function HoverCardContext(handle: Handle<HoverCardContextProps, Popup>) {
  let popup = createPopup(handle, {
    open: () => handle.props.open,
    defaultOpen: handle.props.defaultOpen,
    event: HoverCardOpenChangeEvent,
    through: [HoverCardPortal],
    surfaces: [hoverCardContentRole],
  })
  handle.context.set(popup)

  return () => handle.props.children
}

/**
 * Moves the card it holds to the end of the page, or of the dialog or popover
 * around the trigger, once the script runs. Tab still moves from the trigger
 * to the card's links and on to the page after the trigger.
 */
function HoverCardPortal(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let popup = usePopup(handle, 'hoverCard.Portal')
    return (
      <PopupPortal target={popup.portal} surface={() => popup.surface} tabOrder={popup.open}>
        {handle.props.children}
      </PopupPortal>
    )
  }
}

/**
 * Makes the element you render the card's trigger, such as a link:
 * `<a href="/customers/ada" mix={hoverCard.trigger()}>`. Use a focusable
 * element. It keeps its own name, role and default action.
 */
function hoverCardTrigger(
  options: HoverCardTriggerOptions = {},
): MixinDescriptor<HTMLElement, [context: unknown, options: HoverCardTriggerOptions]> {
  return hoverCardTriggerRole(HoverCardContext, options)
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

const contentRule = css(
  mergeStyles(
    {
      boxSizing: 'border-box',
      width: '16rem',
      // Never wider or taller than the room beside the trigger; a long card scrolls.
      maxWidth: 'var(--available-width, 100%)',
      maxHeight: 'var(--available-height, 100%)',
      overflow: 'auto',
      padding: space(4),
      // A border, not shadcn's ring, so forced colors keep the edge. Not every engine recolors it, so it's set there.
      border: '1px solid color-mix(in oklab, var(--foreground) 10%, transparent)',
      '@media (forced-colors: active)': { borderColor: 'CanvasText' },
      borderRadius: 'var(--radius-lg)',
      backgroundColor: 'var(--popover)',
      color: 'var(--popover-foreground)',
      boxShadow: 'var(--shadow-md)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
      overflowWrap: 'break-word',
      // Fades in and out. A transform would move the box the positioning measures.
      '@starting-style': { opacity: 0 },
      '&[data-closed]': { opacity: 0 },
    },
    popupTransition('opacity'),
  ),
)

/**
 * Makes the element you render the card, with its look, such as
 * `<div mix={hoverCard.content({ side: 'top' })}>`. It may hold links and
 * buttons: the pointer and keyboard focus can move onto it. It stays in the
 * document while closed, hidden. A `css()` mixed in after it wins over its
 * look, such as a span's own look where it sits in a sentence, since a div
 * would end the paragraph.
 */
function hoverCardContent(options: HoverCardContentOptions = {}): MixInput<HTMLElement> {
  return [contentRule, hoverCardContentRole(HoverCardContext, options)]
}

/** The hover card's parts: its Context, its trigger and content, and the portal that moves the content. */
export const hoverCard = {
  Context: HoverCardContext,
  Portal: HoverCardPortal,
  trigger: hoverCardTrigger,
  content: hoverCardContent,
}

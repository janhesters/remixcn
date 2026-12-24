// RemixCN Popover: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn), Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createElement, createMixin, css } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import type { Align, AnchorTarget, FallbackAxisSide, Side } from '#remixcn/lib/anchor-position.ts'
import { getDeepActiveElement, isFocusable } from '#remixcn/lib/focus-scope.ts'
import type { FocusScopeOptions } from '#remixcn/lib/focus-scope.ts'
import { createPopup, definePopupOpenChange, popupClose, popupSurface, popupTrigger } from '#remixcn/lib/popup.tsx'
import type { Popup, PopupOpenChangeReason } from '#remixcn/lib/popup.tsx'
import { PopupPortal } from '#remixcn/lib/portal.tsx'
import { createRegistry, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Registry } from '#remixcn/lib/state.ts'
import { keptRadius, mergeStyles, popupMotion } from '#remixcn/lib/styles.ts'

// A popover is a non-modal dialog next to its trigger. You render its
// elements and give each its role through `mix`: popover.trigger() on the
// button that opens it, popover.content() on the dialog, and popover.title(),
// popover.description() and popover.close() inside it. popover.Context holds
// the open state they share, and popover.Portal moves the content to the end
// of the page once the script runs, as Base UI's does.
//
// A press on the trigger opens it and moves focus inside; Escape, a press
// elsewhere, Tab out of it and its close button close it and return focus to
// the trigger. The content is a native popover in the top layer, above
// everything and outside any box that clips its overflow. A tap elsewhere
// closes it as the finger lifts, and the trigger keeps focus through the mouse
// events the browser sends after the tap.
//
// On the server, until the script runs, and on a page without JavaScript, the
// trigger opens the content natively with popovertarget: the browser shows it
// in the middle of the screen, and Escape or a press elsewhere closes it. Once
// it runs, it places the content next to the trigger and handles focus. The
// roles run in the browser inside your client entry, so they take your other
// mixins. Content the browser opened, focused or took input in before the
// script ran stays where it is, with what it holds.
//
// A trigger with openOnHover also opens it when the pointer rests on it, and
// a popover opened that way stays open while the pointer is on the trigger,
// the content or the way between them. It leaves focus where it is and isn't
// modal; a press on the trigger keeps it open as if pressed.

export type PopoverOpenChangeReason = PopupOpenChangeReason

/**
 * Dispatched on the popover's content before it opens or closes, with `open`,
 * the next state, `reason`, what asked for it, and `cause`, the event that
 * did, if any. It bubbles, so a listener around a nested popover hears that
 * one's too: compare `event.target` when that matters. Cancel it with
 * `preventDefault()` to keep the current state. It takes the place of Base
 * UI's `onOpenChange`.
 */
export const PopoverOpenChangeEvent = definePopupOpenChange('remixcn:popover-open-change')
export type PopoverOpenChangeEvent = ChangeEventOf<typeof PopoverOpenChangeEvent>

/** Listens for `PopoverOpenChangeEvent` on its host, also as it bubbles from a popover's content inside it. */
export const onPopoverOpenChange = PopoverOpenChangeEvent.on

interface PopoverState {
  popup: Popup
  /** Whether the rest of the page waits while it's open; hover alone never makes it wait. */
  modal(): boolean
  /** Whether closing it now returns focus, as its content last rendered: not with `finalFocus: false`, nor while hover alone opened it. */
  returnsFocus: boolean
  titles: Registry<string>
  descriptions: Registry<string>
}

function usePopover(handle: { context: { get(type: unknown): unknown } }, role: string) {
  let state = handle.context.get(PopoverContext) as PopoverState | undefined
  if (!state) throw new Error(`${role} must be inside popover.Context`)
  return state
}

export interface PopoverContextProps {
  /** Whether the popover is open, for a popover you control. Update it from `PopoverOpenChangeEvent`. */
  open?: boolean
  /** Whether the popover starts open, once the script runs. */
  defaultOpen?: boolean
  /**
   * Whether the rest of the page waits while it's open: it can't be scrolled
   * or used, and focus stays in the popover and its trigger. Defaults to `false`.
   */
  modal?: boolean
  /** The content's id, which the trigger names on the server too. Defaults to one the Context makes. */
  id?: string
  children?: RemixNode
}

/**
 * Keeps the focus a popover returns as a tap outside closes it. The finger
 * lifts first, then the browser sends the tap's mouse events, whose mousedown
 * takes focus off the trigger again when the tap landed on plain content.
 * Once they ran, focus that fell to the page goes back where the popover had
 * returned it. Focus the tap moved to another control stays there, and a new
 * press or key, or a popover opened again, ends it.
 */
function keepReturnedFocus(popup: Popup) {
  let document = popup.surface?.ownerDocument
  let view = document?.defaultView
  if (!document || !view) return
  let before = getDeepActiveElement(document)
  let controller = new AbortController()
  let options = { capture: true, signal: controller.signal }
  let stop = () => controller.abort()
  view.addEventListener('pointerdown', stop, options)
  view.addEventListener('keydown', stop, options)
  view.addEventListener(
    'mousedown',
    () => {
      stop()
      let returned = getDeepActiveElement(document)
      // Focus the close left alone, such as on a field outside, isn't the popover's to keep.
      if (returned === before && returned !== popup.trigger) return
      // The mouse events of a tap come together, so its click has run by then too.
      view.setTimeout(() => {
        if (popup.open || getDeepActiveElement(document) || !isFocusable(returned)) return
        returned.focus({ preventScroll: true })
      })
    },
    options,
  )
}

/**
 * Holds whether the popover is open and the ids its trigger, content, title
 * and description share. It renders no element.
 */
function PopoverContext(handle: Handle<PopoverContextProps, PopoverState>) {
  let popup = createPopup(handle, {
    open: () => handle.props.open,
    defaultOpen: handle.props.defaultOpen,
    event: PopoverOpenChangeEvent,
    id: () => handle.props.id,
    through: [PopoverPortal],
    surfaces: [contentMixin],
    accepted(open, reason, cause) {
      // Only a touch dismisses as it lifts; a mouse or pen press does with its click.
      if (open || reason !== 'outside-press' || cause?.type !== 'pointerup') return
      if (state.returnsFocus) keepReturnedFocus(popup)
    },
  })
  let titles = createRegistry<string>({ signal: handle.signal })
  let descriptions = createRegistry<string>({ signal: handle.signal })
  // The content names the title and description that joined, so it renders again when they change.
  let relabel = () => {
    if (!handle.signal.aborted) void handle.update()
  }
  titles.subscribe(relabel, handle.signal)
  descriptions.subscribe(relabel, handle.signal)

  let state: PopoverState = {
    popup,
    modal: () => (handle.props.modal ?? false) && !popup.hovered,
    returnsFocus: false,
    titles,
    descriptions,
  }
  handle.context.set(state)

  return () => handle.props.children
}

/**
 * Renders the content at the end of the page once the script runs, or of the
 * dialog, popover or form around the trigger, as Base UI's portal does. On
 * the server and for content the browser already opened, it renders in place.
 */
function PopoverPortal(handle: Handle<{ children?: RemixNode }>) {
  return () => {
    let { popup, modal } = usePopover(handle, 'popover.Portal')
    return (
      <PopupPortal target={popup.portal} surface={() => popup.surface} tabOrder={popup.open && !modal()}>
        {handle.props.children}
      </PopupPortal>
    )
  }
}

export interface PopoverTriggerOptions {
  /** Whether the pointer resting on the trigger opens the popover (defaults to `false`). Keyboard focus doesn't open it. */
  openOnHover?: boolean
  /** With `openOnHover`, milliseconds the pointer rests on the trigger before it opens (defaults to `300`). */
  delay?: number
  /** With `openOnHover`, milliseconds before a popover hover opened closes once the pointer has left it and the trigger (defaults to `0`). */
  closeDelay?: number
}

const triggerMixin = createMixin<HTMLElement, [options: PopoverTriggerOptions]>((handle, type) => {
  let defaults = type === 'button' ? { type: 'button' } : null

  return ({ openOnHover = false, delay = 300, closeDelay = 0 }) => {
    let { popup } = usePopover(handle, 'popover.trigger()')

    return createElement(handle.element, {
      mix: [
        attrs({ ...defaults, 'data-slot': 'popover-trigger' }),
        popupTrigger(popup, { haspopup: 'dialog', hover: openOnHover ? { delay, closeDelay } : false }),
      ],
    })
  }
})

/**
 * Makes the element you render the popover's trigger, such as a styled
 * button: `<button mix={[button({ variant: 'outline' }), popover.trigger()]}>`.
 * On a native button, it opens the content with popovertarget before the
 * script runs too, and defaults to type="button". With `openOnHover`, resting
 * the pointer on it opens the popover as well.
 */
function popoverTrigger(options: PopoverTriggerOptions = {}): MixInput<HTMLElement> {
  return triggerMixin(options)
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

export interface PopoverContentOptions {
  /** The side of the trigger to show on (defaults to `'bottom'`). `'inline-start'` and `'inline-end'` follow the text direction. */
  side?: Side
  /** The gap to the trigger, in pixels (defaults to `4`). */
  sideOffset?: number
  /** How to align along that side (defaults to `'center'`). */
  align?: Align
  /** Shift away from the aligned edge, in pixels (defaults to `0`). */
  alignOffset?: number
  /** Space to keep from the edges of the viewport and `collisionBoundary`, in pixels (defaults to `5`). */
  collisionPadding?: number
  /** An element whose box also limits where the popover goes. */
  collisionBoundary?: Element | null
  /** How to stay in view: flip to the other side, shift along the edge, or neither. */
  collisionAvoidance?: CollisionAvoidance
  /** What to place against instead of the trigger: an element, a point, or a function that returns one when it opens. */
  anchor?: AnchorTarget | (() => AnchorTarget)
  /**
   * What to focus when it opens, or `false` to leave focus on the trigger. By
   * default, the first `[autofocus]` or tabbable element inside, else the popover.
   */
  initialFocus?: FocusScopeOptions['initialFocus']
  /**
   * What to focus when it closes, or `false` to leave focus alone. By default,
   * the trigger, unless focus already moved elsewhere, or a neighbor once the
   * trigger is gone.
   */
  finalFocus?: FocusScopeOptions['returnFocus']
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const textSm = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }

const contentStyles = css(
  mergeStyles(
    {
      ...textSm,
      boxSizing: 'border-box',
      width: '18rem',
      // Never wider or taller than the room beside the trigger; a long popover scrolls.
      maxWidth: 'var(--available-width, 100%)',
      maxHeight: 'var(--available-height, 100%)',
      overflow: 'auto',
      padding: space(2.5),
      // A border, not shadcn's ring, so forced colors keep the edge. Not every engine recolors it, so it's set there.
      border: '1px solid color-mix(in oklab, var(--foreground) 10%, transparent)',
      '@media (forced-colors: active)': { borderColor: 'CanvasText' },
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: 'var(--popover)',
      color: 'var(--popover-foreground)',
      boxShadow: 'var(--shadow-md)',
      overflowWrap: 'break-word',
      // Only while open: the browser hides a closed popover with display: none, which any display here would beat.
      '&:popover-open': { display: 'flex', flexDirection: 'column', gap: space(2.5) },
    },
    // Out only once it runs, so a popover the browser opened before that stays in view.
    popupMotion('&[popover="manual"][data-closed]'),
  ),
)

const titleId = (popup: Popup) => `${popup.surfaceId}-title`
const descriptionId = (popup: Popup) => `${popup.surfaceId}-description`

/** The ids of a registry's parts, or `undefined` while it has none. */
function idsOf(registry: Registry<string>) {
  let ids = registry.entries().map((entry) => entry.item)
  return ids.length > 0 ? ids.join(' ') : undefined
}

const contentMixin = createMixin<HTMLElement, [options: PopoverContentOptions]>((handle) => (options, props) => {
  let state = usePopover(handle, 'popover.content()')
  let { popup, modal, titles, descriptions } = state
  let {
    side = 'bottom',
    sideOffset = 4,
    align = 'center',
    alignOffset = 0,
    collisionPadding = 5,
    collisionBoundary = null,
    collisionAvoidance = {},
    anchor,
    initialFocus,
    finalFocus,
  } = options
  state.returnsFocus = popup.open && !popup.hovered && finalFocus !== false
  // A label of the caller's own takes the place of the title's or description's.
  let labels: Record<string, string> = {}
  let labelledBy = popup.running ? idsOf(titles) : titleId(popup)
  let describedBy = popup.running ? idsOf(descriptions) : descriptionId(popup)
  let ownLabel = props['aria-label'] !== undefined || props['aria-labelledby'] !== undefined
  if (!ownLabel && labelledBy) labels['aria-labelledby'] = labelledBy
  if (props['aria-describedby'] === undefined && describedBy) labels['aria-describedby'] = describedBy

  return createElement(handle.element, {
    ...labels,
    mix: [
      attrs({ role: 'dialog', 'data-slot': 'popover-content' }),
      popupSurface(popup, {
        side,
        sideOffset,
        align,
        alignOffset,
        collisionPadding,
        boundary: collisionBoundary,
        flip: collisionAvoidance.side !== 'none',
        fallbackAxisSide: collisionAvoidance.fallbackAxisSide ?? 'end',
        shift: collisionAvoidance.align !== 'none',
        anchor,
        modal: modal(),
        trapFocus: false,
        initialFocus,
        finalFocus,
      }),
    ],
  })
})

/**
 * Makes the element you render the popover itself, a dialog with the id its
 * trigger names, in the top layer next to the trigger. It stays in the
 * document while closed, hidden, so what you type in it stays. Its title and
 * description name and describe it: until the script runs, it names the ids
 * the Context gives them, and once it runs, the ones that joined. A label of
 * your own, such as `aria-label`, takes their place. Give a title or
 * description an id of its own, and name it here with `aria-labelledby` or
 * `aria-describedby`, so the link also holds before the script runs. Render
 * it inside popover.Portal. Its look comes first, so a `css()` you mix in
 * after it wins.
 */
function popoverContent(options: PopoverContentOptions = {}): MixInput<HTMLElement> {
  return [contentStyles, contentMixin(options)]
}

const headerStyles = css({ ...textSm, display: 'flex', flexDirection: 'column', gap: space(0.5) })
const titleStyles = css({ margin: 0, fontSize: 'inherit', lineHeight: 'inherit', fontWeight: 500 })
const descriptionStyles = css({ margin: 0, color: 'var(--muted-foreground)' })

/** Stacks the title and description, on the element you render around them. */
function popoverHeader(): MixInput<HTMLElement> {
  return [headerStyles, attrs({ 'data-slot': 'popover-header' })]
}

const labelMixin = createMixin<HTMLElement, [label: 'title' | 'description']>((handle) => (label, props) => {
  let state = usePopover(handle, `popover.${label}()`)
  // The caller's own id stays, so a reference to it keeps naming the dialog.
  let own = typeof props.id === 'string' && props.id !== '' ? props.id : undefined
  let id = own ?? (label === 'title' ? titleId(state.popup) : descriptionId(state.popup))
  return createElement(handle.element, {
    id,
    mix: [
      attrs({ 'data-slot': `popover-${label}` }),
      registerPart(label === 'title' ? state.titles : state.descriptions, id),
    ],
  })
})

/**
 * Makes the element you render, such as an `<h2>`, the popover's heading,
 * which names it. It keeps its own id, or takes the one the Context gives it,
 * and joins the content as it mounts.
 */
function popoverTitle(): MixInput<HTMLElement> {
  return [titleStyles, labelMixin('title')]
}

/**
 * Makes the element you render, such as a `<p>`, a sentence that describes
 * the popover. It keeps its own id, or takes the one the Context gives it,
 * and joins the content as it mounts.
 */
function popoverDescription(): MixInput<HTMLElement> {
  return [descriptionStyles, labelMixin('description')]
}

const closeMixin = createMixin<HTMLElement>((handle, type) => {
  let defaults = type === 'button' ? { type: 'button' } : null

  return () => {
    let { popup } = usePopover(handle, 'popover.close()')
    return createElement(handle.element, {
      mix: [attrs({ ...defaults, 'data-slot': 'popover-close' }), popupClose(popup)],
    })
  }
})

/**
 * Makes the element you render close the popover and return focus to its
 * trigger. On a native button, it closes the content with popovertarget
 * before the script runs too, and defaults to type="button".
 */
function popoverClose(): MixInput<HTMLElement> {
  return closeMixin()
}

/** The popover's roles, and the Context and Portal they share. */
export const popover = {
  Context: PopoverContext,
  Portal: PopoverPortal,
  trigger: popoverTrigger,
  content: popoverContent,
  header: popoverHeader,
  title: popoverTitle,
  description: popoverDescription,
  close: popoverClose,
}

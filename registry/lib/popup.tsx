// RemixCN Popup: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, on, ref } from 'remix/component'
import type { Handle, MixinDescriptor } from 'remix/component'

import { anchorPosition } from '#remixcn/lib/anchor-position.ts'
import type { AnchorTarget, FloatingOptions } from '#remixcn/lib/anchor-position.ts'
import { focusScope } from '#remixcn/lib/focus-scope.ts'
import type { FocusScopeOptions } from '#remixcn/lib/focus-scope.ts'
import { hoverIntent } from '#remixcn/lib/hover-intent.ts'
import { dismissableLayer } from '#remixcn/lib/layer.ts'
import { modal as modalMixin } from '#remixcn/lib/modal.ts'
import { isUntouched, portalTarget } from '#remixcn/lib/portal.tsx'
import type { PortalTarget } from '#remixcn/lib/portal.tsx'
import { controllable, createRegistry, defineChangeEvent, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventClass, Registry } from '#remixcn/lib/state.ts'
import { topLayer } from '#remixcn/lib/top-layer.ts'

// The shared state and parts of a popup that shows as a native popover next
// to its trigger, such as a popover, a hover card, a tooltip or a menu. A
// family's Context makes one with createPopup() and shares it; its trigger,
// surface and close mixins pass it to popupTrigger(), popupSurface() and
// popupClose(), which join it, render its native wiring and compose the
// overlay helpers: placement, dismissal, focus, modality, the top layer and
// hover intent.
//
// On the server and until the script runs, the popup renders closed and the
// browser runs it: the trigger, a native button, names the surface's id with
// popovertarget, and the surface is an auto popover, so a press opens it in
// the middle of the screen, and Escape or a press elsewhere closes it. Each
// id comes from the Context, so the server and the browser agree; a surface
// that takes its own id gets it from the Context too, with createPopup()'s
// `id`. Once the script runs, the surface turns into a manual popover the
// popup shows next to its trigger. One the browser opened stays open, and
// the element that had focus in it gets it back.
//
// The surface can't move itself, so the family renders it inside
// PopupPortal, from portal.tsx, with the target `popup.portal` names.

export type PopupOpenChangeReason =
  | 'trigger-press'
  | 'trigger-hover'
  | 'trigger-focus'
  | 'close-press'
  | 'escape-key'
  | 'outside-press'
  | 'focus-out'
  | 'parent-dismissed'
  | 'trigger-removed'

/** What a popup's open-change event carries: the next state, what asked for it, and the event that did, if any. */
export interface PopupOpenChange {
  open: boolean
  reason: PopupOpenChangeReason
  cause: Event | undefined
}

/** The class of a family's open-change event, which `definePopupOpenChange()` makes. */
export type PopupOpenChangeEventClass<Type extends string = string> = ChangeEventClass<
  Type,
  [open: boolean, reason: PopupOpenChangeReason, cause?: Event],
  PopupOpenChange
>

/**
 * Defines a family's open-change event, such as `remixcn:popover-open-change`,
 * with its `on()` mixin. The popup dispatches it on the surface, or on the
 * trigger while there's none, before it opens or closes. It bubbles, so a
 * listener around a nested popup hears that one's too: compare `event.target`
 * when that matters. Cancel it with `preventDefault()` to keep the current
 * state. It takes the place of Base UI's `onOpenChange`.
 */
export function definePopupOpenChange<const Type extends string>(type: Type): PopupOpenChangeEventClass<Type> {
  return defineChangeEvent(type, (open: boolean, reason: PopupOpenChangeReason, cause?: Event) => ({
    open,
    reason,
    cause,
  }))
}

export interface PopupOptions {
  /** Reads the caller's open state, `undefined` while the caller leaves it to the popup. */
  open(): boolean | undefined
  /** Whether it starts open, once the script runs. */
  defaultOpen?: boolean
  /** The family's open-change event. */
  event: PopupOpenChangeEventClass
  /** The surface's id, which the trigger names on the server too. Defaults to one the Context's id makes. */
  id?: () => string | undefined
}

export interface Popup {
  /** Whether it's open: never until the script runs. */
  readonly open: boolean
  /** Whether the script runs it. Until then the browser does, natively. */
  readonly running: boolean
  /** Whether hover or keyboard focus opened it and no press since: it leaves focus where it is and isn't modal. */
  readonly hovered: boolean
  /** Whether it's open, or its surface still plays its exit. */
  readonly present: boolean
  /** The surface's id. */
  readonly surfaceId: string
  /** The trigger it opened from last, or the first one in the document. */
  readonly trigger: HTMLElement | null
  /** Every trigger, in document order. */
  readonly triggers: Registry<true>
  /** The surface, once it's in the document. */
  readonly surface: HTMLElement | null
  /** Where the surface renders once it runs, for PopupPortal, or `null` to render it in place. */
  readonly portal: PortalTarget | null
  /**
   * Asks to open or close it, announced with the family's event, and says
   * whether the request was accepted. A popup the caller controls changes once
   * the caller passes the new state.
   */
  setOpen(open: boolean, reason: PopupOpenChangeReason, cause?: Event): boolean
}

interface SurfaceSettings {
  closeOnFocusOut: boolean
}

interface PopupInternals extends Popup {
  /** The element in the surface that had focus before the script ran, which gets it back. */
  readonly keptFocus: (() => HTMLElement | null) | null
  start(): void
  press(trigger: HTMLElement, cause: Event): void
  hover(trigger: HTMLElement, open: boolean, reason: PopupOpenChangeReason, cause?: Event): void
  focusOut(event: FocusEvent): void
  attachTrigger(element: HTMLElement, signal: AbortSignal): void
  attachSurface(element: HTMLElement, signal: AbortSignal): void
  configure(settings: SurfaceSettings): void
  exited(): void
}

const internals = new WeakMap<Popup, PopupInternals>()

function inside(popup: Popup) {
  let state = internals.get(popup)
  if (!state) throw new Error('Pass the popup createPopup() made')
  return state
}

/** Gives focus back to the element in `surface` that has it now, with a text field's selection. */
function keepFocus(surface: HTMLElement | null): (() => HTMLElement | null) | null {
  let active = surface?.ownerDocument.activeElement
  if (!surface || !(active instanceof HTMLElement) || !surface.contains(active)) return null
  let field = active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement ? active : null
  let start = field?.selectionStart ?? null
  let end = field?.selectionEnd ?? null
  let direction = field?.selectionDirection ?? undefined
  return () => {
    if (!active.isConnected) return null
    active.focus()
    if (field && start !== null && end !== null) field.setSelectionRange(start, end, direction)
    return active
  }
}

function isDisabled(element: Element | null) {
  return element?.matches(':disabled, [aria-disabled="true"]') ?? false
}

/**
 * Makes the state a popup's parts share. Call it once in the setup of the
 * family's Context component, with that component's handle, and share the
 * popup through the Context.
 */
export function createPopup(handle: Handle<any, any>, options: PopupOptions): Popup {
  let { open: read, defaultOpen = false, event, id } = options
  let running = false
  let portaled = false
  let exiting = false
  let keptFocus: (() => HTMLElement | null) | null = null
  // What opened it last, until it reads closed: an owner may keep it open.
  let openedBy: PopupOpenChangeReason | null = null
  let active: HTMLElement | null = null
  let surface: HTMLElement | null = null
  let settings: SurfaceSettings = { closeOnFocusOut: false }
  let request: { reason: PopupOpenChangeReason; cause: Event | undefined } = {
    reason: 'trigger-press',
    cause: undefined,
  }
  let triggers = createRegistry<true>({ signal: handle.signal })

  let update = () => {
    if (!handle.signal.aborted) void handle.update()
  }

  let state = controllable<boolean>({
    value: read,
    defaultValue: defaultOpen,
    change: (open) => new event(open, request.reason, request.cause),
    update,
  })

  let wasOpen = false

  function isOpen() {
    let open = running && state.value
    if (open) exiting = false
    else {
      // A surface that was open and still shows plays its exit, until the top layer says it ended.
      if (wasOpen && surface?.matches(':popover-open')) exiting = true
      openedBy = null
      keptFocus = null
    }
    wasOpen = open
    return open
  }

  function trigger() {
    if (active?.isConnected && triggers.get(active)) return active
    return (triggers.entries()[0]?.node as HTMLElement | undefined) ?? null
  }

  let popup: PopupInternals = {
    get open() {
      return isOpen()
    },
    get running() {
      return running
    },
    get hovered() {
      return isOpen() && (openedBy === 'trigger-hover' || openedBy === 'trigger-focus')
    },
    get present() {
      return isOpen() || exiting
    },
    get surfaceId() {
      return id?.() ?? `${handle.id}-popup`
    },
    get trigger() {
      return trigger()
    },
    triggers,
    get surface() {
      return surface
    },
    get portal() {
      return running && portaled ? portalTarget(trigger()) : null
    },
    get keptFocus() {
      return keptFocus
    },
    setOpen(open, reason, cause) {
      if (handle.signal.aborted || !running) return false
      if (open === isOpen()) return false
      request = { reason, cause }
      let target: EventTarget = surface ?? trigger() ?? new EventTarget()
      if (!state.set(open, target)) return false
      if (open) openedBy = reason
      // A controlled popup also renders again, so its parts learn what opened it.
      update()
      return true
    },
    start() {
      if (running || handle.signal.aborted) return
      // The browser opened it natively before the script ran: it stays open, now next to its trigger.
      let nativelyOpen = surface?.matches(':popover-open') ?? false
      // Turning it into a manual popover hides it for a moment, and the browser returns focus to the
      // trigger: the element that had it gets it back.
      keptFocus = keepFocus(surface)
      let kept = keptFocus
      // Moving mounts the surface anew, so a surface in use keeps its place.
      portaled = isUntouched(surface)
      running = true
      if (nativelyOpen && !state.value) popup.setOpen(true, 'trigger-press')
      keptFocus = kept
      update()
    },
    press(element, cause) {
      active = element
      if (!popup.hovered) {
        popup.setOpen(!isOpen(), 'trigger-press', cause)
        return
      }
      // As Base UI's stickIfOpen: the press keeps it open, now as a pressed popup with focus inside.
      openedBy = 'trigger-press'
      update()
    },
    hover(element, open, reason, cause) {
      let applies = open ? !isOpen() && !isDisabled(element) : popup.hovered
      if (open && applies) active = element
      // A request it turns down renders again, so hover intent learns the state it kept.
      if (!applies || !popup.setOpen(open, reason, cause)) update()
    },
    focusOut(focusEvent) {
      // Without a next element, the window lost focus or a press elsewhere moved it: the layer decides.
      let next = focusEvent.relatedTarget
      let document = next instanceof Node ? next.ownerDocument : null
      if (!settings.closeOnFocusOut || !isOpen() || !document) return
      let within = (node: Node | null) =>
        Boolean(node && (surface?.contains(node) || triggers.entries().some((entry) => entry.node.contains(node))))
      if (within(next as Node)) return
      // Once the browser has moved focus: closing while it moves leaves no focused element.
      document.defaultView?.setTimeout(() => {
        if (!within(document.activeElement)) popup.setOpen(false, 'focus-out', focusEvent)
      })
    },
    attachTrigger(element, signal) {
      signal.addEventListener('abort', () => {
        if (active === element) active = null
        // A keyed trigger that is replaced comes back before this runs; once none is left, it closes.
        queueMicrotask(() => {
          if (!trigger() && isOpen()) popup.setOpen(false, 'trigger-removed')
        })
      })
    },
    attachSurface(element, signal) {
      surface = element
      signal.addEventListener('abort', () => {
        if (surface === element) surface = null
      })
    },
    configure(next) {
      settings = next
    },
    exited() {
      if (!exiting) return
      exiting = false
      update()
    },
  }

  internals.set(popup, popup)
  return popup
}

export interface PopupHoverOptions {
  /** Milliseconds the pointer rests on the trigger before it opens (defaults to `0`). */
  delay?: number
  /** Milliseconds before a popup hover opened closes once the pointer has left it and the trigger (defaults to `0`). */
  closeDelay?: number
  /** Whether keyboard focus on the trigger opens it too, and leaving closes it (defaults to `false`). */
  openOnFocus?: boolean
}

export interface PopupTriggerOptions {
  /** The trigger's `aria-haspopup`, such as `'dialog'` or `'menu'`, or `false` for none (defaults to `'dialog'`). */
  haspopup?: 'dialog' | 'menu' | 'listbox' | 'tree' | 'grid' | false
  /** Whether a press opens and closes it, natively on a button before the script runs (defaults to `true`). */
  press?: boolean
  /** Whether resting the pointer on it opens it, with these timings, or `false` (the default). */
  hover?: PopupHoverOptions | false
  /**
   * How it names the surface: `'controls'` with `aria-controls`, `'describedby'`
   * with `aria-describedby`, as a tooltip's does, or `false` (defaults to `'controls'`).
   */
  relation?: 'controls' | 'describedby' | false
}

const triggerMixin = createMixin<HTMLElement, [popup: Popup, options: PopupTriggerOptions]>((handle, type) => {
  // Only a button can open a popover natively.
  let button = type === 'button'
  let host: HTMLElement | null = null
  handle.addEventListener('insert', (event) => {
    host = event.node
  })
  handle.addEventListener('remove', () => {
    host = null
  })

  return (popup, options) => {
    let state = inside(popup)
    let { haspopup = 'dialog', press = true, hover = false, relation = 'controls' } = options
    if (!state.running) handle.queueTask(() => state.start())
    let hovering = hover !== false
    let { delay = 0, closeDelay = 0, openOnFocus = false }: PopupHoverOptions = hover || {}
    let open = state.open

    // Only the attributes this popup owns, so another popup's trigger mixin on the same host keeps its own.
    let wiring: Record<string, string> = {}
    if (haspopup !== false) wiring['aria-haspopup'] = haspopup
    if (relation === 'controls') {
      wiring['aria-controls'] = state.surfaceId
      // Until it runs, the browser reports the state of a popovertarget button itself.
      if (state.running) wiring['aria-expanded'] = String(open)
    }
    if (relation === 'describedby') wiring['aria-describedby'] = state.surfaceId
    if (open) wiring['data-popup-open'] = ''
    if (button && press && !state.running) wiring.popovertarget = state.surfaceId

    return (
      <handle.element
        {...wiring}
        mix={[
          registerPart(state.triggers, true),
          ref((node, signal) => state.attachTrigger(node, signal)),
          on('click', (event) => {
            if (press && !event.defaultPrevented) state.press(event.currentTarget, event)
          }),
          // Focus that leaves through the trigger leaves the popup too.
          on('focusout', (event) => state.focusOut(event)),
          // Always mixed in, so turning hover off stops its timers; while off it asks nothing.
          // It sees only a popup hover opened as open, so it never asks to close a pressed one.
          hoverIntent({
            open: state.hovered,
            disabled: !hovering || (open && !state.hovered),
            delay,
            closeDelay,
            openOnFocus,
            trackFocus: openOnFocus,
            popup: () => state.surface,
            onOpenChange: (next, reason, event) => {
              if (host) state.hover(host, next, reason === 'trigger-press' ? 'trigger-hover' : reason, event)
            },
          }),
        ]}
      />
    )
  }
})

/**
 * Makes its host a trigger of `popup`: it names the surface, reports whether
 * it's open, and opens and closes it on a press, or on hover with `hover`. On
 * a native button it opens the surface with popovertarget before the script
 * runs. A popup may have several triggers; it opens next to the one used.
 */
export function popupTrigger(
  popup: Popup,
  options: PopupTriggerOptions = {},
): MixinDescriptor<HTMLElement, [popup: Popup, options: PopupTriggerOptions]> {
  return triggerMixin(popup, options)
}

export interface PopupSurfaceOptions extends Omit<FloatingOptions, 'strategy'> {
  /** What it's placed against instead of the trigger, or `false` to leave its place to its styles. */
  anchor?: AnchorTarget | (() => AnchorTarget) | false
  /** Whether the rest of the page waits while it's open: no scrolling, no use, and focus stays with it (defaults to `false`). Hover alone never makes it modal. */
  modal?: boolean
  /** How the browser runs it before the script: `'auto'` closes on Escape and a press elsewhere, `'manual'` stays hidden (defaults to `'auto'`). */
  native?: 'auto' | 'manual'
  /** Whether a press opens it with focus inside (defaults to `true`). Hover never moves focus. */
  focus?: boolean
  /** What to focus when it opens, as focusScope() takes it. */
  initialFocus?: FocusScopeOptions['initialFocus']
  /** What to focus when it closes, as focusScope() takes it. Defaults to the trigger. */
  finalFocus?: FocusScopeOptions['returnFocus']
  /** Whether Escape closes it (defaults to `true`). */
  dismissOnEscape?: boolean
  /** Whether a press elsewhere closes it (defaults to `true`). */
  dismissOnOutsidePress?: boolean
  /** Whether focus that leaves the surface and its triggers closes a non-modal popup (defaults to `true`). */
  closeOnFocusOut?: boolean
}

const surfaceMixin = createMixin<HTMLElement, [popup: Popup, options: PopupSurfaceOptions]>(
  (handle) => (popup, options) => {
    let state = inside(popup)
    let {
      anchor,
      modal = false,
      native = 'auto',
      focus = true,
      initialFocus,
      finalFocus,
      dismissOnEscape = true,
      dismissOnOutsidePress = true,
      closeOnFocusOut = true,
      ...placement
    } = options
    if (!state.running) handle.queueTask(() => state.start())
    let { open, hovered } = state
    let isModal = modal && !hovered
    state.configure({ closeOnFocusOut: closeOnFocusOut && !isModal })

    return (
      <handle.element
        id={state.surfaceId}
        popover={state.running ? 'manual' : native}
        data-open={open ? '' : undefined}
        data-closed={open ? undefined : ''}
        mix={[
          attrs({ ...state.portal?.inherited }),
          ref((node, signal) => state.attachSurface(node, signal)),
          // Until it runs, the browser may have opened it natively; the popup keeps it open once it runs.
          // Hover alone leaves focus where it is, also with an [autofocus] element inside.
          topLayer({ open: state.running ? open : null, focus: focus && !hovered, onExited: () => state.exited() }),
          anchorPosition({
            ...placement,
            open: open && anchor !== false,
            anchor: anchor || (() => state.trigger),
          }),
          dismissableLayer({
            open,
            modal: isModal,
            dismissOnEscape,
            dismissOnOutsidePress,
            trigger: () => state.trigger,
            keep: () => state.triggers.entries().map((entry) => entry.node),
            onDismiss: ({ reason, event }) =>
              state.setOpen(false, reason === 'close-request' ? 'escape-key' : reason, event),
          }),
          focusScope({
            open: open && focus && !hovered,
            // A modal popup keeps Tab and Shift+Tab inside it, as Base UI's modal popover does.
            trapFocus: isModal,
            initialFocus: state.keptFocus ?? initialFocus,
            returnFocus: finalFocus ?? (() => state.trigger),
          }),
          modalMixin({ open: open && isModal, keep: () => state.triggers.entries().map((entry) => entry.node) }),
          // Tab out of a non-modal popup closes it. Focus inside a nested popup is still inside.
          on('focusout', (event) => state.focusOut(event)),
        ]}
      />
    )
  },
)

/**
 * Makes its host the surface of `popup`, a native popover with the id its
 * triggers name. Once the script runs, it shows it in the top layer next to
 * the trigger while open, plays its exit when it closes, and closes it on
 * Escape, a press elsewhere and focus that leaves. A press brings focus in and
 * a close returns it to the trigger; with `modal`, the rest of the page waits.
 * Give it a role, such as `dialog`, and its label.
 */
export function popupSurface(
  popup: Popup,
  options: PopupSurfaceOptions = {},
): MixinDescriptor<HTMLElement, [popup: Popup, options: PopupSurfaceOptions]> {
  return surfaceMixin(popup, options)
}

const closeMixin = createMixin<HTMLElement, [popup: Popup]>((handle, type) => {
  let button = type === 'button'

  return (popup) => {
    let state = inside(popup)
    let native = button && !state.running

    return (
      <handle.element
        popovertarget={native ? state.surfaceId : undefined}
        popovertargetaction={native ? 'hide' : undefined}
        mix={on('click', (event) => {
          if (!event.defaultPrevented) state.setOpen(false, 'close-press', event)
        })}
      />
    )
  }
})

/**
 * Makes its host close `popup` and return focus to its trigger. On a native
 * button it closes the surface with popovertarget before the script runs.
 */
export function popupClose(popup: Popup): MixinDescriptor<HTMLElement, [popup: Popup]> {
  return closeMixin(popup)
}

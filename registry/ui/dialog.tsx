// RemixCN Dialog: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn), Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, on, ref } from 'remix/component'
import type { Handle, MixInput, Props, RemixNode } from 'remix/component'

import { focusScope, getTabbableElements } from '#remixcn/lib/focus-scope.ts'
import type { FocusScopeOptions } from '#remixcn/lib/focus-scope.ts'
import { dismissableLayer, getOpenLayers } from '#remixcn/lib/layer.ts'
import { modal as modalBehavior } from '#remixcn/lib/modal.ts'
import { isSwitchingModality, nativeDialog } from '#remixcn/lib/native-dialog.ts'
import { isUntouched, PopupPortal, portalTarget, RemixPortal } from '#remixcn/lib/portal.tsx'
import type { PortalTarget } from '#remixcn/lib/portal.tsx'
import { controllable, defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf } from '#remixcn/lib/state.ts'
import { mergeStyles, transition } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'

// A native <dialog> you render. showModal() puts it in the top layer; layer.ts,
// focus-scope.ts and modal.ts add Escape, outside presses, focus and the scroll lock.

/** Why the dialog opens or closes, as Base UI names it, plus the native close paths. */
export type DialogChangeReason =
  | 'trigger-press'
  | 'close-press'
  | 'action-press'
  | 'outside-press'
  | 'escape-key'
  | 'close-request'
  | 'focus-out'
  | 'parent-dismissed'
  | 'swipe'
  | 'none'

/**
 * Proposes that the dialog open or close, on the dialog, or its trigger while
 * there's none. It bubbles, and `preventDefault()` keeps the current state.
 */
export const DialogChangeEvent = defineChangeEvent(
  'remixcn:dialog-change',
  (open: boolean, reason: DialogChangeReason, cause?: Event, trigger?: HTMLElement) => ({
    open,
    reason,
    cause,
    trigger,
  }),
)
export type DialogChangeEvent = ChangeEventOf<typeof DialogChangeEvent>

/** Listens for DialogChangeEvent on the element it's mixed into and inside it. */
export const onDialogChange = DialogChangeEvent.on

/**
 * Tells that the dialog finished opening or closing, after its transitions. It
 * bubbles. The change is done by then, so `preventDefault()` changes nothing.
 */
export const DialogChangeCompleteEvent = defineChangeEvent('remixcn:dialog-change-complete', (open: boolean) => ({
  open,
}))
export type DialogChangeCompleteEvent = ChangeEventOf<typeof DialogChangeCompleteEvent>

/** Listens for DialogChangeCompleteEvent on the element it's mixed into and inside it. */
export const onDialogChangeComplete = DialogChangeCompleteEvent.on

/** What `onOpenChange` gets from Drawer and Command Dialog. */
export interface DialogChangeDetails {
  reason: DialogChangeReason
  /** The event that asked for the change, if any. */
  event?: Event
  /** The trigger that opened it, if a trigger did. */
  trigger?: HTMLElement
  /** Keeps the current state. */
  cancel(): void
  readonly isCanceled: boolean
}

export interface DialogCallbacks {
  /** Called before it opens or closes. Call `details.cancel()` to keep the current state. */
  onOpenChange?: (open: boolean, details: DialogChangeDetails) => void
  /** Called once it finished opening or closing, after its transitions. */
  onOpenChangeComplete?: (open: boolean) => void
}

/** Calls these for the dialog it's mixed into, not a nested one. */
export const dialogCallbacks = createMixin<HTMLDialogElement, [callbacks?: DialogCallbacks]>((handle) => (...args) => {
  let [{ onOpenChange, onOpenChangeComplete }] = optionsAndProps<DialogCallbacks, unknown>(args)
  return (
    <handle.element
      mix={[
        onDialogChange((event) => {
          if (event.target !== event.currentTarget) return
          onOpenChange?.(event.open, {
            reason: event.reason,
            event: event.cause,
            trigger: event.trigger,
            cancel: () => event.preventDefault(),
            get isCanceled() {
              return event.defaultPrevented
            },
          })
        }),
        onDialogChangeComplete((event) => {
          if (event.target === event.currentTarget) onOpenChangeComplete?.(event.open)
        }),
      ]}
    />
  )
})

/** A dialog's role: `alertdialog` asks for an answer before the user goes on. */
export type DialogRole = 'dialog' | 'alertdialog'

export interface DialogContextProps {
  /**
   * The dialog's role (defaults to `dialog`). An `alertdialog` is always modal
   * and ignores presses outside it unless `disablePointerDismissal` is `false`.
   */
  role?: DialogRole
  /** Whether the dialog is open, for a dialog you control. Render the new value from DialogChangeEvent. */
  open?: boolean
  /** Whether the dialog starts open, for a dialog that keeps its own state (defaults to `false`). */
  defaultOpen?: boolean
  /** Whether the page behind is inert (defaults to `true`). One that isn't modal closes when focus leaves it. */
  modal?: boolean
  /**
   * Keeps the dialog open on presses outside it, and, when it isn't modal, when
   * focus leaves it (defaults to `false`, and to `true` for an `alertdialog`).
   */
  disablePointerDismissal?: boolean
  children?: RemixNode
}

export interface DialogChangeRequest {
  reason: DialogChangeReason
  event?: Event
  /** The trigger that opens the dialog. Focus returns to it when the dialog closes. */
  trigger?: HTMLElement
  /** The pointer that pressed the trigger, such as `touch`. */
  pointerType?: string
}

/** What dialog.Context shares with its parts, and with parts you build on it. */
export interface DialogState {
  readonly open: boolean
  readonly role: DialogRole
  readonly modal: boolean
  /** Whether presses outside, and focus leaving a dialog that isn't modal, close it. */
  readonly pointerDismissal: boolean
  /** Whether the dialog sits inside another dialog's Context. */
  readonly nested: boolean
  /** The ids of the native dialog, its title and its description. */
  readonly ids: { readonly popup: string; readonly title: string; readonly description: string }
  /** The trigger that opened the dialog last, if it's still there. */
  readonly trigger: HTMLElement | null
  /** Whether the last opening came from a touch, so focus shouldn't open a virtual keyboard. */
  readonly openedByTouch: boolean
  /** The native dialog, once it's in the document. */
  readonly surface: HTMLDialogElement | null
  /** Asks to open or close it with a DialogChangeEvent. Returns `false` when a listener canceled it. */
  setOpen(open: boolean, request: DialogChangeRequest): boolean
}

interface DialogInternals extends DialogState {
  /** Where dialog.Portal renders the dialog, `null` in place, or undefined while it decides. */
  portal: PortalTarget | null | undefined
  /** Calls `start` once dialog.Portal decided to keep the dialog in place. */
  whenPlaced(start: () => void): void
  placed(target: PortalTarget | null): void
  attachSurface(element: HTMLDialogElement, signal: AbortSignal): void
  /**
   * Renders the dialog again through its Context. Remix drops that update when
   * an owner removes the dialog in the same pass, but would still run the
   * dialog's own handle.update(), without its element.
   */
  refresh(): void
}

const internals = new WeakMap<DialogState, DialogInternals>()

interface ContextReader {
  readonly context: { get(component: any): unknown }
}

/** The state of the nearest dialog.Context. Throws when `part` sits outside one. */
export function getDialogState(handle: ContextReader, part: string): DialogState {
  let state = handle.context.get(DialogContext) as DialogState | undefined
  if (!state) throw new Error(`${part} must sit inside dialog.Context or Drawer`)
  return state
}

function inside(handle: ContextReader, part: string) {
  return internals.get(getDialogState(handle, part))!
}

/** Holds the open state its parts share. It renders no element. */
function DialogContext(handle: Handle<DialogContextProps, DialogState>) {
  let nested = handle.context.get(DialogContext) !== undefined
  let trigger: HTMLElement | null = null
  let openedByTouch = false
  let surface: HTMLDialogElement | null = null
  let request: DialogChangeRequest = { reason: 'none' }
  let waiting: (() => void)[] = []
  let ids = { popup: `${handle.id}-dialog`, title: `${handle.id}-title`, description: `${handle.id}-description` }

  let update = () => {
    if (!handle.signal.aborted) void handle.update()
  }

  let value = controllable<boolean>({
    value: () => handle.props.open,
    defaultValue: handle.props.defaultOpen ?? false,
    change: (open) =>
      new DialogChangeEvent(open, request.reason, request.event, request.trigger ?? state.trigger ?? undefined),
    update,
  })

  let state: DialogInternals = {
    get open() {
      return value.value
    },
    get role() {
      return handle.props.role ?? 'dialog'
    },
    get modal() {
      return state.role === 'alertdialog' || (handle.props.modal ?? true)
    },
    get pointerDismissal() {
      let { disablePointerDismissal = state.role === 'alertdialog' } = handle.props
      return !disablePointerDismissal
    },
    nested,
    ids,
    get trigger() {
      return trigger?.isConnected ? trigger : null
    },
    get openedByTouch() {
      return openedByTouch
    },
    get surface() {
      return surface
    },
    portal: null,
    whenPlaced(start) {
      waiting.push(start)
    },
    placed(target) {
      state.portal = target
      let starts = waiting
      waiting = []
      // A portal mounts the dialog anew, and the new one starts on its own.
      if (target === null) for (let start of starts) start()
    },
    setOpen(open, next) {
      if (open === value.value) return true
      request = next
      let target: EventTarget = surface ?? next.trigger ?? state.trigger ?? new EventTarget()
      if (!value.set(open, target)) return false
      if (open) {
        trigger = next.trigger ?? null
        openedByTouch = next.pointerType === 'touch'
      }
      // A controlled dialog renders again too, so its parts learn what opened it.
      update()
      return true
    },
    refresh: update,
    attachSurface(element, signal) {
      surface = element
      signal.addEventListener('abort', () => {
        if (surface === element) surface = null
      })
    },
  }

  internals.set(state, state)
  handle.context.set(state)

  return () => handle.props.children
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// A mixin gets its arguments, then the host's props, so a call without options gets only the props.
function optionsAndProps<Options, Props>(args: readonly unknown[]): [Options, Props] {
  return (args.length > 1 ? [args[0] ?? {}, args[1]] : [{}, args[0]]) as [Options, Props]
}

/**
 * Makes your native button open the dialog, with invoker commands before any
 * script runs. One of a dialog that isn't modal toggles it.
 */
const trigger = createMixin<HTMLButtonElement>((handle) => {
  let pointerType = ''

  return (props) => {
    let state = getDialogState(handle, 'dialog.trigger()')

    return (
      <handle.element
        type="button"
        aria-haspopup="dialog"
        aria-expanded={state.open ? 'true' : 'false'}
        aria-controls={state.ids.popup}
        data-popup-open={state.open ? '' : undefined}
        data-disabled={props.disabled ? '' : undefined}
        commandfor={state.ids.popup}
        command="show-modal"
        mix={[
          attrs({ 'data-slot': 'dialog-trigger' }),
          on('pointerdown', (event) => void (pointerType = event.pointerType)),
          on('click', (event) => {
            // The caller may cancel it; the native command stays out either way.
            if (event.defaultPrevented) return
            event.preventDefault()
            let current = getDialogState(handle, 'dialog.trigger()')
            let opening = !current.open
            // A click from the keyboard has no pointer.
            let pointer = event.detail > 0 ? pointerType : ''
            pointerType = ''
            // A trigger of a dialog that isn't modal toggles it.
            if (!opening && current.modal) return
            // Safari doesn't focus a clicked button, so focus couldn't return to it.
            if (opening) event.currentTarget.focus({ preventScroll: true })
            current.setOpen(opening, {
              reason: 'trigger-press',
              event,
              trigger: event.currentTarget,
              pointerType: pointer,
            })
          }),
        ]}
      />
    )
  }
})

/** A native button's props, for a part that wraps dialog.trigger() or dialog.close(). */
export interface DialogButtonProps extends Omit<Props<'button'>, 'type' | 'command' | 'commandfor' | 'commandFor'> {}

export interface DialogCloseOptions {
  /** Places it in the dialog's top end corner (defaults to `false`). */
  corner?: boolean
}

const closeRule = css({
  '&[data-corner]': { position: 'absolute', insetBlockStart: space(2), insetInlineEnd: space(2) },
})

const closeRole = createMixin<HTMLButtonElement, [options?: DialogCloseOptions]>((handle) => (...args) => {
  let [options, props] = optionsAndProps<DialogCloseOptions, (typeof args)[1]>(args)
  let state = getDialogState(handle, 'dialog.close()')

  return (
    <handle.element
      type="button"
      data-disabled={props.disabled ? '' : undefined}
      data-corner={options.corner ? '' : undefined}
      commandfor={state.ids.popup}
      command="close"
      mix={[
        attrs({ 'data-slot': 'dialog-close' }),
        on('click', (event) => {
          if (event.defaultPrevented) return
          event.preventDefault()
          getDialogState(handle, 'dialog.close()').setOpen(false, { reason: 'close-press', event })
        }),
      ]}
    />
  )
})

/** Makes your native button close the dialog, natively too before any script runs. Write its name. */
function close(options?: DialogCloseOptions): MixInput<HTMLButtonElement> {
  return [closeRule, closeRole(options)]
}

// Marks the dialog the server rendered until the browser takes it over.
const serverMark = 'data-server-rendered'

// Whether a node sits between Remix's client entry comments.
function inClientEntry(node: Node) {
  for (let current: Node | null = node; current; current = current.parentNode) {
    let closed = 0
    for (let sibling = current.previousSibling; sibling; sibling = sibling.previousSibling) {
      if (sibling.nodeType !== 8) continue
      let data = (sibling as Comment).data.trim()
      if (data === '/rmx:h') closed++
      else if (data.startsWith('rmx:h:') && closed-- === 0) return true
    }
  }
  return false
}

// Whether a server-rendered dialog in a client entry awaits hydration.
function awaitsHydration(document: Document) {
  return [...document.querySelectorAll(`dialog[${serverMark}]`)].some(inClientEntry)
}

/** Whether `target` sits in an open layer that `dialog` owns, such as a popover inside it. */
function isInChildLayer(dialog: HTMLElement, target: Element) {
  return getOpenLayers(dialog.ownerDocument).some((layer) => {
    for (let parent = layer.parent; parent; parent = parent.parent) {
      if (parent.element === dialog) return layer.element.contains(target)
    }
    return false
  })
}

export interface DialogSurfaceOptions {
  /** What to focus on open, or `false` (defaults to the first `[autofocus]` or tabbable element, or the dialog after a touch). */
  initialFocus?: FocusScopeOptions['initialFocus']
  /** What to focus on close, or `false` (defaults to the trigger that opened it). */
  finalFocus?: FocusScopeOptions['returnFocus']
}

/** Makes your native `<dialog>` the dialog of its Context, without a look: its ids, open state and behavior. */
const surface = createMixin<HTMLDialogElement, [options?: DialogSurfaceOptions]>((handle) => {
  let element: HTMLDialogElement | null = null
  let state: DialogInternals
  let running = false
  // What had focus in a dialog the browser opened before it ran: it keeps focus.
  let keptFocus: HTMLElement | null = null
  // A mixin's signal is read during setup or render only.
  let signal = handle.signal

  // Takes over the dialog the server rendered, or the one the browser rendered first.
  function start() {
    if (running || signal.aborted || !element) return
    if (state.portal === undefined) return state.whenPlaced(start)
    element.removeAttribute(serverMark)
    let active = element.ownerDocument.activeElement
    // Focus on the dialog itself is no reader's choice: the dialog's own initial focus takes it.
    keptFocus =
      element.open && active instanceof HTMLElement && active !== element && element.contains(active) ? active : null
    if (!element.open || state.open) return run()
    // One the browser opened natively stays open, unless its owner closes it: propose it
    // once the commit bound the owner's listeners on this dialog.
    queueMicrotask(() => {
      if (running || signal.aborted || !element?.isConnected) return
      if (element.open && !state.open) state.setOpen(true, { reason: 'none' })
      run()
    })
  }

  function run() {
    running = true
    state.refresh()
  }

  // On the host itself, not a task a move could outlive.
  for (let type of ['insert', 'reclaimed'] as const) {
    handle.addEventListener(type, (event) => {
      element = event.node
      start()
    })
  }

  // The trigger that opened it, else the first one that names it.
  function defaultFinalFocus() {
    return (
      state.trigger ??
      element?.ownerDocument.querySelector<HTMLElement>(`[aria-controls="${CSS.escape(state.ids.popup)}"]`) ??
      null
    )
  }

  function takeKeptFocus() {
    let kept = keptFocus
    keptFocus = null
    return kept
  }

  function defaultInitialFocus() {
    if (!element) return null
    if (state.openedByTouch) return element
    let autofocus = element.querySelector<HTMLElement>('[autofocus]')
    return autofocus ?? getTabbableElements(element)[0] ?? null
  }

  return (...args) => {
    let [options, props] = optionsAndProps<DialogSurfaceOptions, (typeof args)[1]>(args)
    state = inside(handle, 'dialog.surface()')
    let { initialFocus, finalFocus } = options
    let { modal, ids } = state
    let server = typeof document === 'undefined'
    let open = running && state.open

    let wiring: Record<string, string | true> = {}
    if (state.role === 'alertdialog' && props.role === undefined) wiring.role = 'alertdialog'
    if (props['aria-label'] === undefined && props['aria-labelledby'] === undefined) {
      wiring['aria-labelledby'] = ids.title
    }
    if (props['aria-describedby'] === undefined) wiring['aria-describedby'] = ids.description
    if (state.open) wiring['data-open'] = ''
    else wiring['data-closed'] = ''
    if (state.nested) wiring['data-nested'] = ''
    // In the browser, showModal() owns the open attribute: Remix removes an attribute
    // whose prop is undefined on every render, which would close the dialog.
    if (server && state.open) wiring.open = true
    if (server) wiring[serverMark] = ''

    return (
      <handle.element
        id={ids.popup}
        {...wiring}
        mix={[
          attrs({ 'data-slot': 'dialog-surface', ...state.portal?.inherited }),
          nativeDialog({
            open: running ? open : null,
            modal,
            onNativeClose: (event) => {
              state.setOpen(false, { reason: 'none', event })
              // A controlled owner may keep it open: render again, so the native dialog follows.
              state.refresh()
            },
            onSettled: (settledOpen) => {
              if (!settledOpen) keptFocus = null
              element?.dispatchEvent(new DialogChangeCompleteEvent(settledOpen))
            },
          }),
          ref((node, signal) => {
            element = node
            state.attachSurface(node, signal)
          }),
          on('focusout', (event) => {
            let target = event.relatedTarget
            let host = event.currentTarget
            if (state.modal || !state.open || !state.pointerDismissal || !(target instanceof Element)) return
            if (isSwitchingModality(host)) return
            if (host.contains(target) || state.trigger?.contains(target) || isInChildLayer(host, target)) return
            state.setOpen(false, { reason: 'focus-out', event })
          }),
          dismissableLayer({
            open,
            modal,
            trigger: () => state.trigger,
            dismissOnOutsidePress: state.pointerDismissal,
            onDismiss: ({ reason, event }) => state.setOpen(false, { reason, event }),
          }),
          focusScope({
            open,
            trapFocus: modal,
            initialFocus: keptFocus ? takeKeptFocus : (initialFocus ?? defaultInitialFocus),
            returnFocus: finalFocus ?? defaultFinalFocus,
          }),
          modalBehavior({ open: open && modal }),
        ]}
      />
    )
  }
})

export interface DialogPortalProps {
  children?: RemixNode
}

/**
 * Renders a dialog that isn't modal at the end of the page, or of the dialog,
 * popover or form around it, once it runs, so no box around it clips it.
 */
function DialogPortal(handle: Handle<DialogPortalProps>) {
  // A portal, `null` to stay in place, or undefined until it decides.
  let target: PortalTarget | null | undefined
  // Where a dialog the browser renders first is declared.
  let anchor: HTMLElement | null = null
  // Whether the browser renders it first, rather than the server.
  let renderedFirst: boolean | undefined
  // Its dialog waits for the decision, so it starts where it stays.
  if (typeof document !== 'undefined') inside(handle, 'dialog.Portal').portal = undefined

  // Decides once, on the server's dialog or the anchor.
  function place() {
    if (handle.signal.aborted || target !== undefined) return
    let state = inside(handle, 'dialog.Portal')
    // Moving mounts it anew, so a dialog in use keeps its place.
    target = isUntouched(state.surface) ? portalTarget(state.surface ?? anchor) : null
    state.placed(target)
    void handle.update()
  }

  return () => {
    let state = inside(handle, 'dialog.Portal')
    let { children } = handle.props
    if (typeof document === 'undefined') return children
    if (target === undefined) {
      handle.queueTask(place)
      // A dialog the browser renders first renders only its anchor, so it mounts once, where it goes.
      renderedFirst ??= RemixPortal !== undefined && !awaitsHydration(document)
      if (renderedFirst) return <span hidden data-slot="portal-anchor" mix={ref((node) => (anchor = node))} />
    }

    return (
      <PopupPortal target={target ?? null} surface={() => state.surface} tabOrder={state.open && !state.modal}>
        {children}
      </PopupPortal>
    )
  }
}

/** The overlay: a modal dialog's ::backdrop. A nested dialog draws none. */
export const dialogOverlayStyles: Styles = {
  '&::backdrop': mergeStyles(transition('opacity', 'display', 'overlay'), {
    transitionBehavior: 'allow-discrete',
    opacity: 0,
    backgroundColor: 'oklch(0 0 0 / 10%)',
    backdropFilter: 'blur(4px)',
  }),
  '&[open]::backdrop': { opacity: 1 },
  '&[data-nested]::backdrop': { backgroundColor: 'transparent', backdropFilter: 'none' },
  '@starting-style': { '&[open]::backdrop': { opacity: 0 } },
}

/** What every dialog surface shares: the overlay and a fade in and out. */
export const dialogSurfaceStyles: Styles = mergeStyles(dialogOverlayStyles, {
  transitionBehavior: 'allow-discrete',
  zIndex: 50,
  opacity: 0,
  '&[open]': { opacity: 1 },
  '&:not([open])': { pointerEvents: 'none' },
  '&:focus-visible': { outline: 'none' },
  '@starting-style': { '&[open]': { opacity: 0 } },
})

/** A centered surface that scrolls when taller, as Dialog and Alert Dialog draw it. */
export const centeredDialogStyles: Styles = mergeStyles(
  dialogSurfaceStyles,
  transition('opacity', 'scale', 'display', 'overlay'),
  {
    scale: '0.95',
    '@starting-style': { '&[open]': { scale: '0.95' } },
    position: 'fixed',
    inset: 0,
    margin: 'auto',
    width: '100%',
    maxWidth: 'calc(100% - 2rem)',
    height: 'fit-content',
    maxHeight: 'calc(100% - 2rem)',
    overflowY: 'auto',
    overscrollBehavior: 'contain',
    padding: space(4),
    border: '1px solid color-mix(in oklab, var(--foreground) 10%, transparent)',
    borderRadius: 'var(--radius-xl)',
    backgroundColor: 'var(--popover)',
    color: 'var(--popover-foreground)',
    '&[open]': { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(4), scale: '1' },
  },
)

const contentRule = css(
  mergeStyles(centeredDialogStyles, {
    fontSize: 'var(--text-sm)',
    lineHeight: 'var(--text-sm--line-height)',
    '--dialog-title-line-height': '1',
    '@media (min-width: 40rem)': { maxWidth: '24rem' },
  }),
)

const contentRole = createMixin<HTMLDialogElement, [options?: DialogSurfaceOptions]>((handle) => (...args) => {
  let [options] = optionsAndProps<DialogSurfaceOptions, (typeof args)[1]>(args)
  return <handle.element mix={[attrs({ 'data-slot': 'dialog-content' }), surface(options)]} />
})

/** dialog.surface() with Dialog's look, in the middle of the screen. */
function content(options?: DialogSurfaceOptions): MixInput<HTMLDialogElement> {
  return [contentRule, contentRole(options)]
}

// A long title wraps before a corner close button.
const headerRule = css({
  display: 'flex',
  flexDirection: 'column',
  gap: space(2),
  ':where(:has(> [data-corner])) > &': { paddingInlineEnd: space(6) },
})

// Each styled role returns its rule first, so a css() you mix in after it wins.
const slot = (name: string) =>
  createMixin<HTMLElement>((handle) => () => <handle.element mix={attrs({ 'data-slot': name })} />)
const headerRole = slot('dialog-header')

/** Groups the title and description at the top of the dialog. */
function header(): MixInput<HTMLElement> {
  return [headerRule, headerRole()]
}

/** A centered dialog's footer: a muted band along its bottom edge. */
export const dialogFooterBandStyles: Styles = {
  marginInline: space(-4),
  marginBlockEnd: space(-4),
  padding: space(4),
  borderBlockStart: '1px solid var(--border)',
  borderEndStartRadius: 'var(--radius-xl)',
  borderEndEndRadius: 'var(--radius-xl)',
  backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)',
}

const footerRule = css(
  mergeStyles(dialogFooterBandStyles, {
    display: 'flex',
    flexDirection: 'column-reverse',
    gap: space(2),
    '@media (min-width: 40rem)': { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-end' },
  }),
)

const footerRole = slot('dialog-footer')

/** Holds the dialog's actions at the bottom, in a muted band. */
function footer(): MixInput<HTMLElement> {
  return [footerRule, footerRole()]
}

// A look variant, such as Sheet's or Alert Dialog's, sets the title's line height on its surface.
const titleRule = css({
  margin: 0,
  fontSize: 'var(--text-base)',
  lineHeight: 'var(--dialog-title-line-height, 1)',
  fontWeight: 500,
})

const titleRole = createMixin<HTMLElement>((handle) => () => (
  <handle.element
    id={getDialogState(handle, 'dialog.title()').ids.title}
    mix={attrs({ 'data-slot': 'dialog-title' })}
  />
))

/** Makes your heading the dialog's name. */
function title(): MixInput<HTMLElement> {
  return [titleRule, titleRole()]
}

/** The links in a description underline, and turn to the text color on hover. */
export const descriptionLinkStyles: Styles = {
  '& > a': { color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' },
  '& > a:hover': { color: 'var(--foreground)' },
}

const descriptionRule = css(
  mergeStyles(
    {
      margin: 0,
      color: 'var(--muted-foreground)',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
    },
    descriptionLinkStyles,
  ),
)

const descriptionRole = createMixin<HTMLElement>((handle) => () => (
  <handle.element
    id={getDialogState(handle, 'dialog.description()').ids.description}
    mix={attrs({ 'data-slot': 'dialog-description' })}
  />
))

/** Makes your paragraph the dialog's description. */
function description(): MixInput<HTMLElement> {
  return [descriptionRule, descriptionRole()]
}

/** Dialog's Context, Portal and role mixins. */
export const dialog = {
  Context: DialogContext,
  Portal: DialogPortal,
  trigger,
  close,
  surface,
  content,
  header,
  footer,
  title,
  description,
}

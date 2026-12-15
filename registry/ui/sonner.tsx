// RemixCN Sonner: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { clientEntry, css, on } from 'remix/component'
import type { Handle, RemixNode } from 'remix/component'

import { CircleCheckIcon, InfoIcon, LoaderIcon, OctagonXIcon, TriangleAlertIcon, XIcon } from '#remixcn/lib/icons.tsx'
import { visuallyHidden } from '#remixcn/lib/styles.ts'
import { button } from '#remixcn/ui/button.tsx'
import { createToastManager, toast as toastParts } from '#remixcn/ui/toast.tsx'
import type {
  ToastManager,
  ToastObject,
  ToastOptions as ToastAddOptions,
  ToastPosition,
  ToastSwipeDirection,
} from '#remixcn/ui/toast.tsx'

// Sonner's names on top of RemixCN's Toast: the same Toaster and toast()
// calls, without the sonner and next-themes packages. Each Toaster keeps its
// own toasts in the browser; the managers here only reach mounted Toasters.

export type ToasterPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'
export type ToastTypes = 'normal' | 'action' | 'success' | 'info' | 'warning' | 'error' | 'loading' | 'default'
export type SwipeDirection = 'top' | 'right' | 'bottom' | 'left'

/** A button in a toast. The toast closes after onClick unless it calls event.preventDefault(). */
export interface Action {
  label: RemixNode
  onClick: (event: MouseEvent) => void
}

/** What toast() shows, as Sonner's ToastT: the id, the message as title, and the options. */
export interface ToastT extends Omit<ExternalToast, 'id'> {
  id: string
  title?: RemixNode
  type?: ToastTypes
}

export interface ExternalToast {
  id?: string | number
  /** Shows the toast in the Toaster with this id, instead of the one without an id. */
  toasterId?: string
  description?: RemixNode
  /** Milliseconds before it closes by itself. Infinity keeps it. Defaults to the Toaster's duration. */
  duration?: number
  /** Announces it at once, as an alert, instead of politely. */
  important?: boolean
  /** Whether a person can close it: its close button, Escape and swipes. Defaults to true. */
  dismissible?: boolean
  closeButton?: boolean
  icon?: RemixNode
  action?: Action
  cancel?: Action
  onDismiss?: (toast: ToastT) => void
  onAutoClose?: (toast: ToastT) => void
}

export interface ToastIcons {
  success?: RemixNode
  info?: RemixNode
  warning?: RemixNode
  error?: RemixNode
  loading?: RemixNode
  close?: RemixNode
}

export interface ToastOptions {
  duration?: number
  closeButton?: boolean
  closeButtonAriaLabel?: string
}

export interface ToasterProps {
  /** Shows only toasts sent with this toasterId. */
  id?: string
  /** Defaults to bottom-right. Left and right follow the text direction, so they mirror in right-to-left text. */
  position?: ToasterPosition
  /** Keeps the stack open. */
  expand?: boolean
  /** Shows a close button on every toast. Defaults to false, as in Sonner. */
  closeButton?: boolean
  /** Milliseconds before a toast closes by itself. Defaults to 4000. */
  duration?: number
  /** How many toasts show at once. Defaults to 3. */
  visibleToasts?: number
  /** Moves focus to the newest toast and back. Defaults to Alt+T. */
  hotkey?: string[]
  /** Defaults to Notifications. */
  containerAriaLabel?: string
  /** light or dark sets data-theme on the region; system follows the page. */
  theme?: 'light' | 'dark' | 'system'
  dir?: 'ltr' | 'rtl' | 'auto'
  swipeDirections?: SwipeDirection[]
  toastOptions?: ToastOptions
  icons?: ToastIcons
}

interface SonnerData {
  sonner: Omit<ExternalToast, 'id' | 'toasterId' | 'description' | 'duration' | 'important'> & {
    custom?: (id: string) => RemixNode
    /** A custom toast's description, which screen readers get with its content. */
    customDescription?: RemixNode
  }
  /** What onDismiss and onAutoClose get. */
  snapshot: () => ToastT
  /** The Toaster the toast shows in, whose promises it holds. */
  key: string
  onDismiss?: (toast: ToastT) => void
  onAutoClose?: (toast: ToastT) => void
}

const positions: Record<ToasterPosition, ToastPosition> = {
  'top-left': 'top-start',
  'top-center': 'top-center',
  'top-right': 'top-end',
  'bottom-left': 'bottom-start',
  'bottom-center': 'bottom-center',
  'bottom-right': 'bottom-end',
}

const swipes: Record<SwipeDirection, ToastSwipeDirection> = { top: 'up', bottom: 'down', left: 'left', right: 'right' }

// One manager per Toaster id. They hold no toasts: each mounted Toaster does.
const managers = new Map<string, ToastManager<SonnerData>>()

function managerFor(toasterId = '') {
  let manager = managers.get(toasterId)
  if (!manager) {
    manager = createToastManager<SonnerData>()
    // Sonner's callbacks follow the manager's events: a toast that closes lets
    // go of its promises and calls back, and one that leaves without closing,
    // when its Toaster unmounts, lets go of them too.
    manager.addEventListener('close', ({ toast: item, reason }) => {
      let data = item.data
      if (!data) return
      detach(data.key)
      ;(reason === 'timeout' ? data.onAutoClose : data.onDismiss)?.(data.snapshot())
    })
    manager.addEventListener('remove', ({ toast: item }) => {
      if (item.data) detach(item.data.key)
    })
    managers.set(toasterId, manager)
  }
  return manager
}

let lastId = 0

const keyOf = (toasterId: string | undefined, id: string) => `${toasterId ?? ''}\n${id}`

interface PromiseToast {
  id: string
  /** The options of the promise, which its outcome keeps unless the outcome sets its own. */
  rest: Omit<ExternalToast, 'description'>
  /** Whether a loading toast is showing, which the outcome then updates. */
  loading: boolean
  /** Set once that loading toast closes: the outcome then leaves its id alone. */
  detached: boolean
}

// The promises waiting on each open toast, by Toaster and id. Closing the
// toast detaches them, so they never change a later toast with the same id.
const pending = new Map<string, Set<PromiseToast>>()

function detach(key: string) {
  for (let target of pending.get(key) ?? []) target.detached = true
  pending.delete(key)
}

/** Turns Sonner's message and options into Toast's options. */
function toToast(
  message: RemixNode,
  data: ExternalToast,
  type?: ToastTypes,
): ToastAddOptions<SonnerData> & { id: string } {
  let { id, toasterId, description, duration, important, onDismiss, onAutoClose, ...sonner } = data
  let key = id === undefined ? `sonner-${++lastId}` : String(id)
  return {
    id: key,
    title: message,
    description,
    type: type === 'normal' || type === 'default' || type === 'action' ? undefined : type,
    timeout: duration,
    priority: important ? 'high' : 'low',
    data: {
      sonner,
      snapshot: () => ({ ...data, id: key, title: message, type }),
      key: keyOf(toasterId, key),
      onDismiss,
      onAutoClose,
    },
  }
}

function show(message: RemixNode, data: ExternalToast = {}, type?: ToastTypes) {
  return managerFor(data.toasterId).add(toToast(message, data, type))
}

export type PromiseResult<Value> = RemixNode | ((value: Value) => RemixNode | Promise<RemixNode>)
export type PromiseExtendedResult<Value> =
  | (ExternalToast & { message: RemixNode })
  | ((value: Value) => (ExternalToast & { message: RemixNode }) | Promise<ExternalToast & { message: RemixNode }>)

export interface PromiseData<Value> extends Omit<ExternalToast, 'description'> {
  loading?: RemixNode
  success?: PromiseResult<Value> | PromiseExtendedResult<Value>
  error?: PromiseResult<unknown> | PromiseExtendedResult<unknown>
  description?: PromiseResult<Value>
  finally?: () => void | Promise<void>
}

const isExtended = (value: unknown): value is ExternalToast & { message: RemixNode } =>
  typeof value === 'object' && value !== null && 'message' in value

/** Drops the options an outcome leaves unset, so the promise's own options stay. */
function defined(options: ExternalToast): ExternalToast {
  return Object.fromEntries(Object.entries(options).filter(([, value]) => value !== undefined))
}

async function settleResult<Value>(
  target: PromiseToast,
  type: 'success' | 'error',
  result: PromiseResult<Value> | PromiseExtendedResult<Value> | undefined,
  description: PromiseResult<Value> | undefined,
  value: Value,
) {
  let manager = managerFor(target.rest.toasterId)
  let resolved = typeof result === 'function' ? await result(value) : result
  let text = typeof description === 'function' ? await description(value) : description
  pending.get(keyOf(target.rest.toasterId, target.id))?.delete(target)
  // The loading toast closed while the promise ran: its id may belong to another toast now.
  if (target.loading && target.detached) return

  if (resolved === undefined) {
    // Without a message, a loading toast closes, and nothing else shows.
    if (target.loading) manager.close(target.id)
    return
  }
  let { message, ...outcome }: ExternalToast & { message: RemixNode } = isExtended(resolved)
    ? resolved
    : { message: resolved, description: text }
  let options = toToast(message, { ...target.rest, ...defined(outcome), id: target.id }, type)

  if (target.loading) {
    let { id, ...update } = options
    manager.update(id, update)
    return
  }
  // As in Sonner, a promise without a loading message shows only its outcome.
  try {
    manager.add(options)
  } catch (failure) {
    // The Toaster went away while the promise ran: unwrap() still settles as the promise did.
    reportError(failure)
  }
}

/**
 * Shows a loading toast while the promise runs, then the success or error
 * message, with the promise's options. A Response that isn't ok counts as an
 * error, as in Sonner. Once its loading toast closes, the outcome changes
 * nothing. Returns the toast's id and unwrap(), which settles as the promise did.
 */
function promise<Value>(input: Promise<Value> | (() => Promise<Value>), data: PromiseData<Value> = {}) {
  let { loading, success, error, description, finally: onFinally, ...rest } = data
  let running = typeof input === 'function' ? input() : input
  let id = rest.id === undefined ? `sonner-${++lastId}` : String(rest.id)
  let target: PromiseToast = { id, rest, loading: loading !== undefined, detached: false }
  if (loading !== undefined) {
    show(loading, { ...rest, id, description: typeof description === 'function' ? undefined : description }, 'loading')
    let key = keyOf(rest.toasterId, id)
    pending.set(key, (pending.get(key) ?? new Set()).add(target))
  }

  let outcome = running.then(
    async (value) => {
      if (typeof Response !== 'undefined' && value instanceof Response && !value.ok) {
        await settleResult(target, 'error', error, undefined, value as unknown)
      } else {
        await settleResult(target, 'success', success, description, value)
      }
      return value
    },
    async (reason: unknown) => {
      await settleResult(target, 'error', error, undefined, reason)
      throw reason
    },
  )
  let settled = outcome.finally(() => onFinally?.())
  // The toast shows the failure; unwrap() hands it to you.
  settled.catch(() => {})
  return { id, unwrap: () => settled }
}

/** Dismisses one toast, or every toast of every Toaster without an id. */
function dismiss(id?: string | number) {
  let key = id === undefined ? undefined : String(id)
  for (let manager of managers.values()) manager.close(key)
  return key
}

/**
 * Shows content you render, with the id, in a toast frame. Its text names the
 * toast and is announced, with the description, as for any toast.
 */
function custom(render: (id: string) => RemixNode, data: ExternalToast = {}) {
  let { description, ...rest } = data
  let options = toToast(undefined, rest)
  options.data!.sonner = { ...options.data!.sonner, custom: render, customDescription: description }
  return managerFor(data.toasterId).add(options)
}

type Show = (message: RemixNode, data?: ExternalToast) => string

/**
 * Sonner's toast(): toast(message, data) shows a toast and returns its id.
 * Call it from browser code while a Toaster is on the page; without one, it
 * throws instead of keeping the toast for later.
 */
export const toast = Object.assign((message: RemixNode, data?: ExternalToast) => show(message, data), {
  message: ((message, data) => show(message, data)) as Show,
  success: ((message, data) => show(message, data, 'success')) as Show,
  info: ((message, data) => show(message, data, 'info')) as Show,
  warning: ((message, data) => show(message, data, 'warning')) as Show,
  error: ((message, data) => show(message, data, 'error')) as Show,
  loading: ((message, data) => show(message, data, 'loading')) as Show,
  custom,
  promise,
  dismiss,
})

const textColumnStyles = css({
  display: 'flex',
  flex: '1 1 7rem',
  minWidth: 0,
  flexDirection: 'column',
  gap: 'calc(var(--spacing) * 0.5)',
})
const buttonStyles = css({ flexShrink: 0 })
// Keeps the buttons together at the end, also when they wrap below the text.
const buttonsStyles = css({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'flex-end',
  alignItems: 'center',
  maxWidth: '100%',
  gap: 'calc(var(--spacing) * 2)',
  marginInlineStart: 'auto',
})
// Custom content names its toast as its title, in its own type.
const customStyles = css({ font: 'inherit', fontWeight: 'inherit', color: 'inherit' })
const hiddenStyles = css(visuallyHidden)

// Toast's icons for its built-in types.
const typeIcons: Partial<Record<string, () => RemixNode>> = {
  success: () => <CircleCheckIcon />,
  info: () => <InfoIcon />,
  warning: () => <TriangleAlertIcon />,
  error: () => <OctagonXIcon />,
  loading: () => <LoaderIcon />,
}

interface ListOptions {
  manager: ToastManager<SonnerData>
  closeButton: boolean
  closeLabel: string
  icons?: ToastIcons
  swipe?: ToastSwipeDirection[]
}

/** One of Sonner's toasts on Toast's mixins. */
function renderToast(item: ToastObject<SonnerData>, { manager, closeButton, closeLabel, icons, swipe }: ListOptions) {
  let options = item.data?.sonner ?? {}
  let dismissible = options.dismissible !== false
  // As in Sonner: an action closes its toast unless onClick prevents it,
  // and a cancel button does nothing on a toast that isn't dismissible.
  let runAction = (event: MouseEvent) => {
    options.action?.onClick(event)
    if (!event.defaultPrevented) manager.close(item.id)
  }
  let runCancel = (event: MouseEvent) => {
    if (!dismissible) return
    options.cancel?.onClick(event)
    manager.close(item.id)
  }
  let icon = options.icon ?? (item.type ? icons?.[item.type as keyof ToastIcons] : undefined)
  let builtIn = icon === undefined && item.type !== undefined ? typeIcons[item.type] : undefined

  return (
    <div key={item.id} data-sonner-toast="" mix={toastParts.item(item, { dismissible, swipeDirection: swipe })}>
      {options.custom ? (
        <>
          <div data-slot="toast-custom" mix={[toastParts.title({ type: item.type }), customStyles]}>
            {options.custom(item.id)}
          </div>
          {options.customDescription != null ? (
            <p mix={[toastParts.description({ type: item.type }), hiddenStyles]}>{options.customDescription}</p>
          ) : null}
        </>
      ) : (
        <div mix={toastParts.content()}>
          {icon !== undefined ? (
            <span mix={toastParts.icon()}>{icon}</span>
          ) : builtIn ? (
            <span mix={toastParts.icon({ type: item.type })}>{builtIn()}</span>
          ) : null}
          <div mix={textColumnStyles}>
            {item.title != null ? <h2 mix={toastParts.title({ type: item.type })}>{item.title}</h2> : null}
            {item.description != null ? (
              <p mix={toastParts.description({ type: item.type })}>{item.description}</p>
            ) : null}
          </div>
          <div mix={buttonsStyles}>
            {options.cancel ? (
              <button
                type="button"
                data-slot="toast-cancel"
                mix={[
                  button({ variant: 'secondary', size: 'xs' }),
                  buttonStyles,
                  on('click', (event) => runCancel(event)),
                ]}
              >
                {options.cancel.label}
              </button>
            ) : null}
            {options.action ? (
              <button
                type="button"
                mix={[
                  button({ size: 'xs' }),
                  toastParts.action({ type: item.type }),
                  on('click', (event) => runAction(event)),
                ]}
              >
                {options.action.label}
              </button>
            ) : null}
            {(options.closeButton ?? closeButton) && dismissible ? (
              <button
                aria-label={closeLabel}
                mix={[button({ variant: 'ghost', size: 'icon-sm' }), toastParts.close({ type: item.type })]}
              >
                {icons?.close ?? <XIcon />}
              </button>
            ) : null}
          </div>
        </div>
      )}
    </div>
  )
}

/**
 * Sonner's Toaster on Toast's mixins: a viewport and each toast of its
 * manager. Render it once, at the end of <body>, and call toast() from
 * browser code. Its props serialize, so it's a client entry of its own.
 */
export const Toaster = clientEntry(import.meta.url, function Toaster(handle: Handle<ToasterProps>) {
  let subscribed: ToastManager<SonnerData> | undefined
  let subscription: AbortController | undefined

  function subscribe(manager: ToastManager<SonnerData>) {
    if (subscribed === manager) return
    subscription?.abort()
    subscribed = manager
    subscription = new AbortController()
    manager.addEventListener('change', () => void handle.update(), { signal: subscription.signal })
  }
  handle.signal.addEventListener('abort', () => subscription?.abort())

  return () => {
    let {
      id,
      position = 'bottom-right',
      expand,
      closeButton = false,
      duration = 4000,
      visibleToasts = 3,
      hotkey = ['altKey', 'KeyT'],
      containerAriaLabel = 'Notifications',
      theme = 'system',
      dir,
      swipeDirections,
      toastOptions = {},
      icons,
    } = handle.props
    let manager = managerFor(id)
    let timeout = toastOptions.duration ?? duration
    // Tasks run only in the browser, so the server never changes a shared
    // manager or keeps a listener on it between requests.
    handle.queueTask(() => {
      subscribe(manager)
      manager.configure({ timeout, limit: visibleToasts })
    })
    let list: ListOptions = {
      manager,
      closeButton: toastOptions.closeButton ?? closeButton,
      closeLabel: toastOptions.closeButtonAriaLabel ?? 'Close toast',
      icons,
      swipe: swipeDirections?.map((direction) => swipes[direction]),
    }

    return (
      <section
        dir={dir}
        data-theme={theme === 'system' ? undefined : theme}
        data-sonner-toaster=""
        mix={toastParts.viewport({
          manager: manager as ToastManager,
          position: positions[position],
          label: containerAriaLabel,
          hotkey,
          expanded: expand,
        })}
      >
        {manager.items.map((item) => renderToast(item, list))}
      </section>
    )
  }
})

// RemixCN Sidebar mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn).
// The trigger's icon is a Lucide 0.474.0 path (ISC, Copyright (c) Lucide Contributors 2022).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, on, ref } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { isFocusable, revealFocusRing } from '#remixcn/lib/focus-scope.ts'
import { separator as line } from '#remixcn/lib/separator-mixins.ts'
import type { SeparatorOptions } from '#remixcn/lib/separator-mixins.ts'
import { skeletonMixin } from '#remixcn/lib/skeleton-mixin.ts'
import { controllable, createRegistry, defineChangeEvent, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Registry } from '#remixcn/lib/state.ts'
import { mergeStyles, transition } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'
import { MOBILE_BREAKPOINT, watchMobile } from '#remixcn/lib/use-mobile.ts'
import type { DialogChangeReason } from '#remixcn/ui/dialog.tsx'
import { input as field } from '#remixcn/ui/input.tsx'
import { tooltip as tip } from '#remixcn/ui/tooltip.tsx'
import type { TooltipContentOptions } from '#remixcn/ui/tooltip.tsx'

// A sidebar is a column of navigation beside the page. sidebar.Context holds
// two states: whether the sidebar is expanded on a wide screen, and whether
// its sheet is open on a narrow one. The roles below go on the elements you
// render; only Sidebar, in sidebar.tsx, renders elements of its own, since it
// is a column on a wide screen and a Sheet on a narrow one. As in shadcn, the
// wide state is remembered for seven days in the `sidebar_state` cookie,
// which the Context writes when a change takes effect and reads when it
// starts in the browser. The sheet's state is never saved.
//
// The roles run in the browser inside your client entry, like button(). The
// server renders the wide layout, so links work before any script runs.

export type SidebarState = 'expanded' | 'collapsed'
export type SidebarSide = 'left' | 'right'
export type SidebarCollapsible = 'offcanvas' | 'icon' | 'none'

/** Why the sidebar or its sheet opens or closes. The sheet adds the reasons of Dialog, such as `'escape-key'`. */
export type SidebarChangeReason =
  'trigger-press' | 'rail-press' | 'keyboard-shortcut' | 'link-press' | 'viewport-change' | DialogChangeReason

/**
 * Dispatched on the element with `sidebar.wrapper()` before the sidebar
 * expands or collapses on a wide screen. It bubbles, so compare
 * `event.target` when another sidebar sits inside. `open` is the next state,
 * `reason` says what asked for it and `cause` is the event that did, if any.
 * Cancel it with `preventDefault()` to keep the current state. It takes the
 * place of shadcn's `onOpenChange`.
 */
export const SidebarChangeEvent = defineChangeEvent(
  'remixcn:sidebar-change',
  (open: boolean, reason: SidebarChangeReason, cause?: Event) => ({ open, reason, cause }),
)
export type SidebarChangeEvent = ChangeEventOf<typeof SidebarChangeEvent>

/** Listens for SidebarChangeEvent on the element it's mixed into and inside it. */
export const onSidebarChange = SidebarChangeEvent.on

/**
 * Dispatched like SidebarChangeEvent, before the sheet of a narrow screen
 * opens or closes. The two states are separate, so each has its own event.
 */
export const SidebarMobileChangeEvent = defineChangeEvent(
  'remixcn:sidebar-mobile-change',
  (open: boolean, reason: SidebarChangeReason, cause?: Event) => ({ open, reason, cause }),
)
export type SidebarMobileChangeEvent = ChangeEventOf<typeof SidebarMobileChangeEvent>

/** Listens for SidebarMobileChangeEvent on the element it's mixed into and inside it. */
export const onSidebarMobileChange = SidebarMobileChangeEvent.on

/** The cookie that remembers whether the sidebar is expanded on a wide screen, as shadcn's: `true` or `false`, for the whole site. */
export const sidebarCookieName = 'sidebar_state'

/** How long the cookie lasts, in seconds: seven days, as shadcn's. */
export const sidebarCookieMaxAge = 60 * 60 * 24 * 7

/**
 * The wide state a Cookie header or `document.cookie` remembers: `true` for
 * expanded, `false` for collapsed, or `undefined` when it holds none or
 * another value. A server that renders each request passes it as the
 * Context's `defaultOpen`, so the page starts in that state.
 */
export function readSidebarCookie(cookies: string | null | undefined): boolean | undefined {
  for (let pair of (cookies ?? '').split(';')) {
    let equals = pair.indexOf('=')
    if (equals === -1 || pair.slice(0, equals).trim() !== sidebarCookieName) continue
    let value = pair.slice(equals + 1).trim()
    return value === 'true' ? true : value === 'false' ? false : undefined
  }
  return undefined
}

export interface SidebarChangeRequest {
  reason?: SidebarChangeReason
  event?: Event
}

/** What sidebar.Context shares with the parts inside, and with parts you build on it. It takes the place of shadcn's useSidebar(). */
export interface SidebarContext {
  /** `'expanded'` or `'collapsed'`: the wide layout's state. */
  readonly state: SidebarState
  /** Whether the sidebar is expanded on a wide screen. */
  readonly open: boolean
  /** Asks to expand or collapse it on a wide screen. Returns `false` when a SidebarChangeEvent listener canceled the change. */
  setOpen(open: boolean, request?: SidebarChangeRequest): boolean
  /** Whether the sheet is open on a narrow screen. */
  readonly openMobile: boolean
  /** Asks to open or close the sheet on a narrow screen. Returns `false` when a SidebarMobileChangeEvent listener canceled the change. */
  setOpenMobile(open: boolean, request?: SidebarChangeRequest): boolean
  /** Whether the viewport is narrower than 48rem. `false` until the sidebar runs in the browser. */
  readonly isMobile: boolean
  /** Toggles the sheet on a narrow screen and the sidebar on a wide one. */
  toggleSidebar(request?: SidebarChangeRequest): boolean
  /** Whether the Context runs in the browser yet. */
  readonly running: boolean
}

/** What Sidebar and the roles use beyond SidebarContext. */
export interface SidebarInternals extends SidebarContext {
  /** The id a trigger points at: the wide sidebar, or the sheet's dialog on a narrow screen. */
  readonly controls: string | undefined
  readonly sidebarId: string
  /** Whether the Context is applying the state its cookie restored. */
  readonly restoring: boolean
  /** The triggers, in document order. */
  readonly triggers: Registry<true>
  /** The elements that hold the sidebar's parts, wide or in the sheet. */
  readonly regions: Registry<true>
  attachWrapper(element: HTMLElement, signal: AbortSignal): void
  /** Remembers the trigger that toggled last, so focus can return to it. */
  noteTrigger(element: HTMLElement): void
  adoptSheetId(id: string): void
  /** Where focus goes when the part that had it hides: the trigger that toggled last, else the first one. */
  returnTarget(): HTMLElement | null
}

interface ContextReader {
  readonly context: { get(component: any): unknown }
}

/** The internals of the nearest sidebar.Context, for Sidebar and the roles. Throws when `part` sits outside one. */
export function getSidebarInternals(handle: ContextReader, part: string): SidebarInternals {
  let context = handle.context.get(SidebarStateContext) as SidebarInternals | undefined
  if (!context) throw new Error(`${part} must sit inside sidebar.Context`)
  return context
}

/** The state of the nearest sidebar.Context, in place of shadcn's useSidebar(). Throws outside one. */
export function getSidebarContext(handle: ContextReader): SidebarContext {
  return getSidebarInternals(handle, 'getSidebarContext()')
}

export interface SidebarPlacement {
  side: SidebarSide
  collapsible: SidebarCollapsible
}

/** Tells the roles inside a Sidebar which edge it sits on and how it collapses. Sidebar renders it around its parts. */
export function SidebarPlacementContext(handle: Handle<SidebarPlacement & { children?: RemixNode }, SidebarPlacement>) {
  return () => {
    let { side, collapsible, children } = handle.props
    handle.context.set({ side, collapsible })
    return children
  }
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const smallText: Styles = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }
const tinyText: Styles = { fontSize: 'var(--text-xs)', lineHeight: 'var(--text-xs--line-height)' }

const wide = `@media (width >= ${MOBILE_BREAKPOINT})` as const
const narrow = `@media (width < ${MOBILE_BREAKPOINT})` as const
// Where a collapsed state applies: a wide screen with scripting. Without
// scripting nothing could expand the sidebar again, so it stays expanded.
const collapsing = `@media (width >= ${MOBILE_BREAKPOINT}) and (scripting: enabled)` as const
const unscripted = '@media (scripting: none)'
const forcedColors = '@media (forced-colors: active)'

/** Styles for a part inside a sidebar collapsed to icons. */
function inIconMode(styles: Styles): Styles {
  return { [collapsing]: { ':where([data-slot="sidebar"][data-collapsible="icon"]) &': styles } }
}

const accent: Styles = { backgroundColor: 'var(--sidebar-accent)', color: 'var(--sidebar-accent-foreground)' }
const sidebarRing: Styles = { '&:focus-visible': { outlineColor: 'var(--sidebar-ring)' } }
// While the Context applies the state its cookie restored, its parts take it at once, without moving from the server's.
const restoring: Styles = { ':where([data-slot="sidebar-wrapper"][data-restoring]) &': { transitionDuration: '0s' } }
// Movement in the sidebar takes the normal duration, linear as in shadcn, and none for reduced motion.
const slide = (...properties: string[]): Styles =>
  mergeStyles(
    {
      transitionProperty: properties.join(', '),
      transitionDuration: 'var(--duration-normal)',
      transitionTimingFunction: 'linear',
    },
    restoring,
  )
/** A part's transitions, which a restored state skips. */
const move = (...properties: string[]): Styles => mergeStyles(transition(...properties), restoring)

const isEditable = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    (target instanceof HTMLInputElement &&
      !['checkbox', 'radio', 'button', 'submit', 'reset', 'range', 'color', 'file', 'image'].includes(target.type)))

/** Whether the key press is Ctrl or Cmd with `key`, typed outside a text field and not while an input method composes. */
function isShortcut(event: KeyboardEvent, key: string) {
  return (
    (event.ctrlKey || event.metaKey) &&
    !event.altKey &&
    !event.shiftKey &&
    !event.isComposing &&
    event.keyCode !== 229 &&
    event.key.toLowerCase() === key.toLowerCase() &&
    !isEditable(event.target)
  )
}

export interface SidebarContextProps {
  /** Whether the sidebar is expanded on a wide screen, for a sidebar you control. Render the new value from `SidebarChangeEvent`. */
  open?: boolean
  /** Whether it starts expanded, for a sidebar that keeps its own state (defaults to `true`). A `sidebar_state` cookie the browser holds takes its place once the sidebar runs. */
  defaultOpen?: boolean
  /** Whether the sheet is open on a narrow screen, for a sheet you control. Render the new value from `SidebarMobileChangeEvent`. */
  openMobile?: boolean
  /** Whether the sheet starts open (defaults to `false`). */
  defaultOpenMobile?: boolean
  /**
   * The key that toggles the sidebar with Ctrl or Cmd (defaults to `'b'`),
   * or `false` for none. The nearest sidebar around focus owns the press,
   * also when it has no shortcut or another key, and outside every sidebar
   * the first one on the page takes it. A text field or an input method that
   * composes keeps it.
   */
  keyboardShortcut?: string | false
  children?: RemixNode
}

/**
 * Holds the sidebar's state and shares it with the parts inside: the wide
 * layout's expanded state, the narrow layout's sheet, the viewport, and the
 * keyboard shortcut. It renders nothing.
 */
function SidebarStateContext(handle: Handle<SidebarContextProps, SidebarInternals>) {
  let running = false
  let mobile = false
  let wrapper: HTMLElement | null = null
  let sheetId: string | undefined
  let triggers = createRegistry<true>({ signal: handle.signal })
  let regions = createRegistry<true>({ signal: handle.signal })
  let lastTrigger: HTMLElement | null = null
  let renderedLayout = ''

  // A wide change a controlled caller was asked for. It's saved when the render that answers it shows it, and forgotten after that render.
  let requestedOpen: boolean | undefined
  let renderedOpen: boolean | undefined
  // Whether the Context is applying the state its cookie restored.
  let restoring = false

  let update = () => void handle.update()
  let request: SidebarChangeRequest = {}
  let reason = () => request.reason ?? 'none'
  // The state the cookie held as the Context started, which then takes the place of its own.
  let restored: boolean | undefined
  let wideOpen = controllable<boolean>({
    value: () => handle.props.open ?? restored,
    defaultValue: handle.props.defaultOpen ?? true,
    change: (open) => new SidebarChangeEvent(open, reason(), request.event),
    update,
  })
  let mobileOpen = controllable<boolean>({
    value: () => handle.props.openMobile,
    defaultValue: handle.props.defaultOpenMobile ?? false,
    change: (open) => new SidebarMobileChangeEvent(open, reason(), request.event),
    update,
  })

  // A part to find the document and announce a change from: the wrapper, else any part that runs.
  let host = () => wrapper ?? (regions.entries()[0] ?? triggers.entries()[0])?.node ?? null

  // A browser that blocks cookies, such as in a sandboxed frame, throws: the state then lasts for the page.
  function save(open: boolean) {
    try {
      let document = host()?.ownerDocument
      if (document) document.cookie = `${sidebarCookieName}=${open}; path=/; max-age=${sidebarCookieMaxAge}`
    } catch {
      return
    }
  }

  function saved(document: Document) {
    try {
      return readSidebarCookie(document.cookie)
    } catch {
      return undefined
    }
  }

  function setOpen(open: boolean, next: SidebarChangeRequest = {}) {
    if (open === wideOpen.value || handle.signal.aborted) return true
    request = next
    if (!wideOpen.set(open, host() ?? new EventTarget())) return false
    if (handle.props.open === undefined) {
      if (restored !== undefined) restored = open
      save(open)
    } else requestedOpen = open
    update()
    return true
  }

  function setOpenMobile(open: boolean, next: SidebarChangeRequest = {}) {
    if (open === mobileOpen.value || handle.signal.aborted) return true
    request = next
    if (!mobileOpen.set(open, host() ?? new EventTarget())) return false
    // A controlled sheet renders again too, so its dialog follows the caller's answer.
    update()
    return true
  }

  function returnTarget() {
    if (lastTrigger && triggers.get(lastTrigger) && isFocusable(lastTrigger)) return lastTrigger
    for (let { node } of triggers.entries()) if (isFocusable(node)) return node as HTMLElement
    return null
  }

  // The menu button of the item that held focus, or of the item around it, such as for a submenu or an action that hid.
  function itemFallback(previous: Element) {
    for (let item = previous.closest('[data-slot="sidebar-menu-item"]'); item;) {
      let button = item.querySelector(
        ':scope > [data-sidebar="menu-button"], :scope > * > [data-sidebar="menu-button"]',
      )
      if (button !== previous && isFocusable(button)) return button
      item = item.parentElement?.closest('[data-slot="sidebar-menu-item"]') ?? null
    }
    return null
  }

  // After the layout changed, focus that sat in a part that is now hidden,
  // inert or gone moves to the item's menu button, else to the trigger.
  function restoreFocus(previous: Element) {
    let doc = previous.ownerDocument
    let active = doc.activeElement
    if (active && active !== doc.body && active !== previous) return
    if (isFocusable(previous)) return
    let target = (previous.isConnected ? itemFallback(previous) : null) ?? returnTarget()
    target?.focus({ preventScroll: true })
  }

  function onKeyDown(event: KeyboardEvent) {
    let key = handle.props.keyboardShortcut ?? 'b'
    if (key === false || !running || event.defaultPrevented || !isShortcut(event, key)) return
    let target = event.target instanceof Element ? event.target : null
    // A press belongs to the nearest sidebar around it, also when that one has
    // no shortcut or another key. The wrapper's listener takes its own presses,
    // and the document's those outside every sidebar.
    let nearest = target?.closest('[data-slot="sidebar-wrapper"]') ?? null
    if (nearest !== (event.currentTarget === wrapper ? wrapper : null)) return
    // A modal dialog outside this sidebar owns the keyboard.
    let modal = target?.closest('dialog')
    if (modal?.matches(':modal') && !wrapper?.contains(modal)) return
    event.preventDefault()
    if (!event.repeat) state.toggleSidebar({ reason: 'keyboard-shortcut', event })
  }

  let state: SidebarInternals = {
    get state() {
      return wideOpen.value ? 'expanded' : 'collapsed'
    },
    get open() {
      return wideOpen.value
    },
    get openMobile() {
      return mobileOpen.value
    },
    get isMobile() {
      return mobile
    },
    get running() {
      return running
    },
    get restoring() {
      return restoring
    },
    get controls() {
      return mobile ? sheetId : state.sidebarId
    },
    sidebarId: `${handle.id}-sidebar`,
    triggers,
    regions,
    setOpen,
    setOpenMobile,
    toggleSidebar: (next) => (mobile ? setOpenMobile(!mobileOpen.value, next) : setOpen(!wideOpen.value, next)),
    attachWrapper(element, signal) {
      wrapper = element
      element.addEventListener('keydown', onKeyDown, { signal })
      signal.addEventListener('abort', () => {
        if (wrapper === element) wrapper = null
      })
    },
    noteTrigger(element) {
      lastTrigger = element
    },
    adoptSheetId(id) {
      if (sheetId === id || handle.signal.aborted) return
      sheetId = id
      update()
    },
    returnTarget,
  }
  handle.context.set(state)

  // Runs once the first part is in the document, with the state the cookie remembers.
  function start(document: Document) {
    let { signal } = handle
    running = true
    let stored = handle.props.open === undefined ? saved(document) : undefined
    if (stored !== undefined && stored !== wideOpen.value) {
      restored = stored
      restoring = true
    }
    mobile = watchMobile(
      (next) => {
        if (next === mobile) return
        // Leaving the narrow layout closes its sheet.
        if (!next && mobileOpen.value) setOpenMobile(false, { reason: 'viewport-change' })
        mobile = next
        update()
      },
      signal,
      document.defaultView ?? window,
    )
    document.addEventListener('keydown', onKeyDown, { signal })
    update()
  }

  return () => {
    // Tasks run only in the browser, after the first commit. Until then the sidebar renders its server HTML.
    if (!running) {
      handle.queueTask(() => {
        let document = host()?.ownerDocument
        if (document && !running && !handle.signal.aborted) start(document)
      })
    }

    // A controlled caller that renders the state it was asked for has made the change: save it. A caller that
    // answers with another state, or not at all, declined it, so a later change of `open` saves nothing.
    let open = wideOpen.value
    if (handle.props.open === undefined) requestedOpen = undefined
    else if (requestedOpen !== undefined) {
      if (open !== renderedOpen && open === requestedOpen) {
        handle.queueTask(() => save(open))
        requestedOpen = undefined
      } else handle.queueTask(() => (requestedOpen = undefined))
    }
    renderedOpen = open

    // The restored state commits while the parts' transitions are off. Reading the layout applies it before they
    // come back, so nothing moves from the server's state.
    if (restoring) {
      handle.queueTask(() => {
        void wrapper?.offsetWidth
        restoring = false
        update()
      })
    }

    let layout = `${mobile} ${open} ${mobileOpen.value}`
    if (running && layout !== renderedLayout) {
      let previous = host()?.ownerDocument.activeElement
      if (previous && regions.entries().some(({ node }) => node.contains(previous))) {
        handle.queueTask(() => restoreFocus(previous))
      }
    }
    renderedLayout = layout

    return handle.props.children
  }
}

/** A role's data-slot, which a mixin before it may set first, and its data-sidebar, which the sidebar's styles and focus rules read. */
const part = (name: string, defaults: Record<string, string> = {}) =>
  attrs({ 'data-slot': `sidebar-${name}`, 'data-sidebar': name, ...defaults })

/** type="button" on a native button, so it never submits a form by accident. */
const buttonType = createMixin<HTMLElement>(
  (handle, type) => () => (type === 'button' ? <handle.element mix={attrs({ type: 'button' })} /> : handle.element),
)

/** Marks the current item, and tells assistive technology which page a link in it is on. */
const currentItem = createMixin<HTMLElement, [isActive: boolean]>((handle, type) => (isActive, props) => {
  if (!isActive) return handle.element
  let link = type === 'a' && (props as { href?: string }).href !== undefined
  return <handle.element mix={attrs({ 'data-active': '', ...(link ? { 'aria-current': 'page' } : {}) })} />
})

// The width and the narrow sheet's width are custom properties, so a style
// or an app rule changes them for one sidebar.
const wrapperRule = css({
  '--sidebar-width': '16rem',
  '--sidebar-width-mobile': '18rem',
  '--sidebar-width-icon': '3rem',
  display: 'flex',
  width: '100%',
  minHeight: '100svh',
  '&:has(> [data-slot="sidebar"][data-variant="inset"])': { backgroundColor: 'var(--sidebar)' },
  // Narrow, the page has the whole width, as in shadcn. Only a sidebar in the page's flow sits above it: one that
  // never collapses, and, without scripting or two seconds into a late script, the one whose sheet doesn't exist yet.
  '@keyframes remixcn-sidebar-stack': { to: { flexDirection: 'column' } },
  [narrow]: {
    '&:where(:has(> [data-slot="sidebar"]:not([data-pending], [data-mobile])))': { flexDirection: 'column' },
  },
  [`${narrow} and (scripting: none)` as const]: {
    '&:where(:has(> [data-slot="sidebar"][data-pending]))': { flexDirection: 'column' },
  },
  [`${narrow} and (scripting: enabled)` as const]: {
    '&:where(:has(> [data-slot="sidebar"][data-pending]))': { animation: 'remixcn-sidebar-stack 0s 2s forwards' },
  },
})

const wrapperRole = createMixin<HTMLElement>((handle) => {
  let attach = ref<HTMLElement>((node, signal) =>
    getSidebarInternals(handle, 'sidebar.wrapper()').attachWrapper(node, signal),
  )

  return () => (
    <handle.element
      data-restoring={getSidebarInternals(handle, 'sidebar.wrapper()').restoring ? '' : undefined}
      mix={[attrs({ 'data-slot': 'sidebar-wrapper', 'data-portal-container': '' }), attach]}
    />
  )
})

/**
 * Lays the sidebar out beside the page, on the element around both, inside
 * `sidebar.Context`. The sheet of a narrow screen and the sidebar's popups
 * render at its end, so they keep its widths, set with `--sidebar-width`,
 * `--sidebar-width-icon` and `--sidebar-width-mobile`, its theme and its
 * shortcut. Its change events are dispatched on it.
 */
function wrapper(): MixInput<HTMLElement> {
  return [wrapperRule, wrapperRole()]
}

// Lucide's panel-left as a mask, so it takes the button's text color. Forced
// colors paint a mask's background with the canvas, so borders draw it there.
const panelIcon = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect width='18' height='18' x='3' y='3' rx='2'/><path d='M9 3v18'/></svg>",
)}") center / contain no-repeat`

// The panel in the icon sits on the sidebar's side. Before it runs and
// without scripting, nothing could toggle the sidebar, so the trigger hides.
// A ghost button() highlights itself while aria-expanded is "true", as for a
// menu that is open. A sidebar is expanded most of the time, so the trigger
// keeps the ghost look and highlights only on hover.
const onTheRight = ':where([data-slot="sidebar-wrapper"]:has(> [data-slot="sidebar"][data-side="right"])) &'
const triggerRule = css({
  '&[aria-expanded="true"]:not(:hover)': { backgroundColor: 'transparent', color: 'inherit' },
  '&:empty::before': {
    content: '""',
    flexShrink: 0,
    boxSizing: 'border-box',
    width: '1rem',
    height: '1rem',
    backgroundColor: 'currentColor',
    mask: panelIcon,
  },
  [`${onTheRight} > svg, ${onTheRight}:empty::before`]: { transform: 'scaleX(-1)' },
  [forcedColors]: {
    '&:empty::before': {
      backgroundColor: 'transparent',
      mask: 'none',
      border: '2px solid',
      borderLeftWidth: '6px',
      borderRadius: '2px',
    },
  },
  [unscripted]: { display: 'none' },
})

const triggerRole = createMixin<HTMLElement>((handle) => (props) => {
  let state = getSidebarInternals(handle, 'sidebar.trigger()')
  let { running, isMobile } = state
  let expanded = isMobile ? state.openMobile : state.open
  let named = props['aria-label'] !== undefined || props['aria-labelledby'] !== undefined

  return (
    <handle.element
      aria-expanded={running ? (expanded ? 'true' : 'false') : undefined}
      aria-controls={running ? state.controls : undefined}
      aria-haspopup={running && isMobile ? 'dialog' : undefined}
      mix={[
        part('trigger', named ? {} : { 'aria-label': 'Toggle Sidebar' }),
        buttonType(),
        registerPart(state.triggers, true),
        on('click', (event) => {
          if (event.defaultPrevented) return
          let current = getSidebarInternals(handle, 'sidebar.trigger()')
          current.noteTrigger(event.currentTarget)
          current.toggleSidebar({ reason: 'trigger-press', event })
        }),
      ]}
    />
  )
})

/**
 * Makes your button toggle the sidebar: the sheet on a narrow screen, the
 * column on a wide one. Give it a look with `button()`, such as
 * `<button mix={[button({ variant: 'ghost', size: 'icon-sm' }), sidebar.trigger()]} />`.
 * Left empty, it draws a panel icon, and it's named "Toggle Sidebar" unless
 * you give it an `aria-label` or `aria-labelledby`; do so when you write text
 * in it. It says whether the sidebar is open with aria-expanded once it runs.
 */
function trigger(): MixInput<HTMLElement> {
  return [triggerRule, triggerRole()]
}

// A strip along the sidebar's edge that toggles it with a click. shadcn
// keeps it out of the tab order: the trigger and the shortcut are the
// keyboard's way.
const railRule = css(
  mergeStyles(move('all'), {
    transitionTimingFunction: 'linear',
    position: 'absolute',
    insetBlock: 0,
    zIndex: 20,
    display: 'none',
    width: space(4),
    margin: 0,
    padding: 0,
    border: 0,
    backgroundColor: 'transparent',
    color: 'inherit',
    translate: '-50% 0',
    '&::after': {
      content: '""',
      position: 'absolute',
      insetBlock: 0,
      left: '50%',
      width: '2px',
    },
    '&:hover::after': { backgroundColor: 'var(--sidebar-border)' },
    [forcedColors]: { '&:hover::after': { backgroundColor: 'CanvasText' } },
    '@media (width >= 40rem)': { display: 'flex' },
    ':where([data-side="left"]) > * > &': { right: '-1rem', cursor: 'w-resize' },
    ':where([data-side="right"]) > * > &': { left: 0, cursor: 'e-resize' },
    ':where([data-side="left"][data-state="collapsed"]) > * > &': { cursor: 'e-resize' },
    ':where([data-side="right"][data-state="collapsed"]) > * > &': { cursor: 'w-resize' },
    // On the narrow sheet's inner edge, the page's side of it, straight in the sheet's dialog.
    ':where([data-mobile][data-side="left"]) > &': { right: '-1rem', cursor: 'w-resize' },
    ':where([data-mobile][data-side="right"]) > &': { left: 0, cursor: 'e-resize' },
    [collapsing]: {
      ':where([data-collapsible="offcanvas"]) > * > &': { translate: 'none' },
      ':where([data-collapsible="offcanvas"]) > * > &:hover': { backgroundColor: 'var(--sidebar)' },
      ':where([data-collapsible="offcanvas"]) > * > &::after': { left: '100%' },
      ':where([data-collapsible="offcanvas"][data-side="left"]) > * > &': { right: '-0.5rem' },
      ':where([data-collapsible="offcanvas"][data-side="right"]) > * > &': { left: '-0.5rem' },
    },
    // Narrow, only the sheet has an edge to sit on.
    [narrow]: { ':where([data-slot="sidebar"]:not([data-mobile])) > * > &': { display: 'none' } },
    [unscripted]: { display: 'none' },
  }),
)

// The descriptors sidebar.rail() made, so Sidebar finds its rail among its children.
const railDescriptors = new WeakSet<object>()

/** Whether this `mix` holds `sidebar.rail()`. */
export function hasSidebarRail(mix: unknown): boolean {
  if (Array.isArray(mix)) return mix.some(hasSidebarRail)
  return typeof mix === 'object' && mix !== null && railDescriptors.has(mix)
}

const railRole = createMixin<HTMLElement>((handle) => (props) => {
  getSidebarInternals(handle, 'sidebar.rail()')
  let name = props['aria-label'] ?? 'Toggle Sidebar'

  return (
    <handle.element
      mix={[
        part('rail', { 'aria-label': name, title: name }),
        attrs({ tabIndex: -1 }),
        buttonType(),
        on('click', (event) => {
          if (event.defaultPrevented) return
          getSidebarInternals(handle, 'sidebar.rail()').toggleSidebar({ reason: 'rail-press', event })
        }),
      ]}
    />
  )
})

/**
 * Makes your button a strip on the sidebar's edge that toggles it with a
 * click, out of the tab order, such as `<button mix={sidebar.rail()} />`.
 * Write it directly in Sidebar, which keeps it usable while the sidebar is off
 * the screen. From 40rem wide, it sits on the inner edge of a narrow screen's
 * sheet too, and closes it.
 */
function rail(): MixInput<HTMLElement> {
  let role = railRole()
  railDescriptors.add(role)
  return [railRule, role]
}

const insetVariant = ':where([data-slot="sidebar-wrapper"]:has(> [data-slot="sidebar"][data-variant="inset"])) > &'
const insetRule = css({
  position: 'relative',
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  width: '100%',
  minWidth: 0,
  backgroundColor: 'var(--background)',
  [wide]: {
    [insetVariant]: { margin: space(2), borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-sm)' },
    ':where([data-slot="sidebar-wrapper"]:has(> [data-slot="sidebar"][data-variant="inset"][data-side="left"][data-state="expanded"])) > &':
      { marginLeft: 0 },
    ':where([data-slot="sidebar-wrapper"]:has(> [data-slot="sidebar"][data-variant="inset"][data-side="right"][data-state="expanded"])) > &':
      { marginRight: 0 },
  },
})

/** The page beside the sidebar, on your `<main>`. With the inset variant it sits in a rounded panel. */
function inset(): MixInput<HTMLElement> {
  return [insetRule, attrs({ 'data-slot': 'sidebar-inset' })]
}

const inputRule = css({
  width: '100%',
  // The page's background, and in the dark theme the input's own tint, as in shadcn.
  backgroundColor: 'light-dark(var(--background), color-mix(in oklab, var(--input) 30%, transparent))',
  boxShadow: 'none',
})

/** `input()`'s look in the sidebar, on your native input, such as a search field. Give it a label, such as a visually hidden one. */
function input(): MixInput<HTMLElement> {
  return [part('input'), field(), inputRule]
}

const sectionRule = css({ display: 'flex', flexDirection: 'column', gap: space(2), padding: space(2) })

/** The top of the sidebar, such as a workspace switcher or a search form. It stays put while the content scrolls. */
function header(): MixInput<HTMLElement> {
  return [sectionRule, part('header')]
}

/** The bottom of the sidebar, such as the account. It stays put while the content scrolls. */
function footer(): MixInput<HTMLElement> {
  return [sectionRule, part('footer')]
}

const separatorRule = css({ width: 'auto', marginInline: space(2), borderColor: 'var(--sidebar-border)' })

/** `separator()` in the sidebar's border color: a line between its parts, such as on an `<hr>`. */
function separator(options?: SeparatorOptions): MixInput<HTMLElement> {
  return [part('separator'), line(options), separatorRule]
}

// shadcn hides the scrollbar. A thin one stays here, so a long menu shows
// that it scrolls and a mouse without a wheel can scroll it.
const contentRule = css(
  mergeStyles(
    {
      display: 'flex',
      flex: '1 1 0%',
      flexDirection: 'column',
      minHeight: 0,
      overflow: 'auto',
      scrollbarWidth: 'thin',
    },
    inIconMode({ overflowX: 'hidden' }),
  ),
)

/** The part between the header and the footer that scrolls. Put the groups in it. */
function content(): MixInput<HTMLElement> {
  return [contentRule, revealFocusRing(), part('content')]
}

const groupRule = css({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  minWidth: 0,
  padding: space(2),
})

/** A section of the sidebar with an optional label and action. */
function group(): MixInput<HTMLElement> {
  return [groupRule, part('group')]
}

const noMarker: Styles = { listStyle: 'none', '&::-webkit-details-marker': { display: 'none' } }
// As in shadcn, only a link takes the hand. A <summary> or a <label> would otherwise take the text's cursor.
const defaultCursor: Styles = { cursor: 'default', '&:where(:any-link)': { cursor: 'pointer' } }
const iconSize: Styles = { '& svg': { flexShrink: 0, width: '1rem', height: '1rem' } }

const groupLabelRule = css(
  mergeStyles(
    slide('margin', 'opacity', 'visibility'),
    noMarker,
    iconSize,
    sidebarRing,
    {
      display: 'flex',
      flexShrink: 0,
      alignItems: 'center',
      minHeight: space(8),
      paddingInline: space(2),
      borderRadius: 'var(--radius-md)',
      color: 'color-mix(in oklab, var(--sidebar-foreground) 70%, transparent)',
      ...tinyText,
      fontWeight: 500,
      overflowWrap: 'anywhere',
    },
    inIconMode({ height: space(8), marginBlockStart: space(-8), opacity: 0, overflow: 'hidden', visibility: 'hidden' }),
  ),
)

/**
 * The label of a group, on any element, such as a `<div>` or the button that
 * opens the group. It fades out while the sidebar is collapsed to icons.
 */
function groupLabel(): MixInput<HTMLElement> {
  return [groupLabelRule, part('group-label')]
}

// A small square button at the end of a row. On a narrow screen it takes
// presses a little around it, as shadcn does for touch.
const cornerAction: Styles = mergeStyles(move('transform'), iconSize, sidebarRing, defaultCursor, {
  position: 'absolute',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: space(5),
  aspectRatio: '1',
  margin: 0,
  padding: 0,
  border: 0,
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'transparent',
  color: 'var(--sidebar-foreground)',
  textDecoration: 'none',
  '&:hover': accent,
  '&::after': { content: '""', position: 'absolute', inset: space(-2) },
  [wide]: { '&::after': { display: 'none' } },
})

const groupActionRule = css(
  mergeStyles(cornerAction, { insetBlockStart: space(3.5), insetInlineEnd: space(3) }, inIconMode({ display: 'none' })),
)

/** A button or link at the end of the group's label, such as Add project. Name it, such as with visually hidden text. */
function groupAction(): MixInput<HTMLElement> {
  return [groupActionRule, buttonType(), part('group-action')]
}

const groupContentRule = css({ width: '100%', ...smallText })

/** Holds the group's menu or other content. */
function groupContent(): MixInput<HTMLElement> {
  return [groupContentRule, part('group-content')]
}

// The rows touch, as shadcn's do, so no press between two of them misses.
const menuRule = css({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  minWidth: 0,
  margin: 0,
  padding: 0,
  listStyle: 'none',
})

/** A list of menu items, on your `<ul>`. */
function menu(): MixInput<HTMLElement> {
  return [menuRule, part('menu')]
}

const menuItemRule = css({ position: 'relative' })

/** One item, on your `<li>`: a row with `sidebar.menuButton()`, and maybe an action, a badge or a submenu. */
function menuItem(): MixInput<HTMLElement> {
  return [menuItemRule, part('menu-item')]
}

export const sidebarMenuButtonVariantNames = ['default', 'outline'] as const
export const sidebarMenuButtonSizes = ['default', 'sm', 'lg'] as const
export type SidebarMenuButtonVariant = (typeof sidebarMenuButtonVariantNames)[number]
export type SidebarMenuButtonSize = (typeof sidebarMenuButtonSizes)[number]

export interface SidebarMenuButtonOptions {
  /** A plain row, or one with an outline (defaults to `'default'`). */
  variant?: SidebarMenuButtonVariant
  /** The height: 2rem by default, 1.75rem small, 3rem large. */
  size?: SidebarMenuButtonSize
  /** Marks the current item with `data-active`, and a link also with aria-current="page" unless it has its own. */
  isActive?: boolean
}

// What sits in an item itself, not in its submenu: straight in it, or in a disclosure around its parts, such as a
// native <details> whose summary is the action.
const inItem = (selector: string) =>
  `> ${selector}, > :not([data-sidebar="menu-sub"], [data-sidebar="menu"]) > ${selector}`
const besideEnd = `:where([data-sidebar="menu-item"]:has(${inItem(
  ':is([data-sidebar="menu-action"], [data-sidebar="menu-badge"])',
)})) &`

// shadcn keeps labels on one line and cuts them short. Here they wrap, so a
// narrow screen or large text never hides a label. Collapsed to icons, the
// row is a 2rem square that clips its label, which then shows in a tooltip.
const menuButtonRule = css(
  mergeStyles(
    move('width', 'height', 'padding'),
    noMarker,
    iconSize,
    sidebarRing,
    defaultCursor,
    {
      display: 'flex',
      boxSizing: 'border-box',
      width: '100%',
      minHeight: space(8),
      alignItems: 'center',
      gap: space(2),
      overflow: 'hidden',
      margin: 0,
      paddingBlock: space(1.5),
      paddingInline: space(2),
      border: 0,
      borderRadius: 'var(--radius-md)',
      backgroundColor: 'transparent',
      color: 'inherit',
      font: 'inherit',
      ...smallText,
      textAlign: 'start',
      textDecoration: 'none',
      overflowWrap: 'anywhere',
      '&:hover, &:active, &[data-active], &[data-popup-open]:hover, &[aria-expanded="true"]:hover': accent,
      '&[data-active]': { fontWeight: 500 },
      '&:disabled, &[aria-disabled="true"]': { pointerEvents: 'none', opacity: 0.5 },
      '&[data-variant="outline"]': {
        backgroundColor: 'var(--background)',
        boxShadow: '0 0 0 1px var(--sidebar-border)',
        '&:hover': { boxShadow: '0 0 0 1px var(--sidebar-accent)' },
      },
      '&:where([data-size="sm"])': { minHeight: space(7), ...tinyText },
      '&:where([data-size="lg"])': { minHeight: space(12) },
      [besideEnd]: { paddingInlineEnd: space(8) },
      // Forced colors drop the highlight, so the current item draws an edge.
      [forcedColors]: {
        '&[data-active]:not(:focus-visible)': { outline: '1px solid CanvasText', outlineOffset: '-1px' },
      },
    },
    inIconMode({
      width: space(8),
      height: space(8),
      minHeight: 0,
      padding: space(2),
      whiteSpace: 'nowrap',
      '&:where([data-size="lg"])': { minHeight: 0, padding: 0 },
    }),
  ),
)

/**
 * A row of the menu on the element you render: a native link, a button, or a
 * `<summary>` that opens a submenu. Put an icon and the label in a `<span>`
 * inside. Other mixins stack on it, such as `menu.trigger()`, and
 * `tooltip.trigger({ describe: false })` inside a `sidebar.TooltipContext`.
 */
function menuButton({
  variant = 'default',
  size = 'default',
  isActive = false,
}: SidebarMenuButtonOptions = {}): MixInput<HTMLElement> {
  return [
    menuButtonRule,
    part('menu-button', { 'data-variant': variant, 'data-size': size }),
    buttonType(),
    currentItem(isActive),
  ]
}

export interface SidebarTooltipContextProps {
  children?: RemixNode
}

/**
 * A `tooltip.Context` for the label of a row, which opens only while the
 * sidebar is collapsed to icons. Put the row, with
 * `tooltip.trigger({ describe: false })` since the label names it already,
 * and a `tooltip.Portal` with your `sidebar.tooltip()` element inside.
 */
function SidebarTooltipContext(handle: Handle<SidebarTooltipContextProps>) {
  return () => {
    let state = getSidebarInternals(handle, 'sidebar.TooltipContext')
    let placement = handle.context.get(SidebarPlacementContext) as SidebarPlacement | undefined
    let iconsOnly = state.state === 'collapsed' && !state.isMobile && placement?.collapsible === 'icon'
    return <tip.Context disabled={!iconsOnly}>{handle.props.children}</tip.Context>
  }
}

const tooltipRole = createMixin<HTMLElement, [options: TooltipContentOptions]>((handle) => (options) => {
  let placement = handle.context.get(SidebarPlacementContext) as SidebarPlacement | undefined
  let side = options.side ?? (placement?.side === 'right' ? 'left' : 'right')
  return <handle.element mix={[attrs({ 'aria-hidden': 'true' }), tip.content({ ...options, side })]} />
})

/**
 * `tooltip.content()` for the label of a row, beside the sidebar on the side
 * away from its edge. It only shows the row's own name, so it's hidden from
 * assistive technology.
 */
function tooltip(options: TooltipContentOptions = {}): MixInput<HTMLElement> {
  return tooltipRole(options)
}

const atRowEnd = (top: number, small: number, large: number): Styles => ({
  insetBlockStart: space(top),
  ':where([data-sidebar="menu-button"][data-size="sm"]) ~ &': { insetBlockStart: space(small) },
  ':where([data-sidebar="menu-button"][data-size="lg"]) ~ &': { insetBlockStart: space(large) },
})

// An action shows while its own item is hovered or focused, also one inside a disclosure's wrapper.
const shownItem = ':where([data-sidebar="menu-item"]:is(:hover, :focus-within))' as const
const revealed =
  `${shownItem} > &[data-show-on-hover], ${shownItem} > :where(:not([data-sidebar="menu-sub"], [data-sidebar="menu"])) > &[data-show-on-hover], &[data-show-on-hover]:is([aria-expanded="true"], [data-popup-open])` as const

// shadcn's action is 20px. It sits over the end of its row's link, so it
// takes 24px here, the smallest target WCAG 2.5.8 allows without room around it.
const menuActionRule = css(
  mergeStyles(
    cornerAction,
    atRowEnd(1, 0.5, 3),
    {
      width: space(6),
      insetInlineEnd: space(1),
      ':where([data-sidebar="menu-button"]:hover) ~ &': { color: 'var(--sidebar-accent-foreground)' },
      '&[data-show-on-hover]': {
        ':where([data-sidebar="menu-button"][data-active]) ~ &': { color: 'var(--sidebar-accent-foreground)' },
      },
      // Hidden until the row is hovered or focused, only where the primary pointer can hover.
      [`${wide} and (hover: hover)` as const]: {
        '&[data-show-on-hover]': { opacity: 0 },
        [revealed]: { opacity: 1 },
      },
    },
    inIconMode({ display: 'none' }),
  ),
)

export interface SidebarMenuActionOptions {
  /** Shows the action only while its row is hovered or has focus, on a wide screen whose primary pointer can hover. */
  showOnHover?: boolean
}

/**
 * A button or link at the end of a menu item, beside its row, never inside it.
 * Name it, such as with visually hidden text.
 */
function menuAction({ showOnHover = false }: SidebarMenuActionOptions = {}): MixInput<HTMLElement> {
  return [menuActionRule, part('menu-action', showOnHover ? { 'data-show-on-hover': '' } : {}), buttonType()]
}

const menuBadgeRule = css(
  mergeStyles(
    atRowEnd(1.5, 1, 2.5),
    {
      position: 'absolute',
      insetInlineEnd: space(1),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: space(5),
      minWidth: space(5),
      paddingInline: space(1),
      borderRadius: 'var(--radius-md)',
      color: 'var(--sidebar-foreground)',
      ...tinyText,
      fontWeight: 500,
      fontVariantNumeric: 'tabular-nums',
      userSelect: 'none',
      pointerEvents: 'none',
      ':where([data-sidebar="menu-button"]:is(:hover, [data-active])) ~ &': {
        color: 'var(--sidebar-accent-foreground)',
      },
    },
    inIconMode({ display: 'none' }),
  ),
)

/** A count or short status at the end of a menu item, such as unread messages. */
function menuBadge(): MixInput<HTMLElement> {
  return [menuBadgeRule, part('menu-badge')]
}

// shadcn picks a random width. Here the width follows the item's place in
// the menu, so the server and the browser draw the same, and --skeleton-width
// sets it.
const menuSkeletonRule = css({
  '--skeleton-width': '70%',
  ':where([data-slot="sidebar-menu-item"]:nth-child(3n + 1)) > &': { '--skeleton-width': '85%' },
  ':where([data-slot="sidebar-menu-item"]:nth-child(3n + 2)) > &': { '--skeleton-width': '60%' },
  display: 'flex',
  alignItems: 'center',
  gap: space(2),
  height: space(8),
  paddingInline: space(2),
  borderRadius: 'var(--radius-md)',
})
const skeletonIconRule = css({ flexShrink: 0, width: '1rem', height: '1rem', borderRadius: 'var(--radius-md)' })
const skeletonTextRule = css({ flex: '1 1 0%', maxWidth: 'var(--skeleton-width)', height: '1rem' })

/**
 * A placeholder for a menu item while the menu loads, around an element with
 * `sidebar.menuSkeletonText()` and maybe one with
 * `sidebar.menuSkeletonIcon()` before it. It's hidden from assistive
 * technology: mark the menu aria-busy="true" and say what loads in text.
 */
function menuSkeleton(): MixInput<HTMLElement> {
  return [menuSkeletonRule, part('menu-skeleton', { 'aria-hidden': 'true' })]
}

/** The icon's place in a `sidebar.menuSkeleton()`. */
function menuSkeletonIcon(): MixInput<HTMLElement> {
  return [part('menu-skeleton-icon'), skeletonMixin(), skeletonIconRule]
}

/** The label's place in a `sidebar.menuSkeleton()`. `--skeleton-width` on the skeleton sets its width. */
function menuSkeletonText(): MixInput<HTMLElement> {
  return [part('menu-skeleton-text'), skeletonMixin(), skeletonTextRule]
}

const menuSubRule = css(
  mergeStyles(
    {
      display: 'flex',
      flexDirection: 'column',
      gap: space(1),
      minWidth: 0,
      marginBlock: 0,
      marginInline: space(3.5),
      paddingBlock: space(0.5),
      paddingInline: space(2.5),
      borderInlineStart: '1px solid var(--sidebar-border)',
      listStyle: 'none',
      // Its line sits 1px further in, and its links move back by as much.
      translate: '1px 0',
      '&:where(:dir(rtl))': { translate: '-1px 0' },
    },
    inIconMode({ display: 'none' }),
  ),
)

/** A nested list under a menu item, on your `<ul>`. It hides while the sidebar is collapsed to icons. */
function menuSub(): MixInput<HTMLElement> {
  return [menuSubRule, part('menu-sub')]
}

/** One item of a submenu, on your `<li>`. */
function menuSubItem(): MixInput<HTMLElement> {
  return [menuItemRule, part('menu-sub-item')]
}

export interface SidebarMenuSubButtonOptions {
  /** The text size: `'md'` by default, `'sm'` smaller. */
  size?: 'sm' | 'md'
  /** Marks the current item with `data-active`, and a link also with aria-current="page" unless it has its own. */
  isActive?: boolean
}

const menuSubButtonRule = css(
  mergeStyles(
    sidebarRing,
    {
      translate: '-1px 0',
      '&:where(:dir(rtl))': { translate: '1px 0' },
      display: 'flex',
      minWidth: 0,
      minHeight: space(7),
      alignItems: 'center',
      gap: space(2),
      overflow: 'hidden',
      paddingBlock: space(1),
      paddingInline: space(2),
      borderRadius: 'var(--radius-md)',
      color: 'var(--sidebar-foreground)',
      textDecoration: 'none',
      overflowWrap: 'anywhere',
      ...smallText,
      '& > svg': { flexShrink: 0, width: '1rem', height: '1rem', color: 'var(--sidebar-accent-foreground)' },
      '&:hover, &:active, &[data-active]': accent,
      '&:where([data-size="sm"])': tinyText,
      '&[aria-disabled="true"]': { pointerEvents: 'none', opacity: 0.5 },
      [forcedColors]: {
        '&[data-active]:not(:focus-visible)': { outline: '1px solid CanvasText', outlineOffset: '-1px' },
      },
    },
    inIconMode({ display: 'none' }),
  ),
)

/** A row of a submenu, on your native link. */
function menuSubButton({ size = 'md', isActive = false }: SidebarMenuSubButtonOptions = {}): MixInput<HTMLElement> {
  return [menuSubButtonRule, part('menu-sub-button', { 'data-size': size }), currentItem(isActive)]
}

/**
 * Sidebar's Context and role mixins, for the elements you render around and
 * inside Sidebar, such as
 * `<a href="/inbox" mix={sidebar.menuButton({ isActive: true })}>Inbox</a>`.
 */
export const sidebar = {
  Context: SidebarStateContext,
  TooltipContext: SidebarTooltipContext,
  wrapper,
  trigger,
  rail,
  inset,
  input,
  header,
  footer,
  separator,
  content,
  group,
  groupLabel,
  groupAction,
  groupContent,
  menu,
  menuItem,
  menuButton,
  tooltip,
  menuAction,
  menuBadge,
  menuSkeleton,
  menuSkeletonIcon,
  menuSkeletonText,
  menuSub,
  menuSubItem,
  menuSubButton,
}

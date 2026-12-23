// RemixCN Navigation Menu: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, on, ref } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import { anchorPosition } from '#remixcn/lib/anchor-position.ts'
import type { Align, Side } from '#remixcn/lib/anchor-position.ts'
import { getNextIndex, isFocusableItem } from '#remixcn/lib/composite.ts'
import { getTabbableElements } from '#remixcn/lib/focus-scope.ts'
import { hoverIntent } from '#remixcn/lib/hover-intent.ts'
import { dismissableLayer } from '#remixcn/lib/layer.ts'
import { isUntouched, PopupPortal, portalTarget } from '#remixcn/lib/portal.tsx'
import type { PortalTarget } from '#remixcn/lib/portal.tsx'
import { controllable, createRegistry, defineChangeEvent, registerPart } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Registry } from '#remixcn/lib/state.ts'
import { directionOf, indicator, keptRadius, mergeStyles, transition } from '#remixcn/lib/styles.ts'
import type { Styles } from '#remixcn/lib/styles.ts'
import { createPopupExit, skipOpening } from '#remixcn/lib/top-layer.ts'

// A navigation menu is a site's main links: a list of links and of buttons
// that each show a panel of more links. It is no ARIA menu: the links stay
// links, in the tab order, and a panel is a disclosure its button controls.
// You render the <nav>, its <ul>, the buttons, panels and links, and give
// them navMenu's roles inside a navMenu.Context; a button and its panel
// share a `value`.
//
// Resting the pointer on a button opens its panel, and once one is open the
// pointer opens the others at once. A click opens or closes a panel; Enter,
// Space and Arrow Down (Arrow Right when vertical) open it and move to its
// first link. The arrow keys move between the list's buttons and links, and
// stop at its ends, and go around the links of a panel. Escape, a press
// elsewhere and focus leaving the menu close it.
//
// Each panel is a native popover in the top layer, below its button. With
// navMenu.viewport(), the panels share one surface that takes the open
// panel's size and moves as another opens. Without JavaScript, every link
// works, a trigger on a <button> opens its panel natively, and a trigger on
// an <a href> is a link to its section's page until the script runs.
//
// Once it runs, navMenu.Portal moves its panel to the end of the page, or of
// the dialog, popover or form around its button (see portal.tsx). Tab still
// moves from a button into its open panel and on to the next button, and a
// panel the browser opened or focused before the menu ran stays in its item.

export type NavigationMenuValueChangeReason =
  | 'trigger-press'
  | 'trigger-hover'
  | 'outside-press'
  | 'list-navigation'
  | 'focus-out'
  | 'escape-key'
  | 'link-press'
  | 'trigger-removed'

/**
 * Dispatched on the `<nav>` before another panel opens or the open one closes,
 * with `value` (`null` when every panel closes), `reason` and `cause`, the
 * event that asked, if any. It bubbles; cancel it to keep things as they are.
 */
export const NavigationMenuValueChangeEvent = defineChangeEvent(
  'remixcn:navigation-menu-value-change',
  (value: string | null, reason: NavigationMenuValueChangeReason, cause?: Event) => ({ value, reason, cause }),
)
export type NavigationMenuValueChangeEvent = ChangeEventOf<typeof NavigationMenuValueChangeEvent>

/** Listens for NavigationMenuValueChangeEvent on the element it's mixed into and inside it. */
export const onNavigationMenuValueChange = NavigationMenuValueChangeEvent.on

type Orientation = 'horizontal' | 'vertical'

interface Placement {
  side: Side
  sideOffset: number
  align: Align
  alignOffset: number
}

interface ItemState {
  value: string
  /** The id the button renders: its own `id`, or `generatedTriggerId`. */
  triggerId: string
  generatedTriggerId: string
  contentId: string
  trigger: HTMLElement | null
  content: HTMLElement | null
  /** The ids the button's own `aria-labelledby` names, which a panel in a portal points at directly. */
  triggerLabelledBy: string | undefined
}

type Control = { kind: 'trigger'; value: string } | { kind: 'link' }

interface MenuState {
  /** The open item's value, or `null`: always `null` until the script runs. */
  readonly value: string | null
  readonly running: boolean
  readonly orientation: Orientation
  readonly delay: number
  readonly closeDelay: number
  readonly placement: Placement
  /** Which way the open panel's button lies from the one open before it, for an animation that follows. */
  readonly direction: 'left' | 'right' | undefined
  readonly openedBy: 'press' | 'hover' | null
  /** The `<nav>` that takes navMenu.root(). */
  root: HTMLElement | null
  /** The shared surface the open panel shows on, while a navMenu.viewport() runs. */
  readonly viewport: HTMLElement | null
  /** The `<nav>`'s accessible name, which a panel in a portal adds to its button's, such as Reports in Billing. */
  name: { 'aria-label'?: string; 'aria-labelledby'?: string }
  /** The list's buttons and links, and the panels' links, in document order. */
  readonly controls: Registry<Control>
  /** The state of the item with `value`, which its button and panel share. */
  item(value: string): ItemState
  /** Whether a panel renders through a portal: one the browser opened or focused before the menu ran stays in place. */
  portals(content: HTMLElement | null): boolean
  /** Starts running the menu, once its parts are in the document. */
  start(): void
  /** Registers the viewport's element until `signal` aborts. */
  attachViewport(node: HTMLElement, signal: AbortSignal): void
  /** Asks to open the item with `value`, or to close every panel with `null`. Returns whether it changes. */
  setValue(value: string | null, reason: NavigationMenuValueChangeReason, cause?: Event): boolean
  /** Keeps a panel the pointer opened open after the pointer leaves, as a click on its button does. */
  keepOpen(): void
}

/** A name or id prop with text, or `undefined` for an omitted, empty or whitespace-only one. */
const nonblank = (value: unknown) => (typeof value === 'string' && value.trim() ? value : undefined)

/** A value as a part of an id: letters, digits and hyphens stay, and every other character becomes its code. */
const idPart = (value: string) => value.replace(/[^A-Za-z0-9-]/g, (char) => `_${char.codePointAt(0)!.toString(16)}`)

function useMenu(handle: { context: { get(type: unknown): unknown } }, part: string) {
  let menu = handle.context.get(NavigationMenuContext) as MenuState | undefined
  if (!menu) throw new Error(`${part} must be inside a navMenu.Context`)
  return menu
}

export interface NavigationMenuContextProps {
  /** The open item's value, or `null` with every panel closed, for a menu you control. Update it from `NavigationMenuValueChangeEvent`. */
  value?: string | null
  /** The value of the item whose panel starts open, once the script runs. */
  defaultValue?: string | null
  /** Milliseconds the pointer rests on a button before its panel opens (defaults to `50`). */
  delay?: number
  /** Milliseconds before a panel closes once the pointer has left (defaults to `50`). */
  closeDelay?: number
  /** The direction the list runs: `'horizontal'` (the default) or `'vertical'`. */
  orientation?: Orientation
  /** The side of its button a panel shows on: `'bottom'`, or `'inline-end'` when vertical. */
  side?: Side
  /** The gap between a panel and its button, in pixels (defaults to `8`). */
  sideOffset?: number
  /** How a panel aligns with its button (defaults to `'start'`). */
  align?: Align
  /** Shift away from the aligned edge, in pixels (defaults to `0`). */
  alignOffset?: number
  children?: RemixNode
}

/**
 * Holds which panel is open, the menu's direction, delays and placement,
 * which every part shares. It renders no element.
 */
function NavigationMenuContext(handle: Handle<NavigationMenuContextProps, MenuState>) {
  let running = false
  let direction: 'left' | 'right' | undefined
  let openedBy: 'press' | 'hover' | null = null
  let viewport: HTMLElement | null = null
  let items = new Map<string, ItemState>()
  // The panels in use when the menu started to run, decided once: moving mounts a panel anew.
  let kept = new WeakSet<Element>()
  let request: { reason: NavigationMenuValueChangeReason; cause: Event | undefined } = {
    reason: 'trigger-press',
    cause: undefined,
  }
  let controls = createRegistry<Control>({ signal: handle.signal })

  let update = () => {
    if (!handle.signal.aborted) void handle.update()
  }

  let value = controllable<string | null>({
    value: () => handle.props.value,
    defaultValue: handle.props.defaultValue ?? null,
    change: (next) => new NavigationMenuValueChangeEvent(next, request.reason, request.cause),
    update,
  })

  /** Which way the button of `next` lies from the button of `previous`, in the list's order on screen. */
  function directionBetween(previous: string, next: string) {
    let triggers = controls.entries().flatMap(({ item }) => (item.kind === 'trigger' ? [item.value] : []))
    let after = triggers.indexOf(next) > triggers.indexOf(previous)
    if (menu.root && directionOf(menu.root) === 'rtl') after = !after
    return after ? ('right' as const) : ('left' as const)
  }

  let menu: MenuState = {
    get value() {
      return running ? value.value : null
    },
    get running() {
      return running
    },
    get orientation() {
      return handle.props.orientation ?? 'horizontal'
    },
    get delay() {
      return handle.props.delay ?? 50
    },
    get closeDelay() {
      return handle.props.closeDelay ?? 50
    },
    get placement() {
      let { side, sideOffset = 8, align = 'start', alignOffset = 0 } = handle.props
      return {
        side: side ?? (menu.orientation === 'vertical' ? 'inline-end' : 'bottom'),
        sideOffset,
        align,
        alignOffset,
      }
    },
    get direction() {
      return menu.value === null ? undefined : direction
    },
    get openedBy() {
      return menu.value === null ? null : openedBy
    },
    root: null,
    get viewport() {
      return viewport
    },
    name: {},
    controls,
    item(key) {
      let item = items.get(key)
      if (item) return item
      let id = `${handle.id}-${idPart(key)}`
      item = {
        value: key,
        triggerId: `${id}-trigger`,
        generatedTriggerId: `${id}-trigger`,
        contentId: `${id}-content`,
        trigger: null,
        content: null,
        triggerLabelledBy: undefined,
      }
      items.set(key, item)
      return item
    },
    portals: (content) => !content || !kept.has(content),
    start() {
      if (running || handle.signal.aborted) return
      // A panel the browser already opened natively stays open, now below its button.
      let native = [...items.values()].find((item) => item.content?.matches(':popover-open'))?.value
      for (let item of items.values()) if (item.content && !isUntouched(item.content)) kept.add(item.content)
      running = true
      if (native !== undefined) menu.setValue(native, 'trigger-press')
      update()
    },
    attachViewport(node, signal) {
      viewport = node
      signal.addEventListener('abort', () => {
        if (viewport !== node) return
        viewport = null
        update()
      })
      if (running) update()
    },
    setValue(next, reason, cause) {
      if (handle.signal.aborted || !running) return false
      let current = value.value
      if (next === current) return false
      request = { reason, cause }
      let target: EventTarget = menu.root ?? menu.item(next ?? current!).trigger ?? new EventTarget()
      let turn = next !== null && current !== null ? directionBetween(current, next) : undefined
      if (!value.set(next, target)) return false
      direction = turn
      openedBy = next === null ? null : reason === 'trigger-hover' ? 'hover' : 'press'
      // A controlled menu also renders again, so its parts learn what opened it.
      update()
      return true
    },
    keepOpen() {
      if (menu.openedBy !== 'hover' || handle.signal.aborted) return
      openedBy = 'press'
      update()
    },
  }
  handle.context.set(menu)

  return () => handle.props.children
}

/**
 * Holds the slot a panel inside navMenu.Portal fills with its item, so the
 * portal knows which panel it moves.
 */
interface PortalSlot {
  value: string | undefined
}

/**
 * Moves the panel it holds to the end of the page, or of the dialog, popover
 * or form around its button, once the script runs. Tab still moves from the
 * button into the open panel and on to the next button. Out of the `<nav>`,
 * the panel is a navigation landmark of its own, named after its button and
 * the menu, such as Reports in Billing.
 */
function NavigationMenuPortal(handle: Handle<{ children?: RemixNode }, PortalSlot>) {
  let slot: PortalSlot = { value: undefined }
  handle.context.set(slot)

  return () => {
    let menu = useMenu(handle, 'navMenu.Portal')
    let item = slot.value === undefined ? null : menu.item(slot.value)
    let target = item ? panelTarget(menu, item) : null
    let connector = target && item ? portalConnector(menu, item) : null

    return (
      <PopupPortal
        target={target}
        surface={() => item?.content ?? null}
        tabOrder={item !== null && menu.value === item.value}
      >
        {connector ? (
          <span id={connector.id} hidden>
            {connector.text}
          </span>
        ) : null}
        {handle.props.children}
      </PopupPortal>
    )
  }
}

function panelTarget(menu: MenuState, item: ItemState): PortalTarget | null {
  return menu.running && menu.portals(item.content) ? portalTarget(item.trigger) : null
}

const idrefs = (value: string | undefined) => value?.trim().split(/\s+/).filter(Boolean) ?? []

/** The hidden word between a moved panel's button and the menu's name: `in`, or `in Billing` for a menu named by `aria-label`. */
function portalConnector(menu: MenuState, item: ItemState) {
  let labelled = idrefs(menu.name['aria-labelledby']).length > 0
  let label = menu.name['aria-label']?.trim()
  let text = labelled ? 'in' : label ? `in ${label}` : null
  return text ? { id: `${item.contentId}-name`, text } : null
}

/**
 * The elements the button's `aria-labelledby` names that exist in its
 * document or shadow root, in their order, or the button itself when none
 * does, so the name falls back to its `aria-label` or text, as the button's own does.
 */
function triggerLabels(item: ItemState) {
  let tree = item.trigger?.getRootNode() as Document | ShadowRoot | undefined
  let found = idrefs(item.triggerLabelledBy).filter((id) => tree?.getElementById?.(id))
  return found.length > 0 ? found : [item.triggerId]
}

/**
 * The name of a panel in a portal: its button's, then `in` and the menu's,
 * such as Reports in Billing, or the button's alone in an unnamed menu. It
 * points at each element that names them, since a name never follows the
 * `aria-labelledby` of an element it points at.
 */
function portalName(menu: MenuState, item: ItemState) {
  let connector = portalConnector(menu, item)
  let buttonLabels = triggerLabels(item)
  return {
    labelledBy: [...buttonLabels, ...(connector ? [connector.id] : []), ...idrefs(menu.name['aria-labelledby'])].join(
      ' ',
    ),
    buttonLabels: buttonLabels.join(' '),
  }
}

const rootRule = css({
  position: 'relative',
  display: 'flex',
  flex: '1 1 auto',
  maxWidth: 'max-content',
  alignItems: 'center',
  justifyContent: 'center',
  '&:where([data-orientation="vertical"])': { flexDirection: 'column', alignItems: 'stretch' },
})

const rootRole = createMixin<HTMLElement>((handle) => (props) => {
  let menu = useMenu(handle, 'navMenu.root()')
  if (!menu.running) handle.queueTask(() => menu.start())
  menu.name = { 'aria-label': nonblank(props['aria-label']), 'aria-labelledby': nonblank(props['aria-labelledby']) }

  return (
    <handle.element
      data-orientation={menu.orientation}
      data-open={menu.value !== null ? '' : undefined}
      mix={[
        attrs({ 'data-slot': 'navigation-menu' }),
        ref((node, signal) => {
          menu.root = node
          signal.addEventListener('abort', () => {
            if (menu.root === node) menu.root = null
          })
        }),
        on('focusout', (event) => closeOnFocusOut(menu, event)),
      ]}
    />
  )
})

/**
 * Makes the element you render the navigation, such as
 * `<nav aria-label="Main" mix={navMenu.root()}>`. Give it an `aria-label`
 * when the page has more than one `<nav>`. It holds the list, and the
 * viewport and indicator when you render them.
 */
function navigationMenuRoot(): MixInput<HTMLElement> {
  return [rootRule, rootRole()]
}

const listRule = css({
  display: 'flex',
  flex: '1 1 auto',
  // Wraps rather than scrolling sideways on a narrow screen.
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 0,
  margin: 0,
  padding: 0,
  listStyle: 'none',
  '&:where([data-orientation="vertical"])': { flexDirection: 'column', alignItems: 'stretch' },
})

/** The buttons and links of `list` itself, not those inside a panel. */
function listControls(menu: MenuState, list: Element) {
  return menu.controls
    .entries()
    .map((entry) => entry.node as HTMLElement)
    .filter(
      (control) =>
        list.contains(control) && !control.closest('[data-slot="navigation-menu-content"]') && isFocusableItem(control),
    )
}

const listRole = createMixin<HTMLElement>((handle) => () => {
  let menu = useMenu(handle, 'navMenu.list()')

  return (
    <handle.element
      data-orientation={menu.orientation}
      mix={[
        attrs({ 'data-slot': 'navigation-menu-list' }),
        on('keydown', (event) => {
          if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
          let list = event.currentTarget as HTMLElement
          let controls = listControls(menu, list)
          let current = controls.indexOf(event.target as HTMLElement)
          if (current === -1) return
          let next = getNextIndex(
            event.key,
            current,
            controls.map((control) => control.matches(':disabled')),
            { orientation: menu.orientation, loop: false, dir: directionOf(list) },
          )
          if (next === undefined) return
          event.preventDefault()
          controls[next]?.focus()
        }),
      ]}
    />
  )
})

/**
 * Makes the element you render the list of items, a native `<ul>` of `<li>`s:
 * `<ul mix={navMenu.list()}>`. The arrow keys move between its buttons and
 * links, past any the layout hides, and stop at its ends.
 */
function navigationMenuList(): MixInput<HTMLElement> {
  return [listRule, listRole()]
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`

// Buttons, the links styled like them, and the links in a panel share one
// rule, so a link that takes navMenu.triggerStyle() looks like a button
// wherever the two rules first render. A button draws its chevron in its own
// ::after, so it needs no icon child.
const controlRule = css(
  mergeStyles(
    {
      boxSizing: 'border-box',
      display: 'inline-flex',
      alignItems: 'center',
      gap: space(2),
      border: 'none',
      borderRadius: keptRadius('md', 'var(--radius-lg)'),
      backgroundColor: 'transparent',
      color: 'inherit',
      font: 'inherit',
      fontSize: 'var(--text-sm)',
      lineHeight: 'var(--text-sm--line-height)',
      textDecoration: 'none',
      '& svg': { flexShrink: 0, width: '1rem', height: '1rem' },
      '&:hover, &:focus': { backgroundColor: 'var(--muted)' },
      '&:is([data-slot="navigation-menu-trigger"], [data-trigger-style])': {
        justifyContent: 'center',
        width: 'max-content',
        minHeight: space(9),
        paddingInline: space(2.5),
        paddingBlock: space(1.5),
        fontWeight: 500,
      },
      '&[data-slot="navigation-menu-trigger"]': { gap: 0 },
      '&[data-popup-open]': { backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)' },
      '&[data-popup-open]:hover': { backgroundColor: 'var(--muted)' },
      '&:disabled': { opacity: 0.5, pointerEvents: 'none' },
      '&[data-slot="navigation-menu-link"]:not([data-trigger-style])': { display: 'flex', padding: space(2) },
      ':where([data-slot="navigation-menu-content"]) &': { borderRadius: keptRadius('sm', 'var(--radius-md)') },
      '&[data-active]': { backgroundColor: 'color-mix(in oklab, var(--muted) 50%, transparent)' },
      '&[data-active]:is(:hover, :focus)': { backgroundColor: 'var(--muted)' },
      // Forced colors drop the background, so a line marks the current page and an open panel's button.
      '@media (forced-colors: active)': {
        '&:is([data-active], [data-popup-open])': { textDecoration: 'underline', textUnderlineOffset: '0.25em' },
      },
    },
    transition('background-color'),
  ),
)

const chevronRule = css(
  mergeStyles(
    indicator('chevron', { size: '0.75rem', when: '&[data-popup-open]' }),
    // Beside the text rather than over the padding, and a pixel below the middle, as shadcn's chevron sits.
    {
      '&::after': {
        position: 'relative',
        flexShrink: 0,
        insetBlock: '1px auto',
        insetInline: 'auto',
        marginBlock: 0,
        marginInline: `${space(1)} 0`,
        transitionDuration: 'calc(var(--duration-fast) * 2)',
      },
      // Forced colors draw it smaller, so it keeps the middle of the same room.
      '@media (forced-colors: active)': {
        '&::after': { marginInline: `calc(${space(1)} + 0.75rem * 0.275) calc(0.75rem * 0.275)` },
      },
    },
  ),
)

/**
 * Gives a link the look of the list's buttons, such as a link beside them:
 * `<a href="/docs" mix={[navMenu.link(), navMenu.triggerStyle()]}>`.
 */
function navigationMenuTriggerStyle(): MixInput<HTMLElement> {
  return [controlRule, attrs({ 'data-trigger-style': '' })]
}

export interface NavigationMenuTriggerOptions {
  /** The item it opens, which its panel's navMenu.content() names too. */
  value: string
}

/**
 * Keeps the element a part renders on the item its options name now, so a
 * changed `value` moves it to that item. `removed` runs with the item the
 * element leaves when it goes.
 */
function itemElement(key: 'trigger' | 'content', removed?: (item: ItemState) => void) {
  let host: HTMLElement | null = null
  let bound: ItemState | null = null
  return {
    bind(item: ItemState) {
      if (bound && bound !== item && bound[key] === host) bound[key] = null
      bound = item
      if (host) item[key] = host
    },
    attach(node: HTMLElement, signal: AbortSignal) {
      host = node
      if (bound) bound[key] = node
      signal.addEventListener('abort', () => {
        if (host === node) host = null
        let item = bound
        if (!item || item[key] !== node) return
        item[key] = null
        removed?.(item)
      })
    },
  }
}

/** Whether a click on a link should do what the browser does with it, such as open it in a new tab. */
const opensElsewhere = (event: MouseEvent) =>
  event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey

const triggerRole = createMixin<HTMLElement, [options: NavigationMenuTriggerOptions]>((handle, type) => {
  let button = type === 'button'
  // Whether the button was disabled when the pointer arrived, such as by a disabled fieldset around it.
  let disabledOnArrival = false
  // Whether Space went down on a link trigger, which presses it when it comes up.
  let spaceDown = false
  let current: MenuState | undefined
  let element = itemElement('trigger', (item) =>
    queueMicrotask(() => {
      if (!item.trigger && current?.value === item.value) current.setValue(null, 'trigger-removed')
    }),
  )

  return ({ value }, props) => {
    let menu = useMenu(handle, 'navMenu.trigger()')
    current = menu
    if (!menu.running) handle.queueTask(() => menu.start())
    let item = menu.item(value)
    element.bind(item)
    let open = menu.value === item.value
    let hoverOwned = open && menu.openedBy !== 'press'
    let disabled = Boolean(props.disabled)
    item.triggerId = nonblank(props.id) ?? item.generatedTriggerId
    item.triggerLabelledBy = nonblank(props['aria-labelledby'])

    return (
      <handle.element
        id={item.triggerId}
        data-value={item.value}
        aria-controls={item.contentId}
        // Until it runs, the browser reports the state of a popovertarget button itself.
        aria-expanded={menu.running ? (open ? 'true' : 'false') : undefined}
        data-popup-open={open ? '' : undefined}
        // A link to the section's page until it runs, a button that shows its panel once it does.
        role={!button && menu.running ? 'button' : undefined}
        popovertarget={button && !menu.running && !disabled ? item.contentId : undefined}
        mix={[
          attrs({ 'data-slot': 'navigation-menu-trigger', ...(button ? { type: 'button' } : null) }),
          registerPart(menu.controls, { kind: 'trigger', value: item.value } as Control),
          ref(element.attach),
          on('click', (event) => {
            if (event.defaultPrevented || !menu.running) return
            if (!button) {
              // A link opened in a new tab or window still goes to its section.
              if (opensElsewhere(event)) return
              event.preventDefault()
            }
            // Enter, Space and assistive technology click without a pointer.
            let byKey = event.detail === 0
            // A click on a panel the pointer opened keeps it open.
            if (open && menu.openedBy === 'hover') {
              menu.keepOpen()
              if (byKey) moveInto(item)
              return
            }
            if (menu.setValue(open ? null : item.value, 'trigger-press', event) && !open && byKey) moveInto(item)
          }),
          on('keydown', (event) => {
            if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || !menu.running) return
            // A link that acts as a button takes Space as one does: once, on its release.
            if (!button && event.key === ' ') {
              event.preventDefault()
              if (!event.repeat) spaceDown = true
              return
            }
            let inward =
              menu.orientation === 'vertical'
                ? directionOf(event.currentTarget as Element) === 'rtl'
                  ? 'ArrowLeft'
                  : 'ArrowRight'
                : 'ArrowDown'
            if (event.key !== inward) return
            event.preventDefault()
            if (!open) menu.setValue(item.value, 'list-navigation', event)
            moveInto(item)
          }),
          on('keyup', (event) => {
            if (button || event.key !== ' ' || !spaceDown) return
            spaceDown = false
            if (menu.running) (event.currentTarget as HTMLElement).click()
          }),
          on('focusout', (event) => {
            spaceDown = false
            closeOnFocusOut(menu, event)
          }),
          // A disabled fieldset disables the button without a prop, so hover checks the button itself,
          // when the pointer arrives and again when the delay ends.
          on(
            'pointerenter',
            (event) => {
              disabledOnArrival = (event.currentTarget as HTMLElement).matches(':disabled')
            },
            true,
          ),
          hoverIntent({
            // A panel a press opened stays open wherever the pointer goes, so the hover intent never owns it.
            open: hoverOwned,
            disabled: disabled || (open && !hoverOwned),
            // Once a panel is open, the pointer opens the next at once.
            delay: () => (menu.value !== null ? 0 : menu.delay),
            closeDelay: menu.closeDelay,
            openOnFocus: false,
            popup: () => item.content,
            onOpenChange: (next, reason, event) => {
              // Rendering again tells the hover intent it stays closed, so the next arrival asks anew.
              if (next && (disabledOnArrival || item.trigger?.matches(':disabled'))) return void handle.update()
              if (next) menu.setValue(item.value, 'trigger-hover', event)
              else if (menu.value === item.value) {
                menu.setValue(null, reason === 'focus-out' ? 'focus-out' : 'trigger-hover', event)
              }
            },
          }),
        ]}
      />
    )
  }
})

/**
 * Makes the element you render the button that opens and closes the panel of
 * the same `value`, with a chevron that turns while it's open. Until the
 * script runs, a `<button>` opens its panel natively and an `<a href>` is a
 * link to its section; once it runs, the link shows the panel instead.
 */
function navigationMenuTrigger(options: NavigationMenuTriggerOptions): MixInput<HTMLElement> {
  return [controlRule, chevronRule, triggerRole(options)]
}

/** Focuses the first link of an item's panel, once the panel shows. */
function moveInto(item: ItemState) {
  requestAnimationFrame(() => {
    if (item.content?.matches(':popover-open')) getTabbableElements(item.content)[0]?.focus()
  })
}

/**
 * Closes the open panel once focus leaves the menu, or moves to a button or
 * link the panel covers, as in a list that wrapped onto a second row.
 */
function closeOnFocusOut(menu: MenuState, event: FocusEvent) {
  let host = event.currentTarget as Element
  // The root hears of it too, for all it holds.
  if (menu.root && host !== menu.root && menu.root.contains(host)) return
  // Without a next element, the window lost focus or a press elsewhere moved it: the layer decides.
  let next = event.relatedTarget
  if (menu.value === null || !(next instanceof Element)) return
  let { trigger, content } = menu.item(menu.value)
  if (trigger?.contains(next) || content?.contains(next)) return
  if (menu.root?.contains(next) && !(content && overlap(content, next))) return
  menu.setValue(null, 'focus-out', event)
}

function overlap(one: Element, other: Element) {
  let [a, b] = [one.getBoundingClientRect(), other.getBoundingClientRect()]
  return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom
}

// Shows the host in the top layer while open, and leaves it alone while
// `open` is null. The browser hides a closed popover. A surface the host
// shows on, `below`, enters the top layer first, so the host stays above it,
// also when the surface arrives while the host is open already. With `exits`,
// a panel that closes finishes its exit first; without, it goes at once.
const panelLayer = createMixin<HTMLElement, [open: boolean | null, below: () => HTMLElement | null, exits: boolean]>(
  (handle) => {
    let exit = createPopupExit()
    let host: HTMLElement | null = null
    let waiting = false
    handle.signal.addEventListener('abort', () => exit.cancel())

    return (open, below, exits) => {
      // Read before the render makes it a manual popover, which hides one the browser opened.
      let takenOver = waiting && open === true && Boolean(host?.matches(':popover-open'))
      waiting = open === null
      handle.queueTask((node) => {
        host = node
        if (open === null || !node.isConnected) return
        let shown = node.matches(':popover-open')
        if (!open) {
          if (!shown) return void (exit.closing && exit.cancel())
          if (exits) return exit.close(node)
          exit.cancel()
          return node.hidePopover()
        }
        exit.cancel()
        let surface = below()
        let missing = Boolean(surface?.isConnected && !surface.matches(':popover-open'))
        if (shown && !missing) return
        if (missing) surface!.showPopover()
        if (shown) raise(node)
        else node.showPopover()
        if (!takenOver) return
        skipOpening(node)
        if (surface) skipOpening(surface)
      })
      return handle.element
    }
  },
  { ssr: false },
)

/** Moves an open popover to the top of the top layer, with its focus and scroll kept. */
function raise(popover: HTMLElement) {
  let active = popover.ownerDocument.activeElement
  let focused = active instanceof HTMLElement && popover.contains(active) ? active : null
  let { scrollTop, scrollLeft } = popover
  popover.hidePopover()
  popover.showPopover()
  popover.scrollTop = scrollTop
  popover.scrollLeft = scrollLeft
  focused?.focus({ preventScroll: true })
}

const surfaceStyles: Styles = {
  borderRadius: 'var(--radius-lg)',
  backgroundColor: 'var(--popover)',
  boxShadow: '0 0 0 1px color-mix(in oklab, var(--foreground) 10%, transparent), var(--shadow-sm)',
  // Forced colors drop the shadow that draws the edge.
  '@media (forced-colors: active)': { outline: '1px solid CanvasText' },
}

// How long the menu takes to open and to switch panels, as shadcn's does: 350ms by default.
const menuDuration = 'calc(var(--duration-fast) * 7 / 3)'
const menuCurve = 'cubic-bezier(0.22, 1, 0.36, 1)'

/**
 * The menu grows from 90% out of its button as it opens, and shrinks back quicker as it closes, as shadcn's does.
 * The panel and the surface under it share it, so they move as one.
 */
function menuMotion(closed: string): Styles {
  let away = { opacity: 0, scale: '0.9' }
  return {
    transformOrigin: 'var(--transform-origin)',
    transitionProperty: 'opacity, scale',
    transitionDuration: menuDuration,
    transitionTimingFunction: menuCurve,
    '@starting-style': away,
    ...({ [closed]: { ...away, transitionDuration: 'var(--duration-fast)' } } as Styles),
  }
}

const contentRule = css(
  mergeStyles(
    {
      boxSizing: 'border-box',
      maxWidth: 'var(--available-width, 100%)',
      maxHeight: 'var(--available-height, 100%)',
      overflow: 'auto',
      padding: space(1),
      border: 0,
      backgroundColor: 'transparent',
      color: 'var(--popover-foreground)',
      overflowWrap: 'break-word',
      // On the shared surface, the panel draws none of its own.
      '&:where(:not([data-viewport]))': surfaceStyles,
      // Only while open: the browser hides a closed popover with display: none, which any display here would beat.
      '&:popover-open': { display: 'block' },
    },
    // Out only once it runs, so a panel the browser opened before that stays in view.
    menuMotion('&[popover="manual"][data-closed]'),
    // A switch between panels only fades one into the next, over the surface that stays.
    {
      '&[data-activation-direction]': { '@starting-style': { opacity: 0, scale: '1' } },
      '&[popover="manual"][data-closed][data-activation-direction]': { scale: '1', transitionDuration: menuDuration },
    },
  ),
)

export interface NavigationMenuContentOptions {
  /** The item it belongs to, which its button's navMenu.trigger() names too. */
  value: string
}

const contentRole = createMixin<HTMLElement, [options: NavigationMenuContentOptions]>((handle) => {
  let observer: MutationObserver | null = null
  let watched: Node | null = null
  // The button's label references the name it rendered last points at.
  let rendered = ''
  let element = itemElement('content')

  /**
   * Renders again once the button's label references that exist change, as
   * they appear in or leave `tree`, its document or shadow root, until `null`.
   */
  function follow(item: ItemState, tree: Node | null) {
    if (tree !== watched) {
      observer?.disconnect()
      watched = tree
      if (tree) {
        let view = tree.ownerDocument?.defaultView ?? (tree as Document).defaultView
        observer = view ? new view.MutationObserver(() => refresh(item)) : null
        observer?.observe(tree, { subtree: true, childList: true, attributes: true, attributeFilter: ['id'] })
      }
    }
    if (tree) refresh(item)
  }

  function refresh(item: ItemState) {
    if (!signal.aborted && triggerLabels(item).join(' ') !== rendered) void handle.update()
  }

  // Readable only during setup and render, so the callbacks keep it.
  let signal = handle.signal
  signal.addEventListener('abort', () => observer?.disconnect())

  return ({ value }, props) => {
    let menu = useMenu(handle, 'navMenu.content()')
    if (!menu.running) handle.queueTask(() => menu.start())
    let item = menu.item(value)
    element.bind(item)
    let slot = handle.context.get(NavigationMenuPortal) as PortalSlot | undefined
    if (slot) slot.value = value
    let open = menu.value === item.value
    let target = slot ? panelTarget(menu, item) : null
    // A blank name is no name, so the panel keeps the one it makes.
    let named = Boolean(nonblank(props['aria-label']) || nonblank(props['aria-labelledby']))
    let name = target && !named ? portalName(menu, item) : null
    rendered = name ? name.buttonLabels : ''
    // While its open panel names itself after the button's label references, it follows them.
    let following = Boolean(open && name && idrefs(item.triggerLabelledBy).length > 0)
    handle.queueTask(() => follow(item, following ? (item.trigger?.getRootNode() ?? null) : null))

    return (
      <handle.element
        {...target?.inherited}
        // Out of the <nav>, its links stay in a landmark, as Base UI's Popup renders a nav, named after its button.
        role={target ? 'navigation' : undefined}
        aria-label={nonblank(props['aria-label'])}
        aria-labelledby={name ? name.labelledBy : nonblank(props['aria-labelledby'])}
        id={item.contentId}
        popover={menu.running ? 'manual' : 'auto'}
        data-open={open ? '' : undefined}
        data-closed={open ? undefined : ''}
        data-activation-direction={menu.direction}
        data-viewport={menu.running && menu.viewport ? '' : undefined}
        mix={[
          attrs({ 'data-slot': 'navigation-menu-content' }),
          ref(element.attach),
          // On a switch, the shared surface carries the panel that goes along with the next. Without one, or
          // once the menu opens again while it closes, it goes at once.
          panelLayer(
            menu.running ? open : null,
            () => menu.viewport,
            menu.value === null || Boolean(menu.viewport && menu.direction),
          ),
          anchorPosition({ open, anchor: () => item.trigger, ...menu.placement }),
          dismissableLayer({
            open,
            trigger: () => item.trigger,
            // A press on another button switches to its panel.
            dismissOnOutsidePress: (target) =>
              !menu.controls.entries().some((entry) => entry.item.kind === 'trigger' && entry.node.contains(target)),
            onDismiss: ({ reason, event }) => {
              let content = item.content
              let hadFocus = Boolean(content?.contains(content.ownerDocument.activeElement))
              if (!menu.setValue(null, reason === 'escape-key' ? 'escape-key' : 'outside-press', event)) return
              if (reason === 'escape-key' && hadFocus) item.trigger?.focus()
            },
          }),
          on('keydown', (event) => {
            if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
            let content = event.currentTarget as HTMLElement
            let links = getTabbableElements(content)
            let current = links.indexOf(event.target as HTMLElement)
            if (current === -1) return
            let next = getNextIndex(
              event.key,
              current,
              links.map(() => false),
              { orientation: 'both', dir: directionOf(content) },
            )
            if (next === undefined) return
            event.preventDefault()
            links[next]?.focus()
          }),
          on('focusout', (event) => closeOnFocusOut(menu, event)),
        ]}
      />
    )
  }
})

/**
 * Makes the element you render the panel of links of the button with the same
 * `value`: a native popover below it, kept in the document while closed, so
 * its links are in the server HTML. `data-activation-direction` says which
 * way the menu last switched from one open panel to another.
 */
function navigationMenuContent(options: NavigationMenuContentOptions): MixInput<HTMLElement> {
  return [contentRule, contentRole(options)]
}

const viewportRule = css(
  mergeStyles(
    {
      boxSizing: 'border-box',
      width: 'var(--popup-width, auto)',
      height: 'var(--popup-height, auto)',
      maxWidth: 'var(--available-width, 100%)',
      margin: 0,
      padding: 0,
      border: 0,
      ...surfaceStyles,
      overflow: 'visible',
      // The panel above it takes every press; where the surface reaches past it while it resizes,
      // presses reach the page.
      pointerEvents: 'none',
      // Only while open, as on the panel.
      '&:popover-open': { display: 'block' },
    },
    // It moves in and out with the panel.
    menuMotion('&:not([data-open])'),
  ),
)

/** Where an element shows without its own `scale`, which it opens and closes through. */
function restingBox(element: Element) {
  let box = element.getBoundingClientRect()
  let style = getComputedStyle(element)
  let scale = Number.parseFloat(style.scale)
  if (!(scale > 0) || scale === 1) return box
  let [x = 0, y = 0] = style.transformOrigin.split(' ').map(Number.parseFloat)
  return new DOMRect(box.x - x * (1 - scale), box.y - y * (1 - scale), box.width / scale, box.height / scale)
}

/** The panels that still show: the open one, and those that fade out as another replaces them. */
function shownPanels(menu: MenuState) {
  return menu.controls.entries().flatMap(({ item }) => {
    let content = item.kind === 'trigger' ? menu.item(item.value).content : null
    return content?.matches(':popover-open') ? [content] : []
  })
}

/**
 * Moves and resizes `surface` from the box it showed at, `from`, to the box
 * of `panel`, and carries every panel that `shows` along, as Base UI's
 * viewport does. Each panel keeps its own size and shows only over the
 * surface. It takes the surface's own transition time, so with reduced
 * motion nothing runs.
 */
function glide(surface: HTMLElement, from: DOMRect, panel: HTMLElement, shows: HTMLElement[]): Animation[] {
  let duration = Number.parseFloat(getComputedStyle(surface).transitionDuration) * 1000
  if (!(duration > 0)) return []
  let timing = { duration, easing: menuCurve }
  let rtl = directionOf(panel) === 'rtl'
  let to = restingBox(panel)

  // Puts a panel at the start of the surface at `at`, without the part that reaches past it.
  let carried = (box: DOMRect, at: DOMRect) => {
    let [wide, tall] = [Math.max(0, box.width - at.width), Math.max(0, box.height - at.height)]
    return {
      translate: `${rtl ? at.right - box.right : at.left - box.left}px ${at.top - box.top}px`,
      clipPath: rtl ? `inset(0px 0px ${tall}px ${wide}px)` : `inset(0px ${wide}px ${tall}px 0px)`,
    }
  }
  let carry = (element: HTMLElement) => {
    let box = restingBox(element)
    return element.animate([carried(box, from), carried(box, to)], timing)
  }

  let sized = ({ width, height }: DOMRect) => ({ width: `${width}px`, height: `${height}px` })
  let resize = surface.animate([sized(from), sized(to)], timing)
  // At its first size, where the placement puts it now.
  let placed = restingBox(surface)
  let start = `${from.left - placed.left}px ${from.top - placed.top}px`
  return [resize, surface.animate([{ translate: start }, { translate: '0px 0px' }], timing), ...shows.map(carry)]
}

const viewportRole = createMixin<HTMLElement>((handle) => {
  let current: MenuState | undefined
  let element: HTMLElement | null = null
  let panel: HTMLElement | null = null
  let observer: ResizeObserver | null = null
  // Whether the next size applies at once: the first panel after the surface was closed.
  let instant = true
  let shownValue: string | null = null
  let glides: Animation[] = []
  // The frame a switch starts its glide on.
  let frame = 0
  // Its fade as the menu closes.
  let exit = createPopupExit()

  function stopGlides() {
    cancelAnimationFrame(frame)
    for (let animation of glides) animation.cancel()
    glides = []
  }

  /** Takes the open panel's size, gliding there from `from`, where the surface showed, once another panel opens. */
  function size(from: DOMRect | null = null) {
    if (!element || !panel || panel.offsetWidth === 0) return
    let [width, height] = [`${panel.offsetWidth}px`, `${panel.offsetHeight}px`]
    let { style } = element
    // A menu that opens again at the size it closed at still leaves its first size behind.
    if (
      !from &&
      !instant &&
      style.getPropertyValue('--popup-width') === width &&
      style.getPropertyValue('--popup-height') === height
    )
      return
    let [surface, next] = [element, panel]
    let start = from ?? restingBox(surface)
    style.setProperty('--popup-width', width)
    style.setProperty('--popup-height', height)
    if (instant) {
      instant = false
      // A switch the close cut short would hold the surface and its panels at their old boxes.
      stopGlides()
      // Once the browser has drawn the first size, later sizes glide.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!instant) surface.removeAttribute('data-instant')
        }),
      )
      return
    }
    let run = () => {
      if (panel !== next || !next.matches(':popover-open') || !current) return
      stopGlides()
      glides = glide(surface, start, next, shownPanels(current))
    }
    // On a switch, on the next frame, before it paints: the surface has moved to its new button by then.
    if (from) frame = requestAnimationFrame(run)
    else run()
  }

  /** Follows the size of the open panel, or stops with `null`. */
  function follow(next: HTMLElement | null, from: DOMRect | null) {
    if (next === panel) return
    observer?.disconnect()
    panel = next
    if (!element || !next) return
    observer ??= new ResizeObserver(() => size())
    observer.observe(next)
    size(from)
  }

  handle.signal.addEventListener('abort', () => {
    observer?.disconnect()
    stopGlides()
    exit.cancel()
  })

  return () => {
    let menu = useMenu(handle, 'navMenu.viewport()')
    current = menu
    let open = menu.value !== null
    let trigger = () => (menu.value !== null ? menu.item(menu.value).trigger : null)
    let switches = open && shownValue !== null && shownValue !== menu.value && !instant
    shownValue = menu.value
    // Where it shows before the switch moves it.
    let from = switches && element?.matches(':popover-open') ? restingBox(element) : null
    handle.queueTask(() => {
      follow(menu.value !== null ? menu.item(menu.value).content : null, from)
      // The open panel shows it; it fades out with the panel once every panel closes, and takes the next
      // one's size at once.
      if (!element) return
      if (open) return exit.cancel()
      if (!instant) {
        instant = true
        element.setAttribute('data-instant', '')
      }
      if (element.matches(':popover-open')) exit.close(element)
    })

    return (
      <handle.element
        aria-hidden="true"
        data-open={open ? '' : undefined}
        data-activation-direction={open ? menu.direction : undefined}
        popover="manual"
        mix={[
          attrs({ 'data-slot': 'navigation-menu-viewport' }),
          ref((node, signal) => {
            element = node
            if (instant) node.setAttribute('data-instant', '')
            signal.addEventListener('abort', () => {
              if (element === node) element = null
            })
            menu.attachViewport(node, signal)
          }),
          anchorPosition({ open, anchor: trigger, ...menu.placement }),
        ]}
      />
    )
  }
})

/**
 * Makes an empty element you render in the `<nav>` the surface every panel
 * shares: below the open panel's button, at the panel's size, moving as
 * another opens. Without one, each panel draws its own. It's decoration only,
 * and without JavaScript it never shows.
 */
function navigationMenuViewport(): MixInput<HTMLElement> {
  return [viewportRule, viewportRole()]
}

export interface NavigationMenuLinkOptions {
  /** Marks the link of the page you're on: `aria-current="page"` and `data-active`. */
  active?: boolean
  /** Whether following the link closes the open panel (defaults to `false`). */
  closeOnClick?: boolean
}

const linkRole = createMixin<HTMLElement, [options: NavigationMenuLinkOptions]>((handle) => (options) => {
  let menu = useMenu(handle, 'navMenu.link()')
  let { active = false, closeOnClick = false } = options

  return (
    <handle.element
      aria-current={active ? 'page' : undefined}
      data-active={active ? '' : undefined}
      mix={[
        attrs({ 'data-slot': 'navigation-menu-link' }),
        registerPart(menu.controls, { kind: 'link' } as Control),
        on('click', (event) => {
          if (!event.defaultPrevented && closeOnClick) menu.setValue(null, 'link-press', event)
        }),
      ]}
    />
  )
})

/**
 * Makes a native link of the list or of a panel one of the menu's links:
 * `<a href="/reports/tax" mix={navMenu.link()}>Tax</a>`. `active` marks the
 * current page, for assistive technology too.
 */
function navigationMenuLink(options: NavigationMenuLinkOptions = {}): MixInput<HTMLElement> {
  return [controlRule, linkRole(options)]
}

const indicatorRule = css({
  position: 'absolute',
  top: 'var(--indicator-top, 100%)',
  zIndex: 1,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-end',
  height: space(1.5),
  overflow: 'hidden',
  pointerEvents: 'none',
  insetInlineStart: 'var(--indicator-start, 0)',
  width: 'var(--indicator-width, 100%)',
  '&:not([data-open])': { visibility: 'hidden' },
  // The arrow, a square turned on its corner, half of it showing.
  '&::before': {
    content: '""',
    position: 'relative',
    top: '60%',
    width: space(2),
    height: space(2),
    rotate: '45deg',
    borderStartStartRadius: 'var(--radius-sm)',
    backgroundColor: 'var(--border)',
    boxShadow: 'var(--shadow-md)',
  },
  '@media (forced-colors: active)': { '&::before': { backgroundColor: 'CanvasText' } },
})

export interface NavigationMenuIndicatorOptions {
  /** The item whose open panel it marks, or leave it out to follow whichever panel is open. */
  value?: string
}

const indicatorRole = createMixin<HTMLElement, [options: NavigationMenuIndicatorOptions]>((handle) => {
  let element: HTMLElement | null = null
  let observer: ResizeObserver | null = null
  let watched: Element[] = []
  let place: () => void = () => {}

  /** Places it again whenever one of `targets` changes size, such as when the list wraps, until `[]`. */
  function watch(targets: Element[]) {
    if (targets.length === watched.length && targets.every((target, index) => target === watched[index])) return
    observer?.disconnect()
    watched = targets
    if (targets.length === 0) return
    observer ??= new ResizeObserver(() => place())
    for (let target of targets) observer.observe(target)
  }

  handle.signal.addEventListener('abort', () => watch([]))

  return ({ value }) => {
    let menu = useMenu(handle, 'navMenu.indicator()')
    let open = value === undefined ? menu.value !== null : menu.value === value

    // Under the open button, measured against the box the indicator sits in.
    place = () => {
      let current = value ?? menu.value
      let trigger = current !== null && menu.value === current ? menu.item(current).trigger : null
      let parent = element?.offsetParent as HTMLElement | null | undefined
      if (!element || !trigger || !parent || !menu.root) return watch([])
      watch([trigger, parent, menu.root])
      let box = trigger.getBoundingClientRect()
      let frame = parent.getBoundingClientRect()
      // Measured from the inside of the parent's border, as absolute positioning counts.
      let start =
        directionOf(element) === 'rtl'
          ? frame.right - box.right - (parent.offsetWidth - parent.clientWidth - parent.clientLeft)
          : box.left - frame.left - parent.clientLeft
      element.style.setProperty('--indicator-start', `${start}px`)
      element.style.setProperty('--indicator-top', `${box.bottom - frame.top - parent.clientTop}px`)
      element.style.setProperty('--indicator-width', `${box.width}px`)
    }
    handle.queueTask(() => (open ? place() : watch([])))

    return (
      <handle.element
        aria-hidden="true"
        data-open={open ? '' : undefined}
        mix={[
          attrs({ 'data-slot': 'navigation-menu-indicator' }),
          ref((node, signal) => {
            element = node
            signal.addEventListener('abort', () => {
              if (element === node) element = null
            })
            // The window's size moves the list without resizing what it watches, such as a centered list.
            node.ownerDocument.defaultView?.addEventListener('resize', () => place(), { signal })
          }),
        ]}
      />
    )
  }
})

/**
 * Makes an empty element you render a small arrow below the open panel's
 * button: `<div mix={navMenu.indicator()} />` beside the list, in the
 * `<nav>`, follows whichever button has its panel open, and with `value` it
 * shows only while that item's panel is open. The list holds only items, so
 * it never goes in the list itself.
 */
function navigationMenuIndicator(options: NavigationMenuIndicatorOptions = {}): MixInput<HTMLElement> {
  return [indicatorRule, indicatorRole(options)]
}

/**
 * The navigation menu's parts: its Context, the portal that moves a panel,
 * and the roles of the elements you render: the `<nav>`, its list, a panel's
 * button and the panel, the links, the shared viewport and the indicator.
 */
export const navMenu = {
  Context: NavigationMenuContext,
  Portal: NavigationMenuPortal,
  root: navigationMenuRoot,
  list: navigationMenuList,
  trigger: navigationMenuTrigger,
  triggerStyle: navigationMenuTriggerStyle,
  content: navigationMenuContent,
  link: navigationMenuLink,
  viewport: navigationMenuViewport,
  indicator: navigationMenuIndicator,
}

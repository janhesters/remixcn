// RemixCN Dropdown Menu: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, on, ref } from 'remix/component'
import type { Handle, MixInput, RemixNode } from 'remix/component'

import type { Align, AnchorTarget, FallbackAxisSide, Side } from '#remixcn/lib/anchor-position.ts'
import { disabledControl } from '#remixcn/lib/aria.ts'
import {
  createTypeahead,
  findTypeaheadMatch,
  getNextIndex,
  isDisabledItem,
  isFocusableItem,
  rovingFocus,
} from '#remixcn/lib/composite.ts'
import { getTabbableElements } from '#remixcn/lib/focus-scope.ts'
import type { FocusScopeOptions } from '#remixcn/lib/focus-scope.ts'
import { hoverIntent } from '#remixcn/lib/hover-intent.ts'
import type { HoverIntent } from '#remixcn/lib/hover-intent.ts'
import { createPopup, definePopupOpenChange, popupSurface, popupTrigger } from '#remixcn/lib/popup.tsx'
import type { Popup } from '#remixcn/lib/popup.tsx'
import { controllable, defineChangeEvent } from '#remixcn/lib/state.ts'
import type { ChangeEventOf, Controllable } from '#remixcn/lib/state.ts'
import {
  destructiveText,
  directionOf,
  disabledState,
  focusRing,
  indicator,
  mergeStyles,
  popupMotion,
} from '#remixcn/lib/styles.ts'

// A button that opens a menu: actions, such as Edit and Delete, options that
// turn on and off, such as the columns a table shows, and choices of which
// one is chosen, such as a theme picker with Light, Dark and System. Its
// keys, pointer and touch follow Base UI's Menu, as its page lists them:
// https://remixcn.com/docs/components/dropdown-menu/
//
// The menu is a native popover in the top layer that stays where you render
// it. Without JavaScript, the trigger opens it with popovertarget. This file
// also holds the menu engine Context Menu and Menubar build on; each part's
// data-slot names its menu's family.

export type MenuOpenChangeReason =
  | 'trigger-press'
  | 'trigger-hover'
  | 'item-press'
  | 'list-navigation'
  | 'escape-key'
  | 'outside-press'
  | 'focus-out'
  | 'sibling-open'
  | 'sibling-close-refused'
  | 'parent-dismissed'
  | 'trigger-removed'

/**
 * Proposes that a menu open or close, before it does. It's dispatched on the
 * menu's content and bubbles, so a listener around a menu hears its submenus'
 * too, apart from `onMenuOpenChange()` on a menu's content. `open` is the next state,
 * `reason` what asked for it and `cause` the event that did. Cancel it with
 * `preventDefault()` to keep the current state. It takes the place of Base
 * UI's `onOpenChange`.
 */
export const MenuOpenChangeEvent = defineChangeEvent(
  'remixcn:menu-open-change',
  (open: boolean, reason: MenuOpenChangeReason, cause?: Event) => ({ open, reason, cause }),
)
export type MenuOpenChangeEvent = ChangeEventOf<typeof MenuOpenChangeEvent>

/**
 * Listens for MenuOpenChangeEvent on the element it's mixed into and inside
 * it. On a menu's content, it hears that menu alone, so a submenu that opens
 * or closes never reads as its menu's change.
 */
export const onMenuOpenChange: typeof MenuOpenChangeEvent.on = (handler, capture) =>
  MenuOpenChangeEvent.on((event, signal) => {
    let here = event.currentTarget
    if (here.getAttribute('role') === 'menu' && event.target !== here) return
    return handler(event, signal)
  }, capture)

const PopupRequest = definePopupOpenChange('remixcn:menu-popup-request')
type PopupRequest = ChangeEventOf<typeof PopupRequest>

/**
 * Announces that an item was activated, before its menu closes. It's
 * dispatched on the item, a button or a link, after your own click listeners,
 * and bubbles. Cancel it with `preventDefault()` to keep the menu open: a
 * link then doesn't navigate either, and a checkbox or radio item keeps its
 * state. `cause` is the click that activated it.
 */
export const MenuSelectEvent = defineChangeEvent('remixcn:menu-select', (cause?: Event) => ({ cause }))
export type MenuSelectEvent = ChangeEventOf<typeof MenuSelectEvent>

/** Listens for MenuSelectEvent on the element it's mixed into and inside it. */
export const onMenuSelect = MenuSelectEvent.on

/**
 * Proposes another choice of a radio group, dispatched on the radio item
 * before it's chosen, and bubbles. `value` is the item's value. Cancel it with
 * `preventDefault()` to keep the current choice and the menu open. It takes
 * the place of Base UI's `onValueChange`.
 */
export const MenuValueChangeEvent = defineChangeEvent('remixcn:menu-value-change', (value: string, cause?: Event) => ({
  value,
  cause,
}))
export type MenuValueChangeEvent = ChangeEventOf<typeof MenuValueChangeEvent>

/** Listens for MenuValueChangeEvent on the element it's mixed into and inside it. */
export const onMenuValueChange = MenuValueChangeEvent.on

/**
 * Proposes that a checkbox item turn on or off, dispatched on the item, and
 * bubbles. `checked` is the next state. Cancel it with `preventDefault()` to
 * keep the current state. It takes the place of Base UI's `onCheckedChange`.
 */
export const MenuCheckedChangeEvent = defineChangeEvent(
  'remixcn:menu-checked-change',
  (checked: boolean, cause?: Event) => ({ checked, cause }),
)
export type MenuCheckedChangeEvent = ChangeEventOf<typeof MenuCheckedChangeEvent>

/** Listens for MenuCheckedChangeEvent on the element it's mixed into and inside it. */
export const onMenuCheckedChange = MenuCheckedChangeEvent.on

export type MenuFamily = 'dropdown-menu' | 'context-menu' | 'menubar'

/** What takes focus when the menu opens: its first or last item, the menu itself, or nothing. */
export type MenuFocus = 'first' | 'last' | 'menu' | 'none'

export interface MenuOpenOptions {
  /** The event that asked for the change. */
  cause?: Event
  /** What takes focus when it opens (defaults to `'menu'`). */
  focus?: MenuFocus
  /** What to place the menu against instead of its trigger, such as the pointer of a right click. */
  anchor?: AnchorTarget
}

/** What a group of menus, such as a menubar, can ask of one of its menus. */
export interface MenuController {
  readonly open: boolean
  readonly trigger: HTMLElement | null
  /** Asks to open or close the menu, and returns whether it changed. */
  setOpen(open: boolean, reason: MenuOpenChangeReason, options?: MenuOpenOptions): boolean
  /** Whether its owner holds it open, or it will be once a change it accepted renders. */
  wantsOpen(): boolean
  /** Resolves once the menu rendered again, with its owner's latest props. */
  settle(): Promise<unknown>
  /** Opens a menu whose opening waited for the group, as `beforeOpen` returning `'wait'` asked. */
  release(): void
  /**
   * Keeps closed a menu the group refused to open, also when its owner already
   * accepted it, and tells it once with `'sibling-close-refused'`.
   */
  refuse(cause?: Event): void
}

/** Ties sibling menus together, as a menubar does. A trigger role joins its menu to it with `join()`. */
export interface MenuGroup {
  /** The arrow keys that move along the group. A horizontal group opens its menus with Arrow Down. */
  readonly orientation: 'horizontal' | 'vertical'
  /** Whether the rest of the page waits while one of its menus is open. */
  readonly modal: boolean
  /** Whether every menu of the group stays closed. */
  readonly disabled: boolean
  /** Called before one of its menus opens: `true` lets it, `false` refuses, `'wait'` holds it until `release` or `refuse`. */
  beforeOpen(menu: MenuController, cause?: Event): boolean | 'wait'
  /** Called after one of its menus opened. */
  opened(menu: MenuController): void
  /** Called after one of its menus closed. */
  closed(menu: MenuController): void
  /** Whether one of its menus is open, so the pointer opens another at once. */
  hasOpenMenu(): boolean
  /** Asks to open the previous or next menu, as the arrow keys in a menu do. Returns whether it moved. */
  move(menu: MenuController, step: 1 | -1, event: KeyboardEvent): boolean
  /** Elements that stay usable while a modal menu of the group is open, such as the menubar. */
  keep(): Iterable<Element | null>
}

/** The state a menu's parts share. Context Menu's and Menubar's roles read it to build on the menu. */
export interface MenuApi extends MenuController {
  family: MenuFamily
  /** The menu this one is a submenu of. */
  parent: MenuApi | null
  group: MenuGroup | null
  open: boolean
  /** Whether the browser runs the menu. Until then it renders closed. */
  readonly running: boolean
  /** The shared popup its trigger and content compose. */
  readonly popup: Popup
  modal: boolean
  disabled: boolean
  closeParentOnEsc: boolean
  contentId: string
  triggerId: string
  trigger: HTMLElement | null
  /**
   * Whether a menu.trigger() button renders in its Context. A context menu
   * then takes its name from it, as a dropdown menu does.
   */
  hasButton: boolean
  /** That button, once it's in the page, where a menu the browser opened from it is placed. */
  button: HTMLElement | null
  content: HTMLElement | null
  /** What the menu is placed against while open, when not its trigger. */
  anchor: AnchorTarget
  /** What takes focus when it opens next. */
  focus: MenuFocus
  /** Closes this menu and every menu it's a submenu of, as choosing an item does. */
  closeAll(reason: MenuOpenChangeReason, cause?: Event): void
  /** Focuses its first or last item that isn't disabled. */
  focusItem(which: 'first' | 'last'): void
  /** Makes it the submenu of the menu around its Context, as its subTrigger() does. */
  claimSubmenu(): void
  /**
   * Makes it a menu of another family, and of `group` when one is given, as
   * `menu.contextTrigger()` and `menubar.trigger()` do while they render. A
   * part rendered after it takes that family's data-slot and placement.
   */
  join(family: MenuFamily, group?: MenuGroup): void
  /** Records the menu.trigger() button that renders in its Context, as it renders and joins the page. */
  attachButton(element: HTMLElement | null, signal?: AbortSignal): void
  /** Moves an open menu to another anchor, as a right click elsewhere in a context menu's area does. */
  reposition(anchor: AnchorTarget): void
  /** Answers a change the shared popup asks for. */
  answer(request: PopupRequest): void
  /** The group the next label rendered starts, if any. */
  pendingGroup: string | null
  /** An id for one of its groups, the same on the server and in the browser. */
  groupId(): string
  attachTrigger(element: HTMLElement, signal: AbortSignal): void
  attachContent(element: HTMLElement, signal: AbortSignal): void
  /** Keeps the id the trigger renders, for the menu's next renders. */
  adoptTriggerId(id: string): void
  /** Follows the mouse press that opened the menu: a release over an item runs it, one outside the menu and `keep` closes it. */
  trackPress(press: PointerEvent, keep: () => Element | null): void
}

const itemSelector = '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]'

/**
 * The items of `content` itself, not of a submenu, that can take focus now, in
 * document order. That includes the disabled ones, which the keys reach and
 * nothing activates, apart from one a fieldset disables natively.
 */
function getItems(content: Element | null): HTMLElement[] {
  if (!content) return []
  return [...content.querySelectorAll<HTMLElement>(itemSelector)].filter(
    (item) => item.closest('[role="menu"]') === content && isFocusableItem(item) && !item.matches(':disabled'),
  )
}

/** The first or last item that isn't disabled, where the keys that open a menu put focus. */
function edgeItem(content: Element | null, which: 'first' | 'last'): HTMLElement | undefined {
  let items = getItems(content).filter((item) => !isDisabledItem(item))
  return which === 'first' ? items[0] : items.at(-1)
}

const pressSlop = 4
const pressHold = 300

/** Whether `event` happened inside the box of `element`, which may be inert and so not its target. */
function withinBox(element: Element | null, event: MouseEvent) {
  if (!element) return false
  let rect = element.getBoundingClientRect()
  return (
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom
  )
}

/** Runs an item a press was released over through its own click, which the browser doesn't send it. */
function activateItem(item: HTMLElement, release: PointerEvent) {
  item.focus({ preventScroll: true, focusVisible: false })
  let { clientX, clientY, screenX, screenY, ctrlKey, shiftKey, altKey, metaKey } = release
  item.dispatchEvent(
    new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      composed: true,
      view: item.ownerDocument.defaultView,
      detail: 1,
      clientX,
      clientY,
      screenX,
      screenY,
      ctrlKey,
      shiftKey,
      altKey,
      metaKey,
    }),
  )
}

/** The item of `content` itself, not of a submenu inside it, that `node` is in. */
function ownItem(content: Element, node: EventTarget | null): HTMLElement | null {
  let item = node instanceof Element ? node.closest<HTMLElement>(itemSelector) : null
  return item && item.closest('[role="menu"]') === content ? item : null
}

const triggerMenus = new WeakMap<Element, MenuApi>()

/** The menu `trigger` opens, such as each menu of a menubar from its button. */
export function menuOfTrigger(trigger: Element): MenuController | undefined {
  return triggerMenus.get(trigger)
}

/** The menu a part's component or mixin is in, from its handle. */
export function getMenu(handle: { context: { get(type: any): unknown } }, part: string): MenuApi {
  let api = handle.context.get(MenuContext) as MenuApi | undefined
  if (!api) throw new Error(`${part} must be inside a menu.Context`)
  return api
}

export interface MenuContextProps {
  /** Whether the menu is open, for a menu you control. Update it from `MenuOpenChangeEvent`. */
  open?: boolean
  /** Whether the menu starts open. It takes no focus then. */
  defaultOpen?: boolean
  /**
   * Whether the rest of the page waits while it's open: it can't be scrolled
   * or used, and a press outside only closes the menu. Defaults to `true`.
   * A context menu is always modal, and a menubar's menus take the bar's.
   */
  modal?: boolean
  /** Whether the menu is disabled: its trigger is, and the menu closes and stays closed. */
  disabled?: boolean
  /** In a submenu, whether Escape closes every menu instead of only this one (defaults to `false`). */
  closeParentOnEsc?: boolean
  children?: RemixNode
}

/**
 * Holds whether a menu is open and what its trigger, content and items share.
 * It renders no element. Inside another menu's content, with a
 * `menu.subTrigger()`, it's a submenu of that menu. This is the menu engine
 * Dropdown Menu, Context Menu and Menubar share: `menu.contextTrigger()` and
 * `menubar.trigger()` join it to their family.
 */
function MenuContext(handle: Handle<MenuContextProps, MenuApi>) {
  let uncontrolledOpen = handle.props.defaultOpen ?? false
  let ownTriggerId: string | undefined
  let outer: MenuApi | null = null
  let claimed = false
  let joined: { family: MenuFamily; group: MenuGroup | null } | null = null
  let rendered = false
  let notified = false
  let waiting = false
  let refused = false
  let update = () => void handle.update()
  let requests = 0
  let wanted = () => (handle.props.open ?? uncontrolledOpen) && !refused
  let press: AbortController | null = null
  let endPress = () => {
    press?.abort()
    press = null
  }

  /** Activates the item a press ended on, or closes the menu when it ended elsewhere. */
  function release(down: PointerEvent, up: PointerEvent, keep: () => Element | null) {
    // A release may come before the render that shows the menu it opened.
    if (up.button !== down.button || (!api.open && !api.wantsOpen())) return
    let content = api.content
    let target = up.target instanceof Element ? up.target : null
    if (!content || !target || !content.contains(target)) {
      // Outside the menu and `keep`, however short the press, it closes; a quick click on the trigger stays put.
      let kept = keep()
      if (kept && (kept.contains(target) || withinBox(kept, up))) return
      api.setOpen(false, 'outside-press', { cause: up })
      return
    }
    let moved = Math.hypot(up.clientX - down.clientX, up.clientY - down.clientY) > pressSlop
    // Timed by the events' own time stamps: a busy page handles the release late.
    // A context menu that shifted under its opening point keeps the item there for a press of its own.
    if (!moved && (api.family === 'context-menu' || up.timeStamp - down.timeStamp < pressHold)) return
    let item = target.closest<HTMLElement>(itemSelector)
    if (item && content.contains(item) && !isDisabledItem(item) && !triggerMenus.has(item)) activateItem(item, up)
  }

  /** Tells the content's listeners about a change, and returns whether they let it happen. */
  function notify(open: boolean, reason: MenuOpenChangeReason, cause?: Event) {
    let event = new MenuOpenChangeEvent(open, reason, cause)
    ;(api.content ?? api.trigger)?.dispatchEvent(event)
    return !event.defaultPrevented
  }

  /** Asks the group to close its open menu for this one, and opens, waits or stays closed as it answers. */
  function switchTo(cause?: Event) {
    let verdict = api.group ? api.group.beforeOpen(api, cause) : true
    if (verdict === false) {
      api.refuse(cause)
      return false
    }
    waiting = verdict === 'wait'
    update()
    return true
  }

  let groups = 0
  let popup = createPopup(handle, {
    open: () => api.open,
    event: PopupRequest,
    id: () => api.contentId,
    trigger: () => api.trigger,
  })

  let api: MenuApi = {
    family: 'dropdown-menu',
    parent: null,
    group: null,
    open: false,
    get running() {
      return popup.running
    },
    popup,
    pendingGroup: null,
    groupId: () => `${api.contentId}-group-${++groups}`,
    modal: true,
    disabled: false,
    closeParentOnEsc: false,
    contentId: `${handle.id}-content`,
    triggerId: `${handle.id}-trigger`,
    trigger: null,
    hasButton: false,
    button: null,
    content: null,
    anchor: null,
    // A menu open from the start takes no focus: several of them on one page would take it from each other.
    focus: 'none',
    setOpen(open, reason, { cause, focus = 'menu', anchor } = {}) {
      if (handle.signal.aborted || !api.running) return false
      if (open && api.disabled) return false
      if (open === wanted()) return false
      if (!notify(open, reason, cause)) return false
      refused = false
      waiting = false
      let request = ++requests
      if (handle.props.open === undefined) uncontrolledOpen = open
      if (open) {
        api.focus = focus
        api.anchor = anchor ?? null
      }
      if (!open || !api.group) {
        update()
        return true
      }
      if (handle.props.open === undefined) return switchTo(cause)
      // A controlled menu's owner answers with its next render: open, the switch goes on; closed, nothing changes.
      waiting = true
      void handle.update().then(() => {
        if (request !== requests || !waiting || handle.signal.aborted) return
        if (handle.props.open) return void switchTo(cause)
        waiting = false
        update()
      })
      return true
    },
    wantsOpen: () => wanted(),
    settle: () => handle.update(),
    release() {
      if (!waiting || handle.signal.aborted) return
      waiting = false
      update()
    },
    refuse(cause) {
      if (handle.signal.aborted) return
      waiting = false
      uncontrolledOpen = false
      // Its owner may take the opening in a render still to come, so a controlled menu stays held until it renders closed.
      refused = handle.props.open !== undefined
      api.focus = 'none'
      notify(false, 'sibling-close-refused', cause)
      update()
    },
    claimSubmenu() {
      if (api.parent || claimed) return
      if (!outer) throw new Error('menu.subTrigger() must be inside a menu.Context that is inside another menu')
      claimed = true
      derive()
    },
    attachButton(element, signal) {
      let had = api.hasButton
      api.hasButton = true
      if (element) {
        api.button = element
        signal?.addEventListener('abort', () => {
          if (api.button !== element) return
          api.button = null
          // A keyed button that is replaced comes back before this runs; one that is gone leaves the menu unnamed.
          queueMicrotask(() => {
            if (api.button || handle.signal.aborted) return
            api.hasButton = false
            update()
          })
        })
      }
      // Content written before its button learns its name on the next render.
      if (!had && rendered) update()
    },
    join(family, group) {
      if (joined?.family === family && joined.group === (group ?? null)) return
      joined = { family, group: group ?? null }
      derive()
      // A part rendered before its trigger, such as content written first, takes the family on the next render.
      if (rendered) update()
    },
    closeAll(reason, cause) {
      let top: MenuApi = api
      while (top.parent) top = top.parent
      top.setOpen(false, reason, { cause })
    },
    focusItem(which) {
      edgeItem(api.content, which)?.focus()
    },
    reposition(anchor) {
      if (!api.open || handle.signal.aborted) return
      api.anchor = anchor
      update()
    },
    answer(request) {
      request.preventDefault()
      let { open, reason, cause } = request
      // The trigger's presses are the menu's own, which open it on the press and tell keys from pointers. Only
      // the popup's start asks without a cause: the browser opened the menu natively before it ran.
      if (reason === 'trigger-press') {
        if (open && !cause && handle.props.open === undefined) {
          uncontrolledOpen = true
          // Only a menu.trigger() button opens a menu natively, so the menu stays placed against it.
          if (api.button && !api.anchor) {
            api.anchor = api.button
            update()
          }
        }
        return
      }
      if (open) return
      if (reason === 'escape-key' && api.parent && api.closeParentOnEsc) api.closeAll('escape-key', cause)
      else api.setOpen(false, reason as MenuOpenChangeReason, { cause })
    },
    attachTrigger(element, signal) {
      api.trigger = element
      triggerMenus.set(element, api)
      signal.addEventListener('abort', () => {
        if (triggerMenus.get(element) === api) triggerMenus.delete(element)
        if (api.trigger !== element) return
        api.trigger = null
        // A keyed trigger that is replaced comes back before this runs; one that is gone closes the menu.
        queueMicrotask(() => {
          if (!api.trigger && api.open) api.setOpen(false, 'trigger-removed')
        })
      })
    },
    attachContent(element, signal) {
      api.content = element
      signal.addEventListener('abort', () => {
        if (api.content === element) api.content = null
      })
    },
    adoptTriggerId(value) {
      if (ownTriggerId === value || handle.signal.aborted) return
      ownTriggerId = value
      update()
    },
    trackPress(down, keep) {
      endPress()
      let target = down.target instanceof Node ? down.target : null
      let document = (target instanceof Document ? target : target?.ownerDocument) ?? api.trigger?.ownerDocument
      if (handle.signal.aborted || !document) return
      let controller = new AbortController()
      press = controller
      let end = () => {
        controller.abort()
        if (press === controller) press = null
      }
      let options = { capture: true, signal: controller.signal }
      let ours = (event: PointerEvent) => samePointer(event, down)
      let held = down.button === 2 ? 2 : 1
      document.addEventListener(
        'pointerup',
        (up) => {
          if (!ours(up)) return
          end()
          release(down, up, keep)
        },
        options,
      )
      document.addEventListener('pointercancel', (event) => ours(event) && end(), options)
      let hold = (event: Event) => event.preventDefault()
      document.addEventListener('selectstart', hold, options)
      document.addEventListener('dragstart', hold, options)
      // A release outside the window never arrives here; the next move without the button ends the press.
      document.addEventListener(
        'pointermove',
        (event) => {
          if (ours(event) && (event.buttons & held) === 0) end()
        },
        options,
      )
    },
  }
  handle.context.set(api)
  handle.signal.addEventListener('abort', () => {
    endPress()
    if (notified) api.group?.closed(api)
  })

  /** What the menu takes from its props, the menu around it and the family it joined, also once a role claims it. */
  function derive() {
    let { modal = true, disabled = false, closeParentOnEsc = false } = handle.props
    let parent = claimed ? outer : null
    let group = parent ? null : (joined?.group ?? null)
    api.parent = parent
    api.family = parent?.family ?? joined?.family ?? 'dropdown-menu'
    api.group = group
    api.disabled = disabled || (parent?.disabled ?? false) || (group?.disabled ?? false)
    if (api.disabled) uncontrolledOpen = false
    api.closeParentOnEsc = closeParentOnEsc
    api.modal = (group ? group.modal : api.family === 'context-menu' || modal) && !parent
  }

  return () => {
    let { open } = handle.props
    outer = (handle.context.get(MenuContext) as MenuApi | undefined) ?? null

    derive()
    api.contentId = `${handle.id}-content`
    api.triggerId = ownTriggerId ?? `${handle.id}-trigger`
    if (refused && !open) refused = false
    api.open = api.running && !api.disabled && !waiting && !refused && (open ?? uncontrolledOpen)
    // A menu that renders closed takes no focus when it opens next, unless the request that opens it says.
    if (!api.open && !waiting) api.focus = 'none'

    if (api.open !== notified) {
      notified = api.open
      let now = api.open
      if (!now) endPress()
      handle.queueTask(() => (now ? api.group?.opened(api) : api.group?.closed(api)))
    }
    if (!rendered) handle.queueTask(() => (rendered = true))
    return handle.props.children
  }
}

/** The item a key on a trigger opens the menu at, or `undefined` when the key doesn't open it. */
function openingKey(api: MenuApi, event: KeyboardEvent): 'first' | 'last' | undefined {
  if (api.group?.orientation === 'vertical') {
    let inward = directionOf(event.currentTarget as Element) === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    return event.key === inward ? 'first' : undefined
  }
  if (event.key === 'ArrowDown') return 'first'
  if (event.key === 'ArrowUp') return 'last'
  return undefined
}

/** Whether two pointer events come from one pointer: the same ID and type, since engines number each type apart. */
function samePointer(a: PointerEvent, b: PointerEvent) {
  return a.pointerId === b.pointerId && a.pointerType === b.pointerType
}

/** Whether a trigger is disabled now, natively, such as by a disabled fieldset around it, or with aria-disabled. */
function isTriggerDisabled(trigger: Element) {
  return trigger.matches(':disabled') || trigger.getAttribute('aria-disabled') === 'true'
}

/**
 * Whether `target` is in the button of another menu of `api`'s group that can open, such as the next
 * button of a menubar. A press there asks that menu to open, and the group closes this one with
 * `'sibling-open'`, or keeps it when it refuses, so it isn't a press outside.
 */
function isSiblingTrigger(api: MenuApi, target: Element) {
  if (!api.group) return false
  for (let node: Element | null = target; node; node = node.parentElement) {
    let menu = triggerMenus.get(node)
    if (menu) return menu !== api && menu.group === api.group && !menu.disabled && !isTriggerDisabled(node)
  }
  return false
}

const menuTrigger = createMixin<HTMLElement>((handle, type) => {
  let defaults = type === 'button' ? { type: 'button' } : {}

  let openedByHover = false
  let pressed: AbortController | null = null
  let holding: PointerEvent | null = null

  function endPressed(which = pressed) {
    if (!which || which !== pressed) return
    which.abort()
    pressed = null
    holding = null
  }

  /** Follows only the press that began on this trigger, until its click, its cancel or the trigger leaves. */
  function followPress(down: PointerEvent, trigger: HTMLElement) {
    let controller = new AbortController()
    pressed = controller
    holding = down
    let document = trigger.ownerDocument
    let options = { capture: true, signal: controller.signal }
    let ours = (event: PointerEvent) => samePointer(event, down)
    // The click that ends this press comes in the same task as its release.
    document.addEventListener(
      'pointerup',
      (up) => {
        if (!ours(up)) return
        holding = null
        document.defaultView?.setTimeout(() => endPressed(controller))
      },
      options,
    )
    document.addEventListener('pointercancel', (event) => ours(event) && endPressed(controller), options)
    // A release outside the window never arrives here, and sends no click; the next move without the button ends it.
    document.addEventListener(
      'pointermove',
      (event) => ours(event) && (event.buttons & 1) === 0 && endPressed(controller),
      options,
    )
  }

  handle.addEventListener('remove', () => endPressed())

  /** Opens the menu on a mouse press, before the release, so the press can go on to an item. */
  function onPointerDown(api: MenuApi, event: PointerEvent) {
    if (holding && !samePointer(event, holding)) return
    endPressed()
    let trigger = event.currentTarget as HTMLElement
    if (event.pointerType === 'touch' || event.button !== 0 || event.defaultPrevented || !api.running) return
    if (api.disabled || isTriggerDisabled(trigger)) return
    followPress(event, trigger)
    // Unlike Select's, the press stays the browser's: its mousedown focuses the trigger as a mouse does, so the
    // items the press passes draw no keyboard ring.
    if (api.open && !openedByHover) {
      api.setOpen(false, 'trigger-press', { cause: event })
      return
    }
    openedByHover = false
    if (!api.open && !api.setOpen(true, 'trigger-press', { cause: event, focus: 'menu', anchor: trigger })) return
    api.trackPress(event, () => api.trigger)
  }

  return (hostProps: { id?: string }) => {
    let api = getMenu(handle, 'menu.trigger()')
    api.attachButton(null)
    if (!api.open) openedByHover = false
    let id = hostProps.id ?? api.triggerId
    if (id !== api.triggerId) {
      // The content renders after its trigger, so it names this id on the server too.
      api.triggerId = id
      handle.queueTask(() => api.adoptTriggerId(id))
    }
    let blocked = (event: Event) => api.disabled || isTriggerDisabled(event.currentTarget as Element)

    return (
      <handle.element
        id={id}
        data-disabled={api.disabled ? '' : undefined}
        {...(api.disabled ? (type === 'button' ? { disabled: true } : { 'aria-disabled': 'true' }) : {})}
        mix={[
          attrs({ ...defaults, 'data-slot': `${api.family}-trigger` }),
          ref((node, signal) => {
            api.attachTrigger(node, signal)
            api.attachButton(node, signal)
          }),
          popupTrigger(api.popup, { haspopup: 'menu', press: !api.disabled }),
          on('pointerdown', (event) => onPointerDown(api, event)),
          on('click', (event) => {
            if (pressed && event.detail !== 0) {
              if (!holding) endPressed()
              return
            }
            if (event.defaultPrevented || blocked(event)) return
            if (api.open && openedByHover && event.detail !== 0) {
              openedByHover = false
              return
            }
            api.setOpen(!api.open, 'trigger-press', {
              cause: event,
              focus: event.detail === 0 ? 'first' : 'menu',
              anchor: event.currentTarget as HTMLElement,
            })
          }),
          on('keydown', (event) => {
            if (event.defaultPrevented || blocked(event) || event.altKey || event.ctrlKey || event.metaKey) return
            let which = openingKey(api, event)
            if (!which) return
            event.preventDefault()
            if (api.open) api.focusItem(which)
            else
              api.setOpen(true, 'list-navigation', {
                cause: event,
                focus: which,
                anchor: event.currentTarget as HTMLElement,
              })
          }),
          on('pointerenter', (event) => {
            if (event.pointerType === 'touch' || api.open || blocked(event) || !api.group?.hasOpenMenu()) return
            openedByHover = api.setOpen(true, 'trigger-hover', {
              cause: event,
              focus: 'menu',
              anchor: event.currentTarget as HTMLElement,
            })
          }),
        ]}
      />
    )
  }
})

export interface CollisionAvoidance {
  /**
   * `'flip'` moves to the opposite side when the preferred one overflows, and `'none'` keeps it. Defaults to
   * `'flip'`, but a context menu opened at a point keeps its side and shifts over the point.
   */
  side?: 'flip' | 'none'
  /** `'shift'` slides along the edge to stay in view (the default); `'none'` keeps the alignment. */
  align?: 'shift' | 'none'
  /**
   * Where to go once neither the preferred side nor its opposite has room, such as below its item for a
   * submenu on a phone: `'end'` tries below then above, or the end then the start side, `'start'` the other
   * order, and `'none'` stays. Defaults to `'end'` for a submenu and `'none'` for a menu.
   */
  fallbackAxisSide?: FallbackAxisSide
}

export interface MenuContentOptions {
  /**
   * The side of the trigger to show on: `'bottom'` for a menu, `'inline-end'`
   * for a submenu, a context menu and the menus of a vertical menubar.
   * `'inline-start'` and `'inline-end'` follow the text direction.
   */
  side?: Side
  /** The gap to the trigger, in pixels (`4` for a menu, `8` in a menubar, `0` for a submenu and a context menu). */
  sideOffset?: number
  /** How to align along that side (defaults to `'start'`). */
  align?: Align
  /** Shift away from the aligned edge, in pixels (`0` for a menu, `-4` in a menubar, `-3` for a submenu, `4` in a context menu). */
  alignOffset?: number
  /** Space to keep from the edges of the viewport and `collisionBoundary`, in pixels (defaults to `5`). */
  collisionPadding?: number
  /** An element whose box also limits where the menu goes. */
  collisionBoundary?: Element | null
  /** How to stay in view: flip to the other side, shift along the edge, or neither. */
  collisionAvoidance?: CollisionAvoidance
  /**
   * What to focus when it closes, or `false` to leave focus alone. By default,
   * the trigger, or for a context menu the element focused before it opened,
   * unless focus already moved elsewhere, or a neighbor once the trigger is gone.
   */
  finalFocus?: FocusScopeOptions['returnFocus']
}

interface Placement {
  side: Side
  sideOffset: number
  align: Align
  alignOffset: number
}

/** Whether a menu opened against an element, such as its menu button, rather than a point. False on the server. */
function anchoredToElement(api: MenuApi): api is MenuApi & { anchor: HTMLElement } {
  return typeof HTMLElement !== 'undefined' && api.anchor instanceof HTMLElement
}

function defaultPlacement(api: MenuApi): Placement {
  if (api.parent) {
    return { side: 'inline-end', sideOffset: 0, align: 'start', alignOffset: api.family === 'context-menu' ? 4 : -3 }
  }
  // A context menu opens at the pointer, unless its menu.trigger() button opened it, which it drops below.
  if (api.family === 'context-menu' && !anchoredToElement(api)) {
    return { side: 'inline-end', sideOffset: 0, align: 'start', alignOffset: 4 }
  }
  if (api.family === 'menubar') {
    let side: Side = api.group?.orientation === 'vertical' ? 'inline-end' : 'bottom'
    return { side, sideOffset: 8, align: 'start', alignOffset: -4 }
  }
  return { side: 'bottom', sideOffset: 4, align: 'start', alignOffset: 0 }
}

const menuKeys = createMixin<HTMLElement>((handle) => {
  let typeahead = createTypeahead()
  handle.addEventListener('remove', () => typeahead.reset())

  return () => (
    <handle.element
      mix={on('keydown', (event) => {
        let content = event.currentTarget as HTMLElement
        if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return
        let items = getItems(content)
        let onMenu = event.target === content
        let item = ownItem(content, event.target)
        let current = item ? items.indexOf(item) : -1
        if (!onMenu && current === -1) return
        let next = onMenu
          ? getNextIndex(
              event.key,
              -1,
              items.map(() => false),
              { orientation: 'vertical', loop: true },
            )
          : undefined
        if (next === undefined) {
          let query = typeahead.type(event)
          if (query === undefined) return
          next = findTypeaheadMatch(
            items.map((item) => item.textContent ?? ''),
            query,
            current,
          )
          if (next === -1) return
        }
        event.preventDefault()
        items[next]?.focus()
      })}
    />
  )
})

const pointerFocus = createMixin<HTMLElement>((handle) => () => (
  <handle.element
    mix={[
      on('pointermove', (event) => {
        if (event.pointerType === 'touch') return
        let item = ownItem(event.currentTarget as HTMLElement, event.target)
        if (!item || isDisabledItem(item) || item.ownerDocument.activeElement === item) return
        item.focus({ preventScroll: true, focusVisible: event.buttons === 0 ? undefined : false })
      }),
      on('pointerout', (event) => {
        if (event.pointerType === 'touch') return
        let content = event.currentTarget as HTMLElement
        let item = ownItem(content, event.target)
        if (!item || item.contains(event.relatedTarget as Node | null)) return
        if (item.ownerDocument.activeElement !== item || item.getAttribute('aria-expanded') === 'true') return
        content.focus({ preventScroll: true })
      }),
    ]}
  />
))

/**
 * Where focus goes on the frame after the menu opens. An item the keys
 * reached before that frame, such as with Arrow Down right after a click on
 * the trigger, keeps focus.
 */
function initialFocusTarget(api: MenuApi): HTMLElement | null {
  let content = api.content
  if (!content) return null
  let active = content.ownerDocument.activeElement
  if (active instanceof HTMLElement && active !== content && content.contains(active)) return active
  return (api.focus === 'first' || api.focus === 'last' ? edgeItem(content, api.focus) : undefined) ?? content
}

/**
 * Moves focus to the tabbable element after the focused one, or the one
 * before it, within the modal dialog it's in or the page.
 */
function moveFocusOn(document: Document, backward: boolean) {
  let from = document.activeElement
  if (!(from instanceof HTMLElement) || from === document.body) return
  let tabbable = getTabbableElements(from.closest('dialog:modal') ?? document.body)
  let index = tabbable.indexOf(from)
  if (index === -1) {
    let after = tabbable.findIndex(
      (element) => from.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING,
    )
    index = after === -1 ? tabbable.length : after
    if (!backward) index -= 1
  }
  tabbable[backward ? index - 1 : index + 1]?.focus()
}

/** The keys a menu's content handles itself, besides the arrows that move between its items. */
function onContentKeyDown(api: MenuApi, event: KeyboardEvent) {
  let content = api.content
  let target = event.target as Element
  if (event.defaultPrevented || !content || target.closest('[role="menu"]') !== content) return
  if (event.altKey || event.ctrlKey || event.metaKey) return

  if (event.key === 'Tab') {
    // Tab closes every menu and moves on from where focus returns, which the menu does itself, as Firefox won't.
    event.preventDefault()
    let top: MenuApi = api
    while (top.parent) top = top.parent
    if (!top.setOpen(false, 'focus-out', { cause: event })) return
    let document = content.ownerDocument
    document.defaultView?.setTimeout(() => {
      if (!top.open) moveFocusOn(document, event.shiftKey)
    })
    return
  }

  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  let rtl = directionOf(content) === 'rtl'
  let inward = rtl ? 'ArrowLeft' : 'ArrowRight'
  let submenu = triggerMenus.get(target)

  if (event.key === inward && submenu && !isDisabledItem(target)) {
    event.preventDefault()
    if (submenu.open) submenu.focusItem('first')
    else submenu.setOpen(true, 'list-navigation', { cause: event, focus: 'first' })
    return
  }
  if (event.key !== inward && (api.parent || api.group?.orientation === 'vertical')) {
    event.preventDefault()
    api.setOpen(false, 'list-navigation', { cause: event })
    return
  }

  let top: MenuApi = api
  while (top.parent) top = top.parent
  if (top.group?.orientation !== 'horizontal') return
  if (top.group.move(top, event.key === inward ? 1 : -1, event)) event.preventDefault()
}

const space = (steps: number) => `calc(var(--spacing) * ${steps})`
const textXs = { fontSize: 'var(--text-xs)', lineHeight: 'var(--text-xs--line-height)' }
const textSm = { fontSize: 'var(--text-sm)', lineHeight: 'var(--text-sm--line-height)' }

const contentStyles = css(
  mergeStyles(
    {
      ...textSm,
      // The menu stays where it's rendered, such as in a table's header cell or a sidebar's label, so it
      // starts its own text: at the start of the line, wrapped, upright and in the normal weight and case.
      textAlign: 'start',
      whiteSpace: 'normal',
      fontWeight: 'normal',
      fontStyle: 'normal',
      letterSpacing: 'normal',
      textTransform: 'none',
      textIndent: 0,
      cursor: 'default',
      boxSizing: 'border-box',
      // A submenu and a context menu are as wide as their longest item. Under a button, a menu is as wide as it.
      width: 'max-content',
      minWidth: 'min(8rem, var(--available-width, calc(100% - 10px)))',
      '&:where([data-slot="dropdown-menu-content"], [data-slot="menubar-content"])': {
        width: 'var(--anchor-width, max-content)',
      },
      '&:where([data-slot="menubar-content"], [data-slot="context-menu-content"])': {
        minWidth: 'min(9rem, var(--available-width, calc(100% - 10px)))',
      },
      '&:where([data-slot="dropdown-menu-sub-content"])': {
        minWidth: 'min(6rem, var(--available-width, calc(100% - 10px)))',
      },
      maxWidth: 'var(--available-width, calc(100% - 10px))',
      maxHeight: 'var(--available-height, calc(100% - 10px))',
      overflowX: 'hidden',
      overflowY: 'auto',
      overscrollBehavior: 'contain',
      padding: space(1),
      // A border, not shadcn's ring, so forced colors keep the edge. Not every engine recolors it, so it's set there.
      border: '1px solid color-mix(in oklab, var(--foreground) 10%, transparent)',
      '@media (forced-colors: active)': { borderColor: 'CanvasText' },
      borderRadius: 'var(--radius-lg)',
      backgroundColor: 'var(--popover)',
      color: 'var(--popover-foreground)',
      boxShadow: 'var(--shadow-md)',
      outline: 'none',
      '&[data-slot$="-sub-content"]': { boxShadow: 'var(--shadow-lg)' },
      // Only while open: the browser hides a closed popover with display: none, which any display here would beat.
      '&:popover-open': { display: 'flex', flexDirection: 'column' },
    },
    // Out only once it runs, so a menu the browser opened before that stays in view.
    popupMotion('&[popover="manual"][data-closed]'),
  ),
)

/**
 * A role's options and its host's props from what its mixin's render gets:
 * Remix passes the host's props after the arguments a caller wrote, so they
 * come first when the caller passed no options.
 */
function readArgs<Options>(params: unknown[]): [Partial<Options>, { id?: string; disabled?: boolean }] {
  let props = (params.at(-1) ?? {}) as { id?: string; disabled?: boolean }
  let options = (params.length > 1 ? params[0] : undefined) ?? {}
  return [options as Partial<Options>, props]
}

/** How an item runs once it's activated: its own change first, then whether the menu closes. */
interface ItemPart {
  /** Runs the item's own change, such as a checkbox's, and says whether it went through. */
  activate(event: MouseEvent, item: HTMLElement): boolean
  /** Whether activating it closes the menu and every menu it's in. */
  closeOnClick: boolean
}

const itemParts = new WeakMap<Element, ItemPart>()

/** Keeps `part` with the host its mixin's `handle` is bound to, while it's bound. */
function keepPart(handle: { addEventListener: (type: any, listener: (event: any) => void) => void }, part: ItemPart) {
  let node: Element | null = null
  handle.addEventListener('insert', (event: { node: Element }) => {
    node = event.node
    itemParts.set(node, part)
  })
  handle.addEventListener('remove', () => {
    if (node && itemParts.get(node) === part) itemParts.delete(node)
    node = null
  })
}

/**
 * Runs a click on one of the content's own items, written once for every
 * kind: after the item's own listeners, it announces `MenuSelectEvent`, makes
 * the item's change, and closes the menu unless the item stays open. A
 * canceled click, select or change keeps the menu open, and a link where it is.
 */
function onContentClick(api: MenuApi, event: MouseEvent) {
  let content = event.currentTarget as HTMLElement
  if (event.defaultPrevented || !api.running) return
  let item = ownItem(content, event.target)
  let part = item ? itemParts.get(item) : undefined
  if (!item || !part || isDisabledItem(item)) return
  let select = new MenuSelectEvent(event)
  item.dispatchEvent(select)
  if (select.defaultPrevented || !part.activate(event, item)) {
    event.preventDefault()
    return
  }
  if (part.closeOnClick) api.closeAll('item-press', event)
}

const contentBehavior = createMixin<HTMLElement, [options?: MenuContentOptions]>((handle) => {
  let opened: HTMLElement | null = null
  let wasOpen = false

  return (...params: unknown[]) => {
    let [options] = readArgs<MenuContentOptions>(params)
    let api = getMenu(handle, 'menu.content()')
    api.pendingGroup = null
    let defaults = defaultPlacement(api)
    let {
      side = defaults.side,
      sideOffset = defaults.sideOffset,
      align = defaults.align,
      alignOffset = defaults.alignOffset,
      collisionPadding = 5,
      collisionBoundary = null,
      collisionAvoidance = {},
      finalFocus,
    } = options
    let { family } = api
    let nested = api.parent !== null
    let byArea = family === 'context-menu' && !nested
    // At the pointer, it keeps its side and slides over the point where it lacks room, unless asked to flip.
    let shiftOver = byArea && !anchoredToElement(api) && collisionAvoidance.side === undefined
    // Focus goes back to where it was when the area opened the menu, or to the menu button that opened it.
    if (byArea && api.open && !wasOpen) {
      opened = anchoredToElement(api)
        ? api.anchor
        : ((api.content?.ownerDocument.activeElement as HTMLElement | null) ?? null)
    }
    wasOpen = api.open
    let returnFocus = finalFocus ?? (byArea ? () => opened : () => api.trigger)

    return (
      <handle.element
        role="menu"
        mix={[
          attrs({
            // A context menu opened from its area alone has no button to take its name from.
            'aria-labelledby': byArea && !api.hasButton ? undefined : api.triggerId,
            'aria-orientation': 'vertical',
            tabIndex: -1,
            'data-slot': `${family}-${nested ? 'sub-content' : 'content'}`,
          }),
          ref((node, signal) => api.attachContent(node, signal)),
          popupSurface(api.popup, {
            anchor: () => api.anchor ?? api.trigger,
            side,
            sideOffset,
            align,
            alignOffset,
            collisionPadding,
            boundary: collisionBoundary,
            flip: collisionAvoidance.side !== 'none',
            fallbackAxisSide: collisionAvoidance.fallbackAxisSide ?? (nested ? 'end' : 'none'),
            shift: collisionAvoidance.align !== 'none',
            shiftOver,
            modal: api.modal,
            initialFocus: api.focus === 'none' ? false : () => initialFocusTarget(api),
            finalFocus: returnFocus,
            dismissOnOutsidePress: (target) => !isSiblingTrigger(api, target),
            closeOnFocusOut: !nested,
            keep: () => (byArea ? [] : (api.group?.keep() ?? [])),
          }),
          PopupRequest.on((request) => {
            if (request.target === request.currentTarget) api.answer(request)
          }),
          rovingFocus({ items: itemSelector, orientation: 'vertical', loop: true, disabledItemsFocusable: true }),
          menuKeys(),
          pointerFocus(),
          on('keydown', (event) => onContentKeyDown(api, event)),
          on('click', (event) => onContentClick(api, event)),
        ]}
      />
    )
  }
})

const itemBase = mergeStyles(
  {
    ...textSm,
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: space(1.5),
    boxSizing: 'border-box',
    width: '100%',
    minWidth: 0,
    minHeight: space(7),
    margin: 0,
    paddingBlock: space(1),
    paddingInlineStart: space(1.5),
    paddingInlineEnd: space(8),
    border: 0,
    borderRadius: 'var(--radius-md)',
    background: 'none',
    color: 'inherit',
    font: 'inherit',
    textAlign: 'start',
    textDecoration: 'none',
    overflowWrap: 'break-word',
    cursor: 'default',
    userSelect: 'none',
    outline: 'none',
    '&:focus, &[data-popup-open]': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
    '& svg': { flexShrink: 0, width: '1rem', height: '1rem', pointerEvents: 'none' },
    '&:where([data-inset])': { paddingInlineStart: space(7) },
  },
  // The background alone is too faint to find from the keyboard, so the shared ring marks keyboard focus too.
  focusRing(),
  // Forced colors drop the background, so an outline marks the focused item there.
  {
    '@media (forced-colors: active)': {
      '&:focus, &[data-popup-open]': { outline: '2px solid Highlight', outlineOffset: '-2px' },
      // The browser grays out a natively disabled button, but not an aria-disabled one.
      '&[aria-disabled="true"]': { color: 'GrayText' },
    },
    // Half as strong, a disabled item's ring needs the text color to stay visible.
    '&[aria-disabled="true"]:focus-visible': { outlineColor: 'var(--foreground)' },
  },
  disabledState,
)

const markedItemStyles = css(
  mergeStyles(
    itemBase,
    indicator('check', { when: '&[aria-checked="true"]', size: '1rem', place: { inlineEnd: space(2) } }),
    {
      '&:is([data-slot="menubar-checkbox-item"], [data-slot="menubar-radio-item"])': {
        paddingInlineStart: space(7),
        paddingInlineEnd: space(1.5),
        '&::after': { insetInlineEnd: 'auto', insetInlineStart: space(1.5) },
      },
    },
  ),
)

const actionItemBase = mergeStyles(itemBase, {
  paddingInlineEnd: space(1.5),
  '&[data-variant="destructive"]': {
    color: 'var(--destructive)',
    '&:focus': {
      backgroundColor:
        'light-dark(color-mix(in oklab, var(--destructive) 10%, transparent), color-mix(in oklab, var(--destructive) 20%, transparent))',
      ...destructiveText,
    },
  },
})

const actionItemStyles = css(actionItemBase)

const subTriggerStyles = css(
  mergeStyles(actionItemBase, indicator('chevron'), {
    // In the row, not over it, so a long label ends before the chevron.
    '&::after': { position: 'static', flexShrink: 0, marginBlock: 0, marginInline: 'auto 0', rotate: '-90deg' },
    '&:dir(rtl)::after': { rotate: '90deg' },
    '@media (forced-colors: active)': {
      '&::after': { rotate: '-45deg' },
      '&:dir(rtl)::after': { rotate: '135deg' },
    },
  }),
)

export interface MenuItemOptions {
  /** `'destructive'` draws an action that deletes or can't be undone in the destructive color. */
  variant?: 'default' | 'destructive'
  /** Lines its text up with items that show a mark at the start. */
  inset?: boolean
  /** Whether activating it closes the menu and every menu it's in (defaults to `true`). */
  closeOnClick?: boolean
}

const itemBehavior = createMixin<HTMLElement, [options?: MenuItemOptions]>((handle, type) => {
  let link = type === 'a'
  let defaults = type === 'button' ? { type: 'button' } : {}
  let part: ItemPart = { activate: () => true, closeOnClick: true }
  keepPart(handle, part)

  return (...params: unknown[]) => {
    let [{ variant = 'default', inset = false, closeOnClick = true }, hostProps] = readArgs<MenuItemOptions>(params)
    let menu = getMenu(handle, 'menu.item()')
    menu.pendingGroup = null
    part.closeOnClick = closeOnClick
    let disabled = Boolean(hostProps.disabled)

    return (
      <handle.element
        role="menuitem"
        mix={[
          attrs({
            ...defaults,
            'data-slot': `${menu.family}-item`,
            'data-variant': variant,
            'data-inset': inset ? '' : undefined,
            'data-disabled': disabled ? '' : undefined,
          }),
          link
            ? on('keydown', (event) => {
                if (event.defaultPrevented || event.key !== ' ' || event.target !== event.currentTarget) return
                event.preventDefault()
                if (!event.repeat) event.currentTarget.click()
              })
            : undefined,
        ]}
      />
    )
  }
})

export interface MenuCheckboxItemOptions {
  /** Whether it's on, for an item you control. Update it from `MenuCheckedChangeEvent`. */
  checked?: boolean
  /** Whether it's on at the start. */
  defaultChecked?: boolean
  /** Lines its text up with items that show a mark at the start. */
  inset?: boolean
  /** Whether turning it on or off closes the menu (defaults to `false`, so several can change in a row). */
  closeOnClick?: boolean
}

const checkboxItemBehavior = createMixin<HTMLButtonElement, [options?: MenuCheckboxItemOptions]>((handle) => {
  let options: MenuCheckboxItemOptions = {}
  let cause: Event | undefined
  let state: Controllable<boolean> | undefined
  let part: ItemPart = {
    activate(event, item) {
      cause = event
      return state?.set(!state.value, item) ?? false
    },
    closeOnClick: false,
  }
  keepPart(handle, part)

  return (...params: unknown[]) => {
    let [next, hostProps] = readArgs<MenuCheckboxItemOptions>(params)
    options = next
    let menu = getMenu(handle, 'menu.checkboxItem()')
    menu.pendingGroup = null
    state ??= controllable<boolean>({
      value: () => options.checked,
      defaultValue: next.defaultChecked ?? false,
      change: (checked) => new MenuCheckedChangeEvent(checked, cause),
      update: () => void handle.update(),
    })
    part.closeOnClick = next.closeOnClick ?? false
    let checked = state.value
    let disabled = Boolean(hostProps.disabled)

    return (
      <handle.element
        role="menuitemcheckbox"
        aria-checked={checked ? 'true' : 'false'}
        data-checked={checked ? '' : undefined}
        mix={[
          attrs({
            type: 'button',
            'data-slot': `${menu.family}-checkbox-item`,
            'data-inset': next.inset ? '' : undefined,
            'data-disabled': disabled ? '' : undefined,
          }),
        ]}
      />
    )
  }
})

interface RadioGroupApi {
  readonly value: string | undefined
  /** Asks to choose `value`, announced from `item`, and says whether the menu may close. */
  choose(value: string, event: MouseEvent, item: HTMLElement): boolean
}

export interface MenuRadioContextProps {
  /** The chosen value, for a group you control. Update it from `MenuValueChangeEvent`. */
  value?: string
  /** The value chosen at the start. */
  defaultValue?: string
  children?: RemixNode
}

/**
 * Holds which of its radio items is chosen. It renders no element: put the
 * group's element, with `menu.radioGroup()`, and its items inside it.
 */
function MenuRadioContext(handle: Handle<MenuRadioContextProps, RadioGroupApi>) {
  let cause: Event | undefined
  let state = controllable<string | undefined>({
    value: () => handle.props.value,
    defaultValue: handle.props.defaultValue,
    change: (next) => new MenuValueChangeEvent(next ?? '', cause),
    update: () => void handle.update(),
  })
  let api: RadioGroupApi = {
    get value() {
      return state.value
    },
    choose(value, event, item) {
      if (value === state.value) return true
      cause = event
      return state.set(value, item)
    },
  }
  handle.context.set(api)

  return () => handle.props.children
}

export interface MenuRadioItemOptions {
  /** The value the group takes when this choice is chosen. */
  value: string
  /** Lines its text up with items that show a mark at the start. */
  inset?: boolean
  /** Whether choosing it closes the menu and every menu it's in (defaults to `false`). */
  closeOnClick?: boolean
}

const radioItemBehavior = createMixin<HTMLButtonElement, [options: MenuRadioItemOptions]>((handle) => {
  let chosen = ''
  let group: RadioGroupApi | undefined
  let part: ItemPart = {
    activate: (event, item) => group?.choose(chosen, event, item) ?? false,
    closeOnClick: false,
  }
  keepPart(handle, part)

  return ({ value, inset = false, closeOnClick = false }, hostProps) => {
    let menu = getMenu(handle, 'menu.radioItem()')
    menu.pendingGroup = null
    group = handle.context.get(MenuRadioContext) as RadioGroupApi | undefined
    if (!group) throw new Error('menu.radioItem() must be inside a menu.RadioContext')
    chosen = value
    part.closeOnClick = closeOnClick
    let checked = group.value === value
    let disabled = Boolean(hostProps.disabled)

    return (
      <handle.element
        role="menuitemradio"
        value={value}
        aria-checked={checked ? 'true' : 'false'}
        data-checked={checked ? '' : undefined}
        mix={[
          attrs({
            type: 'button',
            'data-slot': `${menu.family}-radio-item`,
            'data-inset': inset ? '' : undefined,
            'data-disabled': disabled ? '' : undefined,
          }),
        ]}
      />
    )
  }
})

const groupStyles = css({ display: 'flex', flexDirection: 'column' })

interface GroupName {
  join(labelId: string): void
  leave(labelId: string): void
}

const groupNames = new WeakMap<Element, GroupName>()

// The server renders a group before its label, so it names `<id>-label`, which its first part takes if it's a
// label; the browser renames it after the label it holds.
function groupRole(slot: 'group' | 'radio-group', part: string) {
  return createMixin<HTMLElement>((handle) => {
    let id: string | undefined
    let labelledBy: string | undefined
    let rename = (next: string | undefined) => {
      if (next === labelledBy) return
      labelledBy = next
      void handle.update()
    }
    let node: Element | null = null
    let name: GroupName = {
      join: (labelId) => rename(labelId),
      leave: (labelId) => labelId === labelledBy && rename(undefined),
    }

    handle.addEventListener('insert', ({ node: element }) => {
      node = element
      groupNames.set(element, name)
      queueMicrotask(() => {
        if (labelledBy && !element.querySelector(`#${CSS.escape(labelledBy)}`)) rename(undefined)
      })
    })
    handle.addEventListener('remove', () => {
      if (node && groupNames.get(node) === name) groupNames.delete(node)
      node = null
    })

    return (hostProps: { 'aria-label'?: string; 'aria-labelledby'?: string }) => {
      let menu = getMenu(handle, part)
      let named = hostProps['aria-label'] != null || hostProps['aria-labelledby'] != null
      if (!id) {
        id = menu.groupId()
        labelledBy = `${id}-label`
      }
      menu.pendingGroup = id
      return (
        <handle.element
          role="group"
          mix={[attrs({ 'aria-labelledby': named ? undefined : labelledBy, 'data-slot': `${menu.family}-${slot}` })]}
        />
      )
    }
  })
}

const groupBehavior = groupRole('group', 'menu.group()')

const radioGroupBehavior = groupRole('radio-group', 'menu.radioGroup()')

const labelStyles = css({
  ...textXs,
  paddingInline: space(1.5),
  paddingBlock: space(1),
  fontWeight: 500,
  color: 'var(--muted-foreground)',
  overflowWrap: 'break-word',
  '&:where([data-inset])': { paddingInlineStart: space(7) },
  '&:where([data-slot="menubar-label"])': textSm,
})

export interface MenuLabelOptions {
  /** Lines its text up with items that show a mark at the start. */
  inset?: boolean
}

const labelBehavior = createMixin<HTMLElement, [options?: MenuLabelOptions]>((handle) => {
  let expected: string | undefined
  let rendered = false
  let labelId: string | undefined
  let joined: { group: GroupName; id: string } | null = null

  handle.addEventListener('insert', ({ node }) => {
    queueMicrotask(() => {
      let group = node.parentElement?.closest('[role="group"]')
      if (!group || !labelId || group.closest('[role="menu"]') !== node.closest('[role="menu"]')) return
      let name = groupNames.get(group)
      if (!name) return
      joined = { group: name, id: labelId }
      name.join(labelId)
    })
  })
  handle.addEventListener('remove', () => {
    joined?.group.leave(joined.id)
    joined = null
  })

  return (...params: unknown[]) => {
    let [{ inset = false }, hostProps] = readArgs<MenuLabelOptions>(params)
    let menu = getMenu(handle, 'menu.label()')
    if (!rendered) {
      rendered = true
      expected = menu.pendingGroup ? `${menu.pendingGroup}-label` : undefined
    }
    menu.pendingGroup = null
    // The server gives every mixin one id, so a label the group doesn't expect takes its own only in the browser.
    labelId = hostProps.id ?? expected ?? (typeof document === 'undefined' ? undefined : `${handle.id}-label`)
    return (
      <handle.element
        id={labelId}
        mix={[attrs({ 'data-slot': `${menu.family}-label`, 'data-inset': inset ? '' : undefined })]}
      />
    )
  }
})

const separatorStyles = css({
  flexShrink: 0,
  height: 0,
  marginInline: space(-1),
  marginBlock: space(1),
  border: 'none',
  borderBlockStart: '1px solid var(--border)',
})

const separatorBehavior = createMixin<HTMLElement>((handle, type) => {
  let role: Record<string, string> = type === 'hr' ? {} : { role: 'separator', 'aria-orientation': 'horizontal' }
  return () => {
    let menu = getMenu(handle, 'menu.separator()')
    menu.pendingGroup = null
    return <handle.element mix={[attrs({ ...role, 'data-slot': `${menu.family}-separator` })]} />
  }
})

const shortcutStyles = css({
  ...textXs,
  marginInlineStart: 'auto',
  // Keys such as ⌘E keep their order in right-to-left text; the shortcut still sits at the item's end.
  unicodeBidi: 'plaintext',
  letterSpacing: '0.1em',
  color: 'var(--muted-foreground)',
  ':where([role^="menuitem"]:focus) &': { color: 'inherit' },
})

const shortcutBehavior = createMixin<HTMLElement>((handle) => () => {
  let menu = getMenu(handle, 'menu.shortcut()')
  return <handle.element mix={[attrs({ 'data-slot': `${menu.family}-shortcut` })]} />
})

export interface MenuSubTriggerOptions {
  /** Lines its text up with items that show a mark at the start. */
  inset?: boolean
  /** Whether resting the pointer on it opens the submenu (defaults to `true`). */
  openOnHover?: boolean
  /** Milliseconds the pointer rests before the submenu opens (defaults to `100`). */
  delay?: number
  /** Milliseconds before the submenu closes once the pointer has left (defaults to `0`). */
  closeDelay?: number
}

const subTriggerBehavior = createMixin<HTMLButtonElement, [options?: MenuSubTriggerOptions]>((handle) => {
  let disabledOnArrival = false
  let intent: HoverIntent | null = null
  let shown = false
  let closedByHover = false

  return (...params: unknown[]) => {
    let [{ inset = false, openOnHover = true, delay = 100, closeDelay = 0 }, hostProps] =
      readArgs<MenuSubTriggerOptions>(params)
    let sub = getMenu(handle, 'menu.subTrigger()')
    sub.claimSubmenu()
    let menu = sub.parent!
    menu.pendingGroup = null
    let triggerId = hostProps.id ?? sub.triggerId
    if (triggerId !== sub.triggerId) {
      sub.triggerId = triggerId
      handle.queueTask(() => sub.adoptTriggerId(triggerId))
    }
    let disabled = sub.disabled || Boolean(hostProps.disabled)
    // Closed with Arrow Left, Escape or its owner's state, the submenu stays closed while the pointer still
    // rests on this item, as in Base UI, until the pointer leaves it and comes back.
    if (shown && !sub.open && !closedByHover) handle.queueTask(() => intent?.dismiss())
    shown = sub.open
    closedByHover = false

    return (
      <handle.element
        id={triggerId}
        disabled={disabled}
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={sub.open ? 'true' : 'false'}
        aria-controls={sub.contentId}
        data-popup-open={sub.open ? '' : undefined}
        mix={[
          attrs({
            type: 'button',
            'data-slot': `${menu.family}-sub-trigger`,
            'data-inset': inset ? '' : undefined,
            'data-disabled': disabled ? '' : undefined,
          }),
          ref((node, signal) => sub.attachTrigger(node, signal)),
          on('click', (event) => {
            if (event.defaultPrevented || !sub.running) return
            if (event.detail === 0) {
              if (sub.open) sub.focusItem('first')
              else sub.setOpen(true, 'trigger-press', { cause: event, focus: 'first' })
            } else if (!sub.open) {
              sub.setOpen(true, 'trigger-press', { cause: event, focus: 'none' })
            }
          }),
          on(
            'pointerenter',
            (event) => {
              disabledOnArrival = (event.currentTarget as HTMLButtonElement).matches(':disabled')
            },
            true,
          ),
          openOnHover && !disabled
            ? hoverIntent({
                open: sub.open,
                delay,
                closeDelay,
                openOnFocus: false,
                popup: () => sub.content,
                connect: (next, signal) => {
                  intent = next
                  signal.addEventListener('abort', () => {
                    if (intent === next) intent = null
                  })
                },
                onOpenChange: (open, reason, event) => {
                  closedByHover = !open
                  // A disabled fieldset disables the trigger without a prop, so the element itself
                  // decides, when the pointer arrives and again once the delay ends.
                  if (open && (disabledOnArrival || sub.trigger?.matches(':disabled'))) return void handle.update()
                  sub.setOpen(open, open || reason !== 'focus-out' ? 'trigger-hover' : 'focus-out', {
                    cause: event,
                    focus: 'none',
                  })
                },
              })
            : undefined,
        ]}
      />
    )
  }
})

function menuContent(options?: MenuContentOptions): MixInput<HTMLElement> {
  return [contentStyles, contentBehavior(options)]
}

// A disabled item is natively disabled until the menu runs, then the keys reach it and nothing activates it.
const reachableWhenDisabled = disabledControl({ focusableWhenDisabled: true })

function menuItem(options?: MenuItemOptions): MixInput<HTMLElement> {
  return [actionItemStyles, itemBehavior(options), reachableWhenDisabled]
}

function menuCheckboxItem(options?: MenuCheckboxItemOptions): MixInput<HTMLButtonElement> {
  return [markedItemStyles, checkboxItemBehavior(options), reachableWhenDisabled]
}

function menuRadioGroup(): MixInput<HTMLElement> {
  return [groupStyles, radioGroupBehavior()]
}

function menuRadioItem(options: MenuRadioItemOptions): MixInput<HTMLButtonElement> {
  return [markedItemStyles, radioItemBehavior(options), reachableWhenDisabled]
}

function menuGroup(): MixInput<HTMLElement> {
  return [groupStyles, groupBehavior()]
}

function menuLabel(options?: MenuLabelOptions): MixInput<HTMLElement> {
  return [labelStyles, labelBehavior(options)]
}

function menuSeparator(): MixInput<HTMLElement> {
  return [separatorStyles, separatorBehavior()]
}

function menuShortcut(): MixInput<HTMLElement> {
  return [shortcutStyles, shortcutBehavior()]
}

function menuSubTrigger(options?: MenuSubTriggerOptions): MixInput<HTMLButtonElement> {
  return [subTriggerStyles, subTriggerBehavior(options), reachableWhenDisabled]
}

/** Dropdown Menu's roles, and the Contexts they share. */
export const menu = {
  /** Holds whether the menu is open, for its trigger, content and items. Inside another menu's content, with a subTrigger(), it's a submenu. */
  Context: MenuContext,
  /** Holds which of its radio items is chosen. */
  RadioContext: MenuRadioContext,
  /**
   * Makes the element you render the menu's trigger, such as
   * `<button mix={[button({ variant: 'outline' }), menu.trigger()]}>`. On a
   * native button, it opens the menu with popovertarget before the browser
   * runs it too, and defaults to type="button".
   */
  trigger: menuTrigger,
  /**
   * Makes the element you render the menu, `role="menu"`, next to the
   * trigger in the top layer while it's open. It stays in the document while
   * closed, hidden, so the trigger's aria-controls always points at it. Its
   * options place it: `side`, `sideOffset`, `align`, `alignOffset` and the
   * collision settings, and `finalFocus` says where focus goes when it closes.
   */
  content: menuContent,
  /**
   * An action on a `<button>`, or a native link on an `<a href>`:
   * `role="menuitem"`. Run the action from your own `on('click', …)`, or follow
   * the link: a click, Enter or Space activates it, announces
   * `MenuSelectEvent`, closes the menu and every menu it's in, and returns
   * focus to the trigger. Cancel the click or the select event to keep the
   * menu open, such as when the action failed: a link then stays where it is.
   * The keys reach a `disabled` button, and nothing activates it.
   */
  item: menuItem,
  /**
   * An option that turns on and off, on a `<button>`:
   * `role="menuitemcheckbox"` with `aria-checked` and a check mark at its end
   * while it's on. Activating it turns it on or off and keeps the menu open,
   * unless a `MenuCheckedChangeEvent` listener cancels it.
   */
  checkboxItem: menuCheckboxItem,
  /**
   * The element around a radio group's items, inside its menu.RadioContext:
   * `role="group"`, which a menu.label() inside it names.
   */
  radioGroup: menuRadioGroup,
  /**
   * One choice of the menu.RadioContext around it, on a `<button>`:
   * `role="menuitemradio"` with `aria-checked` and a check mark at its end
   * while it's the chosen one. Activating it chooses it and keeps the menu
   * open, unless `closeOnClick` is set. A `MenuValueChangeEvent` listener can
   * cancel the choice.
   */
  radioItem: menuRadioItem,
  /**
   * A heading for a group's items, which the keys skip. It names the
   * menu.group() or menu.radioGroup() it's in, in the server's HTML too when
   * it comes first there, unless the group has a name of its own.
   */
  label: menuLabel,
  /** Groups related items: `role="group"`, which a menu.label() inside it names. */
  group: menuGroup,
  /** A line between groups of items, on an `<hr>` or a `<div role="separator">`, which the keys skip. */
  separator: menuSeparator,
  /** The keys that run an item, shown at its end. It only shows them: the app listens for the keys itself. */
  shortcut: menuShortcut,
  /**
   * The item that opens a submenu, on a `<button>` inside the submenu's
   * menu.Context: `role="menuitem"` with `aria-haspopup="menu"` and a chevron
   * at its end. The pointer resting on it, a click, Enter, Space and the arrow
   * key that points at the submenu open it.
   */
  subTrigger: menuSubTrigger,
}

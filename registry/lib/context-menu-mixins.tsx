// RemixCN Context Menu mixins: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from shadcn/ui (MIT, Copyright (c) 2023 shadcn) and Base UI (MIT, Copyright (c) 2019 Material-UI SAS).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { attrs, createMixin, css, on, ref } from 'remix/component'
import type { MixInput } from 'remix/component'

import type { AnchorPoint } from '#remixcn/lib/anchor-position.ts'
import { getMenu, menu as dropdownMenu } from '#remixcn/ui/dropdown-menu.tsx'
import type { MenuApi, MenuFocus } from '#remixcn/ui/dropdown-menu.tsx'

// A context menu opens at the pointer on a right press inside its trigger
// area, before the button comes up, so letting go over an item runs it, as
// a desktop's context menu does. Shift+right-click opens it on the browser's
// context-menu event instead, which Firefox keeps for its own menu. The keys
// open it at the focused element: the Context Menu key or Shift+F10.
// On touch, a press held for half a second opens it; a press that moves or
// scrolls the page doesn't, and a short tap still follows a link. Everything
// else, from the keys to the submenus, is Dropdown Menu's engine: the area
// takes menu.contextTrigger(), which joins its menu.Context to the
// context-menu family, and the content and items take Dropdown Menu's roles,
// which then name themselves context-menu-….
//
// While it's open, the rest of the page waits, as behind a native context
// menu: a press elsewhere only closes it, and a right click elsewhere in the
// area moves it there. Without JavaScript, the browser shows its own menu,
// and a menu.trigger() button in the area opens the same menu natively.

// How long a touch rests before the menu opens, and how far it may wander.
const longPressDelay = 500
const longPressSlop = 10
// The box a held touch opens the menu beside, so the menu starts next to the finger and not under it.
const fingerSize = 10
// How long after a held touch ends its click may still come.
const clickWait = 350

/** Whether a contextmenu event came from a pointer, not from the Context Menu key or Shift+F10. */
function fromPointer(event: MouseEvent) {
  let type = (event as PointerEvent).pointerType
  return event.button === 2 || type === 'touch' || type === 'pen'
}

/** The middle of the element, where the keys open the menu, as the browser's own context menu does. */
function keyboardAnchor(element: Element): AnchorPoint {
  let rect = element.getBoundingClientRect()
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
}

const contextTriggerBehavior = createMixin<HTMLElement>((handle) => {
  let api: MenuApi
  let area: HTMLElement | null = null
  let press: { x: number; y: number; pointerId: number; timer: number; scroll: AbortController } | null = null
  let watching: AbortController | null = null
  // The browser's context-menu event that follows a right press the menu took.
  let swallowing: AbortController | null = null
  // The click that ends a held touch which opened the menu.
  let swallowingClick: AbortController | null = null
  // A right press both the area and the document hear, as before the area turns inert, opens the menu once.
  let handled = new WeakSet<Event>()

  function openAt(event: Event, anchor: AnchorPoint, focus: MenuFocus) {
    if (api.open) api.reposition(anchor)
    else api.setOpen(true, 'trigger-press', { cause: event, focus, anchor })
  }

  /** Whether the event comes from the menu, which may sit inside the area, as in a table cell. */
  function insideMenu(event: Event) {
    return Boolean(api.content && event.target instanceof Node && api.content.contains(event.target))
  }

  function cancelPress() {
    if (!press) return
    area?.ownerDocument.defaultView?.clearTimeout(press.timer)
    press.scroll.abort()
    press = null
  }

  function insideArea(event: MouseEvent) {
    let rect = area?.getBoundingClientRect()
    return Boolean(
      rect &&
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom,
    )
  }

  /**
   * Cancels the next `type` event, ahead of every other listener and wherever
   * it lands. The next press or key ends the wait for it.
   */
  function swallowNext(view: Window, type: 'click' | 'contextmenu') {
    let controller = new AbortController()
    let options = { capture: true, signal: controller.signal }
    view.addEventListener(
      type,
      (event) => {
        controller.abort()
        event.preventDefault()
        event.stopPropagation()
      },
      options,
    )
    view.addEventListener('pointerdown', () => controller.abort(), options)
    view.addEventListener('keydown', () => controller.abort(), options)
    return controller
  }

  /**
   * Keeps the browser's own menu from the context-menu event that follows a
   * right press the menu took: after the press on macOS and Linux, after the
   * release on Windows, so nothing opens the menu again from it.
   */
  function swallowContextMenu(view: Window) {
    swallowing?.abort()
    swallowing = swallowNext(view, 'contextmenu')
  }

  /**
   * Swallows the click that ends the held touch that opened the menu. It would
   * follow a link under the finger, or run an item of a menu that shifted
   * under it near the window's edge.
   */
  function swallowClick(view: Window, touch: PointerEvent) {
    swallowingClick?.abort()
    let controller = swallowNext(view, 'click')
    swallowingClick = controller
    let ended = (event: PointerEvent) => {
      if (event.pointerId === touch.pointerId) view.setTimeout(() => controller.abort(), clickWait)
    }
    let options = { capture: true, signal: controller.signal }
    view.addEventListener('pointerup', ended, options)
    view.addEventListener('pointercancel', ended, options)
  }

  /** Opens the menu at a right mouse press, or moves it there, and follows the press to an item. */
  function onRightPress(event: PointerEvent) {
    if (handled.has(event)) return
    handled.add(event)
    let view = area?.ownerDocument.defaultView
    if (!view) return
    cancelPress()
    swallowContextMenu(view)
    openAt(event, { x: event.clientX, y: event.clientY }, 'menu')
    api.trackPress(event, () => area)
  }

  /**
   * Whether a right mouse press opens or moves the menu as it starts. Shift
   * leaves it to the context-menu event that follows: Firefox keeps
   * Shift+right-click for its own menu and sends the page none, so the menu
   * stays closed there, and every other browser opens it from that event.
   */
  function isRightPress(event: PointerEvent) {
    return (
      event.pointerType !== 'touch' && event.button === 2 && !event.shiftKey && !event.defaultPrevented && !api.disabled
    )
  }

  // While open, the area is inert, so its presses reach the document: a right press in it moves the menu there.
  function onDocumentPointerDown(event: PointerEvent) {
    if (!isRightPress(event) || insideMenu(event) || !insideArea(event)) return
    onRightPress(event)
  }

  // While open, the area is inert, so right clicks reach the document: one in
  // the area moves the menu, one elsewhere closes it and lets the browser show its own.
  function onDocumentContextMenu(event: MouseEvent) {
    let target = event.target as Node | null
    if (api.content?.contains(target)) {
      event.preventDefault()
      return
    }
    // The Context Menu key or Shift+F10 that opened it sends one after its keydown.
    if (!fromPointer(event)) {
      event.preventDefault()
      return
    }
    if (insideArea(event)) {
      event.preventDefault()
      api.reposition({ x: event.clientX, y: event.clientY })
    } else {
      api.setOpen(false, 'outside-press', { cause: event })
    }
  }

  function watch(open: boolean) {
    if (open && !watching && area) {
      watching = new AbortController()
      let options = { capture: true, signal: watching.signal }
      area.ownerDocument.addEventListener('contextmenu', onDocumentContextMenu, options)
      area.ownerDocument.addEventListener('pointerdown', onDocumentPointerDown, options)
    } else if (!open && watching) {
      watching.abort()
      watching = null
    }
  }

  handle.addEventListener('remove', () => {
    cancelPress()
    watching?.abort()
    watching = null
    swallowing?.abort()
    swallowing = null
    swallowingClick?.abort()
    swallowingClick = null
  })

  return () => {
    api = getMenu(handle, 'menu.contextTrigger()')
    api.join('context-menu')
    let open = api.open
    handle.queueTask(() => watch(open))

    return (
      <handle.element
        data-popup-open={api.open ? '' : undefined}
        data-pressed={api.open ? '' : undefined}
        mix={[
          attrs({ 'data-slot': 'context-menu-trigger' }),
          ref((node, signal) => {
            area = node
            api.attachTrigger(node, signal)
          }),
          on('contextmenu', (event) => {
            // A disabled menu leaves the browser's own menu, and the menu's own events bubble through a menu inside the area.
            // A listener that canceled the right click already, before this one, keeps the menu closed.
            if (api.disabled || event.defaultPrevented || insideMenu(event)) return
            event.preventDefault()
            cancelPress()
            let pointer = fromPointer(event)
            let target = event.target instanceof Element ? event.target : (event.currentTarget as Element)
            openAt(
              event,
              pointer ? { x: event.clientX, y: event.clientY } : keyboardAnchor(target),
              pointer ? 'menu' : 'first',
            )
          }),
          on('keydown', (event) => {
            let menuKey = event.key === 'ContextMenu' || (event.key === 'F10' && event.shiftKey)
            if (!menuKey || event.defaultPrevented || api.disabled || event.ctrlKey || event.metaKey || event.altKey) {
              return
            }
            if (insideMenu(event)) return
            event.preventDefault()
            let target = event.target instanceof Element ? event.target : (event.currentTarget as Element)
            openAt(event, keyboardAnchor(target), 'first')
          }),
          on('pointerdown', (event) => {
            if (isRightPress(event) && !insideMenu(event)) return onRightPress(event)
            let view = area?.ownerDocument.defaultView
            if (event.pointerType !== 'touch' || !event.isPrimary || api.disabled || !view || insideMenu(event)) return
            if (event.defaultPrevented) return
            cancelPress()
            let scroll = new AbortController()
            let start = { x: event.clientX, y: event.clientY }
            press = {
              ...start,
              pointerId: event.pointerId,
              scroll,
              timer: view.setTimeout(() => {
                cancelPress()
                swallowClick(view, event)
                openAt(event, { ...start, width: fingerSize, height: fingerSize }, 'menu')
              }, longPressDelay),
            }
            // Scrolling the page, or anything in it, is no long press.
            view.addEventListener('scroll', cancelPress, { capture: true, passive: true, signal: scroll.signal })
          }),
          on('pointermove', (event) => {
            if (!press || event.pointerType !== 'touch' || event.pointerId !== press.pointerId) return
            if (Math.hypot(event.clientX - press.x, event.clientY - press.y) > longPressSlop) cancelPress()
          }),
          on('pointerup', () => cancelPress()),
          on('pointercancel', () => cancelPress()),
        ]}
      />
    )
  }
})

const contextTriggerStyles = css({
  userSelect: 'none',
  // A held touch opens this menu, not the browser's callout.
  WebkitTouchCallout: 'none',
})

function menuContextTrigger(): MixInput<HTMLElement> {
  return [contextTriggerStyles, contextTriggerBehavior()]
}

/** Dropdown Menu's roles and Contexts, with the context menu's area. */
export const menu = {
  ...dropdownMenu,
  /**
   * Makes the element you render, such as a `<div tabIndex={0}>` or a table
   * row, the area whose right press, held touch, Context Menu key or
   * Shift+F10 opens the menu of the menu.Context around it, at the pointer or
   * the middle of the focused element. It joins that menu to the context-menu family,
   * so the content opens beside the point, and returns focus to where it was.
   */
  contextTrigger: menuContextTrigger,
}

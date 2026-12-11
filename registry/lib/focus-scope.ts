// RemixCN Focus scope: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin, on } from 'remix/component'
import type { MixinFactory } from 'remix/component'

import { containsComposed, getLayerBranch } from '#remixcn/lib/layer.ts'

// Initial and return focus for popups. A native modal <dialog> already moves
// focus inside and keeps it there; this fills the gaps: popups that aren't
// dialogs, an explicit initial focus target, and a trigger that was removed or
// disabled while the popup was open, where the browser would drop focus on
// <body>.

const focusableSelector = [
  'a[href]',
  'area[href]',
  'button',
  'input:not([type="hidden"])',
  'select',
  'textarea',
  'iframe',
  'summary',
  'audio[controls]',
  'video[controls]',
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]',
].join(', ')

function isVisible(element: Element) {
  return typeof element.checkVisibility === 'function'
    ? element.checkVisibility({ visibilityProperty: true })
    : element.getClientRects().length > 0
}

/** Whether the element can take focus now: connected, enabled, visible and not inert. */
export function isFocusable(element: Element | null | undefined): element is HTMLElement {
  return (
    element instanceof HTMLElement &&
    element.isConnected &&
    element.matches(focusableSelector) &&
    !element.matches(':disabled') &&
    !element.closest('[inert]') &&
    isVisible(element)
  )
}

/** Whether `element` is a radio button of a named group, which Tab treats as one stop. */
function isGroupedRadio(element: Element | null): element is HTMLInputElement {
  return element instanceof HTMLInputElement && element.type === 'radio' && element.name !== ''
}

/** Whether Tab treats `a` and `b` as one stop: the same element, or two radios of one group. */
function isSameStop(a: Element | null, b: Element | null = null) {
  if (a === b) return true
  if (!isGroupedRadio(a) || !isGroupedRadio(b)) return false
  return a.name === b.name && a.form === b.form
}

/**
 * The elements inside `root` that Tab reaches, in document order. A named
 * radio group with a checked radio is one stop, the checked radio, as in the
 * browser. Without a checked radio, Tab enters the group at its first radio
 * and Shift+Tab at its last, so all of them stay.
 */
export function getTabbableElements(root: ParentNode): HTMLElement[] {
  let candidates = [...root.querySelectorAll(focusableSelector)].filter(
    (element): element is HTMLElement => isFocusable(element) && element.tabIndex >= 0,
  )
  return candidates.filter(
    (element) =>
      !isGroupedRadio(element) ||
      element.checked ||
      !candidates.some(
        (other) => other !== element && isSameStop(other, element) && (other as HTMLInputElement).checked,
      ),
  )
}

const scrolls = (element: Element) => {
  let { overflowY } = getComputedStyle(element)
  return (overflowY === 'auto' || overflowY === 'scroll') && element.scrollHeight > element.clientHeight
}

function revealRing(event: FocusEvent & { currentTarget: HTMLElement }) {
  let container = event.currentTarget
  let target = event.target
  if (!(target instanceof Element) || target === container) return
  if (!target.matches(':focus-visible') || !scrolls(container)) return
  for (let parent = target.parentElement; parent && parent !== container; parent = parent.parentElement) {
    if (scrolls(parent)) return
  }
  let style = getComputedStyle(target)
  let ring =
    style.outlineStyle === 'none' ? 0 : parseFloat(style.outlineWidth) + Math.max(parseFloat(style.outlineOffset), 0)
  let box = target.getBoundingClientRect()
  let top = container.getBoundingClientRect().top + container.clientTop
  let start = box.top - ring - top
  let end = box.bottom + ring - (top + container.clientHeight)
  let shift = start < 0 ? start : end > 0 ? Math.min(end, start) : 0
  if (shift !== 0) container.scrollTop += shift
}

/**
 * For the `mix` of a scrolling container, such as a sidebar's content:
 * when a control in it takes keyboard focus, it scrolls so the control shows
 * whole, with its focus ring. The browser brings in only the control's own
 * box, which cuts off the ring at the container's edge, and Firefox leaves a
 * control it shows in part where it is. It runs before the browser's own
 * scroll, which then finds the control in view. A scrolling part inside the
 * container keeps its own, and pointer focus moves nothing.
 */
export function revealFocusRing() {
  return on<HTMLElement, 'focusin'>('focusin', revealRing)
}

type FocusTarget = HTMLElement | null | (() => HTMLElement | null)

export interface FocusScopeOptions {
  /** What to focus on open, or `false` to leave focus alone. By default: focus that is already inside stays, else the first `[autofocus]` or tabbable element, else the container. */
  initialFocus?: FocusTarget | false
  /** What to focus on close, or `false` to leave focus alone (defaults to the element focused when the scope started). */
  returnFocus?: FocusTarget | false
  /** What to focus on close when the return target was removed, disabled or hidden. By default, the first tabbable element in its closest remaining ancestor, up to `<body>`. */
  fallbackFocus?: () => HTMLElement | null
  /**
   * Whether Tab on the last tabbable element and Shift+Tab on the first wrap
   * around inside the container (defaults to `false`). A native modal dialog
   * makes the page inert but lets Tab move on to the browser's toolbar, and
   * Firefox doesn't bring it back; this keeps focus in the dialog, as the
   * APG dialog pattern asks.
   */
  trapFocus?: boolean
}

function resolve(target: FocusTarget | undefined): HTMLElement | null {
  return typeof target === 'function' ? target() : (target ?? null)
}

function getFocused(document: Document) {
  let active = document.activeElement
  return active instanceof HTMLElement && active !== document.body ? active : null
}

/** The element that has focus, inside the shadow trees it's in, or `null` while the document's body has it. */
export function getDeepActiveElement(document: Document): Element | null {
  let active = document.activeElement
  while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement
  return active === document.body ? null : active
}

/**
 * Scrolls each scrolling box from `target` up to `container` just enough to
 * show it at its nearest edge, and never the page or a frame around it.
 */
function scrollToNearest(target: Element, container: Element) {
  let box = target.getBoundingClientRect()
  for (let parent = target.parentElement; parent; parent = parent.parentElement) {
    let style = getComputedStyle(parent)
    if (/auto|scroll/.test(style.overflowY + style.overflowX)) {
      let frame = parent.getBoundingClientRect()
      let top = frame.top + parent.clientTop
      let left = frame.left + parent.clientLeft
      let down = box.bottom - (top + parent.clientHeight)
      let up = box.top - top
      let right = box.right - (left + parent.clientWidth)
      let leftShift = box.left - left
      let y = up < 0 ? up : down > 0 ? Math.min(down, up) : 0
      let x = leftShift < 0 ? leftShift : right > 0 ? Math.min(right, leftShift) : 0
      if (y !== 0 || x !== 0) {
        parent.scrollBy({ top: y, left: x, behavior: 'instant' })
        box = target.getBoundingClientRect()
      }
    }
    if (parent === container) break
  }
}

/**
 * Focuses `target` without the browser's own scroll, then shows it at the
 * nearest edge of the boxes that scroll inside `container`. Firefox replays a
 * stale scroll after the focus scroll of a redirected Tab and leaves the
 * target out of view, as Remix UI found (remix-run/remix#12462).
 */
function focusInView(target: HTMLElement, container: Element) {
  target.focus({ preventScroll: true })
  if (container.contains(target)) scrollToNearest(target, container)
}

/** A running scope that may take focus back, newest last, per document. */
interface Recovery {
  readonly trapping: boolean
}

const recoveries = new WeakMap<Document, Recovery[]>()

/** A running focus scope: call it to end it, or update the options that matter while it runs. */
export interface FocusScope {
  /** Ends the scope and returns focus. Safe to call twice. */
  (): void
  /**
   * Replaces `trapFocus`, `returnFocus` and `fallbackFocus` while the scope
   * runs, such as when a dialog becomes modal. Focus stays where it is.
   */
  update(options: FocusScopeOptions): void
}

/**
 * Moves focus into `container` on the first animation frame on which a popup
 * that just opened is visible, and returns the scope: a function that ends it.
 * Ending it returns focus, unless the user already moved focus somewhere
 * outside the container.
 */
export function createFocusScope(container: HTMLElement, options: FocusScopeOptions = {}): FocusScope {
  let document = container.ownerDocument
  let view = document.defaultView!
  let focused = getFocused(document)
  let returnTarget = (options.returnFocus === false ? null : resolve(options.returnFocus)) ?? focused
  if (returnTarget && container.contains(returnTarget)) returnTarget = null
  // From the closest wrapper up to <body>, which stays when every wrapper is gone.
  let ancestors: Element[] = []
  for (let parent = returnTarget?.parentElement; parent; parent = parent.parentElement) {
    ancestors.push(parent)
    if (parent === document.body) break
  }
  let addedTabIndex = false
  let released = false
  let current = options

  // At the last stop, Tab wraps to the first one, and Shift+Tab the other way.
  // A radio group is one stop, wherever in it focus is.
  function wrapTab(event: KeyboardEvent) {
    if (!current.trapFocus) return
    if (event.key !== 'Tab' || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
    let tabbable = getTabbableElements(container)
    let edge = event.shiftKey ? tabbable[0] : tabbable.at(-1)
    let active = document.activeElement
    if (tabbable.length > 0 && !isSameStop(active, edge) && active !== container) return
    event.preventDefault()
    let target = (event.shiftKey ? tabbable.at(-1) : tabbable[0]) ?? container
    if (target === container && !container.hasAttribute('tabindex')) {
      container.tabIndex = -1
      addedTabIndex = true
    }
    focusInView(target, container)
  }
  container.addEventListener('keydown', wrapTab)

  // The first frame can come late, such as in a page the browser throttles.
  // A key or a pointer press inside before it means the user moved focus
  // already, so the initial focus leaves it there. A key the user still holds
  // from opening the popup only repeats, so it doesn't count.
  let interacted = false
  function noteInteraction(event: Event) {
    if (!(event instanceof KeyboardEvent && event.repeat)) interacted = true
  }
  function stopNoting() {
    container.removeEventListener('keydown', noteInteraction, true)
    container.removeEventListener('pointerdown', noteInteraction, true)
  }
  container.addEventListener('keydown', noteInteraction, true)
  container.addEventListener('pointerdown', noteInteraction, true)

  // The popup may still be hidden on that frame, such as a menu whose
  // positioner hides it while its trigger is out of view, before the browser
  // scrolls a just-focused trigger into view. Initial focus then waits for a
  // change that can show it: an attribute of the popup or a box around it,
  // such as the positioner's data-anchor-hidden and visibility, or a popover
  // or details that toggles. It looks again on the next frame after such a
  // change, and stays put once focus moved away from where it was meanwhile.
  let deferred = false
  let watcher: MutationObserver | null = null
  function schedule() {
    if (frame || released) return
    frame = view.requestAnimationFrame(() => {
      frame = 0
      moveIn()
    })
  }
  function watchVisibility() {
    watcher = new view.MutationObserver(schedule)
    for (let element: Element | null = container; element; element = element.parentElement) {
      watcher.observe(element, { attributes: true })
    }
    document.addEventListener('toggle', schedule, true)
  }
  function stopWaiting() {
    stopNoting()
    watcher?.disconnect()
    watcher = null
    document.removeEventListener('toggle', schedule, true)
  }

  function moveIn() {
    if (options.initialFocus === false || interacted) return stopWaiting()
    if (deferred && getFocused(document) !== focused) return stopWaiting()
    if (!isVisible(container)) {
      if (!deferred) watchVisibility()
      deferred = true
      return
    }
    stopWaiting()
    let explicit = resolve(options.initialFocus)
    let active = getFocused(document)
    if (!explicit && active && container.contains(active)) return

    let target =
      explicit ??
      [...container.querySelectorAll('[autofocus]')].find(isFocusable) ??
      getTabbableElements(container)[0] ??
      container
    if (target === container && !container.hasAttribute('tabindex')) {
      container.tabIndex = -1
      addedTabIndex = true
    }
    target.focus()
  }
  let frame = 0
  schedule()

  // While it traps focus, a scope takes focus back from <body> when an update
  // of the page drops it there, as Remix UI's modal scopes do: a Remix frame
  // reload that replaced the focused control, or a navigation whose focus
  // reset moved it. A render that hides, disables or makes inert the focused
  // control inside, such as with a new style or class, counts too: Chromium
  // and Firefox keep focus on it until their next frame, then drop it on
  // <body> without a change to watch, so the scope moves it before then. It
  // takes the last control focused inside that can still take focus, else
  // its first tabbable element, else the container. It
  // leaves focus anywhere else alone, a scope whose focus the caller kept out
  // with `initialFocus: false` and that nothing focused inside since, and
  // focus the user moved outside, such as to a toast. Only the newest
  // trapping scope acts, so a nested modal keeps it.
  let focusHistory: HTMLElement[] = []
  let leftScope = false
  let recovery: Recovery = {
    get trapping() {
      return !released && current.trapFocus === true
    },
  }
  let scopes = recoveries.get(document) ?? []
  recoveries.set(document, [...scopes, recovery])

  function inScope(element: Element) {
    return getLayerBranch(container).some((layer) => containsComposed(layer, element))
  }

  function lostFocus(element: Element) {
    return !isVisible(element) || element.matches(':disabled') || element.closest('[inert]') !== null
  }

  function noteFocus() {
    let active = getDeepActiveElement(document)
    if (!(active instanceof HTMLElement)) return
    if (!inScope(active)) {
      leftScope = true
      return
    }
    leftScope = false
    focusHistory = [...focusHistory.filter((element) => element !== active && element.isConnected), active]
  }
  document.addEventListener('focusin', noteFocus, true)
  noteFocus()

  function recover(always: boolean) {
    if (!recovery.trapping || leftScope || focusHistory.length === 0) return
    if (recoveries.get(document)?.findLast((scope) => scope.trapping) !== recovery) return
    // A popup that hides or turns inert, such as while it closes, takes no focus back.
    if (lostFocus(container)) return
    let active = getDeepActiveElement(document)
    if (active && !(inScope(active) && lostFocus(active))) return
    let usable = focusHistory.filter((element) => isFocusable(element) && inScope(element))
    // A click on text inside leaves focus on <body> too, with the last control still there: only a change that
    // took that control away, or a navigation, moves focus back.
    if (!always && usable.at(-1) === focusHistory.at(-1)) return
    let target = usable.at(-1) ?? getTabbableElements(container)[0] ?? container
    if (target === container && !container.hasAttribute('tabindex')) {
      container.tabIndex = -1
      addedTabIndex = true
    }
    focusInView(target, container)
  }
  // Only a trapping scope watches the page, so a menu or a popover adds no work to every change.
  let pageWatcher = new view.MutationObserver(() => recover(false))
  let navigation = (view as Window & { navigation?: EventTarget }).navigation
  let afterNavigation = () => recover(true)
  let watching = false
  function watchPage() {
    if (recovery.trapping === watching) return
    watching = recovery.trapping
    if (watching) {
      pageWatcher.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'disabled', 'hidden', 'inert', 'style'],
      })
      navigation?.addEventListener('navigatesuccess', afterNavigation)
    } else {
      pageWatcher.disconnect()
      navigation?.removeEventListener('navigatesuccess', afterNavigation)
    }
  }
  watchPage()

  function stopRecovering() {
    document.removeEventListener('focusin', noteFocus, true)
    watchPage()
    let remaining = (recoveries.get(document) ?? []).filter((scope) => scope !== recovery)
    if (remaining.length > 0) recoveries.set(document, remaining)
    else recoveries.delete(document)
  }

  function getReturnTarget() {
    let target = current.returnFocus === undefined ? returnTarget : resolve(current.returnFocus || null)
    if (isFocusable(target)) return target

    let fallback = current.fallbackFocus?.()
    if (isFocusable(fallback)) return fallback

    let ancestor = ancestors.find((element) => element.isConnected)
    return ancestor ? getTabbableElements(ancestor).find((element) => !container.contains(element)) : undefined
  }

  function release() {
    if (released) return
    released = true
    view.cancelAnimationFrame(frame)
    stopWaiting()
    stopRecovering()
    container.removeEventListener('keydown', wrapTab)
    if (addedTabIndex) container.removeAttribute('tabindex')
    if (current.returnFocus === false) return

    // Wait for the popup to close, so a closing modal dialog no longer blocks the target.
    // Returning focus never scrolls, as in Base UI: a tap that closes the popup
    // lifts before its click, which would land elsewhere on a scrolled page.
    queueMicrotask(() => {
      // Focus the user moved elsewhere stays there, as in Remix UI and Base UI. Focus that is still in the
      // popup or a popup it opened, also in a shadow tree or a portal elsewhere, or that fell to the page
      // because the focused control went away or hid, comes back.
      let active = getDeepActiveElement(document)
      if (active && !getLayerBranch(container).some((element) => containsComposed(element, active))) return
      getReturnTarget()?.focus({ preventScroll: true })
    })
  }

  return Object.assign(release, {
    update(next: FocusScopeOptions) {
      current = {
        ...current,
        trapFocus: next.trapFocus,
        returnFocus: next.returnFocus,
        fallbackFocus: next.fallbackFocus,
      }
      watchPage()
    },
  })
}

export interface FocusScopeMixinOptions extends FocusScopeOptions {
  /** Whether the popup is open (defaults to `true`). Set it to the popup's open state. */
  open?: boolean
}

/**
 * Runs a focus scope on the host while `open` isn't false. It remembers the
 * focused element when the popup starts to open, before the browser or a
 * native dialog moves focus, and returns focus when the popup closes or
 * unmounts. Changing `trapFocus`, `returnFocus` or `fallbackFocus` while it's
 * open updates the running scope.
 */
export const focusScope: MixinFactory<HTMLElement, [options?: FocusScopeMixinOptions]> = createMixin<
  HTMLElement,
  [options?: FocusScopeMixinOptions]
>(
  (handle) => {
    let host: HTMLElement | null = null
    let options: FocusScopeMixinOptions = {}
    let opener: HTMLElement | null = null
    let release: FocusScope | null = null

    function sync() {
      let active = host !== null && options.open !== false
      // The opener stays the return target while the options change, such as the trap.
      let scopeOptions = { ...options, returnFocus: options.returnFocus ?? opener }
      if (active && !release) {
        release = createFocusScope(host!, scopeOptions)
      } else if (active && release) {
        release.update(scopeOptions)
      } else if (!active && release) {
        release()
        release = null
      }
    }

    handle.addEventListener('insert', (event) => {
      host = event.node
      sync()
    })

    handle.addEventListener('remove', () => {
      host = null
      sync()
    })

    return (nextOptions = {}) => {
      // Renders run before the commit that opens the popup, so focus is still on the opener.
      if (nextOptions.open !== false && (!release || options.open === false)) opener = getFocused(document)
      options = nextOptions
      if (host) handle.queueTask(sync)
      return handle.element
    }
  },
  { ssr: false },
)

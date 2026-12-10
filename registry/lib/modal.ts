// RemixCN Modal inertness and scroll lock: https://remixcn.com/
// Copyright (c) 2026 Jan Hesters. MIT License.
// Adapted from Base UI (MIT, Copyright (c) 2019 Material-UI SAS) and Remix (MIT, Copyright (c) 2025 Shopify Inc.).
// License texts: https://github.com/janhesters/remixcn/blob/main/THIRD_PARTY_NOTICES.md
import { createMixin } from 'remix/component'
import type { MixinFactory } from 'remix/component'

// Modal behavior for popups that aren't native modal dialogs, such as a modal
// menu or a sheet: page scrolling stops and everything outside the popup
// becomes inert. A <dialog> opened with showModal() is inert-modal already, so
// it only needs the scroll lock. Both helpers track every open modal, and the
// last release restores exactly the earlier state.

interface ScrollLock {
  count: number
  restore: () => void
}

const scrollLocks = new WeakMap<Document, ScrollLock>()

/** Whether a wheel over a modal <dialog> lands on its backdrop, outside the dialog's own box. */
function overBackdrop(event: WheelEvent) {
  let target = event.target
  if (!(target instanceof HTMLDialogElement) || !target.matches(':modal')) return false
  let box = target.getBoundingClientRect()
  return (
    event.clientX < box.left || event.clientX >= box.right || event.clientY < box.top || event.clientY >= box.bottom
  )
}

/**
 * Whether a wheel inside a modal <dialog> finds nothing between its target and
 * the dialog that can still scroll its way, along either axis it moves on, so
 * it would pass on past the dialog.
 */
function strandedInDialog(event: WheelEvent) {
  let path = event.composedPath()
  let dialog = path.find(
    (node): node is HTMLDialogElement => node instanceof HTMLDialogElement && node.matches(':modal'),
  )
  if (!dialog) return false
  if (event.deltaX === 0 && event.deltaY === 0) return false
  for (let node of path) {
    if (!(node instanceof Element)) continue
    if (canScroll(node, event.deltaX, false) || canScroll(node, event.deltaY, true)) return false
    if (node === dialog) return true
  }
  return false
}

/** Whether an element scrolls along one axis and has any room left in the delta's direction. */
function canScroll(element: Element, delta: number, vertical: boolean) {
  if (delta === 0) return false
  let style = getComputedStyle(element)
  if (!/auto|scroll/.test(vertical ? style.overflowY : style.overflowX)) return false
  let range = vertical ? element.scrollHeight - element.clientHeight : element.scrollWidth - element.clientWidth
  let position = vertical ? element.scrollTop : element.scrollLeft
  // In right-to-left text, scrollLeft runs from -range to 0.
  if (!vertical && style.direction === 'rtl') position += range
  return delta > 0 ? position < range - 0.5 : position > 0.5
}

/** Whether the document takes constructed stylesheets, which no attribute a frame update replaces can remove. */
function adoptsSheets(document: Document, view: Window & typeof globalThis) {
  return 'adoptedStyleSheets' in document && typeof view.CSSStyleSheet?.prototype.replaceSync === 'function'
}

/**
 * Locks the root with a constructed stylesheet: an important rule in the rmx
 * layer beats the root's own normal inline styles and the app's rules, and no
 * update of <html>'s attributes, such as a Remix frame reload, removes it.
 * The root's important inline declarations get an inline guard. Removing the
 * sheet restores every earlier style.
 */
function lockWithSheet(document: Document, view: Window & typeof globalThis, gutter: boolean) {
  let sheet = new view.CSSStyleSheet()
  sheet.replaceSync(
    `@layer rmx { :root { overflow: hidden !important; overscroll-behavior: contain !important;${
      gutter ? ' scrollbar-gutter: stable !important;' : ''
    } } }`,
  )
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet]
  let unguard = guardInlineImportant(document.documentElement, view)
  return () => {
    unguard()
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter((current) => current !== sheet)
  }
}

const guardedStyles = [
  ['overflow-x', 'hidden'],
  ['overflow-y', 'hidden'],
  ['overscroll-behavior-x', 'contain'],
  ['overscroll-behavior-y', 'contain'],
] as const

/**
 * Holds the lock over the root's own important inline declarations, which
 * beat every stylesheet: each one, also one an update of <html>'s style
 * attribute writes while the lock holds, gives way to an important lock of
 * its own. The lock's declaration reads `var(--remixcn-scroll-lock, hidden)`,
 * so a page's own `hidden !important` never passes for it. Releasing writes
 * back the author's latest declaration with its priority, where the lock's
 * still stands.
 */
function guardInlineImportant(root: HTMLElement, view: Window & typeof globalThis) {
  let authors = new Map<string, string>()
  let locks = new Map<string, string>()
  let guard = () => {
    for (let [property, value] of guardedStyles) {
      let current = root.style.getPropertyValue(property)
      let important = root.style.getPropertyPriority(property) === 'important'
      if (important && locks.get(property) === current) continue
      authors.delete(property)
      locks.delete(property)
      if (!important) continue
      authors.set(property, current)
      root.style.setProperty(property, `var(--remixcn-scroll-lock, ${value})`, 'important')
      locks.set(property, root.style.getPropertyValue(property))
    }
  }
  guard()
  let observer = new view.MutationObserver(() => {
    guard()
    observer.takeRecords()
  })
  observer.observe(root, { attributes: true, attributeFilter: ['style'] })
  return () => {
    observer.disconnect()
    guard()
    for (let [property, author] of authors) root.style.setProperty(property, author, 'important')
  }
}

/** Locks the root with inline styles, where the browser takes no constructed stylesheet, and restores them. */
function lockInline(root: HTMLElement, gutter: boolean) {
  let saved = ['overflow-x', 'overflow-y', 'scrollbar-gutter', 'overscroll-behavior-x', 'overscroll-behavior-y'].map(
    (property) => [property, root.style.getPropertyValue(property), root.style.getPropertyPriority(property)] as const,
  )
  if (gutter) root.style.setProperty('scrollbar-gutter', 'stable')
  root.style.setProperty('overflow-x', 'hidden')
  root.style.setProperty('overflow-y', 'hidden')
  root.style.setProperty('overscroll-behavior-x', 'contain')
  root.style.setProperty('overscroll-behavior-y', 'contain')
  return () => {
    for (let [property, value, priority] of saved) {
      if (value) root.style.setProperty(property, value, priority)
      else root.style.removeProperty(property)
    }
  }
}

/**
 * Stops the document from scrolling until every returned unlock function has
 * run. The lock holds while a Remix frame update replaces <html>'s
 * attributes, and the last unlock restores the earlier styles and scroll
 * position. In a frame, such as a gallery's preview, it also keeps scrolling
 * from passing on to the page around the frame, as it would once the locked
 * document can't take it: it cancels a wheel over a modal dialog's backdrop,
 * and, in a frame, a wheel inside a modal dialog that no scrolling part
 * between its target and the dialog can take the wheel's way. A wheel that
 * such a part can take stays the browser's, and so does one with Ctrl held,
 * which zooms, over the backdrop too.
 */
export function lockScroll(document: Document = globalThis.document): () => void {
  let view = document.defaultView as (Window & typeof globalThis) | null
  if (!view) return () => {}

  let lock = scrollLocks.get(document)
  if (!lock) {
    let root = document.documentElement
    let { scrollX, scrollY } = view
    // Keep the space of a classic scrollbar, so the page doesn't shift sideways.
    let gutter = view.innerWidth - root.clientWidth > 0 && view.getComputedStyle(root).scrollbarGutter === 'auto'
    let unlockRoot = adoptsSheets(document, view) ? lockWithSheet(document, view, gutter) : lockInline(root, gutter)

    // Firefox passes a wheel over a backdrop, or one inside a modal dialog that nothing there can scroll, on to the
    // page around the frame whatever the root's overscroll-behavior says.
    let framed = view.parent !== view
    let onWheel = (event: WheelEvent) => {
      if (!event.cancelable || event.ctrlKey) return
      if (overBackdrop(event) || (framed && strandedInDialog(event))) event.preventDefault()
    }
    document.addEventListener('wheel', onWheel, { capture: true, passive: false })

    let locked = view
    lock = {
      count: 0,
      restore() {
        document.removeEventListener('wheel', onWheel, { capture: true })
        unlockRoot()
        locked.scrollTo(scrollX, scrollY)
      },
    }
    scrollLocks.set(document, lock)
  }

  let current = lock
  current.count++
  let unlocked = false

  return () => {
    if (unlocked) return
    unlocked = true
    if (--current.count > 0) return
    scrollLocks.delete(document)
    current.restore()
  }
}

interface InertScope {
  keep: Set<Element>
}

interface InertState {
  /** Open scopes, oldest first. Only the newest one applies. */
  scopes: InertScope[]
  /** The elements this helper made inert, with whether they were inert before. */
  marked: Map<Element, boolean>
  /** The elements whose children the newest scope decides about: <body> and the kept elements' ancestors. */
  parents: Set<Element>
  observer: MutationObserver
}

const inertStates = new WeakMap<Document, InertState>()
const skippedTags = new Set(['SCRIPT', 'STYLE', 'TEMPLATE', 'LINK', 'META', 'NOSCRIPT'])

/** Applies the newest scope: everything beside the kept elements and their ancestors becomes inert. */
function reconcile(state: InertState, document: Document) {
  let keep = state.scopes.at(-1)?.keep ?? new Set<Element>()
  // A kept element inside another one is covered by it, so walk only from the outermost.
  let outermost = [...keep].filter(
    (element) => ![...keep].some((other) => other !== element && other.contains(element)),
  )
  let parents = new Set<Element>()
  for (let element of outermost) {
    for (let parent = element.parentElement; parent; parent = parent.parentElement) parents.add(parent)
  }

  let wanted = new Set<Element>()
  if (keep.size > 0) {
    for (let parent of parents) {
      if (parent !== document.body && !document.body.contains(parent)) continue
      for (let child of parent.children) {
        if (!keep.has(child) && !parents.has(child) && !skippedTags.has(child.tagName)) wanted.add(child)
      }
    }
  }

  for (let [element, wasInert] of state.marked) {
    if (wanted.has(element)) continue
    state.marked.delete(element)
    if (!wasInert) element.removeAttribute('inert')
  }
  for (let element of wanted) {
    if (state.marked.has(element)) {
      // An update that rendered it again without inert, such as a Remix frame reload, wants it interactive once
      // the modal closes: shield it again, and leave it interactive then.
      if (element.hasAttribute('inert')) continue
      state.marked.set(element, false)
    } else {
      state.marked.set(element, element.hasAttribute('inert'))
    }
    if (!element.hasAttribute('inert')) element.setAttribute('inert', '')
  }
  state.parents = parents
  // Its own writes need no other pass.
  state.observer.takeRecords()
}

/** Whether a change can alter what the newest scope shields: children of a decided parent, or a shielded element's inert. */
function concerns(state: InertState, record: MutationRecord) {
  let target = record.target as Element
  return record.type === 'childList' ? state.parents.has(target) : state.marked.has(target)
}

/**
 * Makes everything in the document outside `keep` inert: the siblings of each
 * kept element and of its ancestors, also when content is added later or an
 * update, such as a Remix frame reload, renders a shielded element again
 * without its inert attribute. Only the newest call applies, so a modal
 * opened from another modal, even in a sibling portal, stays interactive;
 * closing it applies the one below again.
 * Returns a function that undoes it; elements that were inert before stay inert.
 */
export function inertOthers(keep: Iterable<Element>): () => void {
  let kept = new Set(keep)
  let first = kept.values().next().value
  if (!first) return () => {}

  let document = first.ownerDocument
  let state = inertStates.get(document)
  if (!state) {
    let created: InertState = {
      scopes: [],
      marked: new Map(),
      parents: new Set(),
      observer: new MutationObserver((records) => {
        if (records.some((record) => concerns(created, record))) reconcile(created, document)
      }),
    }
    created.observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['inert'],
    })
    inertStates.set(document, created)
    state = created
  }

  let current = state
  let scope: InertScope = { keep: kept }
  current.scopes.push(scope)
  reconcile(current, document)

  return () => {
    let index = current.scopes.indexOf(scope)
    if (index === -1) return
    current.scopes.splice(index, 1)
    reconcile(current, document)
    if (current.scopes.length === 0) {
      current.observer.disconnect()
      inertStates.delete(document)
    }
  }
}

export interface ModalOptions {
  /** Whether the popup is open (defaults to `true`). Set it to the popup's open state. */
  open?: boolean
  /** Whether page scrolling stops while open (defaults to `true`). */
  lockScroll?: boolean
  /** More elements that stay interactive, such as the trigger or a toast region. */
  keep?: () => Iterable<Element | null>
}

/**
 * Makes the host modal while `open` isn't false: page scrolling stops and,
 * unless the host is a native <dialog>, everything outside it becomes inert.
 * Closing or unmounting the popup restores the earlier state.
 */
export const modal: MixinFactory<HTMLElement, [options?: ModalOptions]> = createMixin<
  HTMLElement,
  [options?: ModalOptions]
>(
  (handle) => {
    let host: HTMLElement | null = null
    let options: ModalOptions = {}
    let releases: Array<() => void> | null = null

    function sync() {
      let active = host !== null && options.open !== false
      if (active && !releases) {
        releases = []
        if (options.lockScroll !== false) releases.push(lockScroll(host!.ownerDocument))
        if (!(host instanceof HTMLDialogElement)) {
          let extra = [...(options.keep?.() ?? [])].filter((element): element is Element => element !== null)
          releases.push(inertOthers([host!, ...extra]))
        }
      } else if (!active && releases) {
        for (let release of releases) release()
        releases = null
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
      options = nextOptions
      if (host) handle.queueTask(sync)
      return handle.element
    }
  },
  { ssr: false },
)

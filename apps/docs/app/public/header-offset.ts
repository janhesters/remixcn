// Keeps keyboard focus and the targets of skip and anchor links clear of the
// sticky docs header (#1121). On a narrow window with large text, the header
// wraps onto several rows, taller than the stylesheet's scroll padding, so:
//
// - The root's scroll padding takes the header's rendered height, from a
//   stylesheet the document adopts, not from <html>'s style, since Remix's
//   runtime drops the attributes the server never rendered there when it opens
//   a page in place. docs.css adds its gap below the header and keeps its own
//   padding as the fallback until this runs, or on a page without the header.
// - A control that takes focus from the keyboard or a script is brought into
//   view below the header when the header would cover its focus ring, before
//   the browser's own scroll. Chromium and Firefox center a control they scroll
//   to in the whole window, and Firefox leaves one that shows only under the
//   header where it is. A press of the pointer moves nothing, so the page stays
//   still under it.
// - A control in a box that keeps its place against the window, such as the
//   sticky outline that scrolls inside itself below the header, is left to the
//   browser's own focus scroll. Bringing it into view from here would scroll
//   the window too in WebKit, which moves the article under a keyboard user
//   who only tabs through the outline.

const headerSelector = '[data-docs-header]'

/** Where the page itself scrolls a control: the content and the footer, outside any popup. */
const pageSelector = '[data-docs-body]'
const popupSelector = 'dialog, [popover]'

/** The custom property docs.css reads for the header's height. */
export const headerSizeProperty = '--docs-header-block-size'

/** The rule that gives the header's height in CSS pixels, or no rule without a header. */
export function headerSizeRule(height: number | null): string {
  return height === null ? '' : `:root { ${headerSizeProperty}: ${Math.ceil(height)}px; }`
}

export interface Span {
  top: number
  bottom: number
}

/**
 * How to bring a focus ring into the room between the header and the window's bottom edge: nothing when it
 * shows whole there, centered when it fits, or from its start when it's taller than the room.
 */
export function focusAlignment(ring: Span, room: Span): 'center' | 'start' | null {
  if (ring.top >= room.top && ring.bottom <= room.bottom) return null
  return ring.bottom - ring.top <= room.bottom - room.top ? 'center' : 'start'
}

/** The box an element's outline covers, which reaches past its border by the outline's offset and width. */
function ringSpan(element: Element): Span {
  let box = element.getBoundingClientRect()
  let style = getComputedStyle(element)
  let reach = Math.max(0, (parseFloat(style.outlineOffset) || 0) + (parseFloat(style.outlineWidth) || 0))
  return { top: box.top - reach, bottom: box.bottom + reach }
}

/** Whether an element sits in a sticky or fixed box inside `within`, which the window's scroll doesn't move. */
function keepsItsPlace(element: Element, within: Element): boolean {
  for (let box = element.parentElement; box && box !== within; box = box.parentElement) {
    let { position } = getComputedStyle(box)
    if (position === 'sticky' || position === 'fixed') return true
  }
  return false
}

/** Keeps the scroll padding on the header's height, and keyboard focus below the header, while the page shows. */
export function keepClearOfHeader(document: Document) {
  let sheet = new CSSStyleSheet()
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet]
  let observed: Element | null = null
  let written: string | null = null

  let update = () => {
    let header = document.querySelector(headerSelector)
    if (header !== observed) {
      if (observed) observer.unobserve(observed)
      if (header) observer.observe(header)
      observed = header
    }
    let rule = headerSizeRule(header ? header.getBoundingClientRect().height : null)
    if (rule !== written) {
      sheet.replaceSync(rule)
      written = rule
    }
    return header
  }

  let observer = new ResizeObserver(update)
  observer.observe(document.documentElement)
  update()

  let pointer = false
  document.addEventListener('pointerdown', () => (pointer = true), { capture: true, passive: true })
  document.addEventListener('keydown', () => (pointer = false), { capture: true, passive: true })

  document.addEventListener(
    'focusin',
    (event) => {
      // A ResizeObserver reports after the next layout, which WebKit can hold back, so the height is read now.
      let header = update()
      let target = event.target
      if (pointer || !header || !(target instanceof Element)) return
      let page = target.closest(pageSelector)
      if (!page || target.closest(popupSelector) || keepsItsPlace(target, page)) return
      let alignment = focusAlignment(ringSpan(target), {
        top: header.getBoundingClientRect().bottom,
        bottom: document.documentElement.clientHeight,
      })
      if (alignment) target.scrollIntoView({ block: alignment, inline: 'nearest' })
    },
    true,
  )
}

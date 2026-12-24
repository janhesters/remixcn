// Keeps the block or section a link opened the Blocks gallery on where the
// link put it. The gallery's blocks change height after the page lands, such
// as when a viewer's script is late and its source shows instead, and no
// browser's scroll anchoring holds the target through that. So until the
// reader acts, each change of the page's height scrolls the target back to
// the place the link gave it.

const gallerySelector = '[data-docs-block]'
const intents = ['pointerdown', 'wheel', 'touchstart', 'keydown'] as const

/** The element a fragment such as `#example-link` names, or null. */
export function fragmentTarget(document: Document, hash: string): HTMLElement | null {
  let id = hash.slice(1)
  if (!id) return null
  try {
    return document.getElementById(decodeURIComponent(id))
  } catch {
    return document.getElementById(id)
  }
}

/**
 * Holds the fragment's target of a gallery page in place while the page's
 * height changes, until the reader presses, scrolls, taps or types.
 */
export function keepTargetInPlace(document: Document) {
  let target = fragmentTarget(document, document.location.hash)
  if (!target || !document.querySelector(gallerySelector)) return

  let place = () => {
    if (target.isConnected) target.scrollIntoView({ block: 'start' })
  }
  let observer = new ResizeObserver(place)
  let stop = () => {
    observer.disconnect()
    for (let type of intents) document.removeEventListener(type, stop, true)
  }
  for (let type of intents) document.addEventListener(type, stop, { capture: true, passive: true })
  observer.observe(document.documentElement)
}

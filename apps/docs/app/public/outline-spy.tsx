// Marks the outline's entry for the part of the page the reader is in, as
// they scroll, with aria-current="location". Its links work without it. The
// entry is the last one whose heading reached the top of the window, where a
// link to it scrolls it, and at the end of the page, the last heading in view.
import { clientEntry, ref } from 'remix/component'
import type { Handle } from 'remix/component'

/** Some room below the heading's scroll margin, so a heading a link scrolled to counts as reached. */
const slack = 8

/** The outline's link for the heading in view: the last one that reached the top, or at the end, the last in view. */
export function currentLink(nav: Element): HTMLAnchorElement | undefined {
  let links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
  let atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  // A link scrolls its heading below the page's scroll padding, which keeps it
  // clear of the sticky header, and the heading's own scroll margin.
  let padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  let current: HTMLAnchorElement | undefined
  for (let link of links) {
    let target = document.getElementById(decodeURIComponent(link.hash.slice(1)))
    if (!target) continue
    let top = target.getBoundingClientRect().top
    let reached = top <= padding + (parseFloat(getComputedStyle(target).scrollMarginTop) || 0) + slack
    if (reached || (atEnd && top < window.innerHeight)) current = link
  }
  return current
}

export const OutlineSpy = clientEntry(import.meta.url, function OutlineSpy(_handle: Handle) {
  let watch = ref((node, signal) => {
    let nav = node.closest('[data-docs-toc]')
    if (!nav) return

    let frame = 0
    let mark = () => {
      frame = 0
      let current = currentLink(nav)
      for (let link of nav.querySelectorAll('a[aria-current]')) {
        if (link !== current) link.removeAttribute('aria-current')
      }
      if (current && current.getAttribute('aria-current') !== 'location')
        current.setAttribute('aria-current', 'location')
    }
    let schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(mark)
    }

    mark()
    window.addEventListener('scroll', schedule, { passive: true, signal })
    window.addEventListener('resize', schedule, { signal })
    window.addEventListener('hashchange', schedule, { signal })
    // An in-place navigation renders the server's outline again, which marks
    // no entry, so the spy marks it anew.
    let observer = new MutationObserver(schedule)
    observer.observe(nav, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-current'] })
    signal.addEventListener(
      'abort',
      () => {
        observer.disconnect()
        cancelAnimationFrame(frame)
      },
      { once: true },
    )
  })

  return () => <span hidden data-docs-outline-spy="" mix={watch} />
})

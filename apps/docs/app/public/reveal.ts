// How the search brings a section on the current page into view. A section a
// control keeps hidden, such as an installation method's panel behind its
// tab, has a heading with no box to scroll to, and following its fragment
// again fires no hashchange. So the search first asks the page to show it.

/** The event a section's heading gets before the search scrolls to it. A control that shows it cancels the event. */
export const revealType = 'docs:reveal'

/**
 * Brings an element into view. The control that keeps it hidden shows it and
 * scrolls it into view itself, and cancels the event; otherwise the element
 * scrolls into view here.
 */
export function reveal(target: Element) {
  if (target.dispatchEvent(new Event(revealType, { bubbles: true, cancelable: true }))) target.scrollIntoView()
}

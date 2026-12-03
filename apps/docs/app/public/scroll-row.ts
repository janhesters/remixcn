// Keeps the link that takes focus in a row that scrolls sideways, such as the
// Blocks gallery's categories, whole in view with its focus ring. Chromium
// and Firefox leave such a row where it is when a sliver of the link shows
// already, so a keyboard reader would tab to a link they can barely see.

/** The rows that scroll sideways. */
const rowSelector = '[data-docs-gallery-categories]'

/** The room the focus ring takes around a link: its 2px offset and its 2px width. */
const ringRoom = 4

/** Scrolls a row just far enough that its item shows whole, with the room for its ring. */
export function revealInRow(row: HTMLElement, item: HTMLElement) {
  let bounds = row.getBoundingClientRect()
  let box = item.getBoundingClientRect()
  let hiddenAtStart = bounds.left + ringRoom - box.left
  let hiddenAtEnd = box.right + ringRoom - bounds.right
  if (hiddenAtStart > 0) row.scrollLeft -= Math.ceil(hiddenAtStart)
  else if (hiddenAtEnd > 0) row.scrollLeft += Math.ceil(hiddenAtEnd)
}

/** Reveals each item that takes focus in a row of the page, also on a page Remix's runtime opens in place. */
export function revealFocusInRows(root: Document) {
  root.addEventListener('focusin', (event) => {
    if (!(event.target instanceof HTMLElement)) return
    let row = event.target.closest<HTMLElement>(rowSelector)
    if (row) revealInRow(row, event.target)
  })
}

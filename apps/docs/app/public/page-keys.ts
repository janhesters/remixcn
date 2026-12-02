// The page binds shortcuts on the document: Ctrl+K, ⌘K and / open the
// search. A press inside the showcase or an example belongs to it and the
// browser, so it stops there and never reaches the page's handlers. The
// browser's own default still runs.

/** Keeps a Ctrl or ⌘ key press, or a slash, from bubbling past the element that listens. */
export function keepShortcutFromPage(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey || event.key === '/') event.stopPropagation()
}

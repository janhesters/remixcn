// The page binds a Ctrl or ⌘ shortcut on the document: K opens the search. A press inside the showcase or an example belongs to
// it and the browser, so it stops there and never reaches the page's
// handlers. The browser's own default still runs.

/** Keeps a Ctrl or ⌘ key press from bubbling past the element that listens. */
export function keepShortcutFromPage(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey) event.stopPropagation()
}

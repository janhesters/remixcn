// Colors long source when the reader opens it. A Manual file or a block's
// file renders as plain text, so the page carries its code once and stays
// small, and it reads and copies the same without scripting. When its
// disclosure opens, or a block's Code view shows it, this colors it with
// highlight.ts, as the server colors a
// short pane: a span that names each piece's tone, which the pane's rule
// colors. The text stays the same, so a selection and a copy do too.
import { isLanguage, tokenize } from './highlight.ts'

/** The attribute that marks a pane to color once it shows, with its language as its value. */
const highlightOnOpenAttribute = 'data-docs-highlight'

/**
 * Colors each marked pane inside root that shows, skipping one inside a
 * closed disclosure, one a rule doesn't render or hides, such as a block's
 * file the Code view doesn't show or the source that waits for its viewer,
 * or one colored already.
 */
export function highlightShown(root: ParentNode) {
  for (let pre of root.querySelectorAll<HTMLElement>(`pre[${highlightOnOpenAttribute}]`)) {
    if (pre.closest('details:not([open])') || !pre.checkVisibility({ visibilityProperty: true })) continue
    let code = pre.querySelector('code')
    let language = pre.getAttribute(highlightOnOpenAttribute) ?? undefined
    if (!code || !isLanguage(language) || code.querySelector('[data-tone]')) continue

    // One box for the pieces, as ToneText renders them: Code Block lays out the code's children as rows.
    let pieces = document.createElement('span')
    pieces.dataset.docsTones = ''
    for (let token of tokenize(code.textContent ?? '', language)) {
      if (!token.tone) {
        pieces.append(token.text)
        continue
      }
      let span = document.createElement('span')
      span.dataset.tone = token.tone
      span.textContent = token.text
      pieces.append(span)
    }
    code.replaceChildren(pieces)
  }
}

/**
 * Colors the panes that show now, such as one the reader opened before the
 * script loaded, and each one later as its disclosure opens. Toggle events
 * don't bubble, so the document listens as they pass down.
 */
export function highlightOnOpen(document: Document) {
  highlightShown(document)
  document.addEventListener(
    'toggle',
    (event) => {
      if (event.target instanceof HTMLDetailsElement && event.target.open) highlightShown(event.target)
    },
    true,
  )
}

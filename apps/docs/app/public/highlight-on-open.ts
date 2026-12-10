// Colors long source when the reader opens it. A Manual file or a block's
// file renders as plain text, so the page carries its code once and stays
// small, and it reads and copies the same without scripting. When its
// disclosure opens, or a block's Code view shows it, this colors it with
// highlight.ts, as the server colors a
// short pane: a span that names each piece's tone, which the pane's rule
// colors. The text stays the same, so a copy does too, and a selection the
// reader made before stays on the same characters.
import { isLanguage, tokenize } from './highlight.ts'

/** The attribute that marks a pane to color once it shows, with its language as its value. */
const highlightOnOpenAttribute = 'data-docs-highlight'

type Point = [node: Node, offset: number]

/** Where a point sits in the text of root, as a count of characters, or undefined outside it. */
function textOffset(root: Node, [node, offset]: Point): number | undefined {
  if (!root.contains(node)) return undefined
  let before = document.createRange()
  before.setStart(root, 0)
  before.setEnd(node, offset)
  return before.toString().length
}

/** The point at a count of characters into the text of root. */
function textPoint(root: Node, offset: number): Point {
  let walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let rest = offset
  let last: Point = [root, 0]
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    let length = (node as Text).length
    if (rest <= length) return [node, rest]
    rest -= length
    last = [node, length]
  }
  return last
}

/**
 * Replaces the children of code with others of the same text, keeping the
 * reader's selection on the same characters: replacing the nodes it starts
 * or ends in would otherwise collapse it.
 */
function replaceKeepingSelection(code: Element, children: Node) {
  let selection = document.getSelection()
  let anchor: Point | undefined = selection?.anchorNode ? [selection.anchorNode, selection.anchorOffset] : undefined
  let focus: Point | undefined = selection?.focusNode ? [selection.focusNode, selection.focusOffset] : undefined
  let anchorAt = anchor && textOffset(code, anchor)
  let focusAt = focus && textOffset(code, focus)

  code.replaceChildren(children)

  if (!selection || !anchor || !focus || (anchorAt === undefined && focusAt === undefined)) return
  let [anchorNode, anchorOffset] = anchorAt === undefined ? anchor : textPoint(code, anchorAt)
  let [focusNode, focusOffset] = focusAt === undefined ? focus : textPoint(code, focusAt)
  selection.setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset)
}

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
    replaceKeepingSelection(code, pieces)
  }
}

/**
 * Sets the reader's selection again when one of its ends sits in root, such
 * as in a block's file that the Code view shows again. WebKit keeps a
 * selection in text that hides and shows again, but paints it only once it's
 * set anew. A selection of several ranges, which Firefox allows, stays as it
 * is.
 */
export function repaintSelection(root: Node) {
  let selection = document.getSelection()
  if (!selection || selection.rangeCount !== 1 || selection.isCollapsed) return
  let { anchorNode, anchorOffset, focusNode, focusOffset } = selection
  if (!anchorNode || !focusNode || (!root.contains(anchorNode) && !root.contains(focusNode))) return
  selection.removeAllRanges()
  selection.setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset)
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

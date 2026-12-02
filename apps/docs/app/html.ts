// Reads the HTML the site renders, for the files built from it: the search's
// article index and each article's Markdown. The site renders well-formed
// markup, so a tokenizer and a tree are enough, without a browser's parser.

export const voidElements = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'source',
  'track',
  'wbr',
])
export const rawText = new Set(['script', 'style', 'textarea', 'title'])

export type Attributes = Map<string, string>

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

export function decode(text: string) {
  return text.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (whole, name: string) => {
    if (name[0] !== '#') return entities[name.toLowerCase()] ?? whole
    let code = name[1] === 'x' || name[1] === 'X' ? Number.parseInt(name.slice(2), 16) : Number(name.slice(1))
    return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : whole
  })
}

export function readAttributes(source: string): Attributes {
  let attributes: Attributes = new Map()
  for (let match of source.matchAll(/([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
    attributes.set(match[1]!.toLowerCase(), decode(match[2] ?? match[3] ?? match[4] ?? ''))
  }
  return attributes
}

/** A comment or doctype, a closing tag (1), an opening tag (2) with its attributes (3) and self-closing slash (4), text, or a stray `<`. */
export const tokenRe =
  /<!--[\s\S]*?-->|<!(?:[^>]*)>|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>|[^<]+|</g

/** Where the raw text of a `<script>`, `<style>`, `<textarea>` or `<title>` that starts at `from` ends: after its closing tag. */
export function skipRawText(html: string, name: string, from: number) {
  let closer = new RegExp(`</${name}`, 'gi')
  closer.lastIndex = from
  let end = closer.exec(html)?.index ?? -1
  if (end === -1) return html.length
  return html.indexOf('>', end) + 1 || html.length
}

export interface ElementNode {
  type: 'element'
  name: string
  attributes: Attributes
  children: HtmlNode[]
}

export interface TextNode {
  type: 'text'
  text: string
}

export type HtmlNode = ElementNode | TextNode

/**
 * Reads HTML into a tree of elements and decoded text, without comments,
 * doctypes or the raw text of scripts and styles. A closing tag closes the
 * nearest open element of its name, and one without such an element is
 * ignored.
 */
export function parseHtml(html: string): ElementNode {
  let root: ElementNode = { type: 'element', name: '#root', attributes: new Map(), children: [] }
  let stack = [root]

  let re = new RegExp(tokenRe.source, 'g')
  for (let match = re.exec(html); match !== null; match = re.exec(html)) {
    let [token, closing, opening, attributeSource = '', selfClosing] = match
    let parent = stack.at(-1)!

    if (opening !== undefined) {
      let name = opening.toLowerCase()
      let element: ElementNode = { type: 'element', name, attributes: readAttributes(attributeSource), children: [] }
      parent.children.push(element)
      if (rawText.has(name)) re.lastIndex = skipRawText(html, name, re.lastIndex)
      else if (!voidElements.has(name) && selfClosing !== '/') stack.push(element)
      continue
    }

    if (closing !== undefined) {
      let name = closing.toLowerCase()
      let at = stack.findLastIndex((element, index) => index > 0 && element.name === name)
      if (at !== -1) stack.length = at
      continue
    }

    if (!token.startsWith('<!')) parent.children.push({ type: 'text', text: decode(token) })
  }

  return root
}

/** The first element in the tree, in document order, that `test` accepts. */
export function findElement(node: ElementNode, test: (element: ElementNode) => boolean): ElementNode | undefined {
  for (let child of node.children) {
    if (child.type !== 'element') continue
    if (test(child)) return child
    let found = findElement(child, test)
    if (found) return found
  }
  return undefined
}

/** The text inside a node, as it reads in the source, with its whitespace. */
export function textContent(node: HtmlNode): string {
  return node.type === 'text' ? node.text : node.children.map(textContent).join('')
}

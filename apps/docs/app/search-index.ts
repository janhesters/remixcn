// The article index the search loads: each page the search lists, read from
// the HTML the site renders for it, as text under its headings. It reads the
// article only, without the header, the navigation, the outline, the title's
// page links, the credits, code, examples or hidden text, so a result names
// what a reader sees there.
import type { IndexedSection, SearchEntry, SearchIndex } from './public/search-match.ts'

const voidElements = new Set([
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
const rawText = new Set(['script', 'style', 'textarea', 'title'])
const blocks = new Set([
  'address',
  'article',
  'blockquote',
  'br',
  'dd',
  'div',
  'dl',
  'dt',
  'figcaption',
  'figure',
  'footer',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'header',
  'hr',
  'li',
  'ol',
  'p',
  'pre',
  'section',
  'table',
  'td',
  'th',
  'tr',
  'ul',
])
const headings = new Set(['h1', 'h2', 'h3', 'h4'])

type Attributes = Map<string, string>

/** Elements whose text isn't the article's: navigation, code, examples, controls, the title's actions, hidden text and marked parts. */
function skips(name: string, attributes: Attributes) {
  return (
    name === 'nav' ||
    name === 'button' ||
    name === 'svg' ||
    name === 'template' ||
    rawText.has(name) ||
    attributes.has('hidden') ||
    attributes.has('inert') ||
    attributes.get('aria-hidden') === 'true' ||
    attributes.get('data-slot') === 'code-block' ||
    attributes.has('data-docs-preview') ||
    attributes.has('data-docs-title-actions') ||
    attributes.has('data-docs-unsearched')
  )
}

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }

function decode(text: string) {
  return text.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (whole, name: string) => {
    if (name[0] !== '#') return entities[name.toLowerCase()] ?? whole
    let code = name[1] === 'x' || name[1] === 'X' ? Number.parseInt(name.slice(2), 16) : Number(name.slice(1))
    return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : whole
  })
}

function readAttributes(source: string): Attributes {
  let attributes: Attributes = new Map()
  for (let match of source.matchAll(/([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
    attributes.set(match[1]!.toLowerCase(), decode(match[2] ?? match[3] ?? match[4] ?? ''))
  }
  return attributes
}

const tokenRe =
  /<!--[\s\S]*?-->|<!(?:[^>]*)>|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>|[^<]+|</g

const collapse = (text: string) => text.replace(/\s+/g, ' ').trim()

/**
 * Reads the article of a page the site rendered: the text under its title
 * (id `''`) and under each heading with an id, in order. A page without an
 * article, such as the home page, reads as no sections.
 */
export function readArticle(html: string): IndexedSection[] {
  let sections: Array<{ id: string; heading: string; text: string }> = []
  let stack: string[] = []
  let articleDepth = -1
  let skipDepth = -1
  let heading: { name: string; id: string; depth: number; text: string } | undefined

  let write = (text: string) => {
    if (heading) heading.text += text
    else if (sections.length > 0) sections.at(-1)!.text += text
  }

  tokenRe.lastIndex = 0
  for (let match = tokenRe.exec(html); match !== null; match = tokenRe.exec(html)) {
    let [token, closing, opening, attributeSource = '', selfClosing] = match

    if (opening !== undefined) {
      let name = opening.toLowerCase()
      let attributes = readAttributes(attributeSource)
      if (rawText.has(name)) {
        let closer = new RegExp(`</${name}`, 'gi')
        closer.lastIndex = tokenRe.lastIndex
        let end = closer.exec(html)?.index ?? -1
        tokenRe.lastIndex = end === -1 ? html.length : end
        if (end !== -1) tokenRe.lastIndex = html.indexOf('>', end) + 1 || html.length
        continue
      }
      let reading = articleDepth !== -1 && skipDepth === -1
      if (reading && blocks.has(name)) write(' ')
      if (voidElements.has(name) || selfClosing === '/') continue

      stack.push(name)
      if (articleDepth === -1) {
        if (attributes.has('data-docs-page')) articleDepth = stack.length
        continue
      }
      if (!reading) continue
      if (skips(name, attributes)) {
        skipDepth = stack.length
      } else if (headings.has(name) && !heading && (name === 'h1' || attributes.has('id'))) {
        heading = { name, id: name === 'h1' ? '' : attributes.get('id')!, depth: stack.length, text: '' }
      }
      continue
    }

    if (closing !== undefined) {
      let name = closing.toLowerCase()
      let at = stack.lastIndexOf(name)
      if (at === -1) continue
      let reading = articleDepth !== -1 && skipDepth === -1
      if (reading && blocks.has(name)) write(' ')
      stack.length = at
      if (heading && stack.length < heading.depth) {
        sections.push({ id: heading.id, heading: collapse(heading.text), text: '' })
        heading = undefined
      }
      if (skipDepth !== -1 && stack.length < skipDepth) skipDepth = -1
      if (articleDepth !== -1 && stack.length < articleDepth) break
      continue
    }

    if (articleDepth !== -1 && skipDepth === -1 && !token.startsWith('<!')) write(decode(token))
  }

  return sections.map((section) => ({ ...section, text: collapse(section.text) }))
}

/**
 * Reads every page the search lists, in its order, from the site's own
 * rendering, so the index holds what the static pages show.
 */
export async function createSearchIndex(
  entries: SearchEntry[],
  render: (url: string) => Promise<string>,
): Promise<SearchIndex> {
  let pages = []
  for (let entry of entries) {
    pages.push({
      title: entry.title,
      href: entry.href,
      group: entry.group,
      sections: readArticle(await render(entry.href)),
    })
  }
  return { pages }
}

// Reads the opening tags of server-rendered HTML, so server tests can check
// elements and attributes without a DOM. The style elements css() adds, and
// the head that holds them, are left out.

function withoutStyles(html: string) {
  return html.replaceAll(/<style[^>]*>[\s\S]*?<\/style>/g, '').replaceAll('<head></head>', '')
}

export interface Tag {
  name: string
  attributes: Map<string, string>
}

/** Lists the opening tags in document order, or only those with this name. */
export function tags(html: string, name?: string): Tag[] {
  return [...withoutStyles(html).matchAll(/<([a-z][\w-]*)(\s[^>]*)?>/g)]
    .map(([, tagName, source = '']) => ({
      name: tagName,
      attributes: new Map(
        [...source.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)].map(([, attribute, value]) => [attribute, value ?? '']),
      ),
    }))
    .filter((tag) => name === undefined || tag.name === name)
}

/** Returns the attributes of the first tag with this name, or with this data-slot when it starts with "slot:". */
export function attributes(html: string, name: string): Map<string, string> {
  let found = name.startsWith('slot:')
    ? tags(html).find((tag) => tag.attributes.get('data-slot') === name.slice(5))
    : tags(html, name)[0]
  if (!found) throw new Error(`No <${name}> in ${html}`)
  return found.attributes
}

/** Returns the text of the HTML, without style elements and tags, and with entities for <, >, & and quotes decoded. */
export function text(html: string): string {
  return withoutStyles(html)
    .replace(/<[^>]*>/g, '')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&amp;', '&')
}

/** Returns the attributes of every tag with this data-slot, in document order. */
export function slots(html: string, slot: string): Array<Map<string, string>> {
  return tags(html)
    .filter((tag) => tag.attributes.get('data-slot') === slot)
    .map((tag) => tag.attributes)
}

/** Returns the tag name of the first element with this data-slot. */
export function slotTag(html: string, slot: string): string | undefined {
  return tags(html).find((tag) => tag.attributes.get('data-slot') === slot)?.name
}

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

/**
 * Returns the HTML without the elements that carry `hidden`, their content
 * included, such as a closed disclosure's panel, so a test reads what the page
 * shows before any script runs.
 */
export function shown(html: string): string {
  let source = withoutStyles(html)
  let out = ''
  let depth = 0
  let last = 0
  for (let match of source.matchAll(/<(\/?)([a-z][\w-]*)(\s[^>]*?)?(\/?)>/g)) {
    let [token, closing, name, attributes = '', selfClosing] = match
    if (depth === 0) out += source.slice(last, match.index)
    last = match.index + token.length
    let empty = selfClosing === '/' || voidElements.has(name)
    if (closing) {
      if (depth > 0) depth--
      else out += token
    } else if (depth > 0) {
      if (!empty) depth++
    } else if (/(?:^|\s)hidden(?:[\s=]|$)/.test(attributes)) {
      if (!empty) depth = 1
    } else {
      out += token
    }
  }
  return depth === 0 ? out + source.slice(last) : out
}

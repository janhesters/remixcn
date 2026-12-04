// Each page as Markdown, after shadcn/ui's `.md` pages: the file View as
// Markdown opens, Copy Page copies and the head links as the page's alternate. It's read from the HTML the
// site renders for the article, so it says what the page says: the title and
// summary, the headings in order, text, lists, links, tables and code, each
// code block as a fence. The chrome, the outline, the title's actions, the
// page links, live examples and hidden text stay out. Every link resolves
// against the article's public URL, so the file reads the same wherever it's
// pasted.
import { findElement, parseHtml, textContent } from './html.ts'
import { languageOf } from './public/highlight.ts'
import type { ElementNode, HtmlNode } from './html.ts'

export interface ArticleInfo {
  title: string
  description: string
  /** The article's public URL, which its front matter names and its links resolve against. */
  url: string
}

const inlineElements = new Set([
  'a',
  'abbr',
  'b',
  'bdi',
  'bdo',
  'br',
  'cite',
  'code',
  'data',
  'del',
  'dfn',
  'em',
  'i',
  'ins',
  'kbd',
  'label',
  'mark',
  'q',
  's',
  'samp',
  'small',
  'span',
  'strong',
  'sub',
  'sup',
  'time',
  'u',
  'var',
])
const skippedElements = new Set([
  'nav',
  'button',
  'summary',
  'svg',
  'template',
  'script',
  'style',
  'textarea',
  'title',
  'input',
  'select',
  'img',
  'iframe',
  'object',
  'video',
  'audio',
  'canvas',
])

/** What a preview shows that an article leaves to its own live examples: its controls' labels, read inline. */
const demoElements = new Set(['button', 'summary'])
/** What a preview's twin keeps that an article's skips: its examples' controls and their navigation. */
const demoKept = new Set([...demoElements, 'nav'])

/**
 * Parts that aren't the article's text: navigation, controls, live examples,
 * a block's viewer and a gallery chart, the title's actions and hidden text. A preview's twin,
 * `demos`, keeps its examples, their navigation, such as a breadcrumb's or a
 * pagination's links, and its buttons' and disclosures' labels, which are what
 * it shows, and still skips what's hidden.
 */
function skipped(element: ElementNode, context?: Pick<Context, 'demos'>) {
  let { name, attributes } = element
  let demos = context?.demos === true
  return (
    (skippedElements.has(name) && !(demos && demoKept.has(name))) ||
    attributes.has('hidden') ||
    (attributes.has('inert') && !demos) ||
    attributes.get('aria-hidden') === 'true' ||
    attributes.get('role') === 'status' ||
    (attributes.has('data-docs-preview') && !demos) ||
    attributes.has('data-docs-block-viewer') ||
    attributes.has('data-docs-chart-preview') ||
    attributes.has('data-docs-pending-note') ||
    attributes.has('data-docs-title-actions')
  )
}

const isElement = (node: HtmlNode): node is ElementNode => node.type === 'element'

/**
 * Text, or an inline element whose children are inline too; a part the twin
 * skips, such as a link's icon, counts as neither. In a preview's twin, a link
 * around a card's lines, such as a navigation menu's title and description,
 * reads inline too, so it keeps its link.
 */
function isInline(node: HtmlNode, context?: Context): boolean {
  if (node.type === 'text') return true
  let demos = context?.demos === true
  let inlineChild = (child: HtmlNode): boolean =>
    isInline(child, context) ||
    (isElement(child) && skipped(child, context)) ||
    (demos && node.name === 'a' && isElement(child) && cardLines(child, context))
  return (inlineElements.has(node.name) || (demos && demoElements.has(node.name))) && node.children.every(inlineChild)
}

/** A block inside a preview's link that holds only inline text, such as a card's title and description. */
function cardLines(element: ElementNode, context?: Context): boolean {
  return (
    (element.name === 'div' || element.name === 'p') &&
    element.children.every(
      (child) =>
        isInline(child, context) || (isElement(child) && (skipped(child, context) || cardLines(child, context))),
    )
  )
}

/** Backslash-escapes what Markdown would read as markup in plain text. */
function escapeText(text: string) {
  return text
    .replace(/[\\`*[\]<]/g, '\\$&')
    .replace(/(^|[^\p{L}\p{N}])_|_(?=[^\p{L}\p{N}]|$)/gu, (match) => match.replace('_', '\\_'))
    .replace(/&(?=#?\w+;)/g, '\\&')
}

/** Escapes what would start a block at the beginning of a paragraph's line, such as a heading or a list. */
function escapeLineStart(text: string) {
  return text.replace(/^(#{1,6}(?=\s|$)|>|[-+*](?=\s)|=+\s*$)/, '\\$1').replace(/^(\d+)([.)])(?=\s)/, '$1\\$2')
}

/** A code span that holds any run of backticks. */
function codeSpan(code: string) {
  let longest = Math.max(0, ...[...code.matchAll(/`+/g)].map((run) => run[0].length))
  let fence = '`'.repeat(longest + 1)
  let padded = /^`|`$/.test(code) || (/^ .*[^ ].* $/.test(code) && code.length > 2) ? ` ${code} ` : code
  return `${fence}${padded}${fence}`
}

/** A fenced code block that holds any run of backticks, with its language and title as the info string. */
export function codeFence(code: string, info: string) {
  let longest = Math.max(2, ...[...code.matchAll(/`+/g)].map((run) => run[0].length))
  let fence = '`'.repeat(longest + 1)
  return `${fence}${info}\n${code.replace(/\n$/, '')}\n${fence}`
}

/**
 * The info string of a code block's fence: the language the page colors it
 * in, or else its title's, where a terminal is bash, a file its extension's
 * language, an example's export or a usage snippet TSX, and anything else,
 * such as a command's output, text. The title follows, but for a terminal,
 * whose title says nothing more.
 */
export function fenceInfo(title: string, language: string = languageOf(title)): string {
  if (/^terminal$/i.test(title)) return language
  return title === '' ? language : `${language} title=${JSON.stringify(title)}`
}

interface Context {
  base: URL
  /** Inside a table cell, where text stays on one line and `|` is escaped. */
  cell?: boolean
  /** A preview's twin, which keeps its live examples and their controls' labels. */
  demos?: boolean
}

function resolveLink(href: string, base: URL) {
  try {
    return new URL(href, base).href.replace(/[()\s]/g, (character) => encodeURIComponent(character))
  } catch {
    return href
  }
}

function renderInline(nodes: HtmlNode[], context: Context): string {
  let out = ''
  let afterElement = false
  for (let node of nodes) {
    if (node.type === 'text') {
      out += escapeText(node.text.replace(/\s+/g, ' '))
      afterElement = false
      continue
    }
    if (skipped(node, context)) continue
    // A preview's parts that touch in its markup, such as two labels or a card's title and description, stay apart as words.
    if (context.demos && afterElement && /\S$/.test(out)) out += ' '
    afterElement = true

    switch (node.name) {
      case 'br':
        out += context.cell ? ' ' : '\\\n'
        break
      case 'code':
      case 'kbd':
      case 'samp': {
        let code = textContent(node).replace(/\s+/g, ' ')
        if (code.trim() !== '') out += codeSpan(code)
        break
      }
      case 'strong':
      case 'b':
        out += wrap(renderInline(node.children, context), '**')
        break
      case 'em':
      case 'i':
        out += wrap(renderInline(node.children, context), '_')
        break
      case 'button':
      case 'summary': {
        // A preview's controls, side by side on the page, stay apart as words.
        let label = renderInline(node.children, context).replace(/\s+/g, ' ').trim()
        if (label !== '') out += `${/[^\s]$/.test(out) ? ' ' : ''}${label} `
        break
      }
      case 'a': {
        let label = renderInline(node.children, context).replace(/\s+/g, ' ').trim()
        let target = node.attributes.get('href')
        if (label === '') break
        // Links the page lays out side by side, such as a pair of actions, stay apart.
        if (out.endsWith(')')) out += ' '
        out += target === undefined ? label : `[${label}](${resolveLink(target, context.base)})`
        break
      }
      default:
        out += renderInline(node.children, context)
    }
  }
  return out
}

/** Wraps text in a delimiter, keeping the spaces around it outside, so the delimiter still counts. */
function wrap(text: string, delimiter: string) {
  let match = /^(\s*)([\s\S]*?)(\s*)$/.exec(text)!
  return match[2] === '' ? text : `${match[1]}${delimiter}${match[2]}${delimiter}${match[3]}`
}

function paragraph(nodes: HtmlNode[], context: Context) {
  let text = renderInline(nodes, context)
    .replace(/[ \t]+/g, ' ')
    .replace(/ ?\\\n ?/g, '\\\n')
    .replace(/^(\\\n)+|(\\\n)+$/g, '')
    .trim()
  return text === '' ? [] : [escapeLineStart(text)]
}

function codeBlock(element: ElementNode) {
  let title = findElement(element, (child) => child.attributes.get('data-slot') === 'code-block-title')
  let code = findElement(element, (child) => child.name === 'code') ?? element
  let language = element.attributes.get('data-language')
  return codeFence(textContent(code), fenceInfo(title ? textContent(title).trim() : '', language || undefined))
}

/** The command for each package manager under its tabs, each a bash fence of its own, since a reader runs one of them. */
function commands(element: ElementNode) {
  let found: ElementNode[] = []
  let collect = (node: ElementNode) => {
    for (let child of node.children.filter(isElement)) {
      if (child.attributes.has('data-docs-command')) found.push(child)
      else collect(child)
    }
  }
  collect(element)
  return found.map((command) => codeFence(textContent(command), 'bash'))
}

function list(element: ElementNode, context: Context) {
  let ordered = element.name === 'ol'
  let start = Number(element.attributes.get('start') ?? 1)
  let items = element.children.filter(isElement).filter((child) => child.name === 'li' && !skipped(child, context))
  // An item with no text, such as one that holds only a control, leaves no empty marker.
  let rendered = items.flatMap((item, index) => {
    let marker = ordered ? `${start + index}. ` : '- '
    // A nested list follows its item's text on the next line; other blocks leave a blank line.
    let text = renderBlocks(item.children, context).reduce(
      (joined, block, at) => (at === 0 ? block : `${joined}${/^(-|\d+\.) /.test(block) ? '\n' : '\n\n'}${block}`),
      '',
    )
    if (text.trim() === '') return []
    let indent = ' '.repeat(marker.length)
    return [`${marker}${text.replace(/\n(?=.)/g, `\n${indent}`)}`.trimEnd()]
  })
  let loose = rendered.some((item) => item.includes('\n\n'))
  return rendered.length === 0 ? [] : [rendered.join(loose ? '\n\n' : '\n')]
}

function table(element: ElementNode, context: Context) {
  let rows: ElementNode[] = []
  let collect = (node: ElementNode) => {
    for (let child of node.children.filter(isElement)) {
      if (skipped(child, context)) continue
      if (child.name === 'tr') rows.push(child)
      else if (child.name !== 'table') collect(child)
    }
  }
  collect(element)
  if (rows.length === 0) return []

  let cells = rows.map((row) =>
    row.children
      .filter(isElement)
      .filter((cell) => cell.name === 'th' || cell.name === 'td')
      .map((cell) =>
        renderInline(cell.children, { ...context, cell: true })
          .replace(/\s+/g, ' ')
          .trim()
          .replace(/\|/g, '\\|'),
      ),
  )
  let headed = rows[0]!.children.filter(isElement).every((cell) => cell.name === 'th')
  let [header = [], ...body] = headed ? cells : [cells[0]!.map(() => ''), ...cells]
  let width = Math.max(...cells.map((row) => row.length))
  let line = (row: string[]) => `| ${Array.from({ length: width }, (_, index) => row[index] ?? '').join(' | ')} |`
  return [[line(header), line(Array(width).fill('---')), ...body.map(line)].join('\n')]
}

/** Blocks as one quote, a blank line between them inside it. */
function quote(blocks: string[]) {
  return blocks.length === 0 ? [] : [blocks.join('\n\n').replace(/^/gm, '> ').replace(/^> $/gm, '>')]
}

/** Task cards as a list: each card's title as its link, then its description after a colon. */
function cards(element: ElementNode, context: Context) {
  let links: ElementNode[] = []
  let collect = (node: ElementNode) => {
    for (let child of node.children.filter(isElement)) {
      if (skipped(child, context)) continue
      if (child.name === 'a') links.push(child)
      else collect(child)
    }
  }
  collect(element)
  let part = (link: ElementNode, name: string) => {
    let found = findElement(link, (child) => child.attributes.has(name))
    return found ? renderInline(found.children, context).replace(/\s+/g, ' ').trim() : ''
  }
  let rendered = links.map((link) => {
    let title = part(link, 'data-docs-card-title')
    let target = link.attributes.get('href')
    let text = part(link, 'data-docs-card-text')
    let name = target === undefined ? title : `[${title}](${resolveLink(target, context.base)})`
    return `- ${text === '' ? name : `${name}: ${text}`}`
  })
  return rendered.length === 0 ? [] : [rendered.join('\n')]
}

function element(node: ElementNode, context: Context): string[] {
  if (skipped(node, context)) return []
  if (node.attributes.has('data-docs-commands')) return commands(node)
  if (node.attributes.has('data-docs-callout')) return quote(renderBlocks(node.children, context))
  if (node.attributes.has('data-docs-cards')) return cards(node, context)
  if (node.attributes.has('data-docs-question')) {
    let summary = findElement(node, (child) => child.name === 'summary')
    let answer = node.children.filter(isElement).find((child) => child.name !== 'summary')
    let question = summary ? renderInline(summary.children, context).replace(/\s+/g, ' ').trim() : ''
    return [...(question === '' ? [] : [`**${question}**`]), ...(answer ? renderBlocks(answer.children, context) : [])]
  }
  if (node.attributes.get('data-slot') === 'code-block') return [codeBlock(node)]
  // A file another item ships, such as a shared helper under a component's Manual, links the Markdown file that holds it ready to copy, instead of repeating it.
  let shared = node.attributes.get('data-docs-file-item')
  let copy = node.attributes.get('data-docs-file-copy')
  if (shared && copy && node.attributes.has('data-docs-file')) {
    return [
      `${codeSpan(node.attributes.get('data-docs-file')!)}: copy it from [the files of ${codeSpan(`@remixcn/${shared}`)}](${resolveLink(copy, context.base)}), where it reads exactly as this page's Manual has it.`,
    ]
  }

  let heading = /^h([1-6])$/.exec(node.name)
  if (heading) {
    let text = renderInline(node.children, context).replace(/\s+/g, ' ').trim()
    return text === '' ? [] : [`${'#'.repeat(Number(heading[1]))} ${text}`]
  }

  switch (node.name) {
    case 'p':
    case 'dt':
    case 'dd':
    case 'figcaption':
      return paragraph(node.children, context)
    case 'pre':
      return [codeFence(textContent(node), node.attributes.get('data-language') ?? '')]
    case 'ul':
    case 'ol':
      return list(node, context)
    case 'table':
      return table(node, context)
    case 'hr':
      return ['---']
    case 'blockquote':
      return quote(renderBlocks(node.children, context))
    default:
      return renderBlocks(node.children, context)
  }
}

/** The blocks of a run of nodes: each run of inline content becomes a paragraph, and each block element its own blocks. */
function renderBlocks(nodes: HtmlNode[], context: Context): string[] {
  let blocks: string[] = []
  let run: HtmlNode[] = []
  let flush = () => {
    blocks.push(...paragraph(run, context))
    run = []
  }
  for (let node of nodes) {
    if (isInline(node, context)) {
      run.push(node)
      continue
    }
    flush()
    blocks.push(...element(node as ElementNode, context))
  }
  flush()
  return blocks
}

/** A YAML value on one line: a JSON string is a valid double-quoted YAML scalar. */
const yaml = (text: string) => JSON.stringify(text.replace(/\s+/g, ' ').trim())

/** Where a page's text starts: an article's from its title, a landing page's own layout, an app's main region, or a preview's whole body. */
export type MarkdownRoot = 'article' | 'landing' | 'main' | 'body'

const roots: Record<MarkdownRoot, (element: ElementNode) => boolean> = {
  article: (element) => element.attributes.has('data-docs-page'),
  landing: (element) => element.attributes.has('data-docs-landing'),
  main: (element) => element.name === 'main',
  body: (element) => element.name === 'body',
}

/**
 * The Markdown twin of a page the site rendered: front matter with its title,
 * description and URL, then the text under `root`. A page that shows no main
 * heading, such as a block's preview, starts with its title as the heading
 * and its description. `notes`, Markdown of their own, follow the heading,
 * such as where a preview's source is documented. `demos` keeps the live
 * examples and their controls' labels, for a preview, whose examples are what
 * it shows. A page without that root renders only its front matter and notes.
 */
export function pageMarkdown(
  html: string,
  info: ArticleInfo,
  root: MarkdownRoot,
  { notes = [], demos = false }: { notes?: readonly string[] | undefined; demos?: boolean } = {},
): string {
  let found = findElement(parseHtml(html), roots[root])
  let body = found ? renderBlocks(found.children, { base: new URL(info.url), demos }) : []
  let titled = found !== undefined && findElement(found, (element) => element.name === 'h1') !== undefined
  let heading =
    !found || titled
      ? []
      : [`# ${escapeText(info.title.replace(/\s+/g, ' ').trim())}`, ...paragraphText(info.description)]
  let front = [
    '---',
    `title: ${yaml(info.title)}`,
    `description: ${yaml(info.description)}`,
    `url: ${yaml(info.url)}`,
    '---',
  ]
  // Notes follow the page's own main heading where it has one.
  let at = heading.length > 0 ? 0 : body.findIndex((block) => block.startsWith('# ')) + 1
  let blocks = [...heading, ...body.slice(0, at), ...notes, ...body.slice(at)]
  return `${[front.join('\n'), ...blocks].join('\n\n')}\n`
}

/** Plain text as one paragraph, escaped as the page's own text is. */
function paragraphText(text: string) {
  let line = escapeLineStart(escapeText(text.replace(/\s+/g, ' ').trim()))
  return line === '' ? [] : [line]
}

/**
 * The Markdown of an article the site rendered: front matter with its title,
 * description and URL, then the article under `data-docs-page`, from its
 * title and summary to its last section. A page without an article renders
 * only its front matter.
 */
export function articleMarkdown(html: string, info: ArticleInfo): string {
  return pageMarkdown(html, info, 'article')
}

/**
 * The Markdown file of an item's own files, as a Manual shows them: each at
 * the path `remixcn add` writes it to with `remixcn init`'s defaults, with its
 * relative imports, as a fence a reader copies whole.
 */
export function manualMarkdown(
  item: { name: string; title: string; url: string },
  files: ReadonlyArray<{ installsTo: string; code: string }>,
): string {
  let front = [
    '---',
    `title: ${yaml(`${item.title} files to copy`)}`,
    `description: ${yaml(`The files remixcn add ${item.name} writes, ready to copy into a Remix 3 app by hand.`)}`,
    `url: ${yaml(item.url)}`,
    '---',
  ]
  let blocks = [
    `# ${escapeText(item.title)} files to copy`,
    `The files ${codeSpan(`remixcn add ${item.name}`)} writes for ${codeSpan(`@remixcn/${item.name}`)}, at the paths of ${codeSpan('remixcn init')}'s defaults, exactly as every component's Manual has them. Their code imports only ${codeSpan('remix/component')} and other installed files, by relative paths, so copy each to the path above it.`,
    ...files.flatMap((file) => [codeSpan(file.installsTo), codeFence(file.code, fenceInfo(file.installsTo))]),
  ]
  return `${[front.join('\n'), ...blocks].join('\n\n')}\n`
}

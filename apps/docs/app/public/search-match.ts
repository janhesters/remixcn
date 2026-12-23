// What the site search finds, in the browser only: the pages by their titles
// and keywords, ranked as Command ranks its own items, and the sections of
// the article index by their headings and text. The search never leaves the
// page; the index is a static file the search loads once.
import { defaultCommandFilter } from '../../../../registry/ui/command.tsx'

/** A page as the search lists it by its title, under its navigation group. */
export interface SearchEntry {
  title: string
  href: string
  group: string
  keywords: string[]
  /** The command that installs a component page's items, such as `npx shadcn@latest add @remixcn/button`. */
  install?: string
}

/** A part of a page under one heading. The page's own heading has the id `''`. */
export interface IndexedSection {
  id: string
  heading: string
  text: string
}

export interface IndexedPage {
  title: string
  href: string
  group: string
  sections: IndexedSection[]
}

/** The article index the build writes, the pages in the navigation's order. */
export interface SearchIndex {
  pages: IndexedPage[]
}

/** Text with the part the search matched, which is `''` when nothing in it matched. */
export interface Marked {
  before: string
  match: string
  after: string
}

export interface PageGroup {
  group: string
  entries: SearchEntry[]
}

export interface ArticleResult {
  /** The section's URL, with its heading's fragment. */
  href: string
  page: string
  /** The URL of the section's page. */
  pageHref: string
  /** The section's heading, or undefined for the text under the page's own heading. */
  heading?: Marked
  snippet: Marked
}

interface PreparedSection extends IndexedSection {
  headingKey: string
  textKey: string
}

export interface PreparedIndex {
  pages: Array<Omit<IndexedPage, 'sections'> & { sections: PreparedSection[] }>
}

const markRe = /\p{M}/gu
const spaceRe = /\s/u

/**
 * Lowercase, without accents, with each run of spaces as one, and where each
 * of its characters came from in `text`, so a match marks the original.
 */
function fold(text: string) {
  let folded = ''
  let from: number[] = []
  let index = 0
  for (let char of text) {
    let next = spaceRe.test(char) ? ' ' : char.normalize('NFD').replace(markRe, '').toLowerCase()
    if (next === ' ' && (folded === '' || folded.endsWith(' '))) next = ''
    for (let unit of next) {
      folded += unit
      for (let step = 0; step < unit.length; step++) from.push(index)
    }
    index += char.length
  }
  if (folded.endsWith(' ')) {
    folded = folded.slice(0, -1)
    from.pop()
  }
  return { folded, from }
}

export function normalizeSearch(text: string) {
  return fold(text).folded
}

/** Folds the index once, so each search only compares. */
export function prepareIndex(index: SearchIndex): PreparedIndex {
  return {
    pages: index.pages.map((page) => ({
      ...page,
      sections: page.sections.map((section) => ({
        ...section,
        headingKey: normalizeSearch(section.heading),
        textKey: normalizeSearch(section.text),
      })),
    })),
  }
}

/** The score of a title that holds the search, or whose keywords do, rather than only its letters in order. */
export const closeMatch = 0.5

/**
 * The pages whose title or keywords match, by navigation group, scoring at
 * least `minScore`. Each group lists its best match first, and the group with
 * the best match comes first, so an exact title leads. Ties keep the
 * navigation's order. An empty or blank search lists every page.
 */
export function findPages(entries: SearchEntry[], search: string, minScore = 0): PageGroup[] {
  let scored = entries
    .map((entry, order) => ({
      entry,
      order,
      score: defaultCommandFilter(entry.title, search.trim(), [entry.group, ...entry.keywords]),
    }))
    .filter((item) => item.score > 0 && item.score >= minScore)
  let groups = Map.groupBy(
    scored.toSorted((a, b) => b.score - a.score || a.order - b.order),
    (item) => item.entry.group,
  )
  return [...groups]
    .map(([group, items]) => ({ group, items }))
    .toSorted((a, b) => b.items[0]!.score - a.items[0]!.score || a.items[0]!.order - b.items[0]!.order)
    .map(({ group, items }) => ({ group, entries: items.map((item) => item.entry) }))
}

/** Where the search sits in folded text: the whole phrase, else its first word when every word is there. */
function locate(key: string, query: string) {
  let at = key.indexOf(query)
  if (at !== -1) return { at, length: query.length, phrase: true }
  let words = query.split(' ')
  if (words.length < 2 || !words.every((word) => key.includes(word))) return undefined
  return { at: key.indexOf(words[0]!), length: words[0]!.length, phrase: false }
}

/**
 * Marks the matched part of `text`, from where it sits in the folded text.
 * Unmatched text is all `after`, so a line of it starts at its start.
 */
function mark(text: string, found: { at: number; length: number } | undefined): Marked {
  if (!found) return { before: '', match: '', after: text }
  let { from } = fold(text)
  let start = from[found.at]!
  let last = from[found.at + found.length - 1]!
  let end = last + (text.codePointAt(last)! > 0xffff ? 2 : 1)
  return { before: text.slice(0, start), match: text.slice(start, end), after: text.slice(end) }
}

const leading = 40
const trailing = 100

/** Shortens marked text to a line around its match, cut between words. */
function excerpt({ before, match, after }: Marked): Marked {
  if (before.length > leading) {
    let cut = before.slice(-leading)
    let space = cut.indexOf(' ')
    before = `…${space === -1 ? cut : cut.slice(space + 1)}`
  }
  let room = Math.max(trailing - match.length, 20)
  if (after.length > room) {
    let cut = after.slice(0, room)
    let space = cut.lastIndexOf(' ')
    after = `${space > 0 ? cut.slice(0, space) : cut}…`
  }
  return { before, match, after }
}

/**
 * The sections whose heading or text holds the search: a heading that is the
 * search, then headings that hold it, then text that holds the phrase, then
 * text that holds every word. Ties keep the navigation's order and each
 * page's order. A page's own heading is its title, which findPages finds, so
 * only its text counts here. A search under two characters finds nothing.
 */
export function findArticles(index: PreparedIndex, search: string, limit = 20): ArticleResult[] {
  let query = normalizeSearch(search)
  if (query.length < 2) return []

  let found: Array<{ rank: number; result: ArticleResult }> = []
  for (let page of index.pages) {
    for (let section of page.sections) {
      let inHeading = section.id === '' ? undefined : locate(section.headingKey, query)
      let inText = locate(section.textKey, query)
      let rank = inHeading
        ? section.headingKey === query
          ? 0
          : inHeading.phrase
            ? 1
            : 2
        : inText
          ? inText.phrase
            ? 3
            : 4
          : -1
      if (rank === -1) continue
      found.push({
        rank,
        result: {
          href: section.id === '' ? page.href : `${page.href}#${section.id}`,
          page: page.title,
          pageHref: page.href,
          heading: section.id === '' ? undefined : mark(section.heading, inHeading),
          snippet: excerpt(mark(section.text, inText)),
        },
      })
    }
  }
  return found
    .map((item, order) => ({ ...item, order }))
    .toSorted((a, b) => a.rank - b.rank || a.order - b.order)
    .slice(0, limit)
    .map((item) => item.result)
}

/** The value of a page's result in the search's list, which names it when it's highlighted. */
export const pageValue = (href: string) => `page ${href}`

/** The value of a section's result in the search's list. */
export const articleValue = (href: string) => `text ${href}`

/**
 * The install command of the highlighted result's page, the page itself or
 * the page a section belongs to. A highlight the results no longer show, or
 * a page that installs nothing, gives none.
 */
export function installFor(
  highlighted: string,
  entries: SearchEntry[],
  pages: PageGroup[],
  articles: ArticleResult[],
): string | undefined {
  let pageHref =
    pages.flatMap((group) => group.entries).find((entry) => pageValue(entry.href) === highlighted)?.href ??
    articles.find((result) => articleValue(result.href) === highlighted)?.pageHref
  return pageHref === undefined ? undefined : entries.find((entry) => entry.href === pageHref)?.install
}

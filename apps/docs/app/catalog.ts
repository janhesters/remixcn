// The site's machine-readable files, built from the same route inventory as
// the pages: robots.txt and sitemap.xml for search engines and AI crawlers,
// with the date of each page's latest significant edit from
// sitemap-dates.json, llms.txt, the index the llmstxt.org convention gives
// language models, which links every page's and preview's Markdown twin and
// each component's registry payload, and llms-full.txt, the docs' Markdown
// twins in one file. The static build writes them beside the pages, with the
// registry at r/.
import type { PageMetadata } from './metadata.ts'
import type { DocsPage } from './page.ts'
import { catalogNames, componentReference, patternNames } from './reference.ts'
import { basePath, canonicalUrl, homepage, publicUrl, seoPhrase, siteName } from './site.ts'

/** The files, by their path under the site's base path. */
export const catalogFiles = {
  robots: 'robots.txt',
  sitemap: 'sitemap.xml',
  llms: 'llms.txt',
  llmsFull: 'llms-full.txt',
} as const

/** What kind of HTML page a route is: a page of the page model, the Create editor, a block's or a canvas's preview, or the not-found page. */
export type RouteKind = 'page' | 'create' | 'block-preview' | 'canvas-preview' | 'not-found'

/** An HTML page the site emits, by its URL, with what its head says about it, and the page model's page for a page. */
export interface SiteRoute {
  url: string
  kind: RouteKind
  metadata: PageMetadata
  page?: DocsPage
  /** For a preview: Markdown lines its twin adds after its heading, such as the page that documents what it shows. */
  notes?: string[]
}

/** The registry index and an item's payload, as the site serves them. */
export const registryIndexUrl = new URL('r/registry.json', homepage).href

/** Where the static build writes that index, under the site's base path. */
export const registryIndexPath = `${basePath}r/registry.json`

/** The installation guide's shadcn setup: the registries entry components.json needs, and the rest of an app's setup. */
export const shadcnSetupUrl = new URL('docs/installation/#shadcn', homepage).href
/** The URL of each item's payload, with the item's name for `{name}`, as components.json maps `@remixcn`. */
export const itemUrlTemplate = `${new URL('r/', homepage).href}{name}.json`

function escapeXml(text: string): string {
  return text.replace(/[<>&'"]/g, (character) => `&#${character.charCodeAt(0)};`)
}

/** The date of each indexed page's latest significant content or structured-data edit, by its page path. */
export type PageDates = Readonly<Record<string, string>>

/** Whether `date` is a real day in the W3C form a sitemap takes, such as 2026-12-03. */
export function isSitemapDate(date: unknown): date is string {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
  let parsed = new Date(`${date}T00:00:00Z`)
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date)
}

/**
 * What keeps the dates from matching the indexed pages: a page without a
 * date, a date for no page, such as a page that moved, and a date that isn't
 * a real day. The build refuses to write a sitemap while any is left, so a new
 * page gets a real date.
 */
export function sitemapDateProblems(paths: readonly string[], dates: PageDates): string[] {
  let indexed = new Set(paths)
  return [
    ...paths.filter((path) => !Object.hasOwn(dates, path)).map((path) => `"${path}" has no date`),
    ...Object.keys(dates)
      .filter((path) => !indexed.has(path))
      .map((path) => `"${path}" has a date but is no indexed page`),
    ...Object.entries(dates)
      .filter(([path, date]) => indexed.has(path) && !isSitemapDate(date))
      .map(([path, date]) => `"${path}" has ${JSON.stringify(date)}, not a day such as 2026-12-03`),
  ]
}

/** Every page of the site that search engines may index, by its canonical URL, with the date of its latest significant edit. */
export function sitemap(paths: readonly string[], dates: PageDates): string {
  let duplicates = paths.filter((path, index) => paths.indexOf(path) !== index)
  if (duplicates.length > 0)
    throw new Error(`The sitemap lists ${duplicates.map((path) => `"${path}"`).join(', ')} twice`)
  let problems = sitemapDateProblems(paths, dates)
  if (problems.length > 0) {
    throw new Error(`apps/docs/app/sitemap-dates.json doesn't match the indexed pages: ${problems.join('; ')}`)
  }
  let urls = paths.map(
    (path) => `  <url><loc>${escapeXml(canonicalUrl(path))}</loc><lastmod>${dates[path]}</lastmod></url>`,
  )
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
}

/**
 * The AI crawlers robots.txt names, each allowed the whole site in a group of
 * its own: OpenAI's, Anthropic's and Perplexity's crawlers and the agents
 * that fetch a page a person asked about, and the tokens Google and Apple read
 * for AI training.
 */
export const aiCrawlers = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
] as const

/**
 * robots.txt: every crawler may read every page, the AI crawlers by name too,
 * and the sitemap lists the ones to index. robots.txt has no record for
 * llms.txt, so a comment names it.
 */
export function robotsTxt(): string {
  let groups = ['*', ...aiCrawlers].map((agent) => `User-agent: ${agent}\nAllow: /\n`)
  return `${groups.join('\n')}
# The docs for language models: ${new URL(catalogFiles.llms, homepage).href}
Sitemap: ${new URL(catalogFiles.sitemap, homepage).href}
`
}

/** Text on one line, for a Markdown list item. */
function line(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

/** A group of the navigation, with its pages in order. */
export interface PageGroup {
  title: string
  pages: readonly DocsPage[]
  /**
   * Pages of the group that the sidebar and the Menu leave out, as shadcn/ui's
   * leave out its MCP guide and its Blocks: another page or the header links
   * them, and the search and llms.txt still list them under the group.
   */
  unlisted?: readonly DocsPage[]
  /**
   * Pages another group places, which the sidebar and the Menu link again
   * before the group's own pages, as shadcn/ui's AI Elements group starts with
   * its Introduction and its Get Started group links the setup guides (#237).
   * Each reads under `title`, or its navigation name. The search and llms.txt
   * list each page once, under the group that places it. A leading link may
   * also name one of the site's files, such as llms.txt, which shadcn/ui's Get
   * Started links too: it reads outside the sequence of articles and the search.
   */
  leading?: readonly LeadingLink[]
}

/** What a group links before its own pages: a page another group places, or a file of the site. */
export type LeadingLink = LeadingPage | LeadingFile

/**
 * A page a group links again, under another name if it needs one. With
 * `readsHere`, the page reads at this link in the sequence of previous and
 * next pages, not where its group places it, as the AI Elements Introduction
 * leads into Chain of Thought (#237).
 */
export interface LeadingPage {
  page: DocsPage
  title?: string
  readsHere?: boolean
}

/** One of the site's files, by its path under the base path, such as `llms.txt`. */
export interface LeadingFile {
  title: string
  file: string
}

/** A title without the site's name its document title adds, such as `Sidebar 07 block preview`. */
function routeTitle(route: SiteRoute): string {
  return route.page?.title ?? route.metadata.title.replace(new RegExp(` - ${siteName}$`), '')
}

/** One page's line in llms.txt: its title linking its Markdown twin, its description, and a component's registry payload. */
function indexEntry(route: SiteRoute, label?: string): string {
  let description = line(route.metadata.description)
  if (description === '') throw new Error(`${route.url} has no description for llms.txt`)
  let entry = `- [${routeTitle(route)}](${publicUrl(route.metadata.markdown)}): ${label ? `${label} ` : ''}${description}`
  let reference = route.page?.reference
  return reference ? `${entry} Registry item: ${componentReference(reference.name).payload}` : entry
}

/** The pages the AI installation section of llms.txt lists, ahead of the navigation's groups. */
export const aiInstallPages = ['docs/mcp/', 'docs/installation/']

/**
 * The llms.txt index, from the site's route inventory: the project, how an
 * assistant installs a component, then every page and preview once, each
 * title linking its Markdown twin with a one-line description: home and the
 * Create editor, each navigation group's pages, listed or unlisted, the
 * blocks' previews and the Create editor's. The not-found page stays out.
 * A page the index can't place fails, so a page that ships enters it.
 */
export function llmsTxt(routes: readonly SiteRoute[], groups: readonly PageGroup[]): string {
  let byPath = new Map(routes.flatMap((route) => (route.page ? [[route.page.path, route] as const] : [])))
  let placed = new Set<SiteRoute>()
  let take = (route: SiteRoute | undefined, label?: string) => {
    if (!route || placed.has(route)) return []
    placed.add(route)
    return [indexEntry(route, label)]
  }
  let section = (title: string, entries: string[]) =>
    entries.length === 0 ? [] : [`## ${title}\n\n${entries.join('\n')}`]

  let install = [
    ...aiInstallPages.flatMap((path) => take(byPath.get(path))),
    `- [Registry index](${registryIndexUrl}): Every item in shadcn's registry format, as \`@remixcn/<name>\`. Each item's payload is at ${itemUrlTemplate}, which [the installation guide's shadcn setup](${shadcnSetupUrl}) maps in components.json's \`registries\`.`,
    `- [Full docs](${new URL(catalogFiles.llmsFull, homepage).href}): The Markdown of the docs landing and every docs, component and AI Elements page, in one file.`,
  ]
  let site = routes
    .filter((route) => route.kind === 'create' || route.page?.path === '')
    .flatMap((route) => take(route))
  let navigation = groups.flatMap((group) =>
    section(
      group.title,
      [...group.pages, ...(group.unlisted ?? [])].flatMap((page) => take(byPath.get(page.path))),
    ),
  )
  let previews = (kind: RouteKind) =>
    routes.filter((route) => route.kind === kind).flatMap((route) => take(route, 'Preview:'))
  let sections = [
    ...section('Install with an AI assistant', install),
    ...section('Site', site),
    ...navigation,
    ...section('Block previews', previews('block-preview')),
    ...section('Create previews', previews('canvas-preview')),
  ]
  let unplaced = routes.filter((route) => route.kind !== 'not-found' && !placed.has(route))
  if (unplaced.length > 0) {
    throw new Error(
      `llms.txt has no place for ${unplaced.map((route) => route.url).join(', ')}: add it to a navigation group`,
    )
  }

  return `# ${siteName}

> ${seoPhrase}: ${siteName} is a Remix V3 component library whose source you copy into your app and own, with a shadcn registry that shadcn's CLI and MCP server install from.

${siteName} components are source you copy into a Remix 3 app and own. They need only \`remix\`: no React, Tailwind or other runtime package. Install them with shadcn's CLI, \`npx shadcn@latest add @remixcn/<name>\`, once components.json maps "@remixcn" under "registries", or let an AI client find and add them through shadcn's MCP server: the installation and MCP guides below walk through it. Each link opens a page's Markdown.

${sections.join('\n\n')}
`
}

/** llms-full.txt's limit: 4 MiB. The docs' Markdown came to 3.46 MiB when it was set, so it catches a page repeated by mistake, as each Manual's shared files once did. */
export const llmsFullLimit = 4 * 1024 * 1024

/**
 * The room a pull request must leave under `llmsFullLimit`: 64 KiB (#1071).
 * Main's site build once failed when two changes that each fit together
 * passed the limit, so CI refuses a candidate that leaves less, while a
 * site build and a release still stop only at the limit itself.
 */
export const llmsFullMargin = 64 * 1024

/** The room llms-full.txt of `bytes` leaves: under its limit, and above the margin a pull request must keep free. */
export interface LlmsFullRoom {
  bytes: number
  limit: number
  margin: number
  /** The bytes left under the limit, below zero when the file passes it. */
  remaining: number
  /** The most a pull request's llms-full.txt may hold: its limit less the margin. */
  allowed: number
  /** The bytes a pull request must free to keep the margin, zero when it does. */
  toFree: number
}

/** Measures the room llms-full.txt of `bytes` leaves under its limit and the margin a pull request keeps. */
export function llmsFullRoom(bytes: number, { limit = llmsFullLimit, margin = llmsFullMargin } = {}): LlmsFullRoom {
  let allowed = limit - margin
  return { bytes, limit, margin, remaining: limit - bytes, allowed, toFree: Math.max(0, bytes - allowed) }
}

/** The pages llms-full.txt joins: the docs landing and every docs, component and AI Elements page, in the page model's order. */
export function llmsFullRoutes(routes: readonly SiteRoute[]): SiteRoute[] {
  return routes.filter((route) => route.kind === 'page' && route.page!.path.startsWith('docs/'))
}

/**
 * llms-full.txt: a short heading, then the exact Markdown twin of each page
 * `llmsFullRoutes` names, in order, each starting with front matter whose url
 * is the page's canonical URL. It checks the whole UTF-8 text, and fails with
 * its size above `limit`, never cutting it.
 */
export function llmsFullTxt(twins: readonly string[], limit = llmsFullLimit): string {
  let text = `# ${siteName} docs in full

> ${seoPhrase}: the Markdown of every ${siteName} docs page, one after another. Each page starts with front matter whose url is the page it comes from.

${twins.join('\n')}`
  let bytes = new TextEncoder().encode(text)
  if (new TextDecoder('utf-8', { fatal: true }).decode(bytes) !== text) {
    throw new Error(`${catalogFiles.llmsFull} holds text that isn't valid UTF-8`)
  }
  if (bytes.byteLength > limit) {
    throw new Error(
      `${catalogFiles.llmsFull} is ${bytes.byteLength} bytes, over its limit of ${limit} bytes (${+(limit / 1024 / 1024).toFixed(3)} MiB); nothing was cut or written`,
    )
  }
  return text
}

/** The catalog entries and AI Elements patterns without a reference page. The build fails while any is missing. */
export function entriesWithoutPages(pages: readonly DocsPage[]): string[] {
  let documented = new Set(pages.flatMap((page) => (page.reference ? [page.reference.name] : [])))
  return [...catalogNames, ...patternNames].filter((name) => !documented.has(name))
}

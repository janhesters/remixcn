// The site's machine-readable files, built from the same page list as the
// navigation: sitemap.xml for search engines and llms.txt, the index the llmstxt.org convention gives language models,
// with each component's page and registry payload. The static build writes
// them beside the pages, with the registry at r/ and the components.json
// schema at schema/components.json.
import type { DocsPage } from './page.ts'
import { catalogNames, componentReference, patternNames } from './reference.ts'
import { canonicalUrl, homepage, seoPhrase, siteName } from './site.ts'

/** The files, by their path under the site's base path. */
export const catalogFiles = {
  sitemap: 'sitemap.xml',
  llms: 'llms.txt',
} as const

/** The registry index and an item's payload, as the site serves them. */
export const registryIndexUrl = new URL('r/registry.json', homepage).href
export const componentsSchemaUrl = new URL('schema/components.json', homepage).href

function escapeXml(text: string): string {
  return text.replace(/[<>&'"]/g, (character) => `&#${character.charCodeAt(0)};`)
}

/** Every page of the site that search engines may index, by its canonical URL. */
export function sitemap(pages: readonly DocsPage[]): string {
  let urls = pages.map((page) => `  <url><loc>${escapeXml(canonicalUrl(page.path))}</loc></url>`)
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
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

/** The llms.txt index: the project, each navigation group's pages, listed or unlisted, with their summaries, and the registry. */
export function llmsTxt(pages: readonly DocsPage[], groups: readonly PageGroup[]): string {
  let home = pages.find((page) => page.path === '')
  let sections = groups.map((group) => {
    let items = [...group.pages, ...(group.unlisted ?? [])].map((page) => {
      let entry = `- [${page.title}](${canonicalUrl(page.path)}): ${line(page.summary)}`
      return page.reference ? `${entry} Registry item: ${componentReference(page.reference.name).payload}` : entry
    })
    return `## ${group.title}\n\n${items.join('\n')}`
  })

  return `# ${siteName}

> ${seoPhrase}. ${line(home?.summary ?? '')}

RemixCN components are source you copy into a Remix 3 app and own. They need only \`remix\`: no React, Tailwind or other runtime package. Install them with \`npx remixcn add <name>\`, or serve them to an AI client with \`npx remixcn mcp\`.

${sections.join('\n\n')}

## Registry

- [Registry index](${registryIndexUrl}): every item in shadcn's registry format, as \`@remixcn/<name>\`.
- Item payloads: ${new URL('r/{name}.json', homepage).href}
- [components.json schema](${componentsSchemaUrl})
`
}

/** The catalog entries and AI Elements patterns without a reference page. The build fails while any is missing. */
export function entriesWithoutPages(pages: readonly DocsPage[]): string[] {
  let documented = new Set(pages.flatMap((page) => (page.reference ? [page.reference.name] : [])))
  return [...catalogNames, ...patternNames].filter((name) => !documented.has(name))
}

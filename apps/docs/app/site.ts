// The site's name, phrase and URLs (C-976, C-981, R-1202). GitHub Pages
// serves the site at the root of remixcn.com. Every page and asset URL starts
// with basePath, the homepage's path, and the local preview serves the same
// files under it.

import { homepage } from '../../../packages/cli/src/homepage.ts'

export const siteName = 'RemixCN'
export const seoPhrase = 'shadcn components for Remix V3'
export const siteTitle = `${siteName} - ${seoPhrase}`
export { homepage }
export const basePath = new URL(homepage).pathname
export const repository = 'https://github.com/janhesters/remixcn'
/** The article index the search loads when it opens, a static file under the base path. */
export const searchIndexUrl = `${basePath}search-index.json`

/**
 * The URL of a page on the site, such as `href('docs/cli/')`. A page path
 * ends in a slash, so a static host serves its `index.html` without a
 * redirect; a fragment may follow.
 */
export function href(path = ''): string {
  let [page = '', fragment] = path.split('#', 2)
  if (page !== '' && (!/^[a-z0-9-]+(\/[a-z0-9-]+)*\/$/.test(page) || page.includes('..'))) {
    throw new Error(`"${path}" is not a page path: use lowercase segments that end in a slash, such as docs/cli/`)
  }
  return `${basePath}${page}${fragment === undefined ? '' : `#${fragment}`}`
}

/**
 * The URL of a page's Markdown twin, after shadcn/ui's: the page's path
 * without its slash, ending in `.md`, such as `/docs/components/button.md`
 * for `docs/components/button/`. Home and the docs landing are folders' own
 * files, `/index.md` and `/docs/index.md`; `/docs.md`, the docs landing's
 * earlier URL, stays as an alias with the same content (`markdownAliases`).
 */
export function markdownHref(path: string): string {
  if (path.includes('#')) throw new Error(`"${path}" is no page's path: a fragment has no Markdown file`)
  let url = href(path)
  if (path === '' || path === docsLandingPath) return `${url}index.md`
  return `${url.slice(0, -1)}.md`
}

/** The docs landing, the Introduction, whose Markdown twin is `/docs/index.md`. */
export const docsLandingPath = 'docs/'

/** Earlier Markdown URLs that keep serving the same bytes as a page's twin, by the page's path. */
export const markdownAliases: ReadonlyArray<{ path: string; url: string }> = [
  { path: docsLandingPath, url: `${basePath}docs.md` },
]

/** The Markdown twin of the page a static host shows for an address the site doesn't have. */
export const notFoundMarkdownHref = `${basePath}404.md`

/**
 * The Markdown file that holds an item's own files as a Manual shows them,
 * ready to copy with their relative imports, such as `/manual/styles.md`.
 * A page's Markdown twin links it for a file another item ships.
 */
export function manualHref(item: string): string {
  return `${basePath}manual/${item}.md`
}

/** The public URL of a URL path under the base path, such as a preview page or a Markdown file. */
export function publicUrl(url: string): string {
  if (!url.startsWith(basePath)) throw new Error(`${url} is outside ${basePath}`)
  return new URL(url, homepage).href
}

/** The absolute URL of a page on the approved homepage, for canonical and social tags. */
export function canonicalUrl(path: string): string {
  return new URL(href(path), homepage).href
}

// What search engines and link previews read about each HTML page the site
// emits (R-1221, R-1226): its document title and description, its canonical
// URL or noindex, its share image with the text it shows and its alt text,
// and its structured data. The pages, the blocks' and the Create editor's
// preview pages and the not-found page each get theirs from the same page
// model, component references and block catalog the page renders from, so the
// head, the share image and the sitemap can't disagree.
import type { SiteBlock } from './blocks.ts'
import type { DocsPage } from './page.ts'
import { crumbsFor } from './pages.ts'
import {
  basePath,
  canonicalUrl,
  homepage,
  href,
  markdownHref,
  notFoundMarkdownHref,
  publicUrl,
  repository,
  siteName,
  siteTitle,
} from './site.ts'

/** A page's share image, which shows the page's document title and description. */
export interface ShareImage {
  /** The image's path under the base path, such as `og/docs/components/button.png`. */
  file: string
  /** What it shows, for readers who can't see it. */
  alt: string
}

export interface PageMetadata {
  /** The document title, which the social tags repeat. */
  title: string
  description: string
  /** The page path of its canonical URL, or undefined for a page search engines skip, such as a preview. */
  path?: string
  /** The page's public URL: its canonical URL, or a preview's or the not-found page's own. */
  url: string
  /** The URL of its Markdown twin, which its head links as its alternate, such as `/docs/components/button.md`. */
  markdown: string
  image: ShareImage
  /** Structured data for search engines, each object one JSON-LD script. */
  structuredData: object[]
}

/** The width and height of every share image. */
export const shareImageDimensions = { width: 1200, height: 630 } as const

/** Adds the site's name to a title that doesn't say it. */
export function withSiteName(title: string): string {
  return title.includes(siteName) ? title : `${title} - ${siteName}`
}

/** The share image file of a page path, such as `og/docs/components/button.png`, and `og/home.png` for home. */
export function shareImageFile(path: string): string {
  if (path === '') return 'og/home.png'
  if (!path.endsWith('/')) throw new Error(`"${path}" is not a page path`)
  return `og/${path.slice(0, -1)}.png`
}

/** The share image file of the not-found page, which has no path of its own. */
export const notFoundImageFile = 'og/404.png'

function shareImage(file: string, title: string): ShareImage {
  return {
    file,
    alt: `${title}: ${siteName}'s link preview, with the title in large type over its description and the ${siteName} mark in the corner.`,
  }
}

/** The license file of the repository, which says MIT. */
export const licenseUrl = `${repository}/blob/main/LICENSE`

/** The project as schema.org's SoftwareSourceCode, which names its repository and license. */
export function projectStructuredData(description: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: siteName,
    description,
    url: homepage,
    codeRepository: repository,
    license: licenseUrl,
    programmingLanguage: 'TypeScript',
    runtimePlatform: 'Remix 3',
  }
}

/** A trail of pages as schema.org's BreadcrumbList, each by its name and canonical URL, the current page last. */
export function breadcrumbStructuredData(trail: Array<{ name: string; path: string }>): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: canonicalUrl(crumb.path),
    })),
  }
}

/** The trail from home to a page: Home, the pages above it in the docs hierarchy, then the page under its crumb name. */
export function breadcrumbTrail(
  page: Pick<DocsPage, 'path' | 'title' | 'crumbTitle'>,
): Array<{ name: string; path: string }> {
  return [
    { name: 'Home', path: '' },
    ...crumbsFor(page.path).map((crumb) => ({ name: crumb.title, path: crumb.path })),
    { name: page.crumbTitle ?? page.title, path: page.path },
  ]
}

/** The title search results show for a page, before the site's name: its own search title, or its heading. */
export function searchTitle(page: Pick<DocsPage, 'title' | 'seo'>): string {
  return page.seo?.title ?? page.title
}

/** The metadata of a page of the site: home keeps the site title, and every other page names its subject. */
export function docsPageMetadata(page: DocsPage): PageMetadata {
  let home = page.path === ''
  let title = home ? siteTitle : withSiteName(searchTitle(page))
  let description = page.seo?.description ?? page.summary
  return {
    title,
    description,
    path: page.path,
    url: canonicalUrl(page.path),
    markdown: markdownHref(page.path),
    image: shareImage(shareImageFile(page.path), title),
    structuredData: home ? [projectStructuredData(description)] : [breadcrumbStructuredData(breadcrumbTrail(page))],
  }
}

/** A page of its own that search engines index but the page model doesn't list, such as the Create editor. */
export function standalonePageMetadata(page: {
  path: string
  title: string
  seoTitle: string
  summary: string
}): PageMetadata {
  let title = withSiteName(page.seoTitle)
  return {
    title,
    description: page.summary,
    path: page.path,
    url: canonicalUrl(page.path),
    markdown: markdownHref(page.path),
    image: shareImage(shareImageFile(page.path), title),
    structuredData: [breadcrumbStructuredData(breadcrumbTrail({ path: page.path, title: page.title }))],
  }
}

/** A block's preview page, which a collection frames and search engines skip. */
export function blockPreviewMetadata(block: Pick<SiteBlock, 'title' | 'description' | 'previewPath'>): PageMetadata {
  let title = withSiteName(`${block.title} block preview`)
  let description = `${block.description} A live preview of the ${block.title} block, built from ${siteName} components for Remix V3.`
  return {
    title,
    description,
    url: publicUrl(href(block.previewPath)),
    markdown: markdownHref(block.previewPath),
    image: shareImage(shareImageFile(block.previewPath), title),
    structuredData: [],
  }
}

/** The page the gallery frames in place of a block's preview page, which search engines skip too. */
export function blockFrameMetadata(block: Pick<SiteBlock, 'title' | 'description'> & { path: string }): PageMetadata {
  let title = withSiteName(`${block.title} block preview in the gallery`)
  let description = `${block.description} The ${block.title} block as the Blocks gallery frames it, built from ${siteName} components for Remix V3.`
  return {
    title,
    description,
    url: publicUrl(href(block.path)),
    markdown: markdownHref(block.path),
    image: shareImage(shareImageFile(block.path), title),
    structuredData: [],
  }
}

const canvasKinds: Record<string, string> = { Components: 'component', 'AI Elements': 'pattern', Blocks: 'block' }

/** A canvas of the Create editor alone, which its frame shows and search engines skip. Its kind keeps the base Message apart from the AI Elements one. */
export function canvasPreviewMetadata(canvas: { title: string; group: string; previewPath: string }): PageMetadata {
  let kind = canvasKinds[canvas.group]
  let name = kind ? `${canvas.title} ${kind}` : canvas.title
  let title = withSiteName(`${name} preview in Create`)
  let description = `The ${name} as the ${siteName} Create editor shows it, in the theme preset you pick: style, colors, fonts, radius and menus.`
  return {
    title,
    description,
    url: publicUrl(href(canvas.previewPath)),
    markdown: markdownHref(canvas.previewPath),
    image: shareImage(shareImageFile(canvas.previewPath), title),
    structuredData: [],
  }
}

/** The page a static host shows for an address the site doesn't have. Search engines skip it. */
export function notFoundMetadata(summary: string): PageMetadata {
  let title = withSiteName('Page not found')
  return {
    title,
    description: summary,
    url: publicUrl(`${basePath}404.html`),
    markdown: notFoundMarkdownHref,
    image: shareImage(notFoundImageFile, title),
    structuredData: [],
  }
}

/** JSON for a script element: `<` and `>` escaped, so no text in it can close the element. */
export function structuredDataScript(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026')
}

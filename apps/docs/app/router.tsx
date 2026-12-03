// Renders the site the way a Remix app does: each page through the render
// middleware, which resolves client entries, and the stylesheets and browser
// modules through Remix's asset server. The local server serves it on demand,
// and the static build fetches every page and asset from it once.
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { render } from 'remix/middleware/render'
import { createRouter } from 'remix/router'

import { allBlocks } from './blocks.ts'
import { adaptiveMarkSvg, brandFiles, rasterIcons, rootFileUrl, webManifest } from './brand.ts'
import { catalogFiles, entriesWithoutPages, llmsTxt, robotsTxt, sitemap } from './catalog.ts'
import type { PageDates } from './catalog.ts'
import { createCanvases, createItems, createMetadata, createNoticesUrl, createPath, presetNotices } from './create.tsx'
import {
  BlockViewDocument,
  CreateDocument,
  CreatePreviewDocument,
  DocsDocument,
  NotFoundDocument,
  notFoundSummary,
} from './document.tsx'
import type { BlockPage, SiteAssets } from './document.tsx'
import { renderIcon, renderShareImage } from './images.ts'
import { articleMarkdown } from './markdown.ts'
import { blockPreviewMetadata, canvasPreviewMetadata, docsPageMetadata, notFoundMetadata } from './metadata.ts'
import type { PageMetadata } from './metadata.ts'
import { articles, navigationGroups, pages, searchEntries } from './pages.ts'
import { createSearchIndex } from './search-index.ts'
import { basePath, canonicalUrl, href, markdownHref, searchIndexUrl } from './site.ts'
import pageDates from './sitemap-dates.json' with { type: 'json' }

const root = fileURLToPath(new URL('../../../', import.meta.url))

// theme.css comes first, so its @layer statement orders the layers.
const stylesheets = ['registry/lib/theme.css', 'apps/docs/app/public/docs.css']
// Only Create's preview documents load it, so no other page names a preset font.
const createStylesheet = 'apps/docs/app/public/create-assets.css'
const entry = 'apps/docs/app/public/entry.ts'

/** The URL of the page a static host shows for a path the site doesn't have. */
export const notFoundPath = `${basePath}404.html`

function listModules(directory: string, pattern: RegExp) {
  return readdirSync(join(root, directory))
    .filter((file) => pattern.test(file) && !file.includes('.test.'))
    .map((file) => `${directory}${file}`)
}

/**
 * Every module a page may hydrate: the site's own client entries, every
 * component example, and every block's files. Each page carries one import map for all of them, so a
 * page that Remix's runtime opens in place needs no new mappings, also in
 * browsers that support only one import map.
 */
function clientModules() {
  return [
    ...listModules('apps/docs/app/public/', /\.tsx?$/),
    ...listModules('registry/examples/', /\.tsx$/),
    ...allBlocks.flatMap((block) => block.files.map((file) => file.path)),
  ]
}

type Respond = () => Response

const respond =
  (body: string | Uint8Array<ArrayBuffer>, type: string): Respond =>
  () =>
    new Response(body, { headers: { 'Content-Type': type } })

/** The machine-readable files, by their URL, with their type and their text: robots.txt and the sitemap of the indexed pages, and llms.txt. */
function catalogResponses(indexed: readonly string[]) {
  return new Map<string, Respond>([
    [`${basePath}${catalogFiles.robots}`, respond(robotsTxt(), 'text/plain; charset=utf-8')],
    [
      `${basePath}${catalogFiles.sitemap}`,
      respond(sitemap(indexed, pageDates as PageDates), 'application/xml; charset=utf-8'),
    ],
    [`${basePath}${catalogFiles.llms}`, respond(llmsTxt(pages, navigationGroups), 'text/plain; charset=utf-8')],
  ])
}

/** The icons and the web app manifest at the site's root, drawn from the mark. */
function brandResponses() {
  let home = pages.find((page) => page.path === '')!
  let responses = new Map<string, Respond>([
    [rootFileUrl(brandFiles.svgIcon), respond(adaptiveMarkSvg, 'image/svg+xml')],
    [
      rootFileUrl(brandFiles.manifest),
      respond(webManifest(docsPageMetadata(home).description), 'application/manifest+json'),
    ],
  ])
  for (let icon of rasterIcons) {
    let bytes: Uint8Array<ArrayBuffer> | undefined
    responses.set(rootFileUrl(icon.file), () => {
      bytes ??= renderIcon(icon)
      return new Response(bytes, { headers: { 'Content-Type': icon.format === 'ico' ? 'image/x-icon' : 'image/png' } })
    })
  }
  return responses
}

/** An HTML page the site emits, by its URL, with what its head says about it. */
export interface HtmlRoute {
  url: string
  metadata: PageMetadata
}

/** Each page's share image, by its URL, drawn from the title and description its head carries. Two pages never share one. */
function shareImageResponses(routes: readonly HtmlRoute[]) {
  let responses = new Map<string, Respond>()
  for (let { url, metadata } of routes) {
    let imageUrl = `${basePath}${metadata.image.file}`
    if (responses.has(imageUrl)) throw new Error(`${url} has the share image ${imageUrl} of another page`)
    let bytes: Uint8Array<ArrayBuffer> | undefined
    responses.set(imageUrl, () => {
      bytes ??= renderShareImage({ title: metadata.title, description: metadata.description })
      return new Response(bytes, { headers: { 'Content-Type': 'image/png' } })
    })
  }
  return responses
}

export async function createDocsSite() {
  let missing = entriesWithoutPages(pages)
  if (missing.length > 0) {
    throw new Error(
      `These catalog entries have no component page: ${missing.join(', ')}. Add one to content/components.tsx.`,
    )
  }

  let assets = createAssetServer({
    rootDir: root,
    basePath: `${basePath}assets`,
    // Bun keeps packages in node_modules/.bun. Mounting it directly keeps the
    // dot directory out of the URLs a static host serves.
    mounts: {
      docs: 'apps/docs/app',
      registry: 'registry',
      cli: 'packages/cli/src',
      npm: existsSync(join(root, 'node_modules/.bun')) ? 'node_modules/.bun' : 'node_modules',
    },
    allowFiles: [
      'apps/docs/app/**/public/**',
      'registry/ui/**',
      'registry/lib/**',
      'registry/examples/**',
      'registry/blocks/**',
      // The presets the Create editor shares with the installer: they import nothing but each other.
      'packages/cli/src/preset.ts',
      'packages/cli/src/preset-theme.ts',
      'packages/cli/src/preset-palettes.ts',
      'packages/cli/src/color.ts',
      // The preset fonts and icons Create shares with the installer (C-3684, C-3685): data, and the font files.
      'packages/cli/src/preset-fonts.ts',
      'packages/cli/src/preset-font-faces.ts',
      'packages/cli/src/preset-icons.ts',
      'packages/cli/src/preset-icon-glyphs.ts',
      'registry/presets/fonts/**/*.woff2',
    ],
    files: { extensions: ['.woff2'] },
    allowPackages: ['remix'],
    denyFiles: ['**/*.test.*'],
    watch: false,
  })

  let script = await assets.getScriptEntry(entry)
  let site: SiteAssets = {
    stylesheets: await Promise.all(stylesheets.map((file) => assets.getHref(file))),
    createStylesheet: await assets.getHref(createStylesheet),
    createNotices: createNoticesUrl,
    script: { ...script, importMap: await assets.getImportMap([entry, ...clientModules()]) },
  }

  let router = createRouter({ middleware: [render({ assets })] })
  router.get(
    `${basePath}assets/*`,
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )
  // The HTML this router renders for a page, which the search index and the Markdown files read.
  let renderPage = async (url: string) => {
    let response = await router.fetch(new Request(new URL(url, 'http://localhost')))
    if (response.status !== 200) throw new Error(`${url} answered ${response.status}, not 200`)
    return response.text()
  }
  // Read once, from the pages this router renders, the first time anyone asks.
  let searchIndex: Promise<string> | undefined
  router.get(createNoticesUrl, () => {
    return new Response(presetNotices(root), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
  })
  router.get(searchIndexUrl, async () => {
    searchIndex ??= createSearchIndex(searchEntries, renderPage).then((index) => JSON.stringify(index))
    return new Response(await searchIndex, { headers: { 'Content-Type': 'application/json; charset=utf-8' } })
  })
  // Each article's Markdown, read from its page as the router renders it now.
  for (let page of articles) {
    router.get(markdownHref(page.path), async () => {
      let markdown = articleMarkdown(await renderPage(href(page.path)), {
        title: page.title,
        description: page.summary,
        url: canonicalUrl(page.path),
      })
      return new Response(markdown, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
    })
  }
  for (let page of pages) {
    router.get(href(page.path), (context) => context.render(<DocsDocument page={page} assets={site} />))
  }
  let previews = await Promise.all(
    allBlocks.map(async (block) => {
      let module = await import(new URL(`../../../${block.files[0]!.path}`, import.meta.url).href)
      return { url: block.preview, block, Page: module.Page as BlockPage }
    }),
  )
  for (let preview of previews) {
    router.get(preview.url, (context) =>
      context.render(<BlockViewDocument block={preview.block} Page={preview.Page} assets={site} />),
    )
  }
  let canvases = await createCanvases()
  let items = createItems(canvases)
  router.get(href(createPath), (context) => context.render(<CreateDocument items={items} assets={site} />))
  for (let canvas of canvases) {
    router.get(canvas.preview, (context) => context.render(<CreatePreviewDocument canvas={canvas} assets={site} />))
  }
  // Every HTML page the site emits, with its metadata: the pages, the blocks' previews, the Create editor and its canvases, then the not-found page.
  let routes: HtmlRoute[] = [
    ...pages.map((page) => ({ url: href(page.path), metadata: docsPageMetadata(page) })),
    ...previews.map((preview) => ({ url: preview.url, metadata: blockPreviewMetadata(preview.block) })),
    { url: href(createPath), metadata: createMetadata },
    ...canvases.map((canvas) => ({ url: canvas.preview, metadata: canvasPreviewMetadata(canvas) })),
    { url: notFoundPath, metadata: notFoundMetadata(notFoundSummary) },
  ]
  let indexed = routes.flatMap((route) => (route.metadata.path === undefined ? [] : [route.metadata.path]))
  let files = new Map([...catalogResponses(indexed), ...brandResponses(), ...shareImageResponses(routes)])
  for (let [url, answer] of files) router.get(url, answer)
  let pageUrls = routes.map((route) => route.url).filter((url) => url !== notFoundPath)
  router.get('*', (context) => {
    // A static host redirects a directory without its slash; so does this server.
    let withSlash = `${context.url.pathname}/`
    if (pageUrls.includes(withSlash)) {
      return new Response(null, { status: 301, headers: { Location: withSlash } })
    }
    return context.render(<NotFoundDocument assets={site} />, { status: 404 })
  })

  return {
    fetch: (request: Request) => router.fetch(request),
    /** The URL of every page, the blocks' preview pages, the Create editor and its canvases, then the not-found page. */
    urls: routes.map((route) => route.url),
    /** Every HTML page with its metadata, which the share images and the sitemap are made from. */
    routes,
    /** The URLs of the data files the pages load and the machine-readable files, such as the search's article index, robots.txt, sitemap.xml, each article's Markdown, the icons, the manifest and the share images, written as they are. */
    files: [searchIndexUrl, createNoticesUrl, ...files.keys(), ...articles.map((page) => markdownHref(page.path))],
    /** The asset server, so the static build can follow each script's imports. */
    assets,
    close: () => assets.close(),
  }
}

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

import { allBlocks, blockCategories, loadBlockPage } from './blocks.ts'
import type { BlockPage, BlockPageProps, SiteBlock } from './blocks.ts'
import { allCharts } from './charts.ts'
import { brandFiles, faviconSvg, oneColourMarkSvg, rasterIcons, rootFileUrl, webManifest } from './brand.ts'
import {
  catalogFiles,
  entriesWithoutPages,
  llmsFullLimit,
  llmsFullRoutes,
  llmsFullTxt,
  llmsTxt,
  registryIndexPath,
  registryIndexUrl,
  robotsTxt,
  sitemap,
} from './catalog.ts'
import type { PageDates, SiteRoute } from './catalog.ts'
import {
  createCanvases,
  createItems,
  createMetadata,
  createNoticesUrl,
  createPath,
  createTitle,
  presetNotices,
} from './create.tsx'
import {
  BlockViewDocument,
  CreateDocument,
  CreatePreviewDocument,
  DocsDocument,
  NotFoundDocument,
  notFoundSummary,
} from './document.tsx'
import type { SiteAssets } from './document.tsx'
import { renderIcon, renderShareImage } from './images.ts'
import { manualItems, manualSources } from './reference.ts'
import { manualMarkdown, pageMarkdown } from './markdown.ts'
import type { MarkdownRoot } from './markdown.ts'
import {
  blockFrameMetadata,
  blockPreviewMetadata,
  canvasPreviewMetadata,
  docsPageMetadata,
  notFoundMetadata,
} from './metadata.ts'
import type { PageMetadata } from './metadata.ts'
import { navigationGroups, pages, searchEntries } from './pages.ts'
import { docsHtmlCacheControl } from './public/docs-nav.ts'
import { createSearchIndex } from './search-index.ts'
import { basePath, href, manualHref, markdownAliases, markdownHref, publicUrl, searchIndexUrl } from './site.ts'
import pageDates from './sitemap-dates.json' with { type: 'json' }

const root = fileURLToPath(new URL('../../../', import.meta.url))

// theme.css comes first, so its @layer statement orders the layers.
const stylesheets = ['registry/lib/theme.css', 'apps/docs/app/public/docs.css']
// Only Create's preview documents load it, so no other page names a preset font.
const createStylesheet = 'apps/docs/app/public/create-assets.css'
const entry = 'apps/docs/app/public/entry.ts'
const devEntry = 'apps/docs/app/dev/entry.ts'

/** The URL of the page a static host shows for a path the site doesn't have. */
export const notFoundPath = `${basePath}404.html`

function listModules(directory: string, pattern: RegExp) {
  return readdirSync(join(root, directory))
    .filter((file) => pattern.test(file) && !file.includes('.test.'))
    .map((file) => `${directory}${file}`)
}

/**
 * Every module a page may hydrate: the site's own client entries, every
 * component example, every gallery chart, and every block's files. Each page carries one import map for all of them, so a
 * page that Remix's runtime opens in place needs no new mappings, also in
 * browsers that support only one import map.
 */
function clientModules() {
  return [
    ...listModules('apps/docs/app/public/', /\.tsx?$/),
    ...listModules('registry/examples/', /\.tsx$/),
    ...allCharts.map((chart) => chart.file),
    ...allBlocks.flatMap((block) => block.files.map((file) => file.path)),
  ]
}

type Respond = () => Response | Promise<Response>

interface RenderedPage {
  status: number
  headers: Headers
  body: Uint8Array<ArrayBuffer>
}

/**
 * Each HTML page, rendered once through a request of the cache's own, which no
 * reader holds, so a reader who cancels never cuts the render short. Every
 * reader, the page's Markdown twin and the search index get the same bytes,
 * and the static build writes the very page its twin was read from. A render
 * that fails or answers with a server error is tried again on the next request.
 */
function createPageCache(fetch: (request: Request) => Promise<Response>, { enabled = true } = {}) {
  let own = new WeakSet<Request>()
  let rendered = new Map<string, Promise<RenderedPage>>()
  let fetchPage = (url: string) => {
    let request = new Request(new URL(url, 'http://localhost'))
    own.add(request)
    return fetch(request).then(async (response) => {
      let body = new Uint8Array(await response.arrayBuffer())
      if (response.status >= 500) throw new Error(`${url} answered ${response.status}`)
      return { status: response.status, headers: response.headers, body }
    })
  }
  let load = (url: string) => {
    if (!enabled) return fetchPage(url)
    let page = rendered.get(url)
    if (!page) {
      page = fetchPage(url)
      rendered.set(url, page)
      page.catch(() => rendered.delete(url))
    }
    return page
  }
  return {
    /** Answers a reader of the page at `url` from the cache, and the cache's own request with a render. */
    async serve(url: string, request: Request, render: () => Response | Promise<Response>) {
      if (!enabled || own.has(request)) return render()
      let { status, headers, body } = await load(url)
      return new Response(body, { status, headers })
    },
    /** The HTML of the page at `url`, which must answer `status`. */
    async html(url: string, status = 200) {
      let page = await load(url)
      if (page.status !== status) throw new Error(`${url} answered ${page.status}, not ${status}`)
      return new TextDecoder().decode(page.body)
    },
  }
}

const respond =
  (body: string | Uint8Array<ArrayBuffer>, type: string): Respond =>
  () =>
    new Response(body, { headers: { 'Content-Type': type } })

const textType = 'text/plain; charset=utf-8'
const markdownType = 'text/markdown; charset=utf-8'

/** robots.txt and the sitemap of the indexed pages, by their URL, with their type and their text. */
function catalogResponses(indexed: readonly string[]) {
  return new Map<string, Respond>([
    [`${basePath}${catalogFiles.robots}`, respond(robotsTxt(), textType)],
    [
      `${basePath}${catalogFiles.sitemap}`,
      respond(sitemap(indexed, pageDates as PageDates), 'application/xml; charset=utf-8'),
    ],
  ])
}

/** The icons and the web app manifest at the site's root, drawn from the mark. */
function brandResponses() {
  let home = pages.find((page) => page.path === '')!
  let responses = new Map<string, Respond>([
    [rootFileUrl(brandFiles.svgIcon), respond(faviconSvg, 'image/svg+xml')],
    [rootFileUrl(brandFiles.oneColourMark), respond(oneColourMarkSvg, 'image/svg+xml')],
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
export type HtmlRoute = SiteRoute

/** Where a route's Markdown twin reads its text from. */
function markdownRoot(route: SiteRoute): MarkdownRoot {
  if (route.kind === 'create') return 'main'
  if (route.kind === 'block-preview' || route.kind === 'canvas-preview') return 'body'
  return route.page?.landing ? 'landing' : 'article'
}

/** A Markdown link to the twin of the page at `path`, under its title. */
function twinLink(path: string) {
  let title = path === createPath ? createTitle : pages.find((candidate) => candidate.path === path)?.title
  if (title === undefined) throw new Error(`No page has the path ${path}`)
  return `[${title}](${publicUrl(markdownHref(path))})`
}

/** A block's preview page, or the page the gallery frames in its place, with the props it gives the block. */
interface PreviewPage {
  url: string
  block: SiteBlock
  Page: BlockPage
  metadata: PageMetadata
  props?: BlockPageProps
}

/** What a block's preview twin adds: the command that adds the block, and the collection page that shows its source. */
function blockNotes(block: SiteBlock): string[] {
  let category = blockCategories.find((candidate) => candidate.name === block.category)!
  return [
    `A live preview of the ${block.title} block. Add it with \`${block.command}\`. ${twinLink(category.path)} shows its source and the other ${category.title} blocks.`,
  ]
}

/** What a canvas's preview twin adds: the page that documents what it shows. */
function canvasNotes(canvas: { name: string; group: string }): string[] {
  let block = allBlocks.find((candidate) => candidate.name === canvas.name)
  let documentation =
    canvas.group === 'Blocks' && block
      ? blockCategories.find((category) => category.name === block.category)!.path
      : canvas.group === 'Components' || canvas.group === 'AI Elements'
        ? pages.find((page) => page.reference?.name === canvas.name)!.path
        : createPath
  return [`A live preview in the Create editor. ${twinLink(documentation)} documents what it shows.`]
}

export interface DocsSiteOptions {
  /** llms-full.txt's limit in bytes, which only a test lowers. */
  llmsFullLimit?: number
  /** Enables supervised Bun HMR development mode (asset watching, componentHmr(), uncached renders, no-store). */
  dev?: boolean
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

export async function createDocsSite(options: DocsSiteOptions = {}) {
  let fullLimit = options.llmsFullLimit ?? llmsFullLimit
  let isDev = options.dev ?? false
  let activeEntry = isDev ? devEntry : entry
  let missing = entriesWithoutPages(pages)
  if (missing.length > 0) {
    throw new Error(
      `These catalog entries have no component page: ${missing.join(', ')}. Add one to content/components.tsx.`,
    )
  }

  let devLoaders = isDev ? [(await import('remix/component-hmr/assets')).componentHmr()] : undefined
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
      ...(isDev ? ['apps/docs/app/dev/**'] : []),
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
    watch: isDev,
    hmr: isDev
      ? {
          channel: async () => (await import('remix/bun-hmr/runtime')).createBrowserHmrChannel(),
          moduleImporter: 'remix/multiple-import-maps-polyfill',
        }
      : undefined,
    scripts: devLoaders ? { loaders: devLoaders } : undefined,
  })

  let buildSiteAssets = async (): Promise<SiteAssets> => {
    let script = await assets.getScriptEntry(activeEntry)
    let [sheetHrefs, createSheetHref, importMap] = await Promise.all([
      Promise.all(stylesheets.map((file) => assets.getHref(file))),
      assets.getHref(createStylesheet),
      assets.getImportMap([activeEntry, ...clientModules()]),
    ])
    return {
      stylesheets: sheetHrefs,
      createStylesheet: createSheetHref,
      createNotices: createNoticesUrl,
      ...(isDev ? { searchIndex: `${searchIndexUrl}?v=${Date.now()}` } : {}),
      script: { ...script, importMap },
    }
  }
  let cachedSiteAssets = isDev ? undefined : await buildSiteAssets()
  let siteAssets = () => (cachedSiteAssets ? Promise.resolve(cachedSiteAssets) : buildSiteAssets())

  let router = createRouter({ middleware: [render({ assets })] })
  let cache = createPageCache((request) => router.fetch(request), { enabled: !isDev })
  let docsHeaders = { 'Cache-Control': isDev ? 'no-store' : docsHtmlCacheControl }
  let devNoStoreHeaders = isDev ? { 'Cache-Control': 'no-store' } : undefined
  router.get(
    `${basePath}assets/*`,
    async ({ request }) => (await assets.fetch(request)) ?? new Response('Not found', { status: 404 }),
  )
  // The HTML this router renders for a page, which the search index and the Markdown files read.
  let renderPage = (url: string, status = 200) => cache.html(url, status)
  // Read once in production/build; recomputed fresh in supervised Bun HMR dev mode.
  let searchIndex: Promise<string> | undefined
  router.get(createNoticesUrl, () => {
    return new Response(presetNotices(root), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
  })
  router.get(searchIndexUrl, async () => {
    let payload = isDev
      ? await createSearchIndex(searchEntries, renderPage).then((index) => JSON.stringify(index))
      : await (searchIndex ??= createSearchIndex(searchEntries, renderPage).then((index) => JSON.stringify(index)))
    return new Response(payload, {
      headers: { 'Content-Type': 'application/json; charset=utf-8', ...devNoStoreHeaders },
    })
  })
  for (let page of pages) {
    let url = href(page.path)
    router.get(url, (context) =>
      cache.serve(url, context.request, async () =>
        context.render(<DocsDocument page={page} assets={await siteAssets()} />, {
          headers: docsHeaders,
        }),
      ),
    )
  }
  // Each block's preview page, then the page the gallery frames in its place, where it has one.
  let previews = (
    await Promise.all(
      allBlocks.map(async (block): Promise<PreviewPage[]> => {
        let Page = await loadBlockPage(block)
        let preview = { url: block.preview, block, Page, metadata: blockPreviewMetadata(block) }
        let { frame } = block
        if (!frame) return [preview]
        let metadata = blockFrameMetadata({ ...block, path: frame.path })
        return [preview, { url: frame.url, block, Page, metadata, props: frame.props }]
      }),
    )
  ).flat()
  for (let preview of previews) {
    router.get(preview.url, (context) =>
      cache.serve(preview.url, context.request, async () =>
        context.render(
          <BlockViewDocument
            metadata={preview.metadata}
            Page={preview.Page}
            props={preview.props}
            assets={await siteAssets()}
          />,
          devNoStoreHeaders ? { headers: devNoStoreHeaders } : undefined,
        ),
      ),
    )
  }
  let canvases = await createCanvases()
  let items = createItems(canvases)
  router.get(href(createPath), (context) =>
    cache.serve(href(createPath), context.request, async () =>
      context.render(
        <CreateDocument items={items} assets={await siteAssets()} />,
        devNoStoreHeaders ? { headers: devNoStoreHeaders } : undefined,
      ),
    ),
  )
  for (let canvas of canvases) {
    router.get(canvas.preview, (context) =>
      cache.serve(canvas.preview, context.request, async () =>
        context.render(
          <CreatePreviewDocument canvas={canvas} assets={await siteAssets()} />,
          devNoStoreHeaders ? { headers: devNoStoreHeaders } : undefined,
        ),
      ),
    )
  }
  // Every HTML page the site emits, with its metadata: the pages, the blocks' previews, the Create editor and its canvases, then the not-found page.
  let routes: SiteRoute[] = [
    ...pages.map((page) => ({ url: href(page.path), kind: 'page' as const, metadata: docsPageMetadata(page), page })),
    ...previews.map((preview) => ({
      url: preview.url,
      kind: 'block-preview' as const,
      metadata: preview.metadata,
      notes: blockNotes(preview.block),
    })),
    { url: href(createPath), kind: 'create', metadata: createMetadata },
    ...canvases.map((canvas) => ({
      url: canvas.preview,
      kind: 'canvas-preview' as const,
      metadata: canvasPreviewMetadata(canvas),
      notes: canvasNotes(canvas),
    })),
    { url: notFoundPath, kind: 'not-found', metadata: notFoundMetadata(notFoundSummary) },
  ]
  // Each page's Markdown twin, read once from the HTML this router renders for it in production/build,
  // or regenerated fresh on each request in supervised Bun HMR development mode.
  let twins = new Map<SiteRoute, Promise<string>>()
  let renderTwin = (route: SiteRoute) =>
    renderPage(route.url, route.kind === 'not-found' ? 404 : 200).then((html) =>
      pageMarkdown(
        html,
        {
          title: route.page?.title ?? route.metadata.title,
          description: route.page?.summary ?? route.metadata.description,
          url: route.metadata.url,
        },
        markdownRoot(route),
        { notes: route.notes, demos: route.kind === 'block-preview' || route.kind === 'canvas-preview' },
      ),
    )
  let twin = (route: SiteRoute) => {
    if (isDev) return renderTwin(route)
    let markdown = twins.get(route)
    if (!markdown) {
      markdown = renderTwin(route)
      twins.set(route, markdown)
    }
    return markdown
  }
  let markdownFiles = new Map<string, Respond>()
  let markdownResponse = (route: SiteRoute) => async () =>
    new Response(await twin(route), { headers: { 'Content-Type': markdownType, ...devNoStoreHeaders } })
  for (let route of routes) markdownFiles.set(route.metadata.markdown, markdownResponse(route))
  for (let alias of markdownAliases) {
    let route = routes.find((candidate) => candidate.page?.path === alias.path)!
    markdownFiles.set(alias.url, markdownResponse(route))
  }
  // Each item's own files, ready to copy, which a Manual's twin links for a file another item ships.
  for (let item of manualItems) {
    let url = manualHref(item.name)
    markdownFiles.set(
      url,
      respond(manualMarkdown({ ...item, url: publicUrl(url) }, manualSources(item.name)), markdownType),
    )
  }
  let llms = llmsTxt(routes, navigationGroups)
  let llmsFull = async () => {
    try {
      let bundled = await Promise.all(llmsFullRoutes(routes).map((route) => twin(route)))
      return new Response(llmsFullTxt(bundled, fullLimit), {
        headers: { 'Content-Type': textType },
      })
    } catch (error) {
      return new Response(error instanceof Error ? error.message : String(error), {
        status: 500,
        headers: { 'Content-Type': textType },
      })
    }
  }
  let indexed = routes.flatMap((route) => (route.metadata.path === undefined ? [] : [route.metadata.path]))
  let files = new Map<string, Respond>([
    [`${basePath}${catalogFiles.llmsFull}`, llmsFull],
    [`${basePath}${catalogFiles.llms}`, respond(llms, textType)],
    ...catalogResponses(indexed),
    ...markdownFiles,
    ...brandResponses(),
    ...shareImageResponses(routes),
  ])
  for (let [url, answer] of files) router.get(url, answer)
  // The static build writes the registry's index beside the pages, where the Components page links it (#943).
  // Served on demand, without that build, the link leads to the published index.
  router.get(registryIndexPath, () => Response.redirect(registryIndexUrl, 307))
  let pageUrls = routes.map((route) => route.url).filter((url) => url !== notFoundPath)
  router.get('*', (context) => {
    // A static host redirects a directory without its slash; so does this server.
    let withSlash = `${context.url.pathname}/`
    if (pageUrls.includes(withSlash)) {
      return new Response(null, { status: 301, headers: { Location: withSlash } })
    }
    // Every unknown path shows the one not-found page, which the static build writes as 404.html.
    return cache.serve(notFoundPath, context.request, async () =>
      context.render(<NotFoundDocument assets={await siteAssets()} />, { status: 404, headers: devNoStoreHeaders }),
    )
  })

  return {
    fetch: (request: Request) => router.fetch(request),
    /** The URL of every page, the blocks' preview pages, the Create editor and its canvases, then the not-found page. */
    urls: routes.map((route) => route.url),
    /** Every HTML page with its metadata, which the share images and the sitemap are made from. */
    routes,
    /** The URLs of the machine-readable files and the data files the pages load, written as they are: llms-full.txt first, which checks its size before anything else is fetched, llms.txt, robots.txt, sitemap.xml, each page's Markdown twin and its alias, each item's files to copy, the icons, the manifest, the share images, the search's article index and the Create editor's notices. */
    files: [...files.keys(), searchIndexUrl, createNoticesUrl],
    /** llms-full.txt's limit in bytes, as this site enforces it, so the build reports the room it leaves. */
    llmsFullLimit: fullLimit,
    /** The asset server, so the static build can follow each script's imports. */
    assets,
    close: () => assets.close(),
  }
}

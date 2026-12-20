// Writes the static site GitHub Pages serves at the root of remixcn.com: each page as
// <path>/index.html, so a direct load of a nested page works without server
// rewrites, 404.html, the stylesheets and every browser module the pages
// load, the search's article index, each page's Markdown twin, sitemap.xml,
// robots.txt, llms.txt and llms-full.txt, the registry at r/, the
// components.json schema at schema/components.json, and .nojekyll. It
// fetches the pages, files and assets from the same router `bun run docs`
// serves, builds the registry as `remixcn build` does, and fails on any page,
// asset or registry problem before it writes a file.
// Usage: node --import remix/node-tsx apps/docs/build.ts [--out dist/site]
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'

import { CliError } from '../../packages/cli/src/errors.ts'
import { buildCheckedRegistry } from '../../scripts/registry-checks.ts'
import { catalogFiles } from './app/catalog.ts'
import { createDocsSite, notFoundPath } from './app/router.tsx'
import type { DocsSiteOptions } from './app/router.tsx'
import { basePath } from './app/site.ts'
import {
  findAssetUrls,
  findDynamicImports,
  rewriteAssetUrls,
  rewriteRelativeImports,
  staticAssetUrl,
  staticFilePath,
} from './static.ts'

/** Marks a site build. GitHub Pages then serves the files as they are, without Jekyll. */
const marker = '.nojekyll'
const assetPrefix = `${basePath}assets/`
const root = fileURLToPath(new URL('../../', import.meta.url))

/** Where the registry and the components.json schema land, as the URLs in components.json name them. */
export const registryFolder = 'r'
export const schemaFile = 'schema/components.json'

export interface SiteBuild {
  pages: number
  assets: number
  /** The registry items the site serves at r/. */
  items: number
  /** llms-full.txt's size in bytes, as written, its limit, and the bytes left under it. */
  llmsFull: LlmsFullSize
}

export interface LlmsFullSize {
  bytes: number
  limit: number
  remaining: number
}

/** The success line that names llms-full.txt's size and the room left under its limit. */
export function llmsFullLine({ bytes, limit, remaining }: LlmsFullSize): string {
  return `${catalogFiles.llmsFull} is ${bytes} bytes, ${remaining} bytes left under its limit of ${limit} bytes`
}

/**
 * Builds the site into `out`. It replaces only an earlier site build, never a
 * folder with other files, and only once every page and file is fetched, so a
 * failed check, such as llms-full.txt over its limit, leaves the earlier build
 * as it was.
 */
export async function buildSite(out: string, options: DocsSiteOptions = {}): Promise<SiteBuild> {
  if (existsSync(out) && readdirSync(out).length > 0 && !existsSync(join(out, marker))) {
    throw new Error(`${out} holds files that aren't a site build, so the build won't replace it`)
  }

  // The registry builds first, beside the output, so a registry problem leaves the earlier site as it was.
  mkdirSync(dirname(out), { recursive: true })
  let registry = mkdtempSync(join(dirname(out), `.${basename(out)}-registry-`))
  let site: Awaited<ReturnType<typeof createDocsSite>> | undefined
  try {
    // The registry gets every check build:registry runs, so the Pages workflow deploys it as built (#943).
    let items = buildCheckedRegistry({ root, out: join(registry, registryFolder) })

    site = await createDocsSite(options)
    let docs = site
    let get = (url: string) => docs.fetch(new Request(new URL(url, 'http://localhost')))

    // The files first: llms-full.txt checks its size before the pages are fetched.
    let data = new Map<string, Uint8Array>()
    for (let url of site.files) {
      let response = await get(url)
      if (response.status !== 200) {
        throw new Error(`${url} answered ${response.status}, not 200: ${(await response.text()).slice(0, 500)}`)
      }
      data.set(url, new Uint8Array(await response.arrayBuffer()))
    }

    let bundle = data.get(`${basePath}${catalogFiles.llmsFull}`)
    if (!bundle) throw new Error(`The site serves no ${catalogFiles.llmsFull}`)
    let llmsFull = {
      bytes: bundle.byteLength,
      limit: site.llmsFullLimit,
      remaining: site.llmsFullLimit - bundle.byteLength,
    }

    let pages = new Map<string, string>()
    for (let url of site.urls) {
      let response = await get(url)
      let expected = url === notFoundPath ? 404 : 200
      if (response.status !== expected) throw new Error(`${url} answered ${response.status}, not ${expected}`)
      pages.set(url, await response.text())
    }

    // Follows every asset the pages name, and every asset those name in turn, fetching each once:
    // every page's import map names every module, so the pages name each one hundreds of times.
    let assets = new Map<string, string | Uint8Array>()
    let seen = new Set([...pages.values()].flatMap((html) => findAssetUrls(html, assetPrefix)))
    let queue = [...seen]
    let follow = (url: string) => {
      if (seen.has(url)) return
      seen.add(url)
      queue.push(url)
    }

    for (let url = queue.shift(); url !== undefined; url = queue.shift()) {
      let response = await get(url)
      if (response.status !== 200) throw new Error(`${url} answered ${response.status}`)
      let type = response.headers.get('content-type') ?? ''

      if (!/javascript|css/.test(type)) {
        assets.set(url, new Uint8Array(await response.arrayBuffer()))
        continue
      }

      let text = await response.text()
      assets.set(url, text)
      findAssetUrls(text, assetPrefix).forEach(follow)
      if (type.includes('javascript')) {
        findDynamicImports(text, url, assetPrefix).forEach(follow)
        let { filePath } = await docs.assets.getAssetDetails(url)
        if (filePath) (await docs.assets.getPreloads(filePath)).forEach(follow)
      }
    }

    let renamed = new Map([...assets.keys()].map((url) => [url, staticAssetUrl(url)]))
    let files = new Map<string, string | Uint8Array>()
    for (let [url, html] of pages)
      files.set(staticFilePath(url, basePath), rewriteAssetUrls(html, assetPrefix, renamed))
    for (let [url, body] of data) files.set(staticFilePath(url, basePath), body)
    for (let [url, body] of assets) {
      files.set(
        staticFilePath(renamed.get(url)!, basePath),
        typeof body === 'string'
          ? rewriteRelativeImports(rewriteAssetUrls(body, assetPrefix, renamed), url, renamed)
          : body,
      )
    }

    rmSync(out, { recursive: true, force: true })
    for (let [path, body] of files) {
      mkdirSync(dirname(join(out, path)), { recursive: true })
      writeFileSync(join(out, path), body)
    }
    renameSync(join(registry, registryFolder), join(out, registryFolder))
    mkdirSync(dirname(join(out, schemaFile)), { recursive: true })
    copyFileSync(join(root, 'packages/cli/components.schema.json'), join(out, schemaFile))
    writeFileSync(join(out, marker), '')

    return { pages: pages.size, assets: assets.size, items: items.length, llmsFull }
  } finally {
    rmSync(registry, { recursive: true, force: true })
    await site?.close()
  }
}

if (import.meta.main) {
  let { values } = parseArgs({ options: { out: { type: 'string' } } })
  let out = resolve(values.out ?? fileURLToPath(new URL('../../dist/site', import.meta.url)))

  try {
    let { pages, assets, items, llmsFull } = await buildSite(out)
    let shown = relative(process.cwd(), out)
    process.stdout.write(
      `✓ Built ${pages} pages and files, ${assets} assets and ${items} registry items into ${shown.startsWith('..') ? out : shown}\n`,
    )
    process.stdout.write(`  ${llmsFullLine(llmsFull)}\n`)
    process.stdout.write(`  Run \`bun run preview:site\` to serve them under ${basePath}\n`)
  } catch (error) {
    if (error instanceof CliError) for (let problem of error.details) process.stderr.write(`✗ ${problem}\n`)
    process.stderr.write(`✗ ${error instanceof Error ? error.message : String(error)}\n`)
    process.exitCode = 1
  }
}

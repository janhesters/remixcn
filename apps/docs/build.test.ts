import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { text } from '../../test/html.ts'
import { resolveImport } from '../../test/import-map.ts'
import type { ImportMap } from '../../test/import-map.ts'
import { buildSiteCommand } from '../../test/site-command.ts'
import { beforeDocsSiteBuild, docsSetupLimit } from '../../test/docs-setup.ts'
import { allBlocks, blockCategories, featuredBlocks } from './app/blocks.ts'
import { rasterIcons } from './app/brand.ts'
import { aiCrawlers, isSitemapDate, llmsFullLimit } from './app/catalog.ts'
import { createCanvases } from './app/create.tsx'
import { shareImageLayout } from './app/images.ts'
import { docsPageMetadata, licenseUrl } from './app/metadata.ts'
import { faq } from './app/content/introduction.tsx'
import { referenceSummary, componentReference, manualSources } from './app/reference.ts'
import { readPngText } from './app/png-text.ts'
import { themeColors } from './app/public/theme-color.ts'
import { navigation, neighborsFor, pages, searchEntries } from './app/pages.ts'
import type { SearchIndex } from './app/public/search-match.ts'
import { skillText } from './app/skill.ts'
import {
  basePath,
  canonicalUrl,
  homepage,
  href,
  markdownAliases,
  markdownHref,
  publicUrl,
  repository,
  searchIndexUrl,
  siteTitle,
} from './app/site.ts'
import { buildSite, llmsFullLine, registryFolder, schemaFile } from './build.ts'
import { findAssetUrls, staticFilePath } from './static.ts'

let out = ''
let files: string[] = []

/**
 * This file reads the run's shared build, which the Pages artifact's tests
 * read too, so the lane builds the site once for both (#328). The build runs
 * build:site's command, which checks its stdout (#781), and the setup stops
 * it at its own limit, before the runner's teardown removes its folder (#817).
 */
beforeDocsSiteBuild(buildSiteCommand, (site) => {
  out = site
  files = readdirSync(out, { recursive: true, encoding: 'utf8' }).filter((file) => file.includes('.'))
})

function read(file: string) {
  return readFileSync(join(out, file), 'utf8')
}

function attribute(html: string, selector: RegExp) {
  return selector.exec(html)?.[1]
}

function decode(text: string | undefined) {
  return text
    ?.replace(/&#(\d+);/g, (_, code: string) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

function all(html: string, pattern: RegExp) {
  return [...html.matchAll(pattern)].map((match) => match[1]!)
}

/** Every HTML file of the build: the pages, the previews, the Create editor and its canvases, and 404.html. */
function htmlFiles() {
  return files.filter((file) => file.endsWith('.html'))
}

/** The page path of an `index.html`, such as `docs/` for `docs/index.html`. */
function pagePath(file: string) {
  return file.slice(0, -'index.html'.length)
}

function noindex(html: string) {
  return /<meta name="robots" content="noindex"/.test(html)
}

function pngSize(bytes: Uint8Array) {
  let view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  assert.equal(view.getUint32(0), 0x89504e47, 'a PNG')
  return [view.getUint32(16), view.getUint32(20)]
}

function locations(sitemap: string) {
  return all(sitemap, /<loc>([^<]*)<\/loc>/g)
}

/** What keeps a sitemap from listing exactly the canonicals, each once with one real date. */
function sitemapMismatches(canonicals: readonly string[], sitemap: string) {
  let entries = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => ({
    url: all(entry!, /<loc>([^<]*)<\/loc>/g),
    dates: all(entry!, /<lastmod>([^<]*)<\/lastmod>/g),
  }))
  let listed = entries.flatMap((entry) => entry.url)
  return [
    ...canonicals.filter((url) => !listed.includes(url)).map((url) => `${url} is missing`),
    ...[...new Set(listed)]
      .filter((url) => listed.filter((other) => other === url).length > 1)
      .map((url) => `${url} is listed ${listed.filter((other) => other === url).length} times`),
    ...listed.filter((url) => !canonicals.includes(url)).map((url) => `${url} is no indexed page`),
    ...entries
      .filter((entry) => entry.url.length !== 1 || entry.dates.length !== 1 || !isSitemapDate(entry.dates[0]))
      .map((entry) => `${entry.url.join(', ')} has the date ${entry.dates.join(', ')}`),
  ]
}

/** The JSON-LD scripts of a page. */
function structuredData(html: string): Array<Record<string, unknown>> {
  return all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g).map((json) => JSON.parse(json))
}

function exists(url: string) {
  try {
    return existsSync(join(out, staticFilePath(url, basePath)))
  } catch {
    return false
  }
}

describe('the site build', () => {
  it('writes each page as its index.html, the not-found page, and the marker that keeps Jekyll out', () => {
    for (let page of pages) assert.ok(exists(href(page.path)), `${href(page.path)} has no index.html`)
    assert.ok(files.includes('404.html'))
    assert.ok(files.includes('.nojekyll'))
  })

  it("writes the search's article index under the base path, with every page the search lists", () => {
    assert.equal(staticFilePath(searchIndexUrl, basePath), 'search-index.json')
    let index = JSON.parse(read('search-index.json')) as SearchIndex
    assert.deepEqual(
      index.pages.map((page) => page.href),
      searchEntries.map((entry) => entry.href),
    )
  })

  it('titles and describes every page from its metadata, and links it on the approved homepage', () => {
    for (let page of pages) {
      let html = read(staticFilePath(href(page.path), basePath))
      let metadata = docsPageMetadata(page)
      let canonical = canonicalUrl(page.path)

      assert.equal(decode(attribute(html, /<title>([^<]*)<\/title>/)), metadata.title)
      assert.equal(decode(attribute(html, /<meta name="description" content="([^"]*)"/)), metadata.description)
      assert.ok(canonical.startsWith(homepage))
      assert.equal(attribute(html, /<link rel="canonical" href="([^"]*)"/), canonical)
      assert.equal(attribute(html, /<meta property="og:url" content="([^"]*)"/), canonical)
    }
    assert.equal(decode(attribute(read('index.html'), /<title>([^<]*)<\/title>/)), siteTitle)

    let notFound = read('404.html')
    assert.match(notFound, /<meta name="robots" content="noindex"/)
    assert.doesNotMatch(notFound, /rel="canonical"/)
  })

  it('gives each indexed page one title, one description and one canonical of its own, and lists exactly those canonicals in the sitemap', () => {
    let canonicals: string[] = []
    let titles = new Map<string, string>()
    let descriptions = new Map<string, string>()
    for (let file of htmlFiles()) {
      let html = read(file)
      if (noindex(html)) {
        assert.doesNotMatch(html, /rel="canonical"/, file)
        continue
      }
      let title = all(html, /<title>([^<]*)<\/title>/g)
      let description = all(html, /<meta name="description" content="([^"]*)"/g)
      let canonical = all(html, /<link rel="canonical" href="([^"]*)"/g)
      assert.equal(title.length, 1, `${file}: one title`)
      assert.equal(description.length, 1, `${file}: one description`)
      assert.ok(description[0]!.trim().length > 0, `${file}: a description`)
      assert.deepEqual(canonical, [canonicalUrl(pagePath(file))], `${file}: its own canonical`)
      assert.ok(canonical[0]!.startsWith('https://'), `${file}: an HTTPS canonical`)
      assert.equal(titles.get(title[0]!), undefined, `${file} has the title of ${titles.get(title[0]!)}`)
      assert.equal(
        descriptions.get(description[0]!),
        undefined,
        `${file} has the description of ${descriptions.get(description[0]!)}`,
      )
      titles.set(title[0]!, file)
      descriptions.set(description[0]!, file)
      canonicals.push(canonical[0]!)
    }
    assert.ok(canonicals.length > pages.length - 1, `${canonicals.length} indexed pages`)
    assert.deepEqual(sitemapMismatches(canonicals, read('sitemap.xml')), [])

    // The check catches a page the sitemap leaves out, one it lists twice, one that isn't indexed, and a bad date.
    let sitemap = read('sitemap.xml')
    let button = `<url><loc>${canonicalUrl('docs/components/button/')}</loc><lastmod>`
    let entry = new RegExp(`${button.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}[^<]*</lastmod></url>\n`)
    let [buttonEntry] = entry.exec(sitemap)!
    assert.deepEqual(sitemapMismatches(canonicals, sitemap.replace(buttonEntry, '')), [
      `${canonicalUrl('docs/components/button/')} is missing`,
    ])
    assert.deepEqual(sitemapMismatches(canonicals, sitemap.replace(buttonEntry, buttonEntry + buttonEntry)), [
      `${canonicalUrl('docs/components/button/')} is listed 2 times`,
    ])
    let preview = canonicalUrl(allBlocks[0]!.previewPath)
    assert.deepEqual(
      sitemapMismatches(
        canonicals,
        sitemap.replace('</urlset>', `  <url><loc>${preview}</loc><lastmod>2026-12-01</lastmod></url>\n</urlset>`),
      ),
      [`${preview} is no indexed page`],
    )
    assert.deepEqual(
      sitemapMismatches(canonicals, sitemap.replace(/<lastmod>[^<]*<\/lastmod>/, '<lastmod>2026-02-30</lastmod>')),
      [`${canonicalUrl('')} has the date 2026-02-30`],
    )
  })

  it('indexes the Blocks home and every collection under its own title, and keeps each block demo and Create canvas out of search', async () => {
    let sitemap = locations(read('sitemap.xml'))
    let collections = [
      { path: 'blocks/', title: 'Blocks' },
      ...blockCategories.map((category) => ({ path: category.path, title: category.title })),
    ]
    let seen = new Set<string>()
    for (let { path } of collections) {
      let html = read(staticFilePath(href(path), basePath))
      assert.ok(!noindex(html), `${path} allows indexing`)
      let title = decode(attribute(html, /<title>([^<]*)<\/title>/))!
      let description = decode(attribute(html, /<meta name="description" content="([^"]*)"/))!
      assert.ok(!seen.has(title) && !seen.has(description), `${path} has a title and description of its own`)
      seen.add(title).add(description)
      assert.equal(sitemap.filter((url) => url === canonicalUrl(path)).length, 1, `${path} in the sitemap once`)
    }
    let canvases = await createCanvases()
    let blockPages = allBlocks.flatMap((block) => [block.preview, ...(block.frame ? [block.frame.url] : [])])
    for (let url of [...blockPages, ...canvases.map((canvas) => canvas.preview)]) {
      let html = read(staticFilePath(url, basePath))
      assert.ok(noindex(html), `${url} keeps noindex`)
      assert.ok(!sitemap.includes(new URL(url, homepage).href), `${url} stays out of the sitemap`)
    }
    assert.ok(!sitemap.some((url) => /404|\.(xml|txt|json|md|png)$/.test(url)), 'only pages are in the sitemap')
  })

  it('gives every HTML file a share image of its own, 1200 by 630, with page-specific alt text and the large card', () => {
    let images = new Map<string, string>()
    let alts = new Map<string, string>()
    for (let file of htmlFiles()) {
      let html = read(file)
      let ogImage = all(html, /<meta property="og:image" content="([^"]*)"/g)
      let twitterImage = all(html, /<meta name="twitter:image" content="([^"]*)"/g)
      assert.equal(ogImage.length, 1, `${file}: one og:image`)
      assert.deepEqual(twitterImage, ogImage, `${file}: the same twitter:image`)
      assert.ok(ogImage[0]!.startsWith(`${homepage}og/`) && ogImage[0]!.endsWith('.png'), `${file}: ${ogImage[0]}`)
      assert.equal(images.get(ogImage[0]!), undefined, `${file} shares its image with ${images.get(ogImage[0]!)}`)
      images.set(ogImage[0]!, file)

      let imageFile = staticFilePath(basePath + ogImage[0]!.slice(homepage.length), basePath)
      let png = readFileSync(join(out, imageFile))
      assert.deepEqual(pngSize(png), [1200, 630], imageFile)
      assert.deepEqual(
        [
          attribute(html, /<meta property="og:image:width" content="([^"]*)"/),
          attribute(html, /<meta property="og:image:height" content="([^"]*)"/),
        ],
        ['1200', '630'],
        `${file} declares the size its share image has`,
      )
      let shown = readPngText(png)
      let documentTitle = decode(attribute(html, /<title>([^<]*)<\/title>/))!
      let documentDescription = decode(attribute(html, /<meta name="description" content="([^"]*)"/))!
      assert.deepEqual(
        shown,
        { Title: documentTitle, Description: documentDescription },
        `${imageFile} is drawn from the title and description of ${file}`,
      )
      assert.ok(
        !shareImageLayout({ title: shown.Title!, description: shown.Description! }).title.lines.some((line) =>
          line.endsWith('…'),
        ),
        `${imageFile} shows the whole title`,
      )

      let ogAlt = all(html, /<meta property="og:image:alt" content="([^"]*)"/g)
      let twitterAlt = all(html, /<meta name="twitter:image:alt" content="([^"]*)"/g)
      assert.equal(ogAlt.length, 1, `${file}: one og:image:alt`)
      assert.deepEqual(twitterAlt, ogAlt, `${file}: the same twitter:image:alt`)
      assert.equal(alts.get(ogAlt[0]!), undefined, `${file} has the alt text of ${alts.get(ogAlt[0]!)}`)
      alts.set(ogAlt[0]!, file)
      assert.ok(decode(ogAlt[0]!)!.startsWith(`${documentTitle}: `), `${file}: the alt text names ${documentTitle}`)

      assert.deepEqual(all(html, /<meta name="twitter:card" content="([^"]*)"/g), ['summary_large_image'], file)
      let title = attribute(html, /<title>([^<]*)<\/title>/)
      let description = attribute(html, /<meta name="description" content="([^"]*)"/)
      assert.equal(attribute(html, /<meta property="og:title" content="([^"]*)"/), title, file)
      assert.equal(attribute(html, /<meta name="twitter:title" content="([^"]*)"/), title, file)
      assert.equal(attribute(html, /<meta property="og:description" content="([^"]*)"/), description, file)
      assert.equal(attribute(html, /<meta name="twitter:description" content="([^"]*)"/), description, file)
    }
    for (let page of pages) {
      let html = read(staticFilePath(href(page.path), basePath))
      let { image } = docsPageMetadata(page)
      assert.equal(decode(attribute(html, /<meta property="og:image:alt" content="([^"]*)"/)), image.alt)
    }
    assert.ok(images.has(`${homepage}og/home.png`) && images.has(`${homepage}og/404.png`))
    assert.equal(images.size, htmlFiles().length)
  })

  it('links the icons and the manifest from every page, and holds each, drawn at its size, at the root', () => {
    for (let file of htmlFiles()) {
      let html = read(file)
      let links = [...html.matchAll(/<link rel="([^"]*icon[^"]*|manifest)" href="([^"]*)"/g)].map(([, rel, link]) => [
        rel,
        link,
      ])
      assert.deepEqual(
        links,
        [
          ['icon', '/favicon.ico'],
          ['shortcut icon', '/favicon-16x16.png'],
          ['icon', '/favicon-32x32.png'],
          ['icon', '/favicon.svg'],
          ['apple-touch-icon', '/apple-touch-icon.png'],
          ['manifest', '/site.webmanifest'],
        ],
        file,
      )
      let colors = [
        ...html.matchAll(/<meta name="theme-color" media="\(prefers-color-scheme: (light|dark)\)" content="([^"]*)"/g),
      ].map(([, scheme, color]) => [scheme, color])
      assert.deepEqual(
        colors,
        [
          ['light', themeColors.light],
          ['dark', themeColors.dark],
        ],
        file,
      )
    }

    for (let icon of rasterIcons) {
      let bytes = readFileSync(join(out, icon.file))
      assert.deepEqual(pngSize(icon.format === 'ico' ? bytes.subarray(22) : bytes), [icon.size, icon.size], icon.file)
    }
    let svg = read('favicon.svg')
    assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*viewBox="0 0 256 256"/)
    assert.match(svg, /fill="#0a0a0a"/)
    assert.doesNotMatch(svg, /<text|<image|prefers-color-scheme/)
    let mark = read('remixcn-mark.svg')
    assert.match(mark, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*viewBox="0 0 256 256"/)
    assert.doesNotMatch(mark, /<text|<image|var\(/)

    let manifest = JSON.parse(read('site.webmanifest')) as {
      name: string
      icons: Array<{ src: string; sizes: string; type: string }>
    }
    assert.equal(manifest.name, 'RemixCN')
    assert.deepEqual(
      manifest.icons.map((icon) => icon.sizes),
      ['192x192', '512x512'],
    )
    for (let icon of manifest.icons) {
      assert.ok(exists(icon.src), `the manifest names ${icon.src}`)
      assert.equal(icon.type, 'image/png')
      let size = Number(icon.sizes.split('x')[0])
      assert.deepEqual(pngSize(readFileSync(join(out, staticFilePath(icon.src, basePath)))), [size, size], icon.src)
    }
  })

  it('describes home as the project and the docs by their trail, in structured data the server renders', () => {
    let home = structuredData(read('index.html'))
    assert.equal(home.length, 1)
    assert.equal(home[0]!['@type'], 'SoftwareSourceCode')
    assert.equal(home[0]!.name, 'RemixCN')
    assert.equal(
      home[0]!.description,
      decode(attribute(read('index.html'), /<meta name="description" content="([^"]*)"/)),
    )
    assert.equal(home[0]!.codeRepository, repository)
    assert.equal(home[0]!.license, licenseUrl)
    assert.equal(licenseUrl, 'https://github.com/janhesters/remixcn/blob/main/LICENSE')
    assert.match(readFileSync(new URL('../../LICENSE', import.meta.url), 'utf8'), /^MIT License/)

    let trail = (file: string) => {
      let [list] = structuredData(read(file)).filter((data) => data['@type'] === 'BreadcrumbList')
      return (list!.itemListElement as Array<{ position: number; name: string; item: string }>).map((item) => [
        item.position,
        item.name,
        item.item,
      ])
    }
    assert.deepEqual(trail('docs/index.html'), [
      [1, 'Home', canonicalUrl('')],
      [2, 'Docs', canonicalUrl('docs/')],
    ])
    assert.deepEqual(trail('docs/components/button/index.html'), [
      [1, 'Home', canonicalUrl('')],
      [2, 'Docs', canonicalUrl('docs/')],
      [3, 'Components', canonicalUrl('docs/components/')],
      [4, 'Button', canonicalUrl('docs/components/button/')],
    ])
    assert.deepEqual(trail('blocks/sidebar/index.html'), [
      [1, 'Home', canonicalUrl('')],
      [2, 'Blocks', canonicalUrl('blocks/')],
      [3, 'Sidebar', canonicalUrl('blocks/sidebar/')],
    ])
  })

  it('links only to pages and files the build holds, also by their URL on the homepage', () => {
    let local = (url: string) => basePath + url.slice(homepage.length)
    let onHomepage = new RegExp(`<a\\s[^>]*?\\bhref="(${homepage.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}[^"#]*)`, 'g')
    for (let file of files.filter((name) => name.endsWith('.html'))) {
      // Tags only: source shown as text has its < escaped, so it never opens one.
      let links = [...read(file).matchAll(/<(?:a|link)\s[^>]*?\bhref="(\/[^"#]*)/g)].map((match) => match[1]!)
      assert.ok(links.length > 0)
      for (let link of links) assert.ok(exists(link), `${file} links to ${link}, which the build doesn't hold`)
      for (let [, link] of read(file).matchAll(onHomepage)) {
        assert.ok(exists(local(link!)), `${file} links to ${link}, which the build doesn't hold`)
      }
    }
    for (let [, link] of read('llms.txt').matchAll(/\((https:[^)]*)\)/g)) {
      if (link!.startsWith(homepage)) assert.ok(exists(local(link!.split('#')[0]!)), `llms.txt links to ${link}`)
    }
  })

  it('gives every HTML file one Markdown alternate, a twin read from that page with its title, URL and text, and links llms.txt from the indexed pages', () => {
    let twins = new Set<string>()
    for (let file of htmlFiles()) {
      let html = read(file)
      let alternates = all(html, /<link rel="alternate" type="text\/markdown" href="([^"]*)"/g)
      assert.equal(alternates.length, 1, `${file}: one Markdown alternate`)
      let twin = alternates[0]!
      assert.ok(twin.endsWith('.md') && exists(twin), `${file}: ${twin} is a file`)
      assert.ok(!twins.has(twin), `${file} shares its twin ${twin}`)
      twins.add(twin)

      let markdown = read(staticFilePath(twin, basePath))
      let front = /^---\ntitle: (".*")\ndescription: (".*")\nurl: (".*")\n---\n\n/.exec(markdown)
      assert.ok(front, `${twin} starts with its front matter`)
      let canonical = attribute(html, /<link rel="canonical" href="([^"]*)"/)
      let url = JSON.parse(front[3]!) as string
      assert.equal(
        url,
        canonical ?? publicUrl(file === '404.html' ? '/404.html' : `${basePath}${pagePath(file)}`),
        twin,
      )
      let title = decode(attribute(html, /<title>([^<]*)<\/title>/))!
      let heading = decode(attribute(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.replace(/<[^>]*>/g, ''))?.trim()
      let named = JSON.parse(front[1]!) as string
      assert.ok(named.trim() !== '', `${twin} has a title`)
      assert.ok(
        title.startsWith(named) || named === heading,
        `${twin}: ${named} names its page, as its title or heading does`,
      )
      assert.ok(markdown.slice(front[0].length).trim().length > 0, `${twin} has a body`)

      let describedBy = all(html, /<link rel="describedby" href="([^"]*)"/g)
      assert.deepEqual(describedBy, noindex(html) ? [] : [`${basePath}llms.txt`], file)
    }
    assert.equal(twins.size, htmlFiles().length)

    // Home, the docs, Button, Dialog, an AI Elements pattern, a block collection, a raw block preview and the not-found page.
    let body = (url: string) => read(staticFilePath(url, basePath)).replace(/^---\n[\s\S]*?\n---\n\n/, '')
    assert.ok(body('/index.md').startsWith('[AI Elements for chat and agents]'))
    assert.ok(body('/index.md').includes('\n# shadcn components for Remix V3\n'))
    assert.ok(body('/index.md').includes(`[Get Started](${canonicalUrl('docs/installation/')})`))
    assert.ok(body('/docs/index.md').startsWith('# Introduction\n'))
    for (let name of ['button', 'dialog']) {
      let page = pages.find((candidate) => candidate.reference?.name === name)!
      let text = body(markdownHref(page.path))
      assert.ok(text.startsWith(`# ${page.title}\n\n${referenceSummary(componentReference(name))}\n`), name)
      assert.match(
        text,
        new RegExp(`\n\`\`\`bash\nnpx shadcn@latest add @remixcn/${name}( @remixcn/[a-z-]+)*\n\`\`\`\n`),
        name,
      )
      assert.ok(text.includes(`\n## API reference\n`), name)
    }
    let plan = body('/docs/ai-elements/plan.md')
    assert.ok(
      plan.startsWith(
        "# Plan\n\nRemixCN's Plan ports the Plan pattern of shadcn/ui's AI Elements to Remix V3, as source you copy into your app: a plan on Trace",
      ),
    )
    assert.ok(plan.includes('npx shadcn@latest add @remixcn/plan'))
    let sidebar = body('/blocks/sidebar.md')
    assert.ok(sidebar.includes('\n# Building Blocks for the Web\n') && sidebar.includes('\n## Sidebar 07\n'), sidebar)
    assert.ok(sidebar.includes('npx shadcn@latest add @remixcn/sidebar-07'))
    let preview = body(markdownHref(allBlocks.find((block) => block.name === 'login-01')!.previewPath))
    assert.ok(preview.includes('Login to your account') && preview.includes('Password'), preview)
    assert.ok(preview.includes(`(${publicUrl(markdownHref('blocks/login/'))})`))
    assert.ok(body('/404.md').startsWith('# Page not found\n'))

    // A file another item ships, such as Button's theme, links that item's files to copy, which hold it as the Manual does; the component's own file stays whole.
    let button = body('/docs/components/button.md')
    // The Manual's twin gives a direct instruction and links the guide that explains shared files, which the page itself shows.
    assert.ok(
      button.includes(
        '\nCopy each file to the path above it, as [Manual](https://remixcn.com/docs/installation/#manual) explains.\n',
      ),
    )
    assert.ok(!button.includes('marked Shared'))
    assert.ok(read('docs/components/button/index.html').includes('A file marked Shared'))
    // The install panels' closing steps read shorter in the twin, which every component page repeats, and keep the license, theme and runtime steps.
    assert.ok(
      button.includes(
        "\nKeep each file's license header and the license texts. Then [link the theme](https://remixcn.com/docs/installation/#theme) and [start the browser runtime](https://remixcn.com/docs/installation/#client-entries).\n",
      ),
    )
    assert.ok(!button.includes('relative imports that reach it'))
    assert.ok(read('docs/components/button/index.html').includes('update the relative imports that reach it'))
    // The Command panel's setup, its closing steps and the usage's alias note read shorter in the twin too, each linking the guide's section that explains it, while the page keeps them whole (#1071).
    for (let line of [
      "\nOnce your app is [set up for shadcn's CLI](https://remixcn.com/docs/installation/#shadcn), add Button and everything it imports by name:\n",
      '\nThen [link the theme](https://remixcn.com/docs/installation/#theme) and [start the browser runtime](https://remixcn.com/docs/installation/#client-entries).\n',
      "\nIts `#remixcn/` imports need the [installation guide's aliases](https://remixcn.com/docs/installation/#shadcn), or relative paths after a [copy by hand](https://remixcn.com/docs/installation/#manual).\n",
    ]) {
      assert.ok(button.includes(line), line)
    }
    for (let text of [
      "shadcn's settings and RemixCN's aliases",
      'You own the copied source',
      'The snippet imports through',
    ]) {
      assert.ok(!button.includes(text), text)
      assert.ok(read('docs/components/button/index.html').includes(text), text)
    }
    assert.ok(
      button.includes('\n`app/ui/public/lib/theme.css`: [`@remixcn/theme`](https://remixcn.com/manual/theme.md).\n'),
    )
    let styles = read(staticFilePath('/manual/styles.md', basePath))
    for (let file of manualSources('styles')) {
      assert.ok(
        styles.includes(`\n\`${file.installsTo}\`\n\n\`\`\`ts title="${file.installsTo}"\n${file.code}`),
        file.installsTo,
      )
    }
    assert.ok(!styles.includes('#remixcn/'), 'the files to copy import by relative paths')
    let buttonPreview = body('/create/preview/button.md')
    assert.ok(
      buttonPreview.includes('\n## Variants and sizes\n\nSend Outline Secondary Ghost Destructive Link\n'),
      buttonPreview,
    )
    assert.ok(buttonPreview.includes('\n## Disabled\n\nSend Schedule Delete\n'), buttonPreview)
    assert.ok(!buttonPreview.includes('runs with JavaScript'), 'the note for a page without scripting stays out')
    let navigationPreview = body('/create/preview/navigation-menu.md')
    assert.ok(
      navigationPreview.includes(
        '\n- Getting started\n  - [**Introduction** How billing works, from the first quote to the paid invoice.](https://remixcn.com/create/preview/navigation-menu/#introduction)\n',
      ),
      navigationPreview,
    )
    assert.ok(
      navigationPreview.includes(
        '[**Your first invoice** Write an invoice and send it in under a minute.](https://remixcn.com/create/preview/navigation-menu/#first-invoice)',
      ),
      navigationPreview,
    )
    let breadcrumbPreview = body('/create/preview/breadcrumb.md')
    assert.ok(
      breadcrumbPreview.includes(
        '\n## Basic\n\n1. [Home](https://remixcn.com/create/preview/breadcrumb/#home)\n2. [Components](https://remixcn.com/create/preview/breadcrumb/#components)\n3. Breadcrumb\n',
      ),
      breadcrumbPreview,
    )
    let paginationPreview = body('/create/preview/pagination.md')
    assert.ok(
      paginationPreview.includes(
        '\n- [1](https://remixcn.com/create/preview/pagination/?page=1)\n- [2](https://remixcn.com/create/preview/pagination/?page=2)\n- [3](https://remixcn.com/create/preview/pagination/?page=3)\n',
      ),
      paginationPreview,
    )
    assert.ok(button.includes('\n```tsx title="app/ui/public/components/ui/button.tsx"\n// RemixCN Button: '))
    assert.ok(!button.includes('Permission is hereby granted'), 'the license texts stay on their own page')
  })

  it('keeps the docs alias, the established Markdown URLs, the not-found status and the previews out of search', () => {
    for (let alias of markdownAliases) {
      assert.deepEqual(
        readFileSync(join(out, staticFilePath(alias.url, basePath))),
        readFileSync(join(out, staticFilePath(markdownHref(alias.path), basePath))),
        alias.url,
      )
    }
    for (let url of ['/docs.md', '/docs/components/button.md', '/docs/installation.md', '/blocks.md', '/docs/mcp.md']) {
      assert.ok(exists(url), url)
    }
    let llms = read('llms.txt')
    assert.ok(!llms.includes('404'), 'llms.txt leaves out the not-found page')
    assert.ok(!locations(read('sitemap.xml')).some((url) => /404|\.md$/.test(url)))
    for (let block of allBlocks) {
      let html = read(staticFilePath(block.preview, basePath))
      assert.ok(noindex(html), `${block.preview} keeps noindex`)
      assert.ok(
        llms.includes(`(${publicUrl(markdownHref(block.previewPath))}): Preview: `),
        `${block.name} is a preview in llms.txt`,
      )
    }
  })

  it('lists every page and preview in llms.txt once, by its Markdown twin, under the two phrases, with the AI installation links', () => {
    let llms = read('llms.txt')
    assert.ok(llms.startsWith('# RemixCN\n\n> '))
    let quote = llms.split('\n').filter((line) => line.startsWith('> '))
    assert.equal(quote.length, 1)
    assert.ok(quote[0]!.includes('shadcn components for Remix V3') && quote[0]!.includes('Remix V3 component library'))

    let entries = llms.split('\n').filter((line) => line.startsWith('- ['))
    let linked = entries.map((line) => /^- \[[^\]]+\]\((https:[^)]+)\)/.exec(line)![1]!)
    for (let file of htmlFiles().filter((name) => name !== '404.html')) {
      let twin = publicUrl(attribute(read(file), /<link rel="alternate" type="text\/markdown" href="([^"]*)"/)!)
      let lines = entries.filter((_, index) => linked[index] === twin)
      assert.equal(lines.length, 1, `${twin} is listed once`)
      assert.match(lines[0]!, /\): \S.*$/, `${twin} has a description`)
    }
    for (let url of [
      publicUrl(markdownHref('docs/installation/')),
      publicUrl(markdownHref('docs/mcp/')),
      `${homepage}r/registry.json`,
      `${homepage}llms-full.txt`,
      `${homepage}docs/installation/#shadcn`,
    ]) {
      assert.ok(llms.includes(`(${url})`), url)
      let [path, fragment] = url.slice(homepage.length).split('#')
      assert.ok(exists(basePath + path), url)
      if (fragment) assert.ok(read(staticFilePath(basePath + path, basePath)).includes(`id="${fragment}"`), url)
    }
    assert.ok(llms.includes(`${homepage}r/{name}.json`))
  })

  it('joins the docs twins into llms-full.txt, each once and in order, under its limit', () => {
    let full = read('llms-full.txt')
    let size = readFileSync(join(out, 'llms-full.txt')).byteLength
    assert.ok(size <= llmsFullLimit, `${size} bytes`)
    let docs = pages.filter((page) => page.path.startsWith('docs/'))
    assert.ok(docs.length > 100)
    let at = -1
    for (let page of docs) {
      let twin = read(staticFilePath(markdownHref(page.path), basePath))
      let found = full.indexOf(twin)
      assert.ok(found > at, `${page.path} comes once, in order`)
      assert.equal(full.indexOf(twin, found + 1), -1, `${page.path} comes once`)
      assert.equal(
        full.split(`\nurl: ${JSON.stringify(canonicalUrl(page.path))}\n`).length,
        2,
        `${page.path} names its URL once`,
      )
      at = found
    }
    for (let page of pages.filter((candidate) => !candidate.path.startsWith('docs/'))) {
      assert.ok(!full.includes(`\nurl: ${JSON.stringify(canonicalUrl(page.path))}\n`), `${page.path} stays out`)
    }
  })

  it('allows every crawler and the AI crawlers by name in robots.txt, and names the sitemap and llms.txt', () => {
    let robots = read('robots.txt')
    for (let agent of ['*', ...aiCrawlers]) assert.ok(robots.includes(`User-agent: ${agent}\nAllow: /\n`), agent)
    assert.equal(aiCrawlers.length, 8)
    assert.ok(robots.includes(`Sitemap: ${homepage}sitemap.xml\n`))
    assert.match(robots, new RegExp(`^# .*${homepage.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}llms\\.txt$`, 'm'))
  })

  it('answers the four FAQ questions on the docs landing, in its HTML and its Markdown', () => {
    let html = read('docs/index.html')
    let markdown = read('docs/index.md')
    for (let question of Object.values(faq)) {
      assert.ok(
        html.includes(`<span>${question.replace(/'/g, '&#39;')}</span>`) || html.includes(`<span>${question}</span>`),
        question,
      )
      let at = markdown.indexOf(`**${question}**\n\n`)
      assert.ok(at > 0, question)
      assert.ok(markdown.slice(at).split('\n\n')[1]!.length > 40, `${question} has an answer`)
    }
    assert.ok(markdown.includes(`[Licenses](${canonicalUrl('docs/licenses/')})`))
  })

  it('serves the registry, the components.json schema, the sitemap and llms.txt beside the pages', () => {
    let index = JSON.parse(read(`${registryFolder}/registry.json`)) as { name: string; items: Array<{ name: string }> }
    assert.equal(index.name, 'remixcn')
    for (let { name } of index.items) {
      let item = JSON.parse(read(`${registryFolder}/${name}.json`)) as {
        name: string
        files: Array<{ content: string }>
      }
      assert.equal(item.name, name)
      assert.ok(
        item.files.every((file) => file.content.length > 0),
        name,
      )
    }
    for (let page of pages.filter((candidate) => candidate.reference)) {
      assert.ok(
        index.items.some((item) => item.name === page.reference!.name),
        `${page.title} has no registry item`,
      )
    }

    let schema = readFileSync(new URL('../../packages/cli/components.schema.json', import.meta.url), 'utf8')
    assert.equal(read(schemaFile), schema)

    let sitemap = read('sitemap.xml')
    for (let page of pages) assert.ok(sitemap.includes(`<loc>${canonicalUrl(page.path)}</loc>`), page.title)
    assert.ok(read('llms.txt').startsWith('# RemixCN\n'))
  })

  it("links the catalog's machine-readable files on the site that serves it, and names each one's public URL", () => {
    let html = read('docs/components/index.html')
    let section = html.slice(html.indexOf('id="for-tools"'), html.indexOf('id="what-isnt-here"'))
    let links = all(section, /<a\s[^>]*?\bhref="([^"]*)"/g)
    let shown = all(section, /<code[^>]*>([^<]*)<\/code>/g)
    for (let file of ['r/registry.json', 'llms.txt', 'sitemap.xml']) {
      assert.ok(links.includes(`${basePath}${file}`), `${file} is linked by its path: ${links.join(', ')}`)
      assert.ok(exists(`${basePath}${file}`), `the build holds ${file}`)
      assert.ok(shown.includes(`${homepage}${file}`), `${file} names its public URL: ${shown.join(', ')}`)
    }
    assert.deepEqual(
      links.filter((link) => link.startsWith(homepage)),
      [],
      'no machine-readable link leaves the site that serves it',
    )
  })

  it('contains the full-window Sidebar examples in their previews', () => {
    let html = read('docs/components/sidebar/index.html')
    let canvases = [...html.matchAll(/<div data-docs-canvas=""[^>]*>/g)].map(([tag]) => tag)
    assert.ok(canvases.length > 0)
    for (let canvas of canvases) assert.match(canvas, /\sdata-docs-contained=""/)
    let button = read('docs/components/button/index.html')
    assert.doesNotMatch(button, /data-docs-contained/)
  })

  it('holds every asset a page, a module or a stylesheet names, under names a static host serves as code', () => {
    for (let file of files.filter((name) => /\.(html|js|css)$/.test(name))) {
      for (let url of findAssetUrls(read(file), `${basePath}assets/`)) {
        assert.ok(exists(url), `${file} names ${url}, which the build doesn't hold`)
      }
    }

    // Each import of a built module reaches a file the build holds, as the browser resolves it for that
    // module: a relative import that climbs out of the assets, such as ../../../../registry/lib/theme-keeper.ts,
    // through the top-level imports, and a bare one, such as #remixcn/ui/button.tsx, through a scope that
    // holds the importing module, never through a mapping meant for another importer.
    let importMap = JSON.parse(
      attribute(read('index.html'), /<script[^>]*type="importmap"[^>]*>(.*?)<\/script>/s)!,
    ) as ImportMap
    let origin = 'http://localhost'
    let checked = 0
    for (let file of files.filter((name) => name.endsWith('.js'))) {
      let importer = `${origin}${basePath}${file}`
      for (let [, specifier] of read(file).matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)"([./#@\w][^"\s$]*)"/g)) {
        let resolved = resolveImport(importMap, `${origin}${basePath}`, importer, specifier!)
        let path = resolved === undefined ? undefined : new URL(resolved).pathname
        assert.ok(
          path !== undefined && exists(path),
          `${file} imports ${specifier}, which ${path ? `resolves to ${path}, a file the build doesn't hold` : 'no mapping for this module names'}`,
        )
        checked++
      }
    }
    assert.ok(checked > 0, 'the built modules import each other')

    assert.deepEqual(
      files.filter((file) => /\.(tsx?|mts|jsx)$/.test(file)),
      [],
    )
    assert.deepEqual(
      files.filter((file) => file !== '.nojekyll' && file.split('/').some((segment) => segment.startsWith('.'))),
      [],
    )
  })

  it('gives every page a header that links home, to the docs, the components, the blocks, the charts, the Create editor and GitHub', () => {
    for (let page of pages) {
      let html = read(staticFilePath(href(page.path), basePath))
      let header = /<header data-docs-header[^>]*>([\s\S]*?)<\/header>/.exec(html)?.[1]
      let nav = header && /<nav aria-label="Main"[^>]*>([\s\S]*?)<\/nav>/.exec(header)?.[1]
      assert.ok(nav, `${href(page.path)} has no main navigation`)
      let links = (text: string) =>
        [...text.matchAll(/<a\s[^>]*?\bhref="([^"]*)"[^>]*>([^<]*)<\/a>/g)].map(([, link, text]) => [text, link])
      assert.deepEqual(links(nav), [
        ['Home', href()],
        ['Docs', href('docs/')],
        ['Components', href('docs/components/')],
        ['Blocks', href('blocks/')],
        ['Charts', href('charts/')],
        ['Create', href('create/')],
      ])
      assert.ok(links(header!).some(([text, link]) => text === 'GitHub' && link === repository))
    }
  })

  it('links the MCP guide from the Skills guide under the base path, and from no sidebar or Menu (C-3608), and Blocks only among the header links', () => {
    let skills = read(staticFilePath(href('docs/skills/'), basePath))
    let main = /<main\b[\s\S]*<\/main>/.exec(skills)?.[0] ?? ''
    let learnMore = main.slice(main.indexOf('id="learn-more"'))
    assert.match(learnMore, new RegExp(`<a\\s[^>]*?\\bhref="${href('docs/mcp/')}"[^>]*>MCP Server</a>`))
    assert.ok(exists(href('docs/mcp/')))
    for (let page of pages) {
      let html = read(staticFilePath(href(page.path), basePath))
      let navs = html.match(/<nav\b[^>]*\baria-label="Docs"[\s\S]*?<\/nav>/g) ?? []
      assert.ok(navs.length > 0, `${href(page.path)} has no navigation`)
      for (let nav of navs) {
        assert.ok(!nav.includes(`href="${href('docs/mcp/')}"`), `${href(page.path)} lists the MCP guide`)
        // The Menu starts with the header's links, Blocks among them; the sidebar has the header beside it.
        let blocks = nav.split(`href="${href('blocks/')}"`).length - 1
        assert.equal(blocks, nav.includes('data-docs-menu-nav') ? 1 : 0, `${href(page.path)} lists Blocks again`)
      }
    }
    assert.ok(read('llms.txt').includes(`(${publicUrl(markdownHref('docs/mcp/'))})`))
  })

  it('holds every page and Markdown file the RemixCN skill sends an assistant to', () => {
    // The registries entry's {name} template names no file itself; the skill's item URLs, such as r/button.json, do.
    let urls = [...skillText.matchAll(/https:\/\/remixcn\.com\/[^\s`)"]*/g)]
      .map(([url]) => url.replace(/[.,]$/, ''))
      .filter((url) => !url.includes('{name}'))
    assert.ok(urls.length > 5)
    for (let url of urls) assert.ok(exists(basePath + url.slice(homepage.length)), `the skill links ${url}`)
  })

  it('links each docs page in the sidebar to the pages before and after it, by name, beside its title and below it', () => {
    let links = (html: string) =>
      [...html.matchAll(/<a\s[^>]*?\bhref="([^"]*)"[^>]*?\brel="(prev|next)"[^>]*>([\s\S]*?)<\/a>/g)].map(
        ([, link, rel, content]) => [rel, link, text(content!)],
      )
    let listed = new Set(navigation.flatMap((group) => group.items.map((item) => item.href)))
    for (let page of pages.filter((page) => !page.landing && !page.gallery)) {
      let html = read(staticFilePath(href(page.path), basePath))
      let { previous, next } = neighborsFor(href(page.path))
      let expected = [
        ...(previous ? [['prev', previous.href, `Previous: ${previous.title}`]] : []),
        ...(next ? [['next', next.href, `Next: ${next.title}`]] : []),
      ]
      // The title's actions to the end of the header: Copy Page with its menu, then the page links.
      let actions = /<div data-docs-title-actions[^>]*>([\s\S]*?)<\/header>/.exec(html)?.[1] ?? ''
      let footer = /<nav aria-label="Previous and next pages"[^>]*>([\s\S]*?)<\/nav>/.exec(html)?.[1] ?? ''
      assert.deepEqual(links(actions), expected, `${href(page.path)} beside the title`)
      assert.ok(actions.includes(`href="${markdownHref(page.path)}"`), `${href(page.path)} links its Markdown file`)
      assert.ok(exists(markdownHref(page.path)), `${markdownHref(page.path)} is a file`)
      assert.deepEqual(links(footer), expected, `${href(page.path)} below the article`)
      // A page outside the sidebar, such as Blocks or the MCP guide, reads on its own.
      assert.equal(expected.length > 0, listed.has(href(page.path)), href(page.path))
      for (let [, link] of expected) assert.ok(link!.startsWith(basePath) && exists(link!), `${link} is a page`)
    }
    // A Blocks gallery page lays out its own hero, as shadcn's do, and still has its Markdown file.
    for (let page of pages.filter((page) => page.gallery)) {
      let html = read(staticFilePath(href(page.path), basePath))
      assert.doesNotMatch(html, /data-docs-title-actions|Previous and next pages/, href(page.path))
      assert.ok(exists(markdownHref(page.path)), `${markdownHref(page.path)} is a file`)
    }
    let rels = (file: string) => links(read(file)).map(([rel]) => rel)
    assert.deepEqual(rels('docs/index.html'), ['next', 'next'])
    assert.deepEqual(rels('docs/licenses/index.html'), ['prev', 'prev'])
    for (let file of ['index.html', '404.html']) {
      assert.deepEqual(rels(file), [], file)
      assert.doesNotMatch(read(file), /data-docs-title-actions|Previous and next pages/, file)
    }
  })

  it('leads the home page with the announcement, the phrase and its two actions, without the docs sidebar', () => {
    let html = read('index.html')
    let main = /<main\b[\s\S]*<\/main>/.exec(html)?.[0] ?? ''

    assert.match(main, /<h1\b[^>]*>shadcn components for Remix V3<\/h1>/)
    let links = [...main.matchAll(/<a\s[^>]*?\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)].map(([, link, inner]) => [
      inner!.replace(/<[^>]*>/g, '').trim(),
      link,
    ])
    assert.deepEqual(links.slice(0, 3), [
      ['AI Elements for chat and agents', href('docs/ai-elements/')],
      ['Get Started', href('docs/installation/')],
      ['View Components', href('docs/components/')],
    ])
    assert.ok(main.indexOf('</h1>') < main.indexOf('data-docs-showcase=""'))
    assert.doesNotMatch(html, /id="docs-navigation"|href="#docs-navigation"/)
    assert.match(read('docs/index.html'), /id="docs-navigation"/)
  })

  it("renders the home page's gallery inert, with its note, and with no form that sends anywhere", () => {
    let html = read('index.html')
    let showcase = /<section [^>]*data-docs-showcase=""[^>]*>/.exec(html)?.[0]
    let canvas = /<div data-docs-showcase-canvas=""[^>]*>/.exec(html)?.[0]

    assert.match(showcase ?? '', /\sdata-pending=""/)
    assert.match(canvas ?? '', /\sinert(?:=""|\s|>)/)
    assert.equal(html.match(/The examples run with JavaScript\./g)?.length, 1)
    let forms = html.match(/<form\b[^>]*>/g) ?? []
    assert.equal(forms.length, 1)
    assert.doesNotMatch(forms[0]!, /\b(?:action|method)=/)
  })

  it("shows the examples' source as text", () => {
    let html = read('docs/components/button/index.html')
    // The colored pieces are spans; source shown as text has its < escaped, so removing tags leaves the text.
    let text = html.replace(/<[^>]*>/g, '')
    assert.match(text, /&lt;form action=\{action\} method="post" mix=\{stackStyles\}&gt;/)
    assert.equal(html.match(/<form\b/g)?.length, 1, 'only the example renders a form')
  })

  it('renders every example of every component page inert, so it does nothing until its guard runs', () => {
    for (let page of pages.filter((candidate) => candidate.reference)) {
      let html = read(staticFilePath(href(page.path), basePath))
      let canvases = [...html.matchAll(/<div data-docs-canvas=""[^>]*>/g)].map(([tag]) => tag)
      let previews = [...html.matchAll(/<div data-docs-preview=""[^>]*>/g)].map(([tag]) => tag)
      let examples = page.reference!.examples.length

      assert.equal(canvases.length, examples, page.title)
      for (let canvas of canvases) assert.match(canvas, /\sinert(?:=""|\s|>)/)
      assert.equal(previews.length, examples, page.title)
      for (let preview of previews) assert.match(preview, /\sdata-pending=""/)
      assert.equal(html.match(/This example runs with JavaScript\./g)?.length, examples, page.title)
    }
  })

  it("writes each block's preview page, with the block, its theme and its script, and keeps it out of search engines", () => {
    for (let block of allBlocks) {
      assert.ok(exists(block.preview), `${block.preview} has no index.html`)
      let html = read(staticFilePath(block.preview, basePath))
      assert.match(html, /<meta name="robots" content="noindex"/)
      assert.doesNotMatch(html, /rel="canonical"/)
      assert.match(html, /<script type="module" src="\//)
      assert.match(html, /localStorage\.getItem\("remixcn-theme"\)/, `${block.name} keeps the reader's theme`)
      let form = block.category === 'login' || block.category === 'signup'
      let shows = form ? /<form method="post"/ : /data-slot="sidebar/
      assert.match(html, shows, `${block.name} renders its ${form ? 'form' : 'sidebar'}`)
    }
  })

  it('writes the Create editor with its canvases, and each canvas page with the preview entry, out of search engines', async () => {
    let editor = read(staticFilePath(href('create/'), basePath))
    assert.match(editor, new RegExp(`<link rel="canonical" href="${canonicalUrl('create/')}"`))
    assert.match(editor, /data-create-editor=""/)
    let canvases = await createCanvases()
    assert.ok(canvases.length > allBlocks.length + 60, `${canvases.length} canvases`)
    for (let canvas of canvases) {
      assert.ok(editor.includes(`"preview":"${canvas.preview}"`), `the editor lists ${canvas.name}`)
      assert.ok(exists(canvas.preview), `${canvas.preview} has no index.html`)
      let html = read(staticFilePath(canvas.preview, basePath))
      assert.match(html, /<meta name="robots" content="noindex"/)
      assert.match(html, /data-create-canvas=""/, `${canvas.name} has the preview entry`)
    }
    let sample = read(staticFilePath(href('create/preview/sample/'), basePath))
    assert.match(sample, /data-create-sample=""/)
  })

  it('frames every block on its gallery page, with its add command and the source of each of its files', () => {
    for (let category of blockCategories) {
      let html = read(staticFilePath(href(category.path), basePath))
      let shown = html.replace(/<[^>]*>/g, '')
      for (let block of category.blocks) {
        let frame = block.frame?.url ?? block.preview
        assert.match(html, new RegExp(`<iframe src="${frame}" title="${block.title} preview"`))
        assert.match(html, new RegExp(`<a href="${block.preview}" target="_blank"`), `${block.name} opens its preview`)
        assert.ok(shown.includes(block.command), `${block.name} lacks its add command`)
        for (let file of block.files) assert.ok(html.includes(file.installsTo), `${file.path} lacks its source`)
      }
    }
    let opening = read(staticFilePath(href('blocks/'), basePath))
    let framed = [...opening.matchAll(/<iframe src="([^"]+)"/g)].map((match) => match[1])
    assert.deepEqual(
      framed,
      featuredBlocks.map((block) => block.preview),
      "blocks/ frames the featured blocks, in shadcn's order",
    )
  })

  it('tells readers to install with shadcn: no page, twin, search entry, llms file or payload names the unpublished package', () => {
    let retired = [
      /\b(?:npx|bunx|pnpm dlx|pnpm exec|yarn dlx|npm exec|npm (?:i|install)(?: -g)?) remixcn\b/,
      /Needs the npm release/,
      /["']remixcn["']\s*,\s*["']mcp["']/,
      /npmjs\.com\/package\/remixcn/,
      /schema\/components\.json/,
    ]
    let audited = files.filter((file) => /\.(?:html|md|txt|json)$/.test(file) && file !== schemaFile)
    assert.ok(audited.includes('llms.txt') && audited.includes('llms-full.txt'))
    assert.ok(audited.some((file) => file.endsWith('search-index.json')))
    assert.ok(audited.includes(`${registryFolder}/button.json`))
    let found = audited.flatMap((file) => {
      let content = decode(read(file))!
      return retired.flatMap((pattern) => {
        let match = pattern.exec(content)
        return match ? [`${file}: ${match[0]}`] : []
      })
    })
    assert.deepEqual(found, [])
  })

  it('links each component page to its source, its registry payload and the upstream it adapts', () => {
    for (let page of pages.filter((candidate) => candidate.reference)) {
      let { name, installs } = page.reference!
      let html = read(staticFilePath(href(page.path), basePath))
      assert.ok(html.includes(`href="https://remixcn.com/r/${name}.json"`), `${name} payload link`)
      assert.ok(
        html.includes(`npx shadcn@latest add ${installs.map((item) => `@remixcn/${item}`).join(' ')}`),
        `${name} install command`,
      )
    }
    let html = read('docs/components/select/index.html')
    assert.match(html, /href="https:\/\/github\.com\/janhesters\/remixcn\/blob\/main\/registry\/ui\/select\.tsx"/)
    assert.match(html, /href="https:\/\/github\.com\/shadcn-ui\/ui\/blob\/[0-9a-f]{40}\/[^"]*select[^"]*"/)
    assert.match(html, /npx shadcn@latest add @remixcn\/select @remixcn\/field/)
  })

  it('lists every AI Elements pattern on its index, credits its AI Elements page, and installs it from the built registry', () => {
    let index = read('docs/ai-elements/index.html')
    let patterns = pages.filter((page) => page.path.startsWith('docs/ai-elements/') && page.reference)
    assert.equal(patterns.length, 21)
    for (let page of patterns) {
      assert.ok(index.includes(`href="${href(page.path)}"`), `the index links ${page.title}`)
      let html = read(staticFilePath(href(page.path), basePath))
      assert.match(html, /href="https:\/\/ui\.shadcn\.com\/docs\/ai-elements\/base\/[a-z-]+"/, page.title)
      assert.match(
        html,
        /href="https:\/\/github\.com\/shadcn-ui\/ui\/blob\/[0-9a-f]{40}\/apps\/v4\/examples\/base\/[a-z-]+-demo\.tsx"/,
      )
      for (let name of page.reference!.installs) {
        assert.ok(files.includes(`${registryFolder}/${name}.json`), `@remixcn/${name} finds no item in the build`)
      }
    }
    let message = read('docs/ai-elements/ai-message/index.html')
    assert.ok(message.includes('npx shadcn@latest add @remixcn/ai-message'))
    assert.ok(message.includes(`href="${href('docs/components/message/')}"`), 'AI Message links the base Message')
  })

  it('lists the props a root shares with every shape, and says only of a part with an element that it forwards mix there', () => {
    let section = (html: string, id: string) => {
      let start = html.indexOf(`aria-labelledby="${id}"`)
      assert.notEqual(start, -1, id)
      return html.slice(start, html.indexOf('</section>', start))
    }
    let prop = (name: string) => new RegExp(`<code[^>]*>${name}\\??</code>`)

    let select = section(read('docs/components/select/index.html'), 'api-select')
    for (let name of ['onOpenChange', 'open', 'items', 'name', 'multiple', 'onValueChange'])
      assert.match(select, prop(name))
    assert.doesNotMatch(select, /SelectBase|to its element/)

    let combobox = section(read('docs/components/combobox/index.html'), 'api-combobox')
    for (let name of ['items', 'filter', 'onInputValueChange', 'filteredItems', 'multiple'])
      assert.match(combobox, prop(name))
    assert.doesNotMatch(combobox, /ComboboxBase|to its element/)

    let trigger = section(read('docs/components/select/index.html'), 'api-selecttrigger')
    assert.match(trigger, /to its element/)
  })

  it('documents a component alias as a part, where the pages that pass it on link it', () => {
    let contextMenu = read('docs/components/context-menu/index.html')
    assert.match(contextMenu, /<h3 id="api-contextmenusubcontent"/)
    assert.match(contextMenu, /The same part as <a href="#api-contextmenucontent"/)
    let menubar = read('docs/components/menubar/index.html')
    assert.ok(menubar.includes(`href="${href('docs/components/context-menu/#api-contextmenusubcontent')}"`))
  })

  it(
    'replaces an earlier build, but no folder with other files, and nothing when llms-full.txt is over its limit, and reports the room a bundle at its limit leaves',
    { timeout: docsSetupLimit + 60_000 },
    async () => {
      let other = mkdtempSync(join(tmpdir(), 'remixcn-other-'))
      let earlier = mkdtempSync(join(tmpdir(), 'remixcn-earlier-'))
      try {
        mkdirSync(join(other, 'notes'))
        writeFileSync(join(other, 'notes', 'todo.txt'), 'Keep me\n')

        await assert.rejects(buildSite(other), /holds files that aren't a site build/)
        assert.equal(readFileSync(join(other, 'notes', 'todo.txt'), 'utf8'), 'Keep me\n')

        // A copy, since the other files of the run read the shared build.
        cpSync(out, earlier, { recursive: true })
        writeFileSync(join(earlier, 'stale.html'), '<p>Old</p>\n')
        let bundle = readFileSync(join(earlier, 'llms-full.txt'))

        // llms-full.txt over its limit fails the build with its size, and leaves the earlier build as it was.
        await assert.rejects(
          buildSite(earlier, { llmsFullLimit: 1024 }),
          new RegExp(`llms-full\\.txt is ${bundle.byteLength} bytes, over its limit of 1024 bytes`),
        )
        assert.ok(existsSync(join(earlier, 'stale.html')))
        assert.deepEqual(readFileSync(join(earlier, 'llms-full.txt')), bundle)

        // A bundle exactly at its limit builds, and reports the bytes it wrote with none left.
        let built = await buildSite(earlier, { llmsFullLimit: bundle.byteLength })
        assert.deepEqual(built.llmsFull, { bytes: bundle.byteLength, limit: bundle.byteLength, remaining: 0 })
        assert.equal(
          llmsFullLine(built.llmsFull),
          `llms-full.txt is ${bundle.byteLength} bytes, 0 bytes left under its limit of ${bundle.byteLength} bytes`,
        )
        assert.equal(existsSync(join(earlier, 'stale.html')), false)
        assert.ok(existsSync(join(earlier, 'index.html')))
        // A second build from the same source writes the same index and bundle.
        assert.deepEqual(readFileSync(join(earlier, 'llms-full.txt')), bundle)
        assert.equal(readFileSync(join(earlier, 'llms.txt'), 'utf8'), read('llms.txt'))
      } finally {
        rmSync(other, { recursive: true, force: true })
        rmSync(earlier, { recursive: true, force: true })
      }
    },
  )
})

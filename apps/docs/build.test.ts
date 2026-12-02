import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import * as assert from 'remix/assert'
import { beforeAll, describe, it } from 'remix/test'

import { text } from '../../test/html.ts'
import { siteBuild } from '../../test/site-run.ts'
import { allBlocks, blockCategories } from './app/blocks.ts'
import { createCanvases } from './app/create.tsx'
import { navigation, neighborsFor, pages, searchEntries } from './app/pages.ts'
import type { SearchIndex } from './app/public/search-match.ts'
import { skillText } from './app/skill.ts'
import {
  basePath,
  canonicalUrl,
  homepage,
  href,
  markdownHref,
  repository,
  searchIndexUrl,
  seoPhrase,
  siteTitle,
} from './app/site.ts'
import { buildSite, registryFolder, schemaFile } from './build.ts'
import { findAssetUrls, staticFilePath } from './static.ts'

let out = ''
let files: string[] = []

/**
 * A site build gets four minutes: the server lane runs its files side by side
 * on CI's four cores, and there a build took over a minute (#219, PR #202),
 * up to 167 seconds on main and 183 on a slow runner (#214). It stays under
 * the five minutes of test/site.ts, since the server lane's deadline in CI is
 * six. This file reads the run's shared build, which the Pages artifact's
 * tests read too, so the lane builds the site once for both (#328).
 */
const buildTimeout = 240_000

beforeAll(
  async () => {
    out = await siteBuild(buildSite)
    files = readdirSync(out, { recursive: true, encoding: 'utf8' }).filter((file) => file.includes('.'))
  },
  { timeout: buildTimeout },
)

function read(file: string) {
  return readFileSync(join(out, file), 'utf8')
}

function attribute(html: string, selector: RegExp) {
  return selector.exec(html)?.[1]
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

  it('titles and describes every page with the approved phrase, and links it on the approved homepage', () => {
    for (let page of pages) {
      let html = read(staticFilePath(href(page.path), basePath))
      let title = attribute(html, /<title>([^<]*)<\/title>/)
      let canonical = canonicalUrl(page.path)

      assert.equal(title, page.path === '' ? siteTitle : `${page.title} - ${siteTitle}`)
      assert.ok(canonical.startsWith(homepage))
      assert.equal(attribute(html, /<link rel="canonical" href="([^"]*)"/), canonical)
      assert.equal(attribute(html, /<meta property="og:url" content="([^"]*)"/), canonical)
      assert.equal(attribute(html, /<meta property="og:title" content="([^"]*)"/), title)
      assert.equal(attribute(html, /<meta name="twitter:title" content="([^"]*)"/), title)
      for (let tag of [
        /<meta name="description" content="([^"]*)"/,
        /<meta property="og:description" content="([^"]*)"/,
      ]) {
        assert.ok(attribute(html, tag)?.includes(seoPhrase), `${href(page.path)}: ${tag} lacks the phrase`)
      }
    }

    let notFound = read('404.html')
    assert.match(notFound, /<meta name="robots" content="noindex"/)
    assert.doesNotMatch(notFound, /rel="canonical"/)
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
      if (link!.startsWith(homepage)) assert.ok(exists(local(link!)), `llms.txt links to ${link}`)
    }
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

    // A relative import that climbs out of the assets, such as ../../../../registry/lib/theme-keeper.ts,
    // reaches its module through the import map every page carries.
    let importMap = JSON.parse(
      attribute(read('index.html'), /<script[^>]*type="importmap"[^>]*>(.*?)<\/script>/s)!,
    ) as {
      imports?: Record<string, string>
      scopes?: Record<string, Record<string, string>>
    }
    let mapped = new Map(
      [importMap.imports ?? {}, ...Object.values(importMap.scopes ?? {})].flatMap((entries) => Object.entries(entries)),
    )
    for (let file of files.filter((name) => name.endsWith('.js'))) {
      let module = `${basePath}${file}`
      for (let [, specifier] of read(file).matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*)"(\.{1,2}\/[^"]+)"/g)) {
        let target = new URL(specifier!, new URL(module, 'http://localhost')).pathname
        let resolved = exists(target) ? target : mapped.get(target)
        assert.ok(resolved !== undefined && exists(resolved), `${file} imports ${specifier}, which is missing`)
      }
    }

    assert.deepEqual(
      files.filter((file) => /\.(tsx?|mts|jsx)$/.test(file)),
      [],
    )
    assert.deepEqual(
      files.filter((file) => file !== '.nojekyll' && file.split('/').some((segment) => segment.startsWith('.'))),
      [],
    )
  })

  it('gives every page a header that links home, to the docs, the components, the blocks, the Create editor and GitHub', () => {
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
    assert.ok(read('llms.txt').includes(`(${canonicalUrl('docs/mcp/')})`))
  })

  it('holds every page and Markdown file the RemixCN skill sends an assistant to', () => {
    let urls = [...skillText.matchAll(/https:\/\/remixcn\.com\/[^\s`)]*/g)].map(([url]) => url.replace(/[.,]$/, ''))
    assert.ok(urls.length > 5)
    for (let url of urls) assert.ok(exists(basePath + url.slice(homepage.length)), `the skill links ${url}`)
  })

  it('links each docs page in the sidebar to the pages before and after it, by name, beside its title and below it', () => {
    let links = (html: string) =>
      [...html.matchAll(/<a\s[^>]*?\bhref="([^"]*)"[^>]*?\brel="(prev|next)"[^>]*>([\s\S]*?)<\/a>/g)].map(
        ([, link, rel, content]) => [rel, link, text(content!)],
      )
    let listed = new Set(navigation.flatMap((group) => group.items.map((item) => item.href)))
    for (let page of pages.filter((page) => !page.landing)) {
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

  it('frames every block on its category page, with its add command and the source of each of its files', () => {
    for (let category of blockCategories) {
      let html = read(staticFilePath(href(category.path), basePath))
      let shown = html.replace(/<[^>]*>/g, '')
      for (let block of category.blocks) {
        assert.match(html, new RegExp(`<iframe src="${block.preview}" title="${block.title} preview"`))
        assert.ok(shown.includes(block.command), `${block.name} lacks its add command`)
        for (let file of block.files) assert.ok(html.includes(file.installsTo), `${file.path} lacks its source`)
      }
    }
    let opening = read(staticFilePath(href('blocks/'), basePath))
    let featured = allBlocks.find((block) => block.name === 'dashboard-01')!
    assert.ok(
      opening.includes(`<iframe src="${featured.preview}"`),
      'blocks/ opens on the featured Dashboard collection',
    )
    assert.ok(!opening.includes(`<iframe src="${allBlocks[0]!.preview}"`), 'blocks/ shows only the featured collection')
  })

  it('links each component page to its source, its registry payload and the upstream it adapts', () => {
    for (let page of pages.filter((candidate) => candidate.reference)) {
      let { name, installs } = page.reference!
      let html = read(staticFilePath(href(page.path), basePath))
      assert.ok(html.includes(`href="https://remixcn.com/r/${name}.json"`), `${name} payload link`)
      assert.ok(html.includes(`npx remixcn add ${installs.join(' ')}`), `${name} install command`)
    }
    let html = read('docs/components/select/index.html')
    assert.match(html, /href="https:\/\/github\.com\/janhesters\/remixcn\/blob\/main\/registry\/ui\/select\.tsx"/)
    assert.match(html, /href="https:\/\/github\.com\/shadcn-ui\/ui\/blob\/[0-9a-f]{40}\/[^"]*select[^"]*"/)
    assert.match(html, /npx remixcn add select field/)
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
        assert.ok(
          files.includes(`${registryFolder}/${name}.json`),
          `npx remixcn add ${name} finds no item in the build`,
        )
      }
    }
    let message = read('docs/ai-elements/ai-message/index.html')
    assert.ok(message.includes('npx remixcn add ai-message'))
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
    let dropdown = read('docs/components/dropdown-menu/index.html')
    assert.match(dropdown, /<h3 id="api-dropdownmenusubcontent"/)
    assert.match(dropdown, /The same part as <a href="#api-dropdownmenucontent"/)
    let menubar = read('docs/components/menubar/index.html')
    assert.ok(menubar.includes(`href="${href('docs/components/dropdown-menu/#api-dropdownmenusubcontent')}"`))
  })

  it('replaces an earlier build, but no folder with other files', { timeout: buildTimeout }, async () => {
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
      await buildSite(earlier)
      assert.equal(existsSync(join(earlier, 'stale.html')), false)
      assert.ok(existsSync(join(earlier, 'index.html')))
    } finally {
      rmSync(other, { recursive: true, force: true })
      rmSync(earlier, { recursive: true, force: true })
    }
  })
})

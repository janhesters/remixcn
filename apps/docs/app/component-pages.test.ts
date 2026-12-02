import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import * as formExamples from '../../../registry/examples/form.tsx'
import { readModuleApi } from './api.ts'
import { componentPage } from './component-page.tsx'
import { pages, searchEntries } from './pages.ts'
import { catalogNames, componentReference, patternNames } from './reference.ts'
import { href } from './site.ts'

const root = new URL('../../../', import.meta.url)

/** The data, advanced-widget, conversation and recipe entries, whose pages also cover edge cases and upstream packages. */
const advanced = [
  'command',
  'calendar',
  'date-picker',
  'table',
  'data-table',
  'chart',
  'carousel',
  'resizable',
  'scroll-area',
  'toast',
  'sonner',
  'sidebar',
  'attachment',
  'bubble',
  'marker',
  'message',
  'code-block',
  'trace',
  'message-scroller',
  'questionnaire',
  'form',
  ...patternNames,
]

/** Upstream imports every port replaces, which no page needs to name: the class helper, React and the icon placeholder. */
const everywhere = new Set(['cn', 'react', 'icon-placeholder'])

const componentPages = pages.filter((page) => page.reference)
const registry = JSON.parse(readFileSync(new URL('registry.json', root), 'utf8')) as {
  items: Array<{ name: string; description?: string }>
}
const catalog = JSON.parse(readFileSync(new URL('registry/catalog.json', root), 'utf8')) as {
  entries: Array<{ name: string; upstreamImports: string[] }>
  patterns: Array<{ name: string; upstreamImports: string[] }>
}

describe('the component pages', () => {
  it('give every catalog entry one page under docs/components/, in alphabetical order', () => {
    let entryPages = componentPages.filter((page) => page.path.startsWith('docs/components/'))
    let documented = entryPages.map((page) => page.reference!.name)
    assert.deepEqual([...documented].sort(), [...catalogNames].sort())
    let titles = entryPages.map((page) => page.title)
    assert.deepEqual(
      titles,
      [...titles].sort((a, b) => a.localeCompare(b, 'en')),
    )
    for (let page of entryPages) assert.equal(page.path, `docs/components/${page.reference!.name}/`)
  })

  it('give each of the 21 AI Elements patterns one page under docs/ai-elements/, by its install name, in alphabetical order', () => {
    let patternPages = componentPages.filter((page) => page.path.startsWith('docs/ai-elements/'))
    let documented = patternPages.map((page) => page.reference!.name)
    assert.equal(patternNames.length, 21)
    assert.deepEqual([...documented].sort(), [...patternNames].sort())
    let titles = patternPages.map((page) => page.title)
    assert.deepEqual(
      titles,
      [...titles].sort((a, b) => a.localeCompare(b, 'en')),
    )
    for (let page of patternPages) assert.equal(page.path, `docs/ai-elements/${page.reference!.name}/`)
    let message = componentPages.filter((page) => page.reference!.name.endsWith('message'))
    assert.deepEqual(
      message.map((page) => [page.title, page.path]),
      [
        ['Message', 'docs/components/message/'],
        ['AI Message', 'docs/ai-elements/ai-message/'],
      ],
    )
  })

  it('take their title from the catalog and their summary from the registry item', () => {
    for (let page of componentPages) {
      let reference = componentReference(page.reference!.name)
      let item = registry.items.find((candidate) => candidate.name === reference.name)
      assert.equal(page.title, reference.title)
      assert.equal(page.summary, item?.description, reference.name)
    }
  })

  it('document every export of the component file, and nothing it lacks', async () => {
    for (let page of componentPages) {
      let { target } = componentReference(page.reference!.name)
      let api = readModuleApi(target)
      // A recipe's examples live in its own file: the page shows them as examples, not as parts.
      let shown = page.reference!.exampleFile === target ? page.reference!.examples : []
      let documented = [...api.parts, ...api.events, ...api.functions, ...api.values, ...api.reexports]
        .map((entry) => entry.name)
        .filter((name) => !shown.includes(name))
        .concat(shown)
        .sort()
      let runtime = Object.keys(await import(new URL(target, root).href)).sort()
      assert.deepEqual(documented, runtime, target)
    }
  })

  it('show examples that the example file exports as components', async () => {
    for (let page of componentPages) {
      let { examples, exampleFile } = page.reference!
      assert.ok(examples.length > 0, `${page.title} shows no example`)
      let module = (await import(new URL(exampleFile, root).href)) as Record<string, unknown>
      for (let name of examples) assert.equal(typeof module[name], 'function', `${exampleFile} exports no ${name}`)
    }
  })

  it('install the component file, its dependencies, the theme and the license texts', () => {
    for (let page of componentPages) {
      let reference = componentReference(page.reference!.name)
      let paths = reference.files.map((file) => file.path)
      assert.ok(paths.includes(reference.target), `${reference.name} misses ${reference.target}`)
      for (let path of ['registry/lib/theme.css', 'LICENSE', 'THIRD_PARTY_NOTICES.md'])
        assert.ok(paths.includes(path), `${reference.name} misses ${path}`)
      for (let file of reference.files) assert.match(file.installsTo, /^app\/ui\/public\//, file.path)
      assert.equal(reference.payload, `https://remixcn.com/r/${reference.name}.json`)
    }
  })

  it('install every file their usage imports, and name each extra item in the command', () => {
    for (let page of componentPages) {
      let { name, usage, installs, files } = page.reference!
      assert.equal(installs[0], name)
      for (let [, directory, file] of usage.matchAll(/from '#remixcn\/(ui|lib|components)\/([^']+)'/g)) {
        let path = `registry/${directory === 'components' ? 'examples' : directory}/${file}`
        assert.ok(files.includes(path), `${name}'s usage imports ${path}, which its install list lacks`)
      }
    }
    let select = componentPages.find((page) => page.reference!.name === 'select')!.reference!
    assert.deepEqual(select.installs, ['select', 'field'])
    let checkbox = componentPages.find((page) => page.reference!.name === 'checkbox')!.reference!
    assert.deepEqual(checkbox.installs, ['checkbox'])
  })

  it('cover the edge cases, the related components and each upstream package of the advanced entries', () => {
    for (let name of advanced) {
      let page = componentPages.find((candidate) => candidate.reference!.name === name)
      assert.ok(page, `${name} has no page`)
      let ids = page.sections.map((section) => section.id)
      for (let id of ['loading-errors-and-edge-cases', 'without-javascript', 'related', 'credits'])
        assert.ok(ids.includes(id), `${name} has no ${id} section`)
      assert.ok(page.reference!.related.length > 0, `${name} links no related component`)

      let entry = [...catalog.entries, ...catalog.patterns].find((candidate) => candidate.name === name)!
      let packages = entry.upstreamImports.filter((upstream) => !everywhere.has(upstream))
      assert.deepEqual([...page.reference!.replaces].sort(), packages.sort(), `${name} upstream packages`)
      if (packages.length > 0) assert.ok(ids.includes('in-place-of-upstream-packages'), name)
    }
  })

  it('refuse to build a page that shows no example, such as Form without its InvoiceForm mapping', () => {
    let form = {
      name: 'form',
      usage: "import { InvoiceForm } from '#remixcn/components/form.tsx'",
      accessibility: () => null,
      withoutJavaScript: () => null,
    }
    assert.throws(
      () => componentPage({ ...form, examples: { module: formExamples } }),
      /form: .* has no example to show/,
    )
    let page = componentPage({
      ...form,
      examples: { module: formExamples, include: ['InvoiceForm'], props: { InvoiceForm: { action: '/invoices' } } },
    })
    assert.deepEqual(page.reference!.examples, ['InvoiceForm'])
  })

  it('link only related pages that exist, and never themselves', () => {
    for (let page of componentPages) {
      for (let name of page.reference!.related) {
        assert.ok([...catalogNames, ...patternNames].includes(name), `${page.title} links ${name}, which has no page`)
        assert.notEqual(name, page.reference!.name)
      }
    }
  })

  it('are found in the search by their exports', () => {
    let menubar = searchEntries.find((entry) => entry.href === href('docs/components/menubar/'))
    assert.ok(menubar?.keywords.includes('MenubarItem'))
    let select = searchEntries.find((entry) => entry.href === href('docs/components/select/'))
    assert.ok(select?.keywords.includes('SelectTrigger'))
    let dataTable = searchEntries.find((entry) => entry.href === href('docs/components/data-table/'))
    assert.ok(dataTable?.keywords.includes('sortDataTableRows'))
    let sonner = searchEntries.find((entry) => entry.href === href('docs/components/sonner/'))
    assert.ok(sonner?.keywords.includes('toast'))
    let tool = searchEntries.find((entry) => entry.href === href('docs/ai-elements/tool/'))
    assert.ok(tool?.keywords.includes('toolView'))
    assert.equal(tool?.group, 'AI Elements')
  })

  it('show each pattern its demo or example first, and credit its AI Elements page, source and demo', () => {
    for (let name of patternNames) {
      let page = componentPages.find((candidate) => candidate.reference!.name === name)!
      let { examples, exampleFile } = page.reference!
      assert.equal(exampleFile, componentReference(name).target)
      assert.match(examples[0]!, /(Demo|Example)$/, `${name} leads with ${examples[0]}`)
      let { upstream, kind } = componentReference(name)
      assert.equal(kind, 'pattern')
      assert.match(upstream.docs, /^https:\/\/ui\.shadcn\.com\/docs\/ai-elements\/base\//)
      assert.ok(upstream.example, `${name} has no upstream demo`)
    }
  })
})

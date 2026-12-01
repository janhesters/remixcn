import { readFileSync } from 'node:fs'

import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { readModuleApi } from './api.ts'
import { pages, searchEntries } from './pages.ts'
import { catalogNames, componentReference } from './reference.ts'
import { href } from './site.ts'

const root = new URL('../../../', import.meta.url)

/** The entries ticket #35 documents. */
const owned = [
  'button',
  'button-group',
  'alert',
  'aspect-ratio',
  'avatar',
  'badge',
  'breadcrumb',
  'card',
  'direction',
  'empty',
  'item',
  'kbd',
  'progress',
  'separator',
  'skeleton',
  'spinner',
  'typography',
  'field',
  'input',
  'label',
  'native-select',
  'textarea',
  'checkbox',
  'radio-group',
  'switch',
  'toggle',
  'toggle-group',
  'slider',
  'input-group',
  'input-otp',
  'accordion',
  'collapsible',
  'tabs',
  'pagination',
  'dialog',
  'alert-dialog',
  'sheet',
  'drawer',
  'popover',
  'hover-card',
  'tooltip',
  'dropdown-menu',
  'context-menu',
  'menubar',
  'navigation-menu',
  'select',
  'combobox',
]

const componentPages = pages.filter((page) => page.reference)
const registry = JSON.parse(readFileSync(new URL('registry.json', root), 'utf8')) as {
  items: Array<{ name: string; description?: string }>
}

describe('the component pages', () => {
  it('give every documented entry a page under docs/components/, and only catalog entries', () => {
    let documented = componentPages.map((page) => page.reference!.name)
    for (let name of owned) assert.ok(documented.includes(name), `${name} has no page`)
    for (let name of documented) assert.ok(catalogNames.includes(name), `${name} is no catalog entry`)
    for (let page of componentPages) assert.equal(page.path, `docs/components/${page.reference!.name}/`)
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
      let documented = [...api.parts, ...api.events, ...api.functions, ...api.values, ...api.reexports]
        .map((entry) => entry.name)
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
      assert.equal(reference.payload, `https://janhesters.github.io/remixcn/r/${reference.name}.json`)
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

  it('are found in the search by their exports', () => {
    let menubar = searchEntries.find((entry) => entry.href === href('docs/components/menubar/'))
    assert.ok(menubar?.keywords.includes('MenubarItem'))
    let select = searchEntries.find((entry) => entry.href === href('docs/components/select/'))
    assert.ok(select?.keywords.includes('SelectTrigger'))
  })
})

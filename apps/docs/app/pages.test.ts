import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { crumbsFor, navigation, pages, searchEntries } from './pages.ts'
import { href } from './site.ts'

describe('the pages', () => {
  it('have a unique path and title each, and the home page at the root', () => {
    assert.equal(new Set(pages.map((page) => page.path)).size, pages.length)
    assert.equal(new Set(pages.map((page) => page.title)).size, pages.length)
    assert.equal(pages[0]?.path, '')
    for (let page of pages) href(page.path)
  })

  it('have a summary each, and sections with unique ids', () => {
    for (let page of pages) {
      assert.ok(page.summary.length > 20, `${page.title} needs a summary`)
      let ids = page.sections.map((section) => section.id)
      assert.equal(new Set(ids).size, ids.length, `${page.title} repeats a section id`)
    }
  })
})

describe('navigation', () => {
  let titles = (group: string) => navigation.find((entry) => entry.title === group)!.items.map((item) => item.title)

  it("follows shadcn/ui's groups: the sections, the components, then the guides and the project only RemixCN has", () => {
    assert.deepEqual(
      navigation.map((group) => group.title),
      ['Sections', 'Components', 'Get Started', 'Project'],
    )
  })

  it('links every page but home exactly once', () => {
    let linked = navigation.flatMap((group) => group.items.map((item) => item.href)).sort()
    assert.deepEqual(
      linked,
      pages
        .filter((page) => page.path !== '')
        .map((page) => href(page.path))
        .sort(),
    )
  })

  it("lists the sections in shadcn/ui's order, as far as RemixCN has them", () => {
    assert.deepEqual(titles('Sections'), [
      'Introduction',
      'Components',
      'Installation',
      'Theming',
      'CLI',
      'MCP server',
      'Registry',
    ])
  })

  it('lists the components in alphabetical order', () => {
    let components = titles('Components')
    assert.ok(components.includes('Button'))
    assert.deepEqual(
      components,
      components.toSorted((a, b) => a.localeCompare(b, 'en')),
    )
  })

  it("keeps RemixCN's own guides under Get Started, and contributing and licenses under Project", () => {
    assert.deepEqual(titles('Get Started'), ['Remix components', 'Browser support', 'Accessibility'])
    assert.deepEqual(titles('Project'), ['Contributing', 'Licenses and credits'])
  })
})

describe('searchEntries', () => {
  it('lists every page but home under its navigation group, with its keywords', () => {
    assert.equal(searchEntries.length, pages.length - 1)
    let button = searchEntries.find((entry) => entry.title === 'Button')
    assert.deepEqual(button && { href: button.href, group: button.group }, {
      href: '/remixcn/docs/components/button/',
      group: 'Components',
    })
    assert.ok(button?.keywords.includes('submit'))
  })
})

describe('crumbsFor', () => {
  it('lists the pages above a page, by their short titles', () => {
    assert.deepEqual(crumbsFor('docs/components/button/'), [
      { title: 'Docs', path: 'docs/' },
      { title: 'Components', path: 'docs/components/' },
    ])
    assert.deepEqual(crumbsFor('docs/'), [])
    assert.deepEqual(crumbsFor(''), [])
  })
})

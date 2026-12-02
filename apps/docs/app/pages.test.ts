import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { crumbsFor, navigation, navigationGroups, neighborsFor, pages, searchEntries } from './pages.ts'
import { href } from './site.ts'

describe('the pages', () => {
  it('have a unique path and title each, and the home page at the root', () => {
    assert.equal(new Set(pages.map((page) => page.path)).size, pages.length)
    assert.equal(new Set(pages.map((page) => page.title)).size, pages.length)
    assert.equal(pages[0]?.path, '')
    for (let page of pages) href(page.path)
  })

  it('have a summary each, and sections with unique ids, also for the headings the outline lists inside them', () => {
    for (let page of pages) {
      assert.ok(page.summary.length > 20, `${page.title} needs a summary`)
      let ids = page.sections.flatMap((section) => [
        section.id,
        ...(section.subsections ?? []).map((subsection) => subsection.id),
      ])
      assert.equal(new Set(ids).size, ids.length, `${page.title} repeats a section id`)
    }
  })
})

describe('navigation', () => {
  let titles = (group: string) => navigation.find((entry) => entry.title === group)!.items.map((item) => item.title)

  it("follows shadcn/ui's groups: the sections, the components, AI Elements, the guides, the registry, then the project only RemixCN has", () => {
    assert.deepEqual(
      navigation.map((group) => group.title),
      ['Sections', 'Components', 'AI Elements', 'Blocks', 'Get Started', 'Registry', 'Project'],
    )
  })

  it('places every page but home exactly once, in the sidebar or unlisted under a group', () => {
    let placed = navigationGroups
      .flatMap((group) => [...group.pages, ...(group.unlisted ?? [])])
      .map((page) => href(page.path))
      .sort()
    assert.deepEqual(
      placed,
      pages
        .filter((page) => page.path !== '')
        .map((page) => href(page.path))
        .sort(),
    )
  })

  it("lists the sections in shadcn/ui's order, as far as RemixCN has them, without Blocks or the MCP guide", () => {
    assert.deepEqual(titles('Sections'), [
      'Introduction',
      'Components',
      'AI Elements',
      'Installation',
      'Theming',
      'CLI',
      'Typeset',
      'Skills',
      'Registry',
    ])
  })

  it('leaves Blocks to the header and the MCP guide to the Skills guide (C-3608), out of the sidebar and the Menu', () => {
    let linked = navigation.flatMap((group) => group.items.map((item) => item.href))
    assert.ok(!linked.includes(href('blocks/')))
    assert.ok(!linked.includes(href('docs/mcp/')))
    assert.deepEqual(
      navigationGroups
        .map((group) => [group.title, (group.unlisted ?? []).map((page) => page.path)])
        .filter(([, unlisted]) => unlisted.length > 0),
      [
        ['Sections', ['docs/mcp/']],
        ['Blocks', ['blocks/']],
      ],
    )
  })

  it("lists the registry's examples and FAQ in the Registry group, as shadcn/ui does", () => {
    assert.deepEqual(navigation.find((group) => group.title === 'Registry')!.items, [
      { title: 'Examples', href: href('docs/registry/examples/') },
      { title: 'FAQ', href: href('docs/registry/faq/') },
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

  it('lists the 21 AI Elements patterns in alphabetical order, with AI Message but not the base Message', () => {
    let patterns = titles('AI Elements')
    assert.equal(patterns.length, 21)
    assert.ok(patterns.includes('AI Message'))
    assert.ok(!patterns.includes('Message'), 'the base Message stays with the components')
    assert.ok(titles('Components').includes('Message'))
    assert.deepEqual(
      patterns,
      patterns.toSorted((a, b) => a.localeCompare(b, 'en')),
    )
  })

  it('lists each block category that ships under Blocks, apart from the components', () => {
    assert.deepEqual(titles('Blocks'), ['Sidebar'])
    assert.ok(!titles('Components').includes('Sidebar blocks'))
    assert.ok(
      !navigation.find((group) => group.title === 'Components')!.items.some((item) => item.href.includes('/blocks/')),
    )
  })

  it("keeps the right-to-left guide and RemixCN's own guides under Get Started, and contributing and licenses under Project", () => {
    assert.deepEqual(titles('Get Started'), ['RTL', 'Remix components', 'Browser support', 'Accessibility'])
    assert.deepEqual(titles('Project'), ['Contributing', 'Licenses and credits'])
  })
})

describe('searchEntries', () => {
  it('lists every page but home under its navigation group, with its keywords, the unlisted ones too', () => {
    assert.equal(searchEntries.length, pages.length - 1)
    let found = (title: string) => searchEntries.find((entry) => entry.title === title)
    assert.deepEqual(found('MCP server') && { href: found('MCP server')!.href, group: found('MCP server')!.group }, {
      href: href('docs/mcp/'),
      group: 'Sections',
    })
    assert.equal(found('Blocks')?.href, href('blocks/'))
    assert.equal(found('Registry FAQ')?.group, 'Registry')
    let button = searchEntries.find((entry) => entry.title === 'Button')
    assert.deepEqual(button && { href: button.href, group: button.group }, {
      href: '/docs/components/button/',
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
    assert.deepEqual(crumbsFor('docs/ai-elements/plan/'), [
      { title: 'Docs', path: 'docs/' },
      { title: 'AI Elements', path: 'docs/ai-elements/' },
    ])
    assert.deepEqual(crumbsFor('docs/registry/faq/'), [
      { title: 'Docs', path: 'docs/' },
      { title: 'Registry', path: 'docs/registry/' },
    ])
    assert.deepEqual(crumbsFor('blocks/sidebar/'), [{ title: 'Blocks', path: 'blocks/' }])
    assert.deepEqual(crumbsFor('docs/'), [])
    assert.deepEqual(crumbsFor(''), [])
  })
})

describe('neighborsFor', () => {
  let groups = [
    {
      title: 'Sections',
      items: [
        { title: 'Introduction', href: '/a/' },
        { title: 'CLI', href: '/b/' },
      ],
    },
    {
      title: 'Components',
      items: [
        { title: 'Accordion', href: '/c/' },
        { title: 'Introduction again', href: '/a/' },
        { title: 'Unpublished', href: '/x/' },
        { title: 'Button', href: '/d/' },
      ],
    },
  ]
  let published = new Set(['/a/', '/b/', '/c/', '/d/'])

  it('follows the sidebar across a group boundary', () => {
    assert.deepEqual(neighborsFor('/b/', groups, published), {
      previous: { title: 'Introduction', href: '/a/' },
      next: { title: 'Accordion', href: '/c/' },
    })
  })

  it('skips an alias of an earlier entry and an entry without a published page, and never links the page itself', () => {
    assert.deepEqual(neighborsFor('/c/', groups, published), {
      previous: { title: 'CLI', href: '/b/' },
      next: { title: 'Button', href: '/d/' },
    })
    assert.deepEqual(neighborsFor('/d/', groups, published).previous, { title: 'Accordion', href: '/c/' })
  })

  it('gives the first page only a next one and the last only a previous one, without wrapping', () => {
    assert.deepEqual(neighborsFor('/a/', groups, published), { next: { title: 'CLI', href: '/b/' } })
    assert.deepEqual(neighborsFor('/d/', groups, published), { previous: { title: 'Accordion', href: '/c/' } })
  })

  it('gives a page outside the sequence, such as home or a missing page, no neighbors', () => {
    assert.deepEqual(neighborsFor('/', groups, published), {})
    assert.deepEqual(neighborsFor('/x/', groups, published), {})
  })

  it("walks the site's own sidebar from Introduction to Licenses, through every listed page once", () => {
    let sequence = navigation.flatMap((group) => group.items.map((item) => item.href))
    assert.equal(neighborsFor(sequence[0]!).previous, undefined)
    assert.equal(neighborsFor(sequence.at(-1)!).next, undefined)
    for (let [index, url] of sequence.entries()) {
      let { previous, next } = neighborsFor(url)
      assert.equal(previous?.href, sequence[index - 1])
      assert.equal(next?.href, sequence[index + 1])
    }
    assert.deepEqual(neighborsFor(href('docs/registry/')).next?.href, href('docs/components/accordion/'))
    assert.deepEqual(neighborsFor(href('docs/accessibility/')).next?.href, href('docs/registry/examples/'))
    assert.deepEqual(neighborsFor(href('docs/registry/faq/')).next?.href, href('docs/contributing/'))
    assert.deepEqual(neighborsFor(href()), {})
    assert.deepEqual(neighborsFor(href('docs/mcp/')), {}, 'an unlisted page reads outside the sequence')
  })
})

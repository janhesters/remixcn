import * as assert from 'remix/assert'
import { describe, it } from 'remix/test'

import { shadcnAddCommand } from './install.ts'
import { crumbsFor, navigation, navigationGroups, neighborsFor, pages, searchEntries } from './pages.ts'
import { findPages } from './public/search-match.ts'
import { basePath, href } from './site.ts'

describe('the pages', () => {
  it('have a unique path each, a unique title within their navigation group, and the home page at the root', () => {
    assert.equal(new Set(pages.map((page) => page.path)).size, pages.length)
    for (let group of navigationGroups) {
      let titles = [...group.pages, ...(group.unlisted ?? [])].map((page) => page.title)
      assert.equal(new Set(titles).size, titles.length, group.title)
    }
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

  it("follows shadcn/ui's groups: the sections, the components, AI Elements, the guides, the utilities, the registry, then the project only RemixCN has", () => {
    assert.deepEqual(
      navigation.map((group) => group.title),
      ['Sections', 'Components', 'AI Elements', 'Blocks', 'Charts', 'Get Started', 'Utilities', 'Registry', 'Project'],
    )
  })

  it("lists the mixins reference (#1178), then the shimmer and scroll fade guides at shadcn/ui's paths (#451), under Utilities", () => {
    assert.deepEqual(navigation.find((group) => group.title === 'Utilities')!.items, [
      { title: 'Mixins', href: href('docs/utils/mixins/') },
      { title: 'Scroll Fade', href: href('docs/utils/scroll-fade/') },
      { title: 'Shimmer', href: href('docs/utils/shimmer/') },
    ])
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
      'Changelog',
    ])
  })

  it('leaves Blocks and Charts to the header and the MCP guide to the Skills guide (C-3608), out of the sidebar and the Menu', () => {
    let linked = navigation.flatMap((group) => group.items.map((item) => item.href))
    assert.ok(!linked.includes(href('blocks/')))
    assert.ok(!linked.includes(href('charts/')))
    assert.ok(!linked.includes(href('docs/mcp/')))
    assert.deepEqual(
      navigationGroups
        .map((group) => [group.title, (group.unlisted ?? []).map((page) => page.path)])
        .filter(([, unlisted]) => unlisted.length > 0),
      [
        ['Sections', ['docs/mcp/']],
        ['Blocks', ['blocks/']],
        ['Charts', ['charts/']],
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

  it("lists the AI Elements Introduction first, then the 21 patterns in the order of shadcn/ui's index, with Message between Inline Citation and Model Selector", () => {
    let group = navigation.find((entry) => entry.title === 'AI Elements')!
    assert.deepEqual(group.items[0], { title: 'Introduction', href: href('docs/ai-elements/') })
    assert.deepEqual(
      group.items.slice(1).map((item) => item.title),
      [
        'Chain of Thought',
        'Chat',
        'Checkpoint',
        'Confirmation',
        'Context',
        'File Tree',
        'Inline Citation',
        'Message',
        'Model Selector',
        'Plan',
        'Prompt Input',
        'Queue',
        'Reasoning',
        'Sources',
        'Stack Trace',
        'Subagent',
        'Suggestion',
        'Task',
        'Terminal',
        'Test Results',
        'Tool',
      ],
    )
    let message = group.items.find((item) => item.title === 'Message')
    assert.equal(message?.href, href('docs/ai-elements/ai-message/'), 'the pattern keeps its URL')
    assert.ok(
      navigation
        .find((entry) => entry.title === 'Components')!
        .items.some((item) => item.title === 'Message' && item.href === href('docs/components/message/')),
      'the base Message stays with the components',
    )
  })

  it('lists each block category that ships under Blocks, apart from the components', () => {
    assert.deepEqual(titles('Blocks'), ['Sidebar', 'Login', 'Signup', 'Dashboard'])
    assert.ok(!titles('Components').includes('Sidebar blocks'))
    assert.ok(
      !navigation.find((group) => group.title === 'Components')!.items.some((item) => item.href.includes('/blocks/')),
    )
  })

  it("links shadcn/ui's setup guides RemixCN has first under Get Started, then llms.txt, the right-to-left guide and RemixCN's own, and keeps contributing and licenses under Project", () => {
    assert.deepEqual(titles('Get Started'), [
      'Installation',
      'Theming',
      'Typeset',
      'CLI',
      'Skills',
      'llms.txt',
      'RTL',
      'Remix components',
      'Forms',
      'Browser support',
      'Accessibility',
    ])
    assert.deepEqual(titles('Project'), ['Contributing', 'Licenses and credits'])
    let llms = navigation
      .find((group) => group.title === 'Get Started')!
      .items.find((item) => item.title === 'llms.txt')
    assert.deepEqual(
      llms,
      { title: 'llms.txt', href: `${basePath}llms.txt`, document: true },
      'the browser opens the text index the site serves',
    )
    assert.ok(!searchEntries.some((entry) => entry.href === llms?.href), 'the search lists articles only')
  })
})

describe('searchEntries', () => {
  it('lists every page but home once, under the group that places it, with its keywords, the unlisted ones too', () => {
    assert.equal(searchEntries.length, pages.length - 1)
    assert.equal(new Set(searchEntries.map((entry) => entry.href)).size, searchEntries.length)
    assert.equal(searchEntries.find((entry) => entry.href === href('docs/ai-elements/'))?.group, 'Sections')
    assert.equal(searchEntries.find((entry) => entry.href === href('docs/installation/'))?.group, 'Sections')
    let found = (title: string) => searchEntries.find((entry) => entry.title === title)
    assert.deepEqual(found('MCP server') && { href: found('MCP server')!.href, group: found('MCP server')!.group }, {
      href: href('docs/mcp/'),
      group: 'Sections',
    })
    assert.equal(found('Blocks')?.href, href('blocks/'))
    assert.equal(found('Registry FAQ')?.group, 'Registry')
    assert.equal(found('Shimmer')?.group, 'Utilities')
    assert.ok(found('Scroll Fade')?.keywords.includes('scrollFade()'))
    let button = searchEntries.find((entry) => entry.title === 'Button')
    assert.deepEqual(button && { href: button.href, group: button.group }, {
      href: '/docs/components/button/',
      group: 'Components',
    })
    assert.ok(button?.keywords.includes('submit'))
  })

  it("gives a component page its Installation panel's shadcn command, with every item it installs in order, and a guide none", () => {
    let install = (title: string) => searchEntries.find((entry) => entry.title === title)?.install
    assert.equal(install('Button'), 'npx shadcn@latest add @remixcn/button')
    assert.equal(install('Select'), 'npx shadcn@latest add @remixcn/select @remixcn/field')
    for (let page of pages) {
      let entry = searchEntries.find((candidate) => candidate.href === href(page.path))
      if (!entry) continue
      assert.equal(entry.install, page.reference ? shadcnAddCommand(page.reference.installs) : undefined, page.path)
    }
  })

  it('finds the Message pattern by Message and by AI Message, and the base Message by Message, each under its group', () => {
    let found = (search: string) =>
      findPages(searchEntries, search).flatMap((group) =>
        group.entries.filter((entry) => entry.title === 'Message').map((entry) => [group.group, entry.href]),
      )
    assert.deepEqual(found('message'), [
      ['Components', href('docs/components/message/')],
      ['AI Elements', href('docs/ai-elements/ai-message/')],
    ])
    assert.deepEqual(found('AI Message'), [['AI Elements', href('docs/ai-elements/ai-message/')]])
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

  it("walks the site's own sidebar from Introduction to Licenses, through every listed page once, where it first appears, but the AI Elements Introduction, which leads into its patterns", () => {
    let articleUrls = new Set(pages.filter((page) => !page.landing).map((page) => href(page.path)))
    let introduction = href('docs/ai-elements/')
    let sidebar = [...new Set(navigation.flatMap((group) => group.items.map((item) => item.href)))].filter((url) =>
      articleUrls.has(url),
    )
    let sequence = sidebar.filter((url) => url !== introduction)
    sequence.splice(sequence.indexOf(href('docs/ai-elements/chain-of-thought/')), 0, introduction)
    assert.equal(sequence.length, sidebar.length)
    assert.equal(neighborsFor(sequence[0]!).previous, undefined)
    assert.equal(neighborsFor(sequence.at(-1)!).next, undefined)
    for (let [index, url] of sequence.entries()) {
      let { previous, next } = neighborsFor(url)
      assert.equal(previous?.href, sequence[index - 1])
      assert.equal(next?.href, sequence[index + 1])
    }
    assert.deepEqual(neighborsFor(href('docs/components/')).next?.href, href('docs/installation/'))
    assert.deepEqual(neighborsFor(href('docs/components/typography/')).next, {
      title: 'Introduction',
      href: introduction,
    })
    assert.deepEqual(neighborsFor(introduction).next?.href, href('docs/ai-elements/chain-of-thought/'))
    assert.deepEqual(neighborsFor(href('docs/ai-elements/chain-of-thought/')).previous, {
      title: 'Introduction',
      href: introduction,
    })
    assert.deepEqual(neighborsFor(href('docs/registry/')).next?.href, href('docs/changelog/'))
    assert.deepEqual(neighborsFor(href('docs/changelog/')).next?.href, href('docs/components/accordion/'))
    assert.deepEqual(neighborsFor(href('docs/accessibility/')).next?.href, href('docs/utils/mixins/'))
    assert.deepEqual(neighborsFor(href('docs/utils/shimmer/')).next?.href, href('docs/registry/examples/'))
    assert.deepEqual(neighborsFor(href('docs/registry/faq/')).next?.href, href('docs/contributing/'))
    assert.deepEqual(neighborsFor(href()), {})
    assert.deepEqual(neighborsFor(href('docs/mcp/')), {}, 'an unlisted page reads outside the sequence')
  })
})
